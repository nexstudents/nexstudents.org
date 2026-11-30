/* science/fungi-and-what-they-break-down-homework-help
   Grade 7 · science · HOMEWORK HELP for Life Science U9-L2.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab cards, no multiple choice
   under it, click to reveal the worksheet. This sheet is a READING sheet (a one-page story,
   then Check What You Read, True or False, Key Words, Think It Through), so the page teaches
   HOW to answer each kind of question, using a small made-up lichen story of our own.
   Nothing here repeats the sheet's story or any of its answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Facts from the U9-L2 lesson (Merrill Life Science pp211-215). */
'use strict';

module.exports = {
  id: "science/fungi-and-what-they-break-down-homework-help",
  slug: "fungi-and-what-they-break-down-homework-help",
  title: "Homework Help: Fungi, and What They Break Down",
  unit: "Life Science &middot; U9-L2",
  helpFor: "science/fungi-and-what-they-break-down",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 9, unitTitle: "Protists and Fungi", n: 2.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Science",
    blurb: "How to do every part of the Fungi, and What They Break Down homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the U9-L2 reading sheet on his own: read the story once, find the paragraph a question is about, then find the sentence that holds the answer.",
    markers: [
      "SHEET Check What You Read: four choices, cross out the ones the story does not back up.",
      "SHEET True or False: find the sentence, compare, and watch for words like only, never and always.",
      "SHEET Key Words: a clue, and he types the word the story uses. SHEET Think It Through: copy the bold italic sentence in the paragraph the question names.",
    ],
    method: "FIND THE PARAGRAPH, THEN THE SENTENCE. One worked example per sheet part on a short made-up lichen story, then a Try One where it helps.",
    exampleOnly: ["A hiker, a gray-green lichen on a rock and a guide. Same topic as the lesson, none of the sheet's story, items or answers."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U9-L2 lesson.",
    unclear: "",
  },

  sheet: { slug: "fungi-and-what-they-break-down-homework", subject: "science", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U9-L2", "Fungi"],
  dek: "How to answer every part of the fungi sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Fungi, and What They Break Down homework sheet alone. It walks through each part of the sheet with a worked example on a different story, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Answering from memory instead of from the story. Every answer is in the story, so send your student back to the paragraph.",
        "True or False. A statement with a word like only, never or always is a signal to read the sentence slowly.",
        "Think It Through. The answer is the bold italic sentence in the named paragraph, copied exactly."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "zK7Ckmxxqds", title: "Protists and Fungi", channel: "Amoeba Sisters",
          why: "A short, clear video on fungi from the same unit, to watch before the sheet." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet starts with a one-page story about a slice of bread, and then it asks you questions about what you just read.",
      "It has four parts, and they are called Check What You Read, True or False, Key Words and Think It Through.",
      "Every answer is hiding in the story, so you never have to guess or remember something from somewhere else.",
      "Think of yourself as a detective, because you find the right paragraph first and then the sentence that holds the answer.",
      "",
      "[walk] The plan for every question on the sheet.",
      "[step] Read the whole story once, from the top to the bottom. || Step 1:  read it all",
      "[step] Read the question, and find the paragraph that it is about. || Step 2:  find the paragraph",
      "[step] Find the sentence that holds the answer, and answer the way that part asks. || Step 3:  find the sentence"
    ]},

    { title: "The Big Idea Before You Start", s: [
      "Mushrooms, mold and yeast are all fungi, and fungi are their own group of living things.",
      "Many fungi feed on things that have died, and a fungus takes in its food in a very different way than you do.",
      "Fungi have more than one way of making new fungi, and the story on your sheet names them.",
      "Yeast is a fungus that helps us, because it is what makes a loaf of bread puffy.",
      "Our own examples below use a lichen, which is a fungus and an alga living together, where each one helps the other.",
      "The story on your sheet tells about the first four ideas in more detail, so read it slowly and take your time."
    ]},

    { title: "Check What You Read", s: [
      "In this part each question has four choices, and you pick the one that the story says is right.",
      "Don't pick the choice that just sounds smart, because the story has to back up your answer.",
      "The trick is to cross out the wrong choices one at a time until one is left.",
      "",
      "Here is a short story of our own, about something different from your sheet.",
      "",
      "[story] Sam found a gray-green crust on a rock, and his guide said it was a lichen.",
      "A lichen is a fungus living together with a green alga.",
      "The cells of the alga live tangled in the fungus, where they have a moist, protected home.",
      "In return, the fungus gets food from the alga.",
      "",
      "[walk] What does the alga get from the fungus?",
      "[step] Read the question and spot the key words, which are alga and get. || Question: What does the alga get from the fungus?",
      "[step] Find the sentence in the story that is about the alga and what it has. || Paragraph:  The cells of the alga live tangled in the fungus, where they have a moist, protected home.",
      "[step] Read each choice, and cross out any one that the story doesn't say. || a. Food from the fungus   (crossed out)\nb. A moist, protected home\nc. A new name   (crossed out)\nd. Nothing at all   (crossed out)",
      "[step] One choice is left, and the story backs it up, so that's your answer. || Answer:  b",
      "",
      "[walk] Try one: what does the fungus get from the alga?",
      "[step] The last sentence of the story is about the fungus and what it gets. || Paragraph:  In return, the fungus gets food from the alga.",
      "[step] So the answer is the choice that says food from the alga. || Answer:  food from the alga"
    ]},

    { title: "True or False", s: [
      "In this part you get a statement, and you write True if the story says it and False if the story says something different.",
      "Find the sentence the statement is about, and hold the two up side by side.",
      "Watch for little words like only, never and always, because one small word can turn a true sentence into a false one.",
      "If the statement is false, the story tells you what is really true.",
      "",
      "[story] Sam's guide said lichens feed animals such as reindeer and caribou.",
      "She also said lichens are easily harmed by air pollution.",
      "So people watch how well lichens grow to check the air.",
      "",
      "[walk] Is it true that reindeer and caribou eat lichens?",
      "[step] Find the sentence about animals that eat lichens. || Paragraph:  Sam's guide said lichens feed animals such as reindeer and caribou.",
      "[step] The story says reindeer and caribou are fed by lichens, and that matches the statement. || Statement  =  Story",
      "[step] They match, so the answer is true. || Answer:  True",
      "",
      "[walk] Is it true that lichens grow well in very dirty air?",
      "[step] Find the sentence about dirty air, which the story calls air pollution. || Paragraph:  She also said lichens are easily harmed by air pollution.",
      "[step] The story says pollution harms lichens, and the statement says they grow well, so they don't match. || Statement  ≠  Story",
      "[step] They don't match, so the answer is false, and the story tells you what is really true. || Answer:  False.  Lichens are easily harmed by air pollution."
    ]},

    { title: "Key Words", s: [
      "In this part you get a clue, and you type the one word that the story uses for it.",
      "The word is nearly always in the story right next to its meaning, so look for a sentence that says something like is called or means.",
      "Type the word exactly as the story spells it, and you don't need to write a whole sentence.",
      "",
      "[story] Sam's guide said that a fungus and an alga living together are called a lichen.",
      "She said they live in symbiosis, which means a close relationship between two organisms.",
      "",
      "[walk] What is a close relationship between two organisms called?",
      "[step] Look for the clue words close relationship, and find the sentence that has them. || Paragraph:  She said they live in symbiosis, which means a close relationship between two organisms.",
      "[step] The word sits right before the words which means, so it is the word being explained. || symbiosis  ←  which means",
      "[step] Type just that one word. || Answer:  symbiosis",
      "",
      "[walk] Try one: what is a fungus and an alga living together called?",
      "[step] The first sentence says they are called a lichen. || Paragraph:  ...a fungus and an alga living together are called a lichen.",
      "[step] Type the word. || Answer:  lichen"
    ]},

    { title: "Think It Through", s: [
      "In this part you write a short answer, and the answer is a sentence from the story.",
      "Each question tells you which paragraph to look in, so go to that paragraph and don't read the whole story again.",
      "In that paragraph one sentence is printed in bold italic, and that sentence is your answer, so copy it word for word onto your answer line.",
      "",
      "[story] Sam's guide stopped beside a gray-green patch on a tree.",
      "She said lichens are easily harmed by air pollution, so people can watch them to check the air.",
      "",
      "[walk] How can people use lichens to check the air? (Paragraph 1)",
      "[step] The question names paragraph 1, so go straight to it. || Paragraph 1",
      "[step] Look for the sentence in bold italic, because that's the one that answers the question. || She said lichens are easily harmed by air pollution, so people can watch them to check the air.",
      "[step] Copy that sentence exactly onto your answer line. || Answer:  She said lichens are easily harmed by air pollution, so people can watch them to check the air."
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
      "Watch the video in the panel at the top if you'd like to see fungi explained a second way.",
      "Then press Show The Worksheet below.",
      "Read the story once, all the way through, and then do one part at a time.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a question gets stuck, scroll back up to the part with the same name and follow that example one line at a time."
  ] }
};
