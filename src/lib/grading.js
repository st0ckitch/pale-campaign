import { callAnthropic, AIUnavailableError } from './anthropic.js'
import { MODEL } from './config.js'

// ===========================================================================
// LAYER 1 — Local normalization & equivalence (no API, always runs)
// ===========================================================================
// Catches the obvious cases offline and is the reliable fallback when the AI
// is unreachable.

// Map common unicode math to ascii so "x²" and "x^2" compare equal.
function unifyNotation(s) {
  return String(s)
    .replace(/[–—−]/g, '-') // various dashes -> minus
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/⁰/g, '^0').replace(/¹/g, '^1').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/⁴/g, '^4').replace(/⁵/g, '^5').replace(/⁶/g, '^6').replace(/⁷/g, '^7')
    .replace(/⁸/g, '^8').replace(/⁹/g, '^9')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
}

// Aggressive canonical form for string comparison: lowercase, strip all
// whitespace, normalise notation, drop a leading "<var> =" assignment.
export function canonical(s) {
  let out = unifyNotation(s).toLowerCase().trim()
  out = out.replace(/\s+/g, '')
  // strip a single leading variable assignment, e.g. "x=3" -> "3", "y=2x+1" stays meaningful
  out = out.replace(/^[a-z]=/, '')
  // remove a trailing solitary period
  out = out.replace(/\.$/, '')
  return out
}

const UNIT_RE = /(cm\^?[23]?|mm\^?[23]?|m\^?[23]?|km|kg|g|s|°|deg|degrees?|%|cm|m)$/i

// Parse a numeric value out of an answer that may carry a unit or be a
// fraction. Returns { value, unit } or null if not purely numeric.
export function parseNumeric(s) {
  let str = unifyNotation(s).toLowerCase().trim().replace(/\s+/g, '')
  str = str.replace(/^[a-z]=/, '') // drop "x="
  str = str.replace(/,/g, '') // thousands separators

  let unit = ''
  const um = str.match(UNIT_RE)
  if (um) {
    unit = um[0].replace(/^\^/, '')
    str = str.slice(0, str.length - um[0].length)
  }
  if (str === '') return null

  // fraction a/b
  const frac = str.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/)
  if (frac) {
    const denom = parseFloat(frac[2])
    if (denom === 0) return null
    return { value: parseFloat(frac[1]) / denom, unit }
  }
  // plain number incl. ".5"
  if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(str)) {
    return { value: parseFloat(str), unit }
  }
  return null
}

function unitsCompatible(a, b) {
  if (!a || !b) return true // one side gave no unit -> don't penalise here
  const norm = (u) => u.replace(/degrees?|deg/, '°').replace(/\^/, '')
  return norm(a) === norm(b)
}

// Layer-1 decision for a free-text answer.
// Returns { correct, matchedBy } where matchedBy is 'string' | 'numeric' | null.
export function checkLocally(studentRaw, acceptedAnswers = []) {
  const student = String(studentRaw ?? '').trim()
  if (!student) return { correct: false, matchedBy: null }

  const studentCanon = canonical(student)
  const studentNum = parseNumeric(student)

  for (const acc of acceptedAnswers) {
    if (canonical(acc) === studentCanon) return { correct: true, matchedBy: 'string' }
    const accNum = parseNumeric(acc)
    if (
      studentNum &&
      accNum &&
      Math.abs(studentNum.value - accNum.value) < 1e-6 &&
      unitsCompatible(studentNum.unit, accNum.unit)
    ) {
      return { correct: true, matchedBy: 'numeric' }
    }
  }
  return { correct: false, matchedBy: null }
}

// ===========================================================================
// LAYER 2 — AI semantic grading
// ===========================================================================

// Structured mark scheme: [{ code: 'M1'|'A1'|'R1'|'B1', desc }] — one entry per
// mark point. Legacy string schemes stay as prose context (no per-point mode).
export function schemePoints(question) {
  const ms = question?.markScheme
  if (!Array.isArray(ms)) return []
  return ms
    .filter((p) => p && String(p.desc || '').trim())
    .map((p) => ({ code: String(p.code || 'B1'), desc: String(p.desc) }))
}

const fullPrompt = (q) => `${q.stem ? `${q.stem}\n` : ''}${q.prompt}`

// Sanitize the model's per-point awards against the actual scheme (align by
// order, fall back to code match) so the UI can never show phantom points.
function sanitizePoints(raw, pts) {
  const arr = Array.isArray(raw) ? raw : []
  return pts.map((p, i) => {
    const r = arr[i] && typeof arr[i] === 'object' ? arr[i] : arr.find((x) => x && x.code === p.code) || {}
    return { code: p.code, desc: p.desc, awarded: !!r.awarded, reason: typeof r.reason === 'string' ? r.reason : '' }
  })
}

export function parseSchemeJSON(text, pts) {
  if (!text) throw new Error('empty')
  let t = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim()
  const start = t.indexOf('{')
  const end = t.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('no json object')
  const obj = JSON.parse(t.slice(start, end + 1))
  const points = sanitizePoints(obj.points, pts)
  const awarded = points.filter((p) => p.awarded).length
  const score = pts.length ? awarded / pts.length : 0
  return {
    correct: awarded === pts.length,
    equivalent: awarded === pts.length,
    score,
    points,
    feedback: typeof obj.feedback === 'string' ? obj.feedback : '',
    errorStep: obj.errorStep == null || obj.errorStep === 'null' ? null : String(obj.errorStep),
    confidence: typeof obj.confidence === 'number' ? Math.max(0, Math.min(1, obj.confidence)) : null,
  }
}

// The instruction block for per-point marking, shared by text and image paths.
function schemeInstruction(pts) {
  return (
    'Mark scheme — award each point INDEPENDENTLY (a correct final answer with no ' +
    'working still earns answer (A/B) points but method (M) points need visible method; ' +
    'apply follow-through where reasonable):\n' +
    pts.map((p, i) => `${i + 1}. [${p.code}] ${p.desc}`).join('\n') +
    '\n\nReturn ONLY this JSON: { "points": [one object per mark point, IN ORDER: ' +
    '{ "code": the point code, "awarded": true/false, "reason": "very short justification" }], ' +
    '"feedback": "one sentence overall", "errorStep": "where they went wrong or null", ' +
    '"confidence": how certain you are in this judgement, 0-1 }'
  )
}

const GRADER_SYSTEM =
  'You are a precise, fair exam grader across all subjects (maths, sciences, ' +
  'humanities, languages). Decide whether the student answer is correct for the ' +
  'given question, judged against the expected answer / mark scheme. For maths, ' +
  'accept any mathematically equivalent form (fractions, decimals, factored vs ' +
  'expanded, with/without units). For written subjects, give credit when the ' +
  'answer conveys the required ideas even if worded differently or with minor ' +
  'spelling slips, and award partial credit for partially correct answers. ' +
  'When the question carries an official mark-scheme key (Accepted / Do NOT accept ' +
  'lists, exact-wording rules, or a marking rubric), those rules OVERRIDE your own ' +
  'judgement — follow them to the letter. ' +
  'Respond with ONLY the JSON object, no other text.'

// Official-mark-scheme context shared by the text and image grading prompts:
// the Accepted variants, the Do-NOT-accept list, exact-wording and strictness
// rules. This is what makes grading follow the official key, not AI opinion.
function keyContext(question) {
  let out = ''
  const acc = Array.isArray(question.acceptedAnswers) ? question.acceptedAnswers.filter(Boolean) : []
  if (acc.length) out += `Accepted answers (award FULL marks for any of these, or a clear equivalent permitted by the notes): ${acc.map((a) => `"${a}"`).join(' · ')}\n`
  const dna = Array.isArray(question.doNotAccept) ? question.doNotAccept.filter(Boolean) : []
  if (dna.length) out += `Do NOT accept (award 0 if the student's answer matches or includes any of these): ${dna.map((a) => `"${a}"`).join(' · ')}\n`
  if (question.exactWording) out += 'RULE: the answer must use the words as they appear in the text — do NOT accept paraphrases.\n'
  if (dna.length || question.exactWording) out += 'RULE: do not award the mark if the answer is incomplete, or if it adds irrelevant information that shifts the focus of the answer. Spelling/grammar slips are fine if the meaning is unchanged.\n'
  return out
}

// Defensive JSON parse: strips markdown fences / stray prose around the object.
export function parseGraderJSON(text) {
  if (!text) throw new Error('empty')
  let t = text.trim()
  // remove ```json ... ``` fences
  t = t.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim()
  // grab the first {...} block
  const start = t.indexOf('{')
  const end = t.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('no json object')
  const obj = JSON.parse(t.slice(start, end + 1))
  return {
    correct: !!obj.correct,
    equivalent: obj.equivalent !== undefined ? !!obj.equivalent : !!obj.correct,
    score: typeof obj.score === 'number' ? Math.max(0, Math.min(1, obj.score)) : obj.correct ? 1 : 0,
    feedback: typeof obj.feedback === 'string' ? obj.feedback : '',
    errorStep: obj.errorStep == null || obj.errorStep === 'null' ? null : String(obj.errorStep),
    confidence: typeof obj.confidence === 'number' ? Math.max(0, Math.min(1, obj.confidence)) : null,
  }
}

// Grade a single free-text answer. Always returns a result object; never
// throws. `local` is the Layer-1 result used as the fallback. When the
// question carries a structured mark scheme, every point is awarded
// individually with a reason — that's what the review UI renders as chips.
async function gradeTextWithAI(question, studentAnswer, local, signal) {
  const subject = question.subject ? `Subject: ${question.subject}\n` : ''
  const pts = schemePoints(question)

  if (pts.length) {
    const user =
      subject +
      `Question: ${fullPrompt(question)}\n` +
      `Model answer: ${question.correctAnswer}\n` +
      `Student's answer/working: ${studentAnswer}\n\n` +
      schemeInstruction(pts)
    const text = await callAnthropic({
      system: GRADER_SYSTEM,
      messages: [{ role: 'user', content: user }],
      maxTokens: 1500,
      temperature: 0,
      model: MODEL,
      signal,
    })
    return parseSchemeJSON(text, pts)
  }

  const scheme = typeof question.markScheme === 'string' && question.markScheme ? `Mark scheme: ${question.markScheme}\n` : ''
  const maxMk = Math.max(1, Math.round(Number(question.marks) || 1))

  // Rubric-marked extended writing: the AI awards whole marks per the official
  // rubric and reports them; score is the awarded fraction of the maximum.
  if (question.rubric) {
    const user =
      subject +
      `Task: ${fullPrompt(question)}\n\n` +
      `OFFICIAL MARKING RUBRIC (maximum ${maxMk} marks):\n${question.rubric}\n\n` +
      scheme +
      `Student's response:\n${studentAnswer}\n\n` +
      `Mark the response strictly against the rubric, criterion by criterion, exactly as an examiner would (apply any word-count rules it states). Award whole marks only.\n` +
      'Return ONLY this JSON: ' +
      `{ "awardedMarks": integer 0-${maxMk}, "breakdown": "per-criterion marks in one line, e.g. Wc 3/5 · Wv 2/3 …", ` +
      '"feedback": "2-3 sentences for the student", "errorStep": "main weakness or null", ' +
      '"confidence": 0-1 }'
    const text = await callAnthropic({
      system: GRADER_SYSTEM,
      messages: [{ role: 'user', content: user }],
      maxTokens: 1600,
      temperature: 0,
      model: MODEL,
      signal,
    })
    const obj = parseGraderJSON(text)
    // parseGraderJSON doesn't know awardedMarks — recover it from the raw JSON.
    let awarded = null
    try {
      const s = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)
      const raw = JSON.parse(s.replace(/^```(?:json)?/i, '').replace(/```$/i, ''))
      if (typeof raw.awardedMarks === 'number') awarded = Math.max(0, Math.min(maxMk, Math.round(raw.awardedMarks)))
      if (typeof raw.breakdown === 'string' && raw.breakdown) obj.feedback = `${raw.breakdown} — ${obj.feedback}`
    } catch { /* keep score from parseGraderJSON */ }
    if (awarded !== null) {
      obj.score = awarded / maxMk
      obj.correct = awarded === maxMk
      obj.equivalent = obj.correct
    }
    return obj
  }

  const user =
    subject +
    `Question: ${fullPrompt(question)}\n` +
    `Expected (target) answer: ${question.correctAnswer}\n` +
    keyContext(question) +
    scheme +
    `Student's answer: ${studentAnswer}\n\n` +
    'Return ONLY this JSON: ' +
    '{ "correct": true/false, "equivalent": true/false, "score": 0-1, ' +
    '"feedback": "one sentence", "errorStep": "where they went wrong or null", ' +
    '"confidence": how certain you are in this judgement, 0-1 }'

  const text = await callAnthropic({
    system: GRADER_SYSTEM,
    messages: [{ role: 'user', content: user }],
    maxTokens: 1000,
    temperature: 0,
    model: MODEL,
    signal,
  })
  return parseGraderJSON(text)
}

// An image answer is a drawn/photographed response: { image, media_type, kind }.
export function isImageAnswer(a) {
  return !!(a && typeof a === 'object' && a.image)
}

// Grade a handwritten / drawn answer image with Claude vision.
async function gradeImageWithAI(question, img, signal) {
  const subject = question.subject ? `Subject: ${question.subject}\n` : ''
  const pts = schemePoints(question)
  const promptText = pts.length
    ? subject +
      `Question: ${fullPrompt(question)}\n` +
      `Model answer: ${question.correctAnswer}\n` +
      "The image is the student's handwritten/drawn answer and working. Read it carefully.\n" +
      schemeInstruction(pts) +
      '\nLower the confidence if the handwriting is hard to read.'
    : subject +
      `Question: ${fullPrompt(question)}\n` +
      `Expected (target) answer: ${question.correctAnswer}\n` +
      keyContext(question) +
      (question.rubric ? `OFFICIAL MARKING RUBRIC (maximum ${Math.max(1, Math.round(Number(question.marks) || 1))} marks) — follow it strictly:\n${question.rubric}\n` : '') +
      (typeof question.markScheme === 'string' && question.markScheme ? `Mark scheme: ${question.markScheme}\n` : '') +
      "The image is the student's handwritten/drawn answer and working. Read it carefully and grade it.\n" +
      'Return ONLY this JSON: ' +
      '{ "correct": true/false, "equivalent": true/false, "score": 0-1, ' +
      '"feedback": "one sentence", "errorStep": "where they went wrong or null", ' +
      '"confidence": how certain you are in this judgement (lower if the handwriting is hard to read), 0-1 }'
  const text = await callAnthropic({
    system: GRADER_SYSTEM,
    messages: [{ role: 'user', content: [
      { type: 'text', text: promptText },
      { type: 'image', source: { type: 'base64', media_type: img.media_type || 'image/jpeg', data: img.image } },
    ] }],
    maxTokens: 1500,
    temperature: 0,
    model: MODEL,
    signal,
  })
  return pts.length ? parseSchemeJSON(text, pts) : parseGraderJSON(text)
}

// ===========================================================================
// Public: grade one question (handles MCQ + text/image, both layers, fallbacks)
// Should a human check this AI judgement? Low confidence, partial credit, or
// an offline fallback on a written answer all warrant a teacher's eye.
function reviewFlag(res, question) {
  if (res.source === 'local-fallback') return !res.correct
  if (res.source !== 'ai') return false
  // Rubric-marked extended writing is always worth a teacher's eye.
  if (question?.rubric) return true
  const lowConf = res.confidence !== null && res.confidence < 0.8
  const partial = res.score > 0 && res.score < 1
  return lowConf || partial
}

// ===========================================================================
export async function gradeQuestion(question, studentAnswer, signal) {
  const answered = studentAnswer != null && (
    isImageAnswer(studentAnswer) ? true
    : Array.isArray(studentAnswer) ? studentAnswer.length > 0
    : String(studentAnswer).trim() !== ''
  )

  // ---- multi-select MCQ ("tick N boxes"): deterministic per-tick marking ----
  if (question.type === 'mcq' && question.multi && Array.isArray(question.correctAnswers)) {
    const picked = Array.isArray(studentAnswer) ? studentAnswer : answered ? [studentAnswer] : []
    const hits = picked.filter((p) => question.correctAnswers.includes(p)).length
    const score = question.correctAnswers.length ? hits / question.correctAnswers.length : 0
    return {
      id: question.id,
      answered,
      correct: score === 1 && picked.length === question.correctAnswers.length,
      score,
      source: 'local',
      feedback: !answered
        ? 'No options selected.'
        : score === 1
          ? 'Correct.'
          : `${hits} of ${question.correctAnswers.length} correct — the right options are: ${question.correctAnswers.join(' · ')}`,
      errorStep: null,
      confidence: 1,
      points: null,
      needsReview: false,
    }
  }

  // ---- MCQ: deterministic ----
  if (question.type === 'mcq') {
    const correct = answered && studentAnswer === question.correctAnswer
    return {
      id: question.id,
      answered,
      correct,
      score: correct ? 1 : 0,
      source: 'local',
      feedback: !answered
        ? 'No answer selected.'
        : correct
          ? 'Correct.'
          : `Not quite — the correct option is "${question.correctAnswer}".`,
      errorStep: null,
      confidence: 1,
      points: null,
      needsReview: false,
    }
  }

  if (!answered) {
    return {
      id: question.id,
      answered: false,
      correct: false,
      score: 0,
      source: 'local',
      feedback: 'No answer entered.',
      errorStep: null,
      confidence: 1,
      points: null,
      needsReview: false,
    }
  }

  // ---- Handwritten / drawn / photographed answer: grade with vision ----
  if (isImageAnswer(studentAnswer)) {
    try {
      const ai = await gradeImageWithAI(question, studentAnswer, signal)
      const out = {
        id: question.id,
        answered: true,
        correct: ai.correct || ai.equivalent,
        score: ai.score,
        source: 'ai',
        feedback: ai.feedback || (ai.correct ? 'Correct.' : 'Not quite.'),
        errorStep: ai.errorStep,
        confidence: ai.confidence,
        points: ai.points ?? null,
      }
      return { ...out, needsReview: reviewFlag(out, question) }
    } catch (err) {
      const isUnavailable = err instanceof AIUnavailableError
      return {
        id: question.id,
        answered: true,
        correct: false,
        score: 0,
        source: 'local-fallback',
        feedback: isUnavailable
          ? 'Connect AI to grade handwritten/drawn answers.'
          : `Couldn't read that image clearly. Expected: ${question.correctAnswer}.`,
        errorStep: null,
        confidence: null,
        points: null,
        needsReview: true,
      }
    }
  }

  // ---- TEXT: Layer 1 always, Layer 2 when reachable ----
  // Official "Do NOT accept" list first: an exact match with a rejected answer
  // is deterministic — the mark scheme forbids the mark, whatever the AI thinks.
  const dna = Array.isArray(question.doNotAccept) ? question.doNotAccept.filter(Boolean) : []
  if (!question.rubric && dna.some((d) => canonical(d) === canonical(studentAnswer))) {
    return {
      id: question.id,
      answered: true,
      correct: false,
      score: 0,
      source: 'local',
      feedback: `The mark scheme explicitly does not accept this answer. Target answer: ${question.correctAnswer}.`,
      errorStep: null,
      confidence: 1,
      points: null,
      needsReview: false,
    }
  }

  const local = question.rubric ? { correct: false, matchedBy: null } : checkLocally(studentAnswer, question.acceptedAnswers)

  // If Layer 1 already confirms a match, we can trust it — but still ask AI for
  // a one-line of feedback opportunistically. To keep grading snappy and robust
  // we only call AI when Layer 1 is uncertain (not a clean match).
  if (local.correct) {
    const pts = schemePoints(question)
    return {
      id: question.id,
      answered: true,
      correct: true,
      score: 1,
      source: 'local',
      feedback: 'Correct — equivalent to the expected answer.',
      errorStep: null,
      confidence: 1,
      points: pts.length ? pts.map((p) => ({ ...p, awarded: true, reason: 'Correct final answer' })) : null,
      needsReview: false,
    }
  }

  try {
    const ai = await gradeTextWithAI(question, studentAnswer, local, signal)
    const out = {
      id: question.id,
      answered: true,
      correct: ai.correct || ai.equivalent,
      score: ai.score,
      source: 'ai',
      feedback: ai.feedback || (ai.correct ? 'Correct.' : 'Not quite.'),
      errorStep: ai.errorStep,
      confidence: ai.confidence,
      points: ai.points ?? null,
    }
    return { ...out, needsReview: reviewFlag(out, question) }
  } catch (err) {
    // Fall back to Layer 1 result on any AI/parse failure.
    const isUnavailable = err instanceof AIUnavailableError
    return {
      id: question.id,
      answered: true,
      correct: local.correct,
      score: local.correct ? 1 : 0,
      source: 'local-fallback',
      feedback: local.correct
        ? 'Correct.'
        : isUnavailable
          ? `Marked using offline checking (AI unavailable). Expected: ${question.correctAnswer}.`
          : `Not quite. Expected: ${question.correctAnswer}.`,
      errorStep: null,
      confidence: null,
      points: null,
      needsReview: !local.correct,
    }
  }
}
