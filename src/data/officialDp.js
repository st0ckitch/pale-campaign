// ===========================================================================
// DP SCHOLARSHIP TEST 2026 (updated version) — IB English B Higher Level.
// Paper 1 Writing (1h, 30 marks: Criterion A 12 + B 12 + C 6) +
// Paper 2 Reading comprehension (30 min, 25 marks, Q1–25).
// Reading keys digitized from the official IB markscheme's three columns:
// Target answer / Accept / Do not accept — embedded verbatim per question.
// IB marking rules: do not award the mark if the answer is incomplete, or if
// there is additional information that is irrelevant or shifts the focus.
// Where "exact wording only" applies, paraphrases are NOT accepted.
// ===========================================================================

const DP_TEXT_A = `Text A — No exams, no uniform and no football team: Inside the best school in the world

1  Welcome to High Tech High, where classes are just as likely to be making skateboards as studying maths, yet 95% go on to university.

2  A group of casually dressed teenagers are chattering about their upcoming lessons. The walls around them are hung with artwork. Subject boundaries are fluid. Maths and physics are taught as one. English and history share time. An art and physics scheme resulted in a school full of life-size wooden staircases which led nowhere.

3  High Tech High has achieved fame thanks to a documentary called Most Likely To Succeed, which showed the life of the school and has been screened around the world.

4  At this school, written exams have been replaced by projects that are displayed to an audience of parents, alumni and locals. The teens don't carry satchels of books and the corridors are locker-free. But everywhere there's an air of purpose and good fortune.

5  This is a school that gets results for its pupils. Pupils are not elite: 15% have special educational needs, 50% are low-income and 44% of the graduates are the first in their family to go on to higher education.

6  High Tech High was envisioned by Larry Rosenstock, who rethought schooling for the 21st century. He looked at all the elements of a child's education and he posed the question: How can a system of education that was set up to produce workers for the factories of the 19th and 20th century be relevant to young people today?

7  In previous generations, workers sat in rows in offices or stood in line by conveyor belts*. They needed to learn discipline, patience and an understanding of hierarchy. In the 21st century, employment already looks quite different. With less job security and a fast-changing job market, workers need to learn flexibility, resilience and teamwork. In addition to academic skills, there will also be more focus on technology, politics and language.

8  The school teaches children aged 14–18. The youngest and most senior years share the ground floor, with the elders acting as positive role models for the newbies.

9  The school's approach to teaching and learning reflects Rosenstock's approach. He discovered that if children made things as they learnt, their comprehension of the topic was improved. Deeper learning is based on encouraging critical thinking, learning to collaborate, and effective presentation skills.

* conveyor belts: a continuously moving strip of rubber or metal which is used in factories for moving objects along`

const DP_TEXT_B = `Text B — An Extract from Boyhood: Scenes from provincial life (J. M. Coetzee)

He is healthy, full of life and energy, yet seems always to have a cold. In the mornings he wakes up tight-throated, red-eyed, sneezing uncontrollably, his body-temperature soaring and plunging. "I'm sick," he croaks to his mother. She rests the back of her hand against his forehead. [lines 1–5]

There is one more difficult moment to get through, the moment when his father says, "Where's John?" and mother says, "He's sick," and his father snorts and says, "Pretending again." Through this he lies as quiet as he can, till his father and his brother are gone and he can at last settle down to a day of reading. [lines 6–11]

He reads at great speed and with total absorption. During his sick spells his mother has to visit the library twice a week to take out books for him: two on her cards, another two on his own. He avoids the library himself in case the librarian asks questions when he brings his books to be stamped. [lines 12–16]

He knows that if he wants to be a great man, he ought to be reading serious books. He ought to be like Abraham Lincoln or James Watt, studying by candlelight while everyone else is sleeping, teaching himself Latin and Greek and astronomy. He has not abandoned the idea of being a great man; he promises himself he will soon begin serious reading; but for the present all he wants to read are stories. [lines 17–21]

If his father likes Shakespeare, then Shakespeare must be bad, he decides. Nevertheless, he begins to read Shakespeare, in the yellowing edition with the tattered edges that his father inherited, trying to discover why people say Shakespeare is great. Besides Shakespeare, his father owns the poems of Keats. His mother owns the poems of Rupert Brooke. These poetry books have pride of place on the mantelshelf in the living-room. [lines 22–26]

One day his father comes to his room with the Wordsworth book. "You should read these," he says, and points out poems he has ticked in pencil. A few days later he comes back, wanting to discuss the poems. "The sounding cataract haunted me like a passion," his father quotes. He refuses to meet his father's eye, to play the game. It is not long before his father gives up. [lines 27–30]

He is not sorry about his churlishness. He cannot see how poetry fits into his father's life; he suspects it is just pretence. When his mother says that in order to escape the mockery of her sisters she had to take her book and creep away in the loft, he believes her. But he cannot imagine his father, as a boy, reading poetry, who nowadays reads nothing but the newspaper.

He watches his father reading the newspaper. He reads: flipping through the pages, cracking and slapping the pages as he turns them. When he is done with reading he folds it into a narrow panel and does the crossword puzzle.`

const DP_WRITING_RUBRIC = `IB ENGLISH B HL PAPER 1 — ASSESSMENT CRITERIA (total 30 marks)

CRITERION A: LANGUAGE (max 12) — How successfully does the candidate command written language?
[10–12] Command of the language is mostly accurate and very effective. Vocabulary is appropriate, nuanced and varied in a manner that enhances the message, including the purposeful use of idiomatic expressions. A variety of basic and more complex grammatical structures is used selectively to enhance communication. Language is mostly accurate; minor errors in more complex structures do not interfere with communication.
[7–9] Command of the language is effective and mostly accurate. Vocabulary is appropriate and varied, including idiomatic expressions. A variety of basic and more complex structures is used effectively. Mostly accurate; occasional errors do not interfere with communication.
[4–6] Command of the language is partially effective. Vocabulary is generally appropriate and varied. A variety of basic and some more complex structures; mostly accurate for basic structures, but errors in complex structures at times interfere with communication.
[1–3] Command of the language is limited. Vocabulary is sometimes appropriate. Some basic structures, with attempts at complex ones. Errors in both basic and complex structures interfere with communication.
[0] Does not reach a standard described above.

CRITERION B: MESSAGE (max 12) — To what extent does the candidate fulfil the task?
[10–12] The task is fulfilled effectively; the link between response and task is precise and consistently evident. Ideas are relevant, fully developed with details and relevant examples; focus maintained throughout. Ideas clearly presented, logically and coherently structured; cohesive devices deliver the message with clarity and ease.
[7–9] The task is fulfilled; the reader has a good understanding of the message. Most ideas relevant; developed well with some detail and examples; all aspects covered despite losing focus at times. Clearly presented, logically structured; a range of cohesive devices with little or no ambiguity.
[4–6] The task is generally fulfilled; general understanding not impeded despite some ambiguity. Some ideas relevant; outlined but not fully developed; covers some aspects or all superficially. Generally logical organisation; some cohesive devices used appropriately, with occasional confusion.
[1–3] The task is partially fulfilled; the reader has difficulty understanding the message. Few relevant ideas; stated without development; much unrelated information. Ideas not clearly presented or logically structured; inadequate cohesion.
[0] Does not reach a standard described above.
(Note: neither factual accuracy nor the validity of opinions is assessed.)

CRITERION C: CONCEPTUAL UNDERSTANDING (max 6)
[5–6] Conceptual understanding fully demonstrated. Choice of text type appropriate to context, purpose and audience. Register and tone appropriate. The response fully incorporates the conventions of the chosen text type.
[3–4] Mostly demonstrated. Text type generally appropriate; register and tone occasionally appropriate but fluctuate; some conventions incorporated.
[1–2] Limited. Text type generally inappropriate; register and tone inappropriate; limited recognisable conventions.
[0] Does not reach a standard described above.
(Balance all three elements of Criterion C — choice of text type, tone/register, conventions — for the final mark.)`

// IB strict marking rules, attached to every Paper 2 objective question.
const IB_RULE =
  'IB rule: do not award the mark if the answer is incomplete, or if there is additional ' +
  'information that is irrelevant or shifts the focus of the answer. Spelling/grammar mistakes ' +
  'are accepted provided they do not change the meaning.'

const dpR = (n, fields) => ({
  id: `dpr${n}`, number: String(n), type: fields.options ? 'mcq' : 'text',
  topic: fields.topic, marks: fields.marks ?? 1, ...fields,
})

export const DP2026 = {
  id: 'official-dp2026',
  builtin: true,
  locked: true,
  official: true,
  title: 'DP Scholarship Test 2026 — English B HL (Writing + Reading)',
  subject: 'English',
  durationMin: 90,
  passMark: 50,
  due: 'Anytime',
  paper: { course: 'IB English B', level: 'Higher Level', paper: 'Paper 1 (Writing) + Paper 2 (Reading comprehension)', calculator: false },
  description:
    'Two papers, 1 hour 30 minutes in total. PAPER 1 — Writing (1 hour, 30 marks): complete ONE task from the three options, 400–450 words, using an appropriate text type. PAPER 2 — Reading comprehension (30 minutes, 25 marks): answer all questions; each question is worth 1 mark unless stated otherwise; all answers must be based on the texts (open them with the "Reading texts" button). Total: 55 marks.',
  resources: [
    { title: 'Text A — Inside the best school in the world', body: DP_TEXT_A },
    { title: 'Text B — An Extract from Boyhood', body: DP_TEXT_B },
  ],
  customQuestions: [
    {
      id: 'dpw1', number: 'Paper 1', type: 'text', topic: 'Writing (Paper 1)', marks: 30,
      prompt:
        'PAPER 1 — WRITING (1 hour, 30 marks)\n\nComplete ONE task. Use an appropriate text type from the options below the task you choose. Write 400 to 450 words. Start your answer by stating the task number and the text type you chose.\n\n' +
        'TASK 1. You have seen that some friendships among young people can be harmed because they pressure each other to do things without considering each other’s feelings. You find this frustrating and want to share your thoughts with other young people. Write a text in which you examine the effect of peer-pressure on young people, consider the ways they can be positive influences in their social groups, and suggest how they can respond if they are feeling pressured.\n(Text types: Article · Blog · Letter)\n\n' +
        'TASK 2. You and your friend planned to travel together after graduation but you fell out because you could not agree on where to go or what to do. Now, you want to resolve the situation with your friend. Write a text in which you express why you think the situation occurred, how your feelings have changed, and offer ideas that both you and your friend might be able to agree to.\n(Text types: Email · Journal entry · Proposal)\n\n' +
        'TASK 3. You have seen online that a group of students from your city held a protest about the deteriorating state of the local environment. You wish to express your thoughts about this protest. Write a text in which you summarise what you have witnessed online, describe your reactions to it, and evaluate the impact the protest might have.\n(Text types: Diary · Official Report · Social media posting)',
      correctAnswer: '(Extended writing — marked with IB English B HL Paper 1 criteria A /12, B /12, C /6; see rubric)',
      acceptedAnswers: [],
      rubric: DP_WRITING_RUBRIC,
      markScheme: 'Award Criterion A (Language) /12 + Criterion B (Message) /12 + Criterion C (Conceptual understanding) /6 = /30. The response must be ONE task, 400–450 words, in an appropriate text type from that task’s options.',
    },

    // ---- PAPER 2 — Text A (Q1–12) ------------------------------------------
    dpR(1, { topic: 'Reading — Text A',
      prompt: 'PAPER 2 — Text A. Choose an appropriate ending from the list that completes the sentence:\n\nSome subjects at High Tech High are…',
      options: ['A. taught by alumni.', 'B. praised by many famous people.', 'C. graded by other students.', 'D. taught in the same lesson.', 'E. used instead of written assessments.', 'F. organized by subject.', 'G. not needed by students.', 'H. featured in a programme worldwide.'],
      correctAnswer: 'D. taught in the same lesson.',
      markScheme: 'Target answer: D. ' + IB_RULE }),
    dpR(2, { topic: 'Reading — Text A',
      prompt: 'Choose an appropriate ending from the list that completes the sentence:\n\nThe school became famous when it was…',
      options: ['A. taught by alumni.', 'B. praised by many famous people.', 'C. graded by other students.', 'D. taught in the same lesson.', 'E. used instead of written assessments.', 'F. organized by subject.', 'G. not needed by students.', 'H. featured in a programme worldwide.'],
      correctAnswer: 'H. featured in a programme worldwide.',
      markScheme: 'Target answer: H. ' + IB_RULE }),
    dpR(3, { topic: 'Reading — Text A',
      prompt: 'Choose an appropriate ending from the list that completes the sentence:\n\nIn this school, projects are…',
      options: ['A. taught by alumni.', 'B. praised by many famous people.', 'C. graded by other students.', 'D. taught in the same lesson.', 'E. used instead of written assessments.', 'F. organized by subject.', 'G. not needed by students.', 'H. featured in a programme worldwide.'],
      correctAnswer: 'E. used instead of written assessments.',
      markScheme: 'Target answer: E. ' + IB_RULE }),
    dpR(4, { topic: 'Reading — Text A',
      prompt: 'Choose an appropriate ending from the list that completes the sentence:\n\nAt this school, reading materials are…',
      options: ['A. taught by alumni.', 'B. praised by many famous people.', 'C. graded by other students.', 'D. taught in the same lesson.', 'E. used instead of written assessments.', 'F. organized by subject.', 'G. not needed by students.', 'H. featured in a programme worldwide.'],
      correctAnswer: 'G. not needed by students.',
      markScheme: 'Target answer: G. ' + IB_RULE }),
    dpR(5, { topic: 'Reading — Text A',
      prompt: 'Choose the correct answer.\n\nAccording to the text, half of the students at High Tech High…',
      options: ['A. have specific learning difficulties.', 'B. get excellent results in their exams.', 'C. have parents who attended university.', 'D. are economically underprivileged.'],
      correctAnswer: 'D. are economically underprivileged.',
      markScheme: 'Target answer: D. ' + IB_RULE }),
    dpR(6, { topic: 'Reading — Text A',
      prompt: 'Choose the correct answer.\n\nHigh Tech High was created to reflect…',
      options: ['A. the needs of the job market in the 20th century.', 'B. the approach to education in the 20th century.', 'C. the needs of students in the 21st century.', 'D. the approach to work in the 19th century.'],
      correctAnswer: 'C. the needs of students in the 21st century.',
      markScheme: 'Target answer: C. ' + IB_RULE }),
    dpR(7, { topic: 'Reading — Text A',
      prompt: 'Find the words that complete the sentence. Answer using the words as they appear in paragraphs 7–9.\n\nIn the past, workers needed attributes such as…',
      correctAnswer: 'discipline, patience and an understanding of hierarchy',
      acceptedAnswers: ['discipline, patience and an understanding of hierarchy'],
      exactWording: true,
      markScheme: 'Target answer: discipline, patience and an understanding of hierarchy. Accept: exact wording only. ' + IB_RULE }),
    dpR(8, { topic: 'Reading — Text A',
      prompt: 'Find the words that complete the sentence. Answer using the words as they appear in paragraphs 7–9.\n\nThese days, employees need to be more adaptable as there is…',
      correctAnswer: 'less job security / a fast-changing job market / less job security and a fast-changing job market',
      acceptedAnswers: ['less job security', 'a fast-changing job market', 'less job security and a fast-changing job market'],
      exactWording: true,
      markScheme: 'Target answers (any of): less job security; a fast-changing job market; less job security and a fast-changing job market. Accept: exact wording only. ' + IB_RULE }),
    dpR(9, { topic: 'Reading — Text A',
      prompt: 'Find the words that complete the sentence. Answer using the words as they appear in paragraphs 7–9.\n\nThe less experienced students are led by the example of those in the…',
      correctAnswer: '(most) senior years',
      acceptedAnswers: ['most senior years', 'senior years'],
      doNotAccept: ['senior year'],
      exactWording: true,
      markScheme: 'Target answer: (most) senior years. Accept: exact wording only. Do not accept: "senior year". ' + IB_RULE }),
    dpR(10, { topic: 'Reading — Text A',
      prompt: 'Find the words that complete the sentence. Answer using the words as they appear in paragraphs 7–9.\n\nRosenstock found that students’ understanding of a topic was better when they…',
      correctAnswer: 'made things (as they learnt)',
      acceptedAnswers: ['made things', 'made things as they learnt'],
      exactWording: true,
      markScheme: 'Target answer: made things (as they learnt). Accept: exact wording only. ' + IB_RULE }),
    dpR(11, { topic: 'Reading — Text A',
      prompt: 'Find the words that complete the sentence. Answer using the words as they appear in paragraphs 7–9.\n\nWhen focusing on the development of certain key skills, children can acquire…',
      correctAnswer: 'deeper learning',
      acceptedAnswers: ['deeper learning'],
      exactWording: true,
      markScheme: 'Target answer: deeper learning. Accept: exact wording only. ' + IB_RULE }),
    dpR(12, { topic: 'Reading — Text A',
      prompt: 'Choose the correct answer.\n\nThe main aim of this text is to…',
      options: ['A. advertise High Tech High.', 'B. show a new trend in high school education.', 'C. criticize traditional teaching methods.', 'D. encourage students to learn in a different way.'],
      correctAnswer: 'B. show a new trend in high school education.',
      markScheme: 'Target answer: B. ' + IB_RULE }),

    // ---- PAPER 2 — Text B (Q13–25) -----------------------------------------
    dpR(13, { topic: 'Reading — Text B',
      prompt: 'Text B. Which words in lines 1–11 indicate that the boy’s voice is affected in the morning? Give one example.',
      correctAnswer: '(he) croaks',
      acceptedAnswers: ['croaks', 'he croaks', '(in the mornings, he wakes up) tight-throated', 'tight-throated'],
      doNotAccept: ['(he) croaks to his mother', 'he croaks to his mother'],
      exactWording: true,
      markScheme: 'Target answer: (he) croaks. Accept: (in the mornings, he wakes up) tight-throated. Do not accept: "(he) croaks to his mother". ' + IB_RULE }),
    dpR(14, { topic: 'Reading — Text B',
      prompt: 'Which words in lines 1–11 show that the father does not believe the boy is unwell?',
      correctAnswer: 'pretending again',
      acceptedAnswers: ['pretending again'],
      exactWording: true,
      markScheme: 'Target answer: pretending again. Accept: exact wording only. ' + IB_RULE }),
    dpR(15, { topic: 'Reading — Text B',
      prompt: 'Why does the boy ask his mother to go to the library for him?',
      correctAnswer: 'in case the librarian asks questions (when he brings his books to be stamped)',
      acceptedAnswers: ['in case the librarian asks questions', 'in case the librarian asks questions when he brings his books to be stamped', 'so the librarian will not ask him questions'],
      markScheme: 'Target answer: in case the librarian asks questions (when he brings his books to be stamped). Accept: other wording with the same meaning. ' + IB_RULE }),
    dpR(16, { topic: 'Reading — Text B',
      prompt: 'Why does the boy think he will not be like Abraham Lincoln or James Watt for now?',
      correctAnswer: '(for the present) all he wants to read are stories',
      acceptedAnswers: [
        'for the present all he wants to read are stories',
        'all he wants to read are stories',
        'he is not doing any serious reading, but (he) is reading stories instead',
        'he is reading stories, not serious books',
      ],
      doNotAccept: [
        'The verbatim copying of "he ought to be reading serious books" or "he will soon begin serious reading"',
        '"he is not doing any serious reading" or "he is not reading serious books" on its own',
        '"he wants to read / is reading stories for now / for the present" without "all" or similar wording (e.g. just / only)',
        'all he wants to read is literature',
      ],
      markScheme: 'Target answer: (for the present) all he wants to read are stories. Accept: he is not doing any serious reading, but is reading stories instead; he is reading stories, not serious books; other wording with the same meaning. Do not accept: verbatim copying of "he ought to be reading serious books" OR "he will soon begin serious reading"; "he is not doing any serious reading" / "he is not reading serious books" on its own; "he wants to read stories for now" without "all"/"just"/"only"; "all he wants to read is literature". ' + IB_RULE }),
    dpR(17, { topic: 'Reading — Text B',
      prompt: 'What opinion does the boy express that shows he disapproves of his father’s literary choices?',
      correctAnswer: '(if his father likes Shakespeare) then Shakespeare must be bad',
      acceptedAnswers: [
        'if his father likes Shakespeare then Shakespeare must be bad',
        'if the father prefers Shakespeare, then he must be bad',
        'Shakespeare must be bad',
      ],
      doNotAccept: ['The addition of "he decides" to the target answer', 'if his father likes Shakespeare then Shakespeare must be bad, he decides'],
      markScheme: 'Target answer: (if his father likes Shakespeare) then Shakespeare must be bad. Accept: other wording with the same meaning (e.g. "if the father prefers Shakespeare, then he must be bad"). Do not accept: the addition of "he decides" to the target answer. ' + IB_RULE }),
    dpR(18, { topic: 'Reading — Text B',
      prompt: 'Find the word or phrase in lines 12–26 which means: concentration',
      correctAnswer: 'absorption',
      acceptedAnswers: ['absorption'],
      exactWording: true,
      markScheme: 'Target answer: absorption. Accept: exact wording only. ' + IB_RULE }),
    dpR(19, { topic: 'Reading — Text B',
      prompt: 'Find the word or phrase in lines 12–26 which means: periods',
      correctAnswer: 'spells',
      acceptedAnswers: ['spells'],
      exactWording: true,
      markScheme: 'Target answer: spells. Accept: exact wording only. ' + IB_RULE }),
    dpR(20, { topic: 'Reading — Text B',
      prompt: 'Find the word or phrase in lines 12–26 which means: torn',
      correctAnswer: 'tattered',
      acceptedAnswers: ['tattered'],
      exactWording: true,
      markScheme: 'Target answer: tattered. Accept: exact wording only. ' + IB_RULE }),
    dpR(21, { topic: 'Reading — Text B',
      prompt: 'Find the word or phrase in lines 12–26 which means: displayed prominently',
      correctAnswer: 'have pride of place',
      acceptedAnswers: ['have pride of place'],
      exactWording: true,
      markScheme: 'Target answer: have pride of place. Accept: exact wording only. ' + IB_RULE }),
    dpR(22, { topic: 'Reading — Text B',
      prompt: 'Choose the correct answer.\n\nWhen the writer says, “he refuses to meet his father’s eye, to play the game” (lines 29–30), it is implied that…',
      options: ['A. the boy’s father is not truly willing to play.', 'B. the boy does not enjoy spending time with his father.', 'C. the poems the father suggests are boring.', 'D. the boy is frightened of his father’s reaction.'],
      correctAnswer: 'B. the boy does not enjoy spending time with his father.',
      markScheme: 'Target answer: B. ' + IB_RULE }),
    dpR(23, { topic: 'Reading — Text B',
      prompt: 'Choose the correct answer.\n\nThe boy’s mother avoids being teased by her siblings by…',
      options: ['A. reading another kind of book.', 'B. pretending she doesn’t like reading.', 'C. moving her bed into the loft.', 'D. hiding to read in isolation.'],
      correctAnswer: 'D. hiding to read in isolation.',
      markScheme: 'Target answer: D. ' + IB_RULE }),
    dpR(24, { topic: 'Reading — Text B',
      prompt: 'Choose the correct answer.\n\nWhen the boy observes his father reading the newspaper, he notices his father…',
      options: ['A. does not read in depth.', 'B. skips to do the crosswords.', 'C. only pretends to read.', 'D. prefers to read poetry.'],
      correctAnswer: 'A. does not read in depth.',
      markScheme: 'Target answer: A. ' + IB_RULE }),
    dpR(25, { topic: 'Reading — Text B',
      prompt: 'Choose the correct answer.\n\nIn this extract, the author mainly…',
      options: ['A. provides an account of the boy’s health.', 'B. portrays the role of literature in the boy’s life.', 'C. narrates an important event in the boy’s life.', 'D. reveals the boy’s ambitions for his adult life.'],
      correctAnswer: 'B. portrays the role of literature in the boy’s life.',
      markScheme: 'Target answer: B. ' + IB_RULE }),
  ],
}
