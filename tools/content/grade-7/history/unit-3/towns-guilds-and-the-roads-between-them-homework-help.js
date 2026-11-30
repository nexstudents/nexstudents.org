/* history/towns-guilds-and-the-roads-between-them-homework-help
   Grade 7 · history · HOMEWORK HELP for World History U3-L6.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab cards, no multiple choice
   under it, click to reveal the worksheet. This sheet is a READING sheet (a one-page story,
   then Check What You Read, True or False, Key Words, The Guild Ladder sort, Think It Through),
   so the page teaches HOW to answer each kind of question, using a small made-up story of our
   own about a girl, her father the spice seller and her aunt in a union. Nothing here repeats
   the sheet's story, items or answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Facts from the U3-L6 lesson. */
'use strict';

module.exports = {
  id: "history/towns-guilds-and-the-roads-between-them-homework-help",
  slug: "towns-guilds-and-the-roads-between-them-homework-help",
  title: "Homework Help: Towns, Guilds, and the Roads Between Them",
  unit: "World History &middot; U3-L6",
  helpFor: "history/towns-guilds-and-the-roads-between-them",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 3, unitTitle: "Life Under Feudalism", n: 6.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "History",
    blurb: "How to do every part of the Towns, Guilds, and the Roads Between Them homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the U3-L6 reading sheet on his own: read the story once, find the paragraph a question is about, then find the sentence that holds the answer.",
    markers: [
      "SHEET Check What You Read: four choices, cross out the ones the story does not back up.",
      "SHEET True or False: find the sentence, compare, and watch for words like only, never and always.",
      "SHEET Key Words: a clue, and he types the word the story uses. SHEET The Guild Ladder: match each description to a named step in the paragraph the sheet names.",
      "SHEET Think It Through: copy the bold italic sentence in the paragraph the question names.",
    ],
    method: "FIND THE PARAGRAPH, THEN THE SENTENCE. One worked example per sheet part on a short made-up story, then a Try One where it helps.",
    exampleOnly: ["Marta, her father the spice seller and her aunt in a union. Same topic as the lesson, none of the sheet's story, items or answers."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U3-L6 lesson.",
    unclear: "",
  },

  sheet: { slug: "towns-guilds-and-the-roads-between-them-homework", subject: "history", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U3-L6", "Towns and Guilds"],
  dek: "How to answer every part of the towns and guilds sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Towns, Guilds, and the Roads Between Them homework sheet alone. It walks through each part of the sheet with a worked example on a different story, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Answering from memory instead of from the story. Every answer is in the story, so send your student back to the paragraph.",
        "True or False. A statement with a word like only, never or always is a signal to read the sentence slowly.",
        "The sort. Read the paragraph the sheet names, find each clue's sentence there, and use each word once.",
        "Think It Through. The answer is the bold italic sentence in the named paragraph, copied exactly."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "KVoLMJjMvb4", title: "Every Medieval Guilds Explained In 8 Minutes", channel: "Scholars Explanation",
          why: "A short overview of what guilds were and how they worked. Preview it first, since it was not watched." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet starts with a one-page story about a boy in a medieval town, and then it asks you questions about what you just read.",
      "It has five parts, and they are called Check What You Read, True or False, Key Words, The Guild Ladder and Think It Through.",
      "Every answer is hiding in the story, so you never have to guess or remember something from somewhere else.",
      "Think of yourself as a detective, because you find the right paragraph first and then the sentence that holds the answer.",
      "",
      "[walk] The plan for every question on the sheet.",
      "[step] Read the whole story once, from the top to the bottom. || Step 1:  read it all",
      "[step] Read the question, and find the paragraph that it is about. || Step 2:  find the paragraph",
      "[step] Find the sentence that holds the answer, and answer the way that part asks. || Step 3:  find the sentence"
    ]},

    { title: "The Big Idea Before You Start", s: [
      "After Rome fell, towns shrank, and later they grew back when trade became safe again.",
      "A medieval town was crowded and noisy, and people came there to learn a trade and to buy and sell.",
      "A boy learned a trade by climbing a ladder of steps, and each step meant more skill and more trust.",
      "Goods traveled a long way to reach a town, so a town could have things that were made far from it.",
      "Some towns even won rights for themselves from the lord who ruled the land around them.",
      "The story on your sheet follows one boy through all of this, so read it slowly and take your time."
    ]},

    { title: "Check What You Read", s: [
      "In this part each question has four choices, and you pick the one that the story says is right.",
      "Don't pick the choice that just sounds smart, because the story has to back up your answer.",
      "The trick is to cross out the wrong choices one at a time until one is left.",
      "",
      "Here is a short story of our own, about something different from your sheet.",
      "",
      "[story] Marta's father sold spices in a market town, and his spices came from another country.",
      "The trip was long and hard, but the goods kept moving.",
      "That is how a town in one country could end up with cloth or spices from another.",
      "",
      "[walk] What kept happening even though the trip was long and hard?",
      "[step] Read the question and spot the key words, which are kept happening and long and hard. || Question: What kept happening even though the trip was long and hard?",
      "[step] Find the sentence in the story that talks about the long, hard trip. || Paragraph:  The trip was long and hard, but the goods kept moving.",
      "[step] Read each choice, and cross out any one that the story doesn't say. || a. The goods kept moving\nb. The town shrank   (crossed out)\nc. The spices turned to cloth   (crossed out)\nd. The market closed   (crossed out)",
      "[step] One choice is left, and the story backs it up, so that's your answer. || Answer:  a",
      "",
      "[walk] Try one: where did Marta's father's spices come from?",
      "[step] The first sentence of the story tells where they came from. || Paragraph:  ...and his spices came from another country.",
      "[step] So the answer is the choice that says another country. || Answer:  another country"
    ]},

    { title: "True or False", s: [
      "In this part you get a statement, and you write True if the story says it and False if the story says something different.",
      "Find the sentence the statement is about, and hold the two up side by side.",
      "Watch for little words like only, never and always, because one small word can turn a true sentence into a false one.",
      "If the statement is false, the story tells you what is really true.",
      "",
      "[story] Marta's aunt works in a hospital today, and she belongs to a union.",
      "A union is a group of workers who work for better pay and conditions.",
      "",
      "[walk] Is it true that a union works for better pay and conditions?",
      "[step] Find the sentence about what a union does. || Paragraph:  A union is a group of workers who work for better pay and conditions.",
      "[step] The story says a union works for better pay and conditions, and that matches the statement. || Statement  =  Story",
      "[step] They match, so the answer is true. || Answer:  True",
      "",
      "[walk] Is it true that a union is made of one worker alone?",
      "[step] Find the sentence that says what a union is. || Paragraph:  A union is a group of workers who work for better pay and conditions.",
      "[step] The story says a union is a group of workers, and the statement says one worker alone, so they don't match. || Statement  ≠  Story",
      "[step] They don't match, so the answer is false, and the story tells you what is really true. || Answer:  False.  A union is a group of workers."
    ]},

    { title: "Key Words", s: [
      "In this part you get a clue, and you type the one word that the story uses for it.",
      "The word is nearly always in the story right next to its meaning, so look for a sentence that says something like is called or means.",
      "Type the word exactly as the story spells it, and you don't need to write a whole sentence.",
      "",
      "[story] Marta's aunt said that workers who join together to ask for better pay form a union.",
      "Marta's father said that a person who buys and sells goods carried from far away is called a merchant.",
      "",
      "[walk] What do workers form when they join together to ask for better pay?",
      "[step] Look for the clue words better pay, and find the sentence that has them. || Paragraph:  Marta's aunt said that workers who join together to ask for better pay form a union.",
      "[step] The word sits at the very end of the sentence, right after the word form, so it is the thing the workers form. || form  →  union",
      "[step] Type just that one word. || Answer:  union",
      "",
      "[walk] Try one: what is a person who buys and sells goods carried from far away called?",
      "[step] The second sentence says that person is called a merchant. || Paragraph:  ...is called a merchant.",
      "[step] Type the word. || Answer:  merchant"
    ]},

    { title: "The Guild Ladder", s: [
      "This is a sorting part, and the sheet gives you a few words and a list of clues.",
      "You write the right word next to each clue, and each word gets used once.",
      "The note under the heading tells you which paragraph has all of the words in it, so go there first.",
      "Then take the clues one at a time, find the sentence for each clue, and see which word it is about.",
      "",
      "Here is a sort of our own, with the words MARTA, FATHER and AUNT.",
      "",
      "[story] Marta watched the traders in the town square.",
      "Her father sold spices from another country.",
      "Her aunt belonged to a union.",
      "",
      "[walk] Match each clue to MARTA, FATHER or AUNT.",
      "[step] Go to the paragraph that names all three words, and keep it in front of you. || Words:  MARTA, FATHER, AUNT",
      "[step] The first clue is sold spices from another country, and that sentence is about her father. || Sold spices from another country  →  FATHER",
      "[step] The next clue is belonged to a union, and that sentence is about her aunt. || Belonged to a union  →  AUNT",
      "[step] That leaves the last word for the last clue, and the story agrees, because Marta is the one who watched the traders. || Watched the traders  →  MARTA"
    ]},

    { title: "Think It Through", s: [
      "In this part you write a short answer, and the answer is a sentence from the story.",
      "Each question tells you which paragraph to look in, so go to that paragraph and don't read the whole story again.",
      "In that paragraph one sentence is printed in bold italic, and that sentence is your answer, so copy it word for word onto your answer line.",
      "",
      "[story] Marta's father said the trip was long and hard.",
      "He said the goods kept moving, and that is how a town in one country could end up with cloth or spices from another.",
      "",
      "[walk] What did Marta's father say about the goods? (Paragraph 1)",
      "[step] The question names paragraph 1, so go straight to it. || Paragraph 1",
      "[step] Look for the sentence in bold italic, because that's the one that answers the question. || He said the goods kept moving, and that is how a town in one country could end up with cloth or spices from another.",
      "[step] Copy that sentence exactly onto your answer line. || Answer:  He said the goods kept moving, and that is how a town in one country could end up with cloth or spices from another."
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
      "Watch the video in the panel at the top if you'd like to see how guilds worked explained a second way.",
      "Then press Show The Worksheet below.",
      "Read the story once, all the way through, and then do one part at a time.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a question gets stuck, scroll back up to the part with the same name and follow that example one line at a time."
  ] }
};
