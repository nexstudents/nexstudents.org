/* history/the-norman-conquest-homework-help
   Grade 7 · history · HOMEWORK HELP for World History U3-L8.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab cards, no multiple choice
   under it, click to reveal the worksheet. This sheet is a READING sheet (a one-page story,
   then Check What You Read, True or False, Key Words, Who Claimed the Crown sort, Think It
   Through), so the page teaches HOW to answer each kind of question, using a small made-up
   story of our own about a boy named Ben. It uses lesson facts the sheet does not touch (three
   kings and three battles in one year, and the Hundred Years' War). Nothing here repeats the
   sheet's story, items or answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Facts from the U3-L8 lesson. */
'use strict';

module.exports = {
  id: "history/the-norman-conquest-homework-help",
  slug: "the-norman-conquest-homework-help",
  title: "Homework Help: The Norman Conquest",
  unit: "World History &middot; U3-L8",
  helpFor: "history/the-norman-conquest",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 3, unitTitle: "Life Under Feudalism", n: 8.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "History",
    blurb: "How to do every part of the The Norman Conquest homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the U3-L8 reading sheet on his own: read the story once, find the paragraph a question is about, then find the sentence that holds the answer.",
    markers: [
      "SHEET Check What You Read: four choices, cross out the ones the story does not back up.",
      "SHEET True or False: find the sentence, compare, and watch for words like only, never and always.",
      "SHEET Key Words: a clue, and he types the word the story uses. SHEET Who Claimed the Crown: match each clue to a named man in the paragraph the sheet names.",
      "SHEET Think It Through: copy the bold italic sentence in the paragraph the question names.",
    ],
    method: "FIND THE PARAGRAPH, THEN THE SENTENCE. One worked example per sheet part on a short made-up story, then a Try One where it helps.",
    exampleOnly: ["Ben and his teacher on 1066 as a busy year, three kings, three battles and the Hundred Years' War. Same topic as the lesson, none of the sheet's story, items or answers."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U3-L8 lesson.",
    unclear: "",
  },

  sheet: { slug: "the-norman-conquest-homework", subject: "history", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U3-L8", "The Norman Conquest"],
  dek: "How to answer every part of the Norman Conquest sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do The Norman Conquest homework sheet alone. It walks through each part of the sheet with a worked example on a different story, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Answering from memory instead of from the story. Every answer is in the story, so send your student back to the paragraph.",
        "True or False. A statement with a word like only, never or always is a signal to read the sentence slowly.",
        "The sort. Read the paragraph the sheet names, find each clue's sentence there, and use each word once.",
        "Think It Through. The answer is the bold italic sentence in the named paragraph, copied exactly."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "wiaCId6pANI", title: "Why William Won at the Battle of Hastings 1066 | Animated History", channel: "English Heritage",
          why: "An animated look at the battle and the reasons William won. Preview it first, since it was not watched." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet starts with a one-page story about the year 1066, and then it asks you questions about what you just read.",
      "It has five parts, and they are called Check What You Read, True or False, Key Words, Who Claimed the Crown and Think It Through.",
      "Every answer is hiding in the story, so you never have to guess or remember something from somewhere else.",
      "Think of yourself as a detective, because you find the right paragraph first and then the sentence that holds the answer.",
      "",
      "[walk] The plan for every question on the sheet.",
      "[step] Read the whole story once, from the top to the bottom. || Step 1:  read it all",
      "[step] Read the question, and find the paragraph that it is about. || Step 2:  find the paragraph",
      "[step] Find the sentence that holds the answer, and answer the way that part asks. || Step 3:  find the sentence"
    ]},

    { title: "The Big Idea Before You Start", s: [
      "In the year 1066 England's crown was up for grabs, and a few strong men wanted it.",
      "The fight over it was settled by battles, and the winner came from across the water.",
      "Once he had won, he had to work hard to keep hold of a country that was not his.",
      "The Normans changed how England was ruled, how it was built and even the words people used.",
      "The story on your sheet tells it step by step, so read it slowly and take your time."
    ]},

    { title: "Check What You Read", s: [
      "In this part each question has four choices, and you pick the one that the story says is right.",
      "Don't pick the choice that just sounds smart, because the story has to back up your answer.",
      "The trick is to cross out the wrong choices one at a time until one is left.",
      "",
      "Here is a short story of our own, about something different from your sheet.",
      "",
      "[story] Ben's teacher said that 1066 was a very busy year for England.",
      "Before the year was over, England would have had three kings and seen three battles.",
      "Later, the tangle of who should rule which land helped start the Hundred Years' War.",
      "",
      "[walk] What did the tangle of who should rule which land help start?",
      "[step] Read the question and spot the key words, which are tangle and help start. || Question: What did the tangle of who should rule which land help start?",
      "[step] Find the sentence in the story that has those words. || Paragraph:  Later, the tangle of who should rule which land helped start the Hundred Years' War.",
      "[step] Read each choice, and cross out any one that the story doesn't say. || a. A famous tapestry   (crossed out)\nb. The Hundred Years' War\nc. A new language   (crossed out)\nd. A great survey   (crossed out)",
      "[step] One choice is left, and the story backs it up, so that's your answer. || Answer:  b",
      "",
      "[walk] Try one: how many kings would England have had before the year was over?",
      "[step] The second sentence of the story is about the kings. || Paragraph:  Before the year was over, England would have had three kings...",
      "[step] So the answer is the choice that says three. || Answer:  three"
    ]},

    { title: "True or False", s: [
      "In this part you get a statement, and you write True if the story says it and False if the story says something different.",
      "Find the sentence the statement is about, and hold the two up side by side.",
      "Watch for little words like only, never and always, because one small word can turn a true sentence into a false one.",
      "If the statement is false, the story tells you what is really true.",
      "",
      "[story] Ben's teacher said that 1066 was a very busy year for England.",
      "Before the year was over, England would have had three kings and seen three battles.",
      "Later, the tangle of who should rule which land helped start the Hundred Years' War.",
      "",
      "[walk] Is it true that England saw three battles before 1066 was over?",
      "[step] Find the sentence about the battles. || Paragraph:  Before the year was over, England would have had three kings and seen three battles.",
      "[step] The story says three battles, and that matches the statement. || Statement  =  Story",
      "[step] They match, so the answer is true. || Answer:  True",
      "",
      "[walk] Is it true that the Hundred Years' War came before 1066?",
      "[step] Find the sentence about the Hundred Years' War. || Paragraph:  Later, the tangle of who should rule which land helped start the Hundred Years' War.",
      "[step] The story says later, and the statement says before, so they don't match. || Statement  ≠  Story",
      "[step] They don't match, so the answer is false, and the story tells you what is really true. || Answer:  False.  The tangle helped start the Hundred Years' War later."
    ]},

    { title: "Key Words", s: [
      "In this part you get a clue, and you type the one word that the story uses for it.",
      "The word is nearly always in the story right next to its meaning, so look for a sentence that says something like is called or means.",
      "Type the word or words exactly as the story spells them, and you don't need to write a whole sentence.",
      "",
      "[story] Ben's teacher said that the war which that tangle helped start was called the Hundred Years' War.",
      "She said that in 1066 England fought three battles, and the last one was called Hastings.",
      "",
      "[walk] What was the war called that the tangle helped start?",
      "[step] Look for the clue words helped start, and find the sentence that has them. || Paragraph:  Ben's teacher said that the war which that tangle helped start was called the Hundred Years' War.",
      "[step] The name sits right after the words was called, so it is the thing being asked for. || was called  →  the Hundred Years' War",
      "[step] Type the name of the war just the way the story spells it. || Answer:  Hundred Years' War",
      "",
      "[walk] Try one: what was the last battle of 1066 called?",
      "[step] The second sentence has the clue words last one, and the name sits right after was called. || Paragraph:  ...the last one was called Hastings.",
      "[step] Type the name just the way the story spells it. || Answer:  Hastings"
    ]},

    { title: "Who Claimed the Crown", s: [
      "This is a sorting part, and the sheet gives you a few names and a list of clues.",
      "You write the right name next to each clue, and each name gets used once.",
      "The note under the heading tells you which paragraph has all of the names in it, so go there first.",
      "Then take the clues one at a time, find the sentence for each clue, and see which name it is about.",
      "",
      "Here is a small sort of our own with only two labels, 1066 and LATER, so this time one label gets used twice.",
      "",
      "[story] Ben's teacher put three things on the board.",
      "In 1066 England had three kings.",
      "In 1066 England also saw three battles.",
      "Later the tangle over who should rule which land helped start the Hundred Years' War.",
      "",
      "[walk] Match each clue to 1066 or LATER.",
      "[step] Go to the paragraph that has both words, and keep it in front of you. || Words:  1066, LATER",
      "[step] The first clue is England has three kings, and that sentence says it happened in 1066. || England has three kings  →  1066",
      "[step] The next clue is the Hundred Years' War starts, and that sentence says later. || The Hundred Years' War starts  →  LATER",
      "[step] The last clue is England sees three battles, and that sentence says it was in 1066. || England sees three battles  →  1066"
    ]},

    { title: "Think It Through", s: [
      "In this part you write a short answer, and the answer is a sentence from the story.",
      "Each question tells you which paragraph to look in, so go to that paragraph and don't read the whole story again.",
      "In that paragraph one sentence is printed in bold italic, and that sentence is your answer, so copy it word for word onto your answer line.",
      "",
      "[story] Ben's teacher said that 1066 was a very busy year for England.",
      "Before the year was over, England would have had three kings and seen three battles.",
      "",
      "[walk] What did Ben's teacher say about 1066? (Paragraph 1)",
      "[step] The question names paragraph 1, so go straight to it. || Paragraph 1",
      "[step] Look for the sentence in bold italic, because that's the one that answers the question. || Ben's teacher said that 1066 was a very busy year for England.",
      "[step] Copy that sentence exactly onto your answer line. || Answer:  Ben's teacher said that 1066 was a very busy year for England."
    ]},

    { title: "Before You Start", s: [
      "Read the whole story once, all the way through, before you answer a single question.",
      "Then go one question at a time, and for each one find the paragraph that it names or talks about.",
      "Put your finger on the sentence that holds the answer, so you know you're right and aren't just guessing.",
      "If you get stuck, come back to the part above that matches the kind of question and follow its example."
    ]}
  ],

  words: [],
  questions: [],

  todo: { title: "What To Do Now", s: [
      "Watch the video in the panel at the top if you'd like to see how William won explained a second way.",
      "Then press Show The Worksheet below.",
      "Read the story once, all the way through, and then do one part at a time.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a question gets stuck, scroll back up to the part with the same name and follow that example one line at a time."
  ] }
};
