// ===========================================================================
// OFFICIAL DIGITIZED EXAMS — answer keys entered MANUALLY from the official
// mark schemes, verbatim, with original numbering and marks. These exams are
// LOCKED: keys cannot be edited from the UI. Totals match the originals:
//   Grade 6 / 7 / 8 placement  — 50 marks each (Reading 25 + Writing 25)
//   IGCSE 0500/11 (May/June 2024) — 80 marks (Q1: 30, Q2: 25, Q3: 25)
//   DP Scholarship 2026        — 55 marks (Paper 1 Writing 30 + Paper 2 Reading 25)
//
// Field meanings (per question / part):
//   correctAnswer   — the Target answer, as the mark scheme words it
//   acceptedAnswers — every variant the scheme accepts for full marks
//   doNotAccept     — answers / additions the scheme explicitly rejects
//   exactWording    — the scheme requires the words as they appear in the text
//   markScheme      — the scheme's own award notes, quoted
//   rubric          — full marking criteria for extended-writing questions
// ===========================================================================

// ---------------------------------------------------------------------------
// Cambridge Lower Secondary writing grid (Stage 6/7/8 placement papers).
// Criteria: Wc 5 + Wv 3 + Ws 7 + Wg 7 + Ww 3 = 25 marks.
// ---------------------------------------------------------------------------
const LOWER_SEC_WRITING_RUBRIC = `MARKING GRID — total 25 marks across five criteria:
• Creation of texts (Wc) — max 5
• Vocabulary and language (Wv) — max 3
• Structure of texts (Ws) — max 7
• Grammar and punctuation (Wg) — max 7
• Word structure / spelling (Ww) — max 3

Notes to markers: begin from the lowest mark in each column and work upward; make a 'best fit' judgement. Award 0 marks where the performance fails to meet the lowest criteria. Award 0 marks for 20 words or fewer. Award a maximum of 7 marks (total) for responses of between 21 and 60 words.

Wc — Creation of texts (max 5):
[4–5] Content is entirely relevant. Ideas are developed so that features of the text type are clearly established and used confidently throughout. Viewpoints are well-presented — detail sustains interest with writer's style / personal response which emphasises particular points. Writing is clearly developed to suit the specified audience and purpose / text type.
[3] Content is relevant and ideas are developed so that features of the text type are clear. Viewpoints are clear and maintained throughout. Writing is developed to suit the specified audience and purpose.
[2] Content is mostly relevant to the task, though there may not be many well-developed ideas. Writing shows purpose. There is a straightforward viewpoint and awareness of the audience.
[1] Some material is included that elaborates on basic information. Some elements of the text type can be seen; a maximum of 1 mark if not the given text type.
[0] No creditable response.

Wv — Vocabulary and language (max 3):
[3] Material is relevant using vocabulary accurately for the purpose / text type. Uses well-developed language to clarify and extend ideas. Creates an effect by using key linguistic and literary techniques.
[2] Vocabulary is relevant and suitable for the purpose / text type. Language and meaning of words/phrases is clear. Clear evidence of appropriate linguistic and literary techniques.
[1] Language is simple and relevant; vocabulary conveys meaning suitable for the purpose / text type. Language and meaning mainly clear, with some errors.
[0] No creditable response.

Ws — Structure of texts (max 7):
[6–7] The response is well-organised using a good range of organisational features accurately. Ideas are developed with chronological or logical links throughout from an introduction to conclusion. Paragraphs are used competently; good cohesion within and between paragraphs. A good range of carefully chosen sentence openings and connectives.
[4–5] Generally well-organised using a range of organisational features accurately. Logical/chronological development though there may be some inconsistencies. Paragraphs help structure the text. A range of sentence openings and connectives used appropriately.
[2–3] Generally organised; attempts some organisational features. Some attempt to sequence relevant ideas logically. Paragraphs / sections are evident, though not always consistently. Movement between paragraphs may be disjointed, with a limited range of openings and connectives.
[1] Some attempt to organise the response; basic sequencing of ideas; sections evident with related points grouped or linked by time sequence.
[0] No creditable response.

Wg — Grammar and punctuation (max 7):
[6–7] Grammatical structures almost always accurate: a wide range of sentence types to support the text type; complex sentences used accurately for clarity and emphasis; consistent register for context, purpose and audience. A good range of punctuation (commas, ellipses, colons, semi-colons, dashes, hyphens) used accurately; layout conventions applied consistently.
[4–5] Grammatical structures mostly accurate: a range of sentence types; some complex sentences for clarity and emphasis; register generally appropriate. A range of punctuation used mostly accurately; layout conventions applied consistently.
[2–3] Grammatical structures generally accurate: some range of sentence types; complex sentences may be attempted; some awareness of register. Some range of punctuation generally accurate; there may be evidence of comma splicing. (If punctuation is totally lacking and other descriptors met, give the lower mark.)
[1] Basic grammatical structures generally correct: subject–verb agreement, mostly consistent tense, simple and some compound sentences accurate. Demarcation of straightforward sentences usually correct; commas used in lists. (Learners should gain marks for good English rather than lose marks for punctuation errors in essentially good English.)
[0] No creditable response.

Ww — Word structure / spelling (max 3):
[3] Spelling is usually correct throughout; there may occasionally be phonetically plausible attempts at complex words. Correct spelling of most polysyllabic words.
[2] Spelling of common and some less-common words, including polysyllabic and compound words, is generally accurate. Plurals and past/present forms generally accurate.
[1] Spelling of high-frequency words is generally correct (their/there, when, were, what, some, etc.).
[0] No creditable response.`

const LOWER_SEC_WRITING_GUIDE =
  'Award a mark out of 25 by summing the five criteria (Wc /5, Wv /3, Ws /7, Wg /7, Ww /3). ' +
  'Award 0 for 20 words or fewer; cap the total at 7 for responses of 21–60 words.'

// ---------------------------------------------------------------------------
// GRADE 6 — Cambridge Lower Secondary Placement, English Paper 1 (50 marks)
// ---------------------------------------------------------------------------
const G6_TEXT_A = `Text A — Hanging on (no threads allowed!)

El Capitan is a vertical rock formation in Yosemite National Park, USA. This monster of exposed granite stretches for about 900 metres from base to summit, providing the ultimate challenge for rock climbers.

On 27 December 2014, after years of preparation, Tommy Caldwell and Kevin Jorgeson set out to climb the Dawn Wall, so called because it is the first part of El Capitan to get sunlight from the east. This climb is considered El Capitan's most treacherous route and one of the hardest climbs in the world. [lines 4–7]

To climb huge rock faces such as El Capitan, mountaineering equipment is usually needed. A climber hammers pegs into small cracks in the rock face. Nylon rungs, like steps on a ladder, are then clipped into place and the climber moves up the rungs far enough to repeat the process. However, free climbers do not use any equipment, using nothing more than hands and feet to progress upwards. Caldwell and Jorgeson joined forces in 2009 to map a free climb route up the Dawn Wall. Free climbing the Dawn Wall had never been done before – it had always been considered impossible. [lines 8–14]

The climb involved slippery footholds, the men relying only on the friction of their rubber-soled shoes against the rocks to prevent them from falling. They were forced to hang on by their fingertips to tiny razor-sharp edges protruding from the smooth rock. One section of the climb, which they referred to as Pitch 15, almost defeated Jorgeson. This is a lengthy, sideways traverse*, which is the most challenging section as there is almost nothing to cling onto. However, Jorgeson was determined not to abandon the venture and Caldwell refused to continue alone. So, they carried on together. On 14 January 2015, after 19 days on the sheer rock face, Caldwell and Jorgeson hauled themselves over the upper lip of the Dawn Wall and into the history books. [lines 15–23]

Glossary — a traverse: a route on the side of a rock or cliff`

const G6_TEXT_B = `Text B

Rock climbing can take you to amazing and unimaginable places. It will inspire you to do things that others may think are impossible to achieve and it will, in all probability, change your whole outlook on life.

The perfect way to begin is by heading out with friends who already know how it's done. But actually, for most people that isn't a possibility. I remember sitting alone in my climbing harness, hanging on a rope about five metres above the ground, thinking, 'Why can't I go up any further?' This was my debut to climbing on natural rock. I hadn't even tried climbing on an indoor wall prior to that trip. It may well be wise for you to do this before venturing outside. Many towns and cities have indoor climbing walls these days, and they're easy to find with a quick search on the internet. Wall climbing is great fun, however good or bad you are at it, but if you do want to go outdoors straightaway there's no reason you shouldn't. But at least get the basics right first. You can do this by: starting on lower-level slopes without a harness, making yourself familiar with the rock face, and getting used to walking in climbing shoes – they can feel quite different from your ordinary trainers. [lines 4–14; the colon is in line 12, the dash in line 13]

New climbers tend to try to move directly upwards, when they should be thinking about moving sideways or even stepping down when necessary. The important thing is to always maintain three points of contact with the rock (for example, two feet and one hand), and when you feel confident enough, try leaning slightly away from it so you have a clear view of where to put your feet next. If you do decide to invest in kit, the essentials are a helmet, harness and rope. If you're intending to explore a new region, a local climbing guide is also a must. They will have details of climbs of all difficulties and will advise on the most appropriate climb for you.`

const GRADE6 = {
  id: 'official-g6',
  builtin: true,
  locked: true,
  official: true,
  title: 'Grade 6 — Lower Secondary Placement Test (English Paper 1)',
  subject: 'English',
  durationMin: 70,
  passMark: 50,
  due: 'Anytime',
  description:
    'Answer all questions. Section A: Reading (25 marks, spend 30 minutes) — read Texts A and B via the "Reading texts" button. Section B: Writing (25 marks, spend 30 minutes). Pay attention to punctuation, spelling and clarity. Total: 50 marks.',
  resources: [
    { title: 'Text A — Hanging on (no threads allowed!)', body: G6_TEXT_A },
    { title: 'Text B — Rock climbing', body: G6_TEXT_B },
  ],
  customQuestions: [
    {
      id: 'g6q1', type: 'text', topic: 'Reading — Text A', marks: 2,
      prompt: 'Give one word and one phrase from the first paragraph (lines 1–3) that tell the reader that climbing El Capitan is not easy.\n\nword: …\nphrase: …',
      correctAnswer: 'word: monster — phrase: (providing the) ultimate challenge',
      acceptedAnswers: ['monster; ultimate challenge', 'monster; providing the ultimate challenge', 'word: monster, phrase: ultimate challenge'],
      doNotAccept: [],
      exactWording: true,
      markScheme: 'Award 1 mark for each of: • word: monster • phrase: (providing the) ultimate challenge',
    },
    {
      id: 'g6q2', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the second paragraph (lines 4–7).',
      parts: [
        { key: 'a', prompt: 'How did the ‘Dawn Wall’ get its name?', marks: 1,
          correctAnswer: 'It is the first place on El Capitan to get sun (from the east) / the sun shines on it at dawn.',
          acceptedAnswers: ['It is the first part of El Capitan to get sunlight from the east', 'the sun shines on it at dawn', 'it gets the first sunlight in the morning'],
          markScheme: 'Award 1 mark for: it is the first place on El Capitan to get sun (from the east) / the sun shines on it at dawn.' },
        { key: 'b', prompt: 'Give one word that means dangerous.', marks: 1,
          correctAnswer: 'treacherous', acceptedAnswers: ['treacherous'], exactWording: true,
          markScheme: 'Award 1 mark for: treacherous' },
      ],
    },
    {
      id: 'g6q3', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the third paragraph (lines 8–14).',
      parts: [
        { key: 'a', prompt: 'Give one word that introduces a contrasting idea.', marks: 1,
          correctAnswer: 'However', acceptedAnswers: ['However'], exactWording: true,
          markScheme: 'Award 1 mark for: However' },
        { key: 'b', prompt: 'Give one phrase that means only.', marks: 1,
          correctAnswer: '(with) nothing more than', acceptedAnswers: ['nothing more than', 'with nothing more than'], exactWording: true,
          markScheme: 'Award 1 mark for: (with) nothing more than' },
        { key: 'c', prompt: 'Give one two-word phrase that tells the reader Caldwell and Jorgeson worked together.', marks: 1,
          correctAnswer: 'joined forces', acceptedAnswers: ['joined forces'], exactWording: true,
          markScheme: 'Award 1 mark for: joined forces' },
        { key: 'd', prompt: 'Give two examples of a passive verb form from the third paragraph. Give one example using a present verb form and one example using a past verb form.\n\npresent passive: …\npast passive: …', marks: 2,
          correctAnswer: 'present passive: is (usually) needed / are (then) clipped — past passive: had always been considered / had (never) been done (before)',
          acceptedAnswers: ['is needed; had always been considered', 'are clipped; had been done', 'is usually needed; had never been done before', 'are then clipped; had always been considered'],
          exactWording: true,
          markScheme: 'Award 1 mark for each of the following up to a maximum of 2 marks: • is (usually) needed / are (then) clipped • had always been considered • had (never) been done (before). One present + one past form required.' },
      ],
    },
    {
      id: 'g6q4', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the fourth paragraph (lines 15–23).',
      parts: [
        { key: 'a', prompt: 'Explain in your own words what makes the Dawn Wall such a difficult climb. Give one quotation from the text to support your answer.\n\nExplanation: …\nQuotation: …', marks: 2,
          correctAnswer: 'Explanation: there is nothing to hang onto / it is a very smooth surface / has sharp pieces of rock sticking out. Quotation: one of — "slippery footholds" / "razor-sharp edges" / "smooth rock" / "forced to hang on by their fingertips" / "there is almost nothing to cling onto"',
          acceptedAnswers: [],
          markScheme: 'Explanation — award 1 mark for the idea that there is nothing to hang onto / it is a very smooth surface / has sharp pieces of rock sticking out. Quotation — award 1 mark for one of: slippery footholds; razor-sharp edges; smooth rock; forced to hang on by their fingertips; there is almost nothing to cling onto.' },
        { key: 'b', prompt: 'After completing the challenge Caldwell and Jorgeson became famous. Give one phrase from the text that tells the reader this.', marks: 1,
          correctAnswer: 'into the history books', acceptedAnswers: ['into the history books'], exactWording: true,
          markScheme: 'Award 1 mark for: into the history books' },
      ],
    },
    {
      id: 'g6q5', type: 'text', topic: 'Reading — Text A', marks: 2,
      prompt: 'Look at the heading. Why do you think this heading is suitable for this text? Give two ideas.',
      correctAnswer: 'Any two of: hanging on is what they are doing; no threads allowed because it is free climbing; the colloquial saying is "hanging by a thread" but these are free climbers so they can\'t use anything to hang by for their climb.',
      acceptedAnswers: [],
      markScheme: 'Award 1 mark for each of the following up to 2 marks: • hanging on is what they are doing • no threads allowed because it is free climbing • the colloquial saying is hanging by a thread but these are free climbers so they can\'t use anything to hang by for their climb.',
    },
    {
      id: 'g6q6', type: 'mcq', multi: true, topic: 'Reading — Text A', marks: 2,
      prompt: 'How is this information text structured? Tick two boxes.',
      options: [
        'The text has numbered points.',
        'The text has an introductory paragraph.',
        'The text is non-chronologically organised.',
        'The text uses one-sentence paragraphs.',
        'The text uses time connectives.',
      ],
      correctAnswers: ['The text has an introductory paragraph.', 'The text is non-chronologically organised.'],
      correctAnswer: 'The text has an introductory paragraph. + The text is non-chronologically organised.',
      markScheme: 'Award 1 mark for each of: • The text has an introductory paragraph. • The text is non-chronologically organised.',
    },
    {
      id: 'g6q7', type: 'mcq', topic: 'Reading — Text B', marks: 1,
      prompt: 'What is the purpose of Text B? Tick one box.',
      options: ['to persuade', 'to recount', 'to argue', 'to advise'],
      correctAnswer: 'to advise',
      markScheme: 'Award 1 mark for: to advise',
    },
    {
      id: 'g6q8', type: 'text', topic: 'Reading — Text B', marks: 1,
      prompt: 'Give one word from the second paragraph (lines 4–14) that introduces a contrasting and surprising idea.',
      correctAnswer: 'Actually', acceptedAnswers: ['Actually'], exactWording: true,
      markScheme: 'Award 1 mark for: Actually',
    },
    {
      id: 'g6q9', type: 'text', topic: 'Reading — Text B',
      prompt: 'Punctuation in Text B.',
      parts: [
        { key: 'a', prompt: 'Look at line 12 in Text B. Why has a colon ( : ) been used? Give one reason.', marks: 1,
          correctAnswer: 'to introduce a list', acceptedAnswers: ['to introduce a list', 'it introduces a list'],
          markScheme: 'Award 1 mark for: to introduce a list' },
        { key: 'b', prompt: 'Why has a dash ( – ) been used in line 13? Give one reason.', marks: 1,
          correctAnswer: 'to give more information', acceptedAnswers: ['to give more information', 'to add extra information'],
          markScheme: 'Award 1 mark for: to give more information' },
      ],
    },
    {
      id: 'g6q10', type: 'text', topic: 'Reading — Text B',
      prompt: 'Using Text B:',
      parts: [
        { key: 'a', prompt: 'Your friend wants to take up rock climbing and has asked you what they should do. Write a list of tips using the information from Text B.', marks: 3,
          correctAnswer: 'Tips from: start with friends who have climbed before; practise first on an indoor climbing wall; start on lower level slopes outside; get used to the rock face; get used to wearing climbing shoes; wear the appropriate kit (harness, shoes, helmet); practise moving sideways or stepping down; maintain three points of contact; try leaning out when more confident; consult a guide for a new area.',
          acceptedAnswers: [],
          markScheme: 'Award 1 mark for each valid tip up to 3 marks. Valid tips: start with friends who have climbed before; practise first on an indoor climbing wall; start on lower-level slopes outside; get used to the rock face; get used to wearing climbing shoes; wear the appropriate kit (harness, shoes, helmet); practise the technique of moving sideways or stepping down; maintain three points of contact; try leaning out (when more confident); consult a guide if going to a new area.' },
        { key: 'b', prompt: 'Write a summary of up to 50 words about what to do before taking up rock climbing seriously. Include four points from your list. Use your own words as far as possible.', marks: 2,
          correctAnswer: 'e.g. Try to go out for your first climb with friends. Practise on an indoor wall to get used to the moves and equipment. Then, start with an easy climb outside. If you are going to a new place, talk to a guide who can tell you where to climb.',
          acceptedAnswers: [],
          markScheme: 'Award 2 marks for a summary that combines the main points into a coherent summary. Award 1 mark for a summary that includes some but not all of the main points. Award 0 marks for a summary made up of facts which are not synthesised. Do not award more than 1 mark where the summary exceeds 50 words. Accept words lifted from the text where they contribute to a cohesive summary.' },
      ],
    },
    {
      id: 'g6q11', type: 'text', topic: 'Writing', marks: 25,
      prompt: 'Section B: Writing (spend 30 minutes)\n\nWrite an account for your friend about a new activity that you have tried.\n\nThink about:\n• the type of activity\n• what you need for the activity\n• persuading your friend why it is a good activity\n• any helpful tips.',
      correctAnswer: '(Extended writing — marked against the Cambridge writing grid, 25 marks)',
      acceptedAnswers: [],
      rubric: LOWER_SEC_WRITING_RUBRIC,
      markScheme: LOWER_SEC_WRITING_GUIDE,
    },
  ],
}

// ---------------------------------------------------------------------------
// GRADE 7 — Cambridge Lower Secondary Placement, English Paper 1 (50 marks)
// ---------------------------------------------------------------------------
const G7_TEXT_A = `Text A — The world's first 'underground cinema'

In September 1940, four intrepid boys and their dog set out on an escapade near the town of Montignac in France. The boys had always been intrigued by local folklore about a secret tunnel running under the Vézère River, which would lead to hidden treasure buried deep in the woods. [lines 1–3]

As they walked through the forest, their dog, Robot, ran ahead towards a deep depression in the ground, at the bottom of which was a small opening. When the boys saw this, they were convinced that the hole was related to the legend. They removed stones from around the edges with their penknives, then slid cautiously into a narrow, almost vertical shaft which was home to a multitude of bats. The passage took the youngsters fifteen metres down to a dark, underground chamber littered with stalagmites.

'The descent was terrifying,' recalled Jacques Marsal, who was just fourteen at the time, the youngest of the boys. [line 10]

Once inside the chamber, they used an oil lantern to look around them. To their surprise, the walls and ceiling of the cave were covered with spectacular paintings. Marsal described them as 'a procession of animals, larger than life, that seemed to be moving'. The images were brilliantly multicoloured in reds, blacks, browns and ochres. Mesmerized by their discovery, they ventured further into the cave. By then, the lantern light was fading and the boys realised they needed to return quickly to the surface. [lines 12–17]

Determined to keep their discovery to themselves, the boys swore an oath of secrecy. They met up the following morning. This time they used a rope, and one by one, they slid into the darkness, plummeting to the lowest level of the cave. [lines 18–20]

By the third day, they could keep their secret no longer. Each of them took five friends to see the cave, charging a mere forty-cent admission fee. Marsal defined this as 'the first commercial exploitation of the cave'. Once word was out, the news spread like wildfire [line 23], and soon the entire village was lining up to peer at the astonishing pre-historic paintings of our Cro-Magnon ancestors. To accommodate the crowds and to make access easier, the boys removed even more stones.

The cave opened its doors officially in 1948. Almost immediately, thousands of tourists flocked [line 27] to visit what is now known as the world-famous Lascaux Cave.`

const G7_TEXT_B = `Text B — Blind as a bat

We all know bats live in caves. However, for a number of reasons, bats sometimes get into houses. If this happens to you, don't panic! There are several ways of removing them, starting with the simplest of all, which is opening all the windows and doors. Bats use echolocation or sound waves to find their way around and identify where objects are. So a bat trapped indoors may realise that a window or door is open, and simply fly out. You could try catching it with a butterfly net, although this is pretty hard, especially if the bat is flying around. You might want to wait for it to land, then net it. [lines 1–7]

Bats have a difficult time taking off from the ground, so use this to your advantage. If you can gently knock the bat to the ground with a towel, it will be slower moving, and therefore easier to remove.

A container such as a jar, bowl or bucket can be useful. Wait for the bat to land, then carefully place the container over the bat. Slide a piece of paper under the container, and hey presto, you've got the bat trapped! A good thing about doing it this way is that you can easily take the bat to wherever you decide to release it. [lines 11–14]

Some people try to drape a blanket over the bat. If you do this, be careful. Remember, bats have very fragile bones in their wings, so you don't want to cause any injury. They are a protected species, after all. It may even be a good idea to wear thick gloves.

If all else fails, and you can't deal with it yourself, the best idea is to call in an expert to do the job for you.`

const GRADE7 = {
  id: 'official-g7',
  builtin: true,
  locked: true,
  official: true,
  title: 'Grade 7 — Lower Secondary Placement Test (English Paper 1)',
  subject: 'English',
  durationMin: 70,
  passMark: 50,
  due: 'Anytime',
  description:
    'Answer all questions. Section A: Reading (25 marks, spend 30 minutes) — read Texts A and B via the "Reading texts" button. Section B: Writing (25 marks, spend 30 minutes). Total: 50 marks.',
  resources: [
    { title: "Text A — The world's first 'underground cinema'", body: G7_TEXT_A },
    { title: 'Text B — Blind as a bat', body: G7_TEXT_B },
  ],
  customQuestions: [
    { id: 'g7q1', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Look at the first paragraph (lines 1–3). Give one word that means ‘fascinated’.',
      correctAnswer: 'intrigued', acceptedAnswers: ['intrigued'], exactWording: true,
      markScheme: 'Award 1 mark for: intrigued' },
    { id: 'g7q2', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Why do you think the boys moved carefully down the hole?',
      correctAnswer: 'They did not know what to expect. / The shaft was almost vertical. / There were many bats.',
      acceptedAnswers: ['they did not know what to expect', 'the shaft was almost vertical', 'there were many bats'],
      markScheme: 'Award 1 mark for: they did not know what to expect / the shaft was almost vertical / there were many bats.' },
    { id: 'g7q3', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Look at line 10. Why does the writer begin a new paragraph?',
      correctAnswer: 'To introduce direct speech / a quotation / to shift focus from setting the scene to introducing a person.',
      acceptedAnswers: ['to introduce direct speech', 'to introduce a quotation', 'to shift focus from setting the scene to introducing a person'],
      markScheme: 'Award 1 mark for: to introduce direct speech / a quotation / to shift focus from setting the scene to introducing a person' },
    { id: 'g7q4', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Why does the writer begin a sentence with To their surprise (lines 12–13)?',
      correctAnswer: 'The writer wants to emphasise the boys’ surprise (rather than the spectacular paintings) by putting this phrase at the beginning of the sentence.',
      acceptedAnswers: ['to emphasise the boys’ surprise', 'to emphasise their surprise by putting the phrase first'],
      markScheme: 'Award 1 mark for the idea that the writer wants to emphasise the boys’ surprise (rather than the spectacular paintings) by putting this phrase at the beginning of the sentence.' },
    { id: 'g7q5', type: 'mcq', topic: 'Reading — Text A', marks: 1,
      prompt: 'What does mesmerised (line 15) mean? Tick one box.',
      options: ['energised', 'excited', 'remembered', 'captivated'],
      correctAnswer: 'captivated',
      markScheme: 'Award 1 mark for: captivated' },
    { id: 'g7q6', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Look at lines 18–20. Give one word which means ‘promise’.',
      correctAnswer: 'oath', acceptedAnswers: ['oath'], exactWording: true,
      markScheme: 'Award 1 mark for: oath' },
    { id: 'g7q7', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Why do you think Marsal says this is the first commercial exploitation of the cave?',
      correctAnswer: 'It was the first time that anyone had charged (money) to visit the cave. / Later the caves were opened to thousands of tourists — friends paying money was the beginning of this venture.',
      acceptedAnswers: ['it was the first time anyone had charged money to visit the cave'],
      markScheme: 'Award 1 mark for an answer that expresses: it was the first time that anyone had charged (money) to visit the cave; or later the caves were opened to thousands of tourists — friends paying money was the beginning of this venture.' },
    { id: 'g7q8', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at this phrase: the news spread like wildfire (line 23).',
      parts: [
        { key: 'a', prompt: 'What literary technique is used in the phrase above?', marks: 1,
          correctAnswer: 'simile', acceptedAnswers: ['simile', 'a simile'],
          markScheme: 'Award 1 mark for: simile' },
        { key: 'b', prompt: 'Why is this an appropriate description of the way the news of the discovery travelled?', marks: 1,
          correctAnswer: 'The news travelled very fast / in an uncontrolled way.',
          acceptedAnswers: ['the news travelled very fast', 'it spread in an uncontrolled way'],
          markScheme: 'Award 1 mark for: the news travelled very fast / in an uncontrolled way' },
      ] },
    { id: 'g7q9', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Why is the writer’s use of flocked appropriate in line 27?',
      correctAnswer: 'Flocked is used metaphorically: the tourists gather in large numbers / the tourists are like flocks of sheep wanting to visit the caves in their hundreds or thousands.',
      acceptedAnswers: ['the tourists gather in large numbers', 'the tourists are like flocks of sheep visiting in huge numbers'],
      markScheme: 'Award 1 mark for an answer that recognises that flocked is being used metaphorically, e.g. the tourists gather in large numbers / the tourists are like flocks of sheep wanting to visit the caves in their hundreds / thousands.' },
    { id: 'g7q10', type: 'text', topic: 'Reading — Text A', marks: 2,
      prompt: 'Give two features of a newspaper report used in Text A.',
      correctAnswer: 'Any two of: written in the third person; uses facts; dates are organised chronologically; written in the past tense; uses real place-names / people’s names; uses eyewitness accounts; uses direct speech; has a headline.',
      acceptedAnswers: [],
      markScheme: 'Award 1 mark for each of the following, up to a maximum of 2 marks: written in the third person; uses facts; dates are organised chronologically; written in the past tense; uses real place-names / people’s names; uses eyewitness accounts; uses direct speech; has a headline.' },
    { id: 'g7q11', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the title.',
      parts: [
        { key: 'a', prompt: 'Why has the writer used inverted commas ( ‘ ’ )?', marks: 1,
          correctAnswer: 'The writer is using the phrase figuratively not literally / it is not really a cinema.',
          acceptedAnswers: ['the phrase is used figuratively not literally', 'it is not really a cinema'],
          markScheme: 'Award 1 mark for: the writer is using the phrase figuratively not literally / it is not really a cinema' },
        { key: 'b', prompt: 'Explain why you think it is appropriate to use the word cinema in the title. Give one quotation from the text to support your answer.\n\nExplanation: …\nQuotation: …', marks: 2,
          correctAnswer: 'Explanation: the paintings looked as if they were in a film. Quotation: one of — ‘seemed to be moving’ / ‘spectacular’ / ‘multicoloured’ / ‘larger than life’.',
          acceptedAnswers: [],
          markScheme: 'Award 1 mark for the explanation (the paintings looked as if they were in a film) and 1 mark for an appropriate quotation: ‘seemed to be moving’ / ‘spectacular’ / ‘multicoloured’ / ‘larger than life’. Maximum 2 marks.' },
      ] },
    { id: 'g7q12', type: 'mcq', topic: 'Reading — Text B', marks: 1,
      prompt: 'What is the purpose of Text B? Tick one box.',
      options: ['to instruct', 'to discuss', 'to narrate', 'to persuade'],
      correctAnswer: 'to instruct',
      markScheme: 'Award 1 mark for: to instruct' },
    { id: 'g7q13', type: 'text', topic: 'Reading — Text B', marks: 2,
      prompt: 'Look at the first paragraph (lines 1–7). Give two ways in which the writer engages the reader.',
      correctAnswer: 'Any two of: personal pronouns (you/we); directly addressing the reader; use of exclamation mark; use of imperative; short opening sentence.',
      acceptedAnswers: [],
      markScheme: 'Award 1 mark for any of the following, up to a maximum of two marks: personal pronouns you/we; directly addressing the reader; use of exclamation mark; use of imperative; short opening sentence.' },
    { id: 'g7q14', type: 'text', topic: 'Reading — Text B', marks: 1,
      prompt: 'Look at the last sentence of the first paragraph (lines 6–7). Give one word which contributes to the idea of sequencing information.',
      correctAnswer: 'then', acceptedAnswers: ['then'], exactWording: true,
      markScheme: 'Award 1 mark for: then' },
    { id: 'g7q15', type: 'text', topic: 'Reading — Text B', marks: 1,
      prompt: 'Look at the third paragraph (lines 11–14). Give one phrase that tells the reader that something has been successfully completed.',
      correctAnswer: 'hey presto', acceptedAnswers: ['hey presto'], exactWording: true,
      markScheme: 'Award 1 mark for: hey presto' },
    { id: 'g7q16', type: 'text', topic: 'Reading — Text B',
      prompt: 'Using Text B:',
      parts: [
        { key: 'a', prompt: 'Imagine a friend has a bat trapped in their house. List the ways in which the bat could be removed, using at least five suggestions from Text B.', marks: 3,
          correctAnswer: 'Suggestions: open windows & doors; catch with a butterfly net; wait for the bat to land; trap it with a container; use a towel to knock the bat to the ground; drape a blanket over the bat; call an expert.',
          acceptedAnswers: [],
          markScheme: 'Award 3 marks for 5–6 suggestions; 2 marks for 3–4; 1 mark for 1–2. Valid suggestions: open windows & doors; catch with a butterfly net; wait for the bat to land; trap it with a container; use a towel to knock the bat to the ground; drape a blanket over the bat; call an expert.' },
        { key: 'b', prompt: 'Using your list, write a summary to describe ways to remove a bat from the house. Use up to 50 words.', marks: 2,
          correctAnswer: 'e.g. First, you should open all windows and doors. If the bat does not fly out, wait for it to land. You could trap it in a container or cover it with a blanket. You could also try to catch it with a net. If all else fails, phone an expert.',
          acceptedAnswers: [],
          markScheme: 'Award 2 marks for a coherent summary combining the main points; 1 mark for a summary with some but not all main points; 0 marks for unsynthesised facts. Do not award more than 1 mark if the summary exceeds 50 words.' },
      ] },
    { id: 'g7q17', type: 'text', topic: 'Writing', marks: 25,
      prompt: 'Section B: Writing (spend 30 minutes)\n\nImagine a situation where something unusual happens that means you need to take action, for example an injury or extreme weather.\n\nTell your reader what to do in this situation.\n\nConsider the following:\n• the type of situation\n• your audience\n• what actions need to be taken and why.',
      correctAnswer: '(Extended writing — marked against the Cambridge writing grid, 25 marks)',
      acceptedAnswers: [],
      rubric: LOWER_SEC_WRITING_RUBRIC,
      markScheme: LOWER_SEC_WRITING_GUIDE },
  ],
}

// ---------------------------------------------------------------------------
// GRADE 8 — Cambridge Lower Secondary Placement, English Paper 1 (50 marks)
// ---------------------------------------------------------------------------
const G8_TEXT_A = `Text A — Honey for money

Honey, golden and sweet, has always been held in the highest regard. Almost every society on earth has traditionally known and used it. One example of this is in the prehistoric cave paintings near Valencia, in Spain, dating back 15,000 years which depict men gathering honey for food. [lines 1–4]

Where honey comes from
Flowers need bees to visit them so that plants will be pollinated. To attract the bees, flowers supply nectar, which is a solution of sugars that bees collect, and then concentrate into honey. The aroma, taste and colour of honey are determined by the plants from which the bees have gathered nectar. Sunflowers, for example, give a golden-yellow honey; clover gives a sweet, white honey; agave species give honey a bitter taste that is popular in some societies. Dark honey usually has a strong flavour and often has a high mineral content; pale honey has a more delicate flavour. [lines 5–11]

How honey is made
Honey contains a wide range of sugars. It also contains small amounts of other substances such as minerals, vitamins, proteins and amino acids. The temperature in a bees' nest, where honey is stored, is usually about 35°C. This temperature, and the ventilation produced by bees fanning their wings, cause water to evaporate from the honey. When the water content is reduced to about 20 per cent, the honey is ripe. Then, the bees seal the cell with a wax cap, known as propolis, so the honey will not ferment. In this way, the bees prepare for themselves a concentrated food source. This nourishment sustains them through periods when there are no flowers. [lines 12–19]

When honey is harvested
Honey inside the sealed cell is regarded by beekeepers as ready for harvest. Honey at this stage is pure and perfect: whether it is in a wild nest, a homemade hive or the most expensive factory-made hive. The subsequent harvesting and processing of honey determine whether this quality is retained. If the beekeepers are working far away from roads and industry, they can command a premium price for the honey because it can be certified as organic.

The financial value of honey
Beekeeping has skyrocketed in popularity and profitability in recent years for both hobbyists and professionals. While honey is the obvious source of income for beekeepers, there are many other streams of revenue connected to beekeeping: selling the beeswax to use in products such as candles and lip balms; selling the pollen granules as a superfood; selling propolis to use in commercial products such as chewing gum. [lines 25–29]`

const G8_TEXT_B = `Text B — My life with bees

When we decided to get honeybees, I jumped right in with both feet. I ordered the bees. I cut, ground and filed an old lawnmower blade into a hooked hive tool. I scavenged the local landfill for cans to build a homemade smoker and built two complete hives plus most of the parts for the other three, minus the frames. You have to be really organised and hardworking.

Bear in mind that everything didn't come out perfectly. My boxes were a little too narrow and the bees attached some extra comb to the sides. The spring I used for the smoker bellows was a little weak, so it didn't puff out clouds of smoke like the fancy store-bought model. That didn't matter. What mattered was that I made them with my own hands, and they worked. At the end of the season I extracted 200 kilos of honey from those five hives! I will never forget it. [line 9 ends with the exclamation mark]

Why should you build your own beekeeping equipment? The sheer pleasure of doing it is reason enough. Continuing the tradition of people working with their hands and solving their own problems is another good one. By the time you are finished, you will have a better understanding of the parts that make up the construction of the hive, how they are constructed, and how they all work together as a unit. You can find and use sources of scrap wood that will save you money and keep waste out of the landfill. I guess the harder question to answer would be: Why not?`

const GRADE8 = {
  id: 'official-g8',
  builtin: true,
  locked: true,
  official: true,
  title: 'Grade 8 — Lower Secondary Placement Test (English Paper 1)',
  subject: 'English',
  durationMin: 70,
  passMark: 50,
  due: 'Anytime',
  description:
    'Answer all questions. Section A: Reading (25 marks, spend 30 minutes) — read Texts A and B via the "Reading texts" button. Section B: Writing (25 marks, spend 30 minutes). Total: 50 marks.',
  resources: [
    { title: 'Text A — Honey for money', body: G8_TEXT_A },
    { title: 'Text B — My life with bees', body: G8_TEXT_B },
  ],
  customQuestions: [
    { id: 'g8q1', type: 'mcq', topic: 'Reading — Text A', marks: 1,
      prompt: 'What literary technique is the title an example of? Tick one box.',
      options: ['onomatopoeia', 'rhyme', 'alliteration', 'personification'],
      correctAnswer: 'rhyme',
      markScheme: 'Award 1 mark for: rhyme' },
    { id: 'g8q2', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Give one word from the first paragraph (lines 1–4) that means ‘show’.',
      correctAnswer: 'depict', acceptedAnswers: ['depict'], exactWording: true,
      markScheme: 'Award 1 mark for: depict' },
    { id: 'g8q3', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the second paragraph (lines 5–11).',
      parts: [
        { key: 'a', prompt: 'In the second sentence, the words To attract the bees... link the first and second sentences. What kind of connective is this? (a comparison / an example / an addition / an explanation)', marks: 1,
          correctAnswer: 'an explanation', acceptedAnswers: ['an explanation', 'explanation'],
          markScheme: 'Award 1 mark for: an explanation' },
        { key: 'b', prompt: 'Why does the writer use semicolons ( ; )? (to introduce a list / to separate items on a list / to show emphasis / to connect separate ideas)', marks: 1,
          correctAnswer: 'to separate items on a list', acceptedAnswers: ['to separate items on a list'],
          markScheme: 'Award 1 mark for: to separate items on a list' },
      ] },
    { id: 'g8q4', type: 'text', topic: 'Reading — Text A',
      prompt: 'Look at the third paragraph (lines 12–19).',
      parts: [
        { key: 'a', prompt: 'Give one example of scientific language.', marks: 1,
          correctAnswer: 'One of: minerals / proteins / amino acids / temperature / evaporate / cell / propolis / ferment',
          acceptedAnswers: ['minerals', 'proteins', 'amino acids', 'temperature', 'evaporate', 'cell', 'propolis', 'ferment'],
          exactWording: true,
          markScheme: 'Award 1 mark for one of: minerals; proteins; amino acids; temperature; evaporate; cell; propolis; ferment' },
        { key: 'b', prompt: 'Give one example of a passive verb form.', marks: 1,
          correctAnswer: 'is stored / is reduced',
          acceptedAnswers: ['is stored', 'is reduced'], exactWording: true,
          markScheme: 'Award 1 mark for: is stored / is reduced' },
        { key: 'c', prompt: 'Give one word that means ‘food’.', marks: 1,
          correctAnswer: 'nourishment', acceptedAnswers: ['nourishment'], exactWording: true,
          markScheme: 'Award 1 mark for: nourishment' },
      ] },
    { id: 'g8q5', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'What idea links the end of the third and the beginning of the fourth paragraph?',
      correctAnswer: 'the sealed cell or propolis',
      acceptedAnswers: ['the sealed cell', 'propolis', 'the sealed cell or propolis'],
      markScheme: 'Award 1 mark for: the sealed cell or propolis' },
    { id: 'g8q6', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Why do you think beekeepers want to produce organic honey?',
      correctAnswer: 'They can earn more money.',
      acceptedAnswers: ['they can earn more money', 'it commands a premium price'],
      markScheme: 'Award 1 mark for: they can earn more money' },
    { id: 'g8q7', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Give one word that means ‘increased’ (lines 25–29).',
      correctAnswer: 'skyrocketed', acceptedAnswers: ['skyrocketed'], exactWording: true,
      markScheme: 'Award 1 mark for: skyrocketed' },
    { id: 'g8q8', type: 'text', topic: 'Reading — Text A', marks: 1,
      prompt: 'Beekeepers sell honey. What other ways can they earn money from keeping bees? Give one way.',
      correctAnswer: 'selling beeswax / selling pollen / selling propolis',
      acceptedAnswers: ['selling beeswax', 'selling pollen', 'selling propolis', 'selling the beeswax', 'selling the pollen granules'],
      markScheme: 'Award 1 mark for: selling beeswax / selling pollen / selling propolis' },
    { id: 'g8q9', type: 'text', topic: 'Reading — Text A', marks: 2,
      prompt: 'Give two structural features of an information text that can be found in Text A.',
      correctAnswer: 'Any two of: the text has an introductory paragraph; the writer uses subheadings; ideas are organised into separate paragraphs; it is written in the third person; it uses topic sentences; it is written in a formal style.',
      acceptedAnswers: [],
      markScheme: 'Award 1 mark for each of the following up to a maximum of 2 marks: the text has an introductory paragraph; the writer uses subheadings; has organised ideas into separate paragraphs; it is written in the third person; it uses topic sentences; it is written in a formal style.' },
    { id: 'g8q10', type: 'text', topic: 'Reading — Text B', marks: 1,
      prompt: 'What is the viewpoint in Text B?',
      correctAnswer: 'first person',
      acceptedAnswers: ['first person', 'the first person', '1st person'],
      markScheme: 'Award 1 mark for: first person' },
    { id: 'g8q11', type: 'mcq', topic: 'Reading — Text B', marks: 1,
      prompt: 'How do you think the writer feels about keeping bees? Tick one box.',
      options: ['clumsy', 'enthusiastic', 'nervous', 'overwhelmed'],
      correctAnswer: 'enthusiastic',
      markScheme: 'Award 1 mark for: enthusiastic' },
    { id: 'g8q12', type: 'text', topic: 'Reading — Text B', marks: 2,
      prompt: 'Do you think that making the hives perfect is important to the writer? Give two reasons.',
      correctAnswer: 'No. Any two of: what mattered was the fact that he made them by himself; he did not mind that things were not perfect; the hives still worked; he produced honey all the same.',
      acceptedAnswers: [],
      markScheme: 'Award up to 2 marks for: No — what mattered was the fact that he made them by himself; he did not mind that things were not perfect; the hives still worked; he produced honey all the same.' },
    { id: 'g8q13', type: 'text', topic: 'Reading — Text B', marks: 1,
      prompt: 'Why does the writer use an exclamation mark ( ! ) in line 9?',
      correctAnswer: 'to show surprise / pride / amazement',
      acceptedAnswers: ['to show surprise', 'to show pride', 'to show amazement'],
      markScheme: 'Award 1 mark for: to show surprise / pride / amazement' },
    { id: 'g8q14', type: 'text', topic: 'Reading — Text B', marks: 2,
      prompt: 'Give two structural features of a persuasive text that can be found in Text B.',
      correctAnswer: 'Any two of: rhetorical questions; opinions; personal anecdotes; personal pronouns.',
      acceptedAnswers: [],
      markScheme: 'Award 1 mark for each of the following up to a maximum of 2 marks: rhetorical questions; opinions; personal anecdotes; personal pronouns.' },
    { id: 'g8q15', type: 'text', topic: 'Reading — Text B',
      prompt: 'Your friend wants to start keeping bees.',
      parts: [
        { key: 'a', prompt: 'Write a list of the advantages and disadvantages of making your own beekeeping equipment. (Example given: Satisfaction of doing it yourself.)', marks: 3,
          correctAnswer: 'Advantages: better understanding of the parts; helps to recycle materials; cheaper (can use scrap materials); continuing a tradition of working with your hands. Disadvantages: you have to be organised; it is hard work; it might not be perfect / boxes the wrong size; the smoker spring may be too weak.',
          acceptedAnswers: [],
          markScheme: 'Award 3 marks for 7–8 correct points; 2 marks for 5–6; 1 mark for 3–4; 0 marks for 0–2. Advantages: gives a better understanding of the parts; helps to recycle materials; cheaper (scrap materials); continuing a tradition of people working with their hands. Disadvantages: you have to be organised; it is hard work; it might not be perfect / boxes the wrong size; the spring for the smoker bellows may be too weak.' },
        { key: 'b', prompt: 'Summarise the advantages and disadvantages of making beekeeping equipment for your friend. Use up to 40 words.', marks: 2,
          correctAnswer: 'e.g. Making your own equipment is cheaper and more rewarding than buying from stores, even though it is harder work and the hives may not be perfect.',
          acceptedAnswers: [],
          markScheme: 'Award 2 marks for a coherent summary combining the main points; 1 mark for a partial summary; 0 for unsynthesised facts. Keep within 40 words.' },
      ] },
    { id: 'g8q16', type: 'text', topic: 'Writing', marks: 25,
      prompt: 'Section B: Writing (spend 30 minutes)\n\nImagine you have recently taken up an unusual hobby. Write an article for your school magazine to persuade others to do the same.\n\nYou should consider:\n• the language you will use to persuade your reader\n• the presentation of your ideas.',
      correctAnswer: '(Extended writing — marked against the Cambridge writing grid, 25 marks)',
      acceptedAnswers: [],
      rubric: LOWER_SEC_WRITING_RUBRIC,
      markScheme: LOWER_SEC_WRITING_GUIDE },
  ],
}

export { GRADE6, GRADE7, GRADE8 }
