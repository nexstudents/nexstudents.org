/* science/why-we-could-not-live-without-fungi-homework-help
   Grade 7 · science · HOMEWORK HELP for Life Science U9-L3.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab cards, no multiple choice
   under it, click to reveal the worksheet. This sheet is a READING sheet (a one-page story,
   then Check What You Read, True or False, Key Words, Think It Through), so the page teaches
   HOW to answer each kind of question, using a small made-up story of our own.
   The example story is about the lesson's last section (cure it or prevent it), which the
   sheet does not use, so nothing here repeats the sheet's story or any of its answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Facts from the U9-L3 lesson (Merrill Life Science). */
'use strict';

module.exports = {
  id: "science/why-we-could-not-live-without-fungi-homework-help",
  slug: "why-we-could-not-live-without-fungi-homework-help",
  title: "Homework Help: Why We Could Not Live Without Fungi",
  unit: "Life Science &middot; U9-L3",
  helpFor: "science/why-we-could-not-live-without-fungi",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 9, unitTitle: "Protists and Fungi", n: 3.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Science",
    blurb: "How to do every part of the Why We Could Not Live Without Fungi homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the U9-L3 reading sheet on his own: read the story once, find the paragraph a question is about, then find the sentence that holds the answer.",
    markers: [
      "SHEET Check What You Read: four choices, cross out the ones the story does not back up.",
      "SHEET True or False: find the sentence, compare, and watch for words like only, never and always.",
      "SHEET Key Words: a clue, and he types the word the story uses. SHEET Think It Through: copy the bold italic sentence in the paragraph the question names.",
    ],
    method: "FIND THE PARAGRAPH, THEN THE SENTENCE. One worked example per sheet part on a short made-up story, then a Try One where it helps.",
    exampleOnly: ["A town with a mosquito problem deciding between cure and prevention, from the lesson's last section. None of the sheet's story, items or answers."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U9-L3 lesson.",
    unclear: "",
  },

  sheet: { slug: "why-we-could-not-live-without-fungi-homework", subject: "science", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U9-L3", "Fungi and Medicine"],
  dek: "How to answer every part of the fungi and medicine sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Why We Could Not Live Without Fungi homework sheet alone. It walks through each part of the sheet with a worked example on a different story, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Answering from memory instead of from the story. Every answer is in the story, so send your student back to the paragraph.",
        "True or False. A statement with a word like only, never or always is a signal to read the sentence slowly.",
        "Think It Through. The answer is the bold italic sentence in the named paragraph, copied exactly."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "SHQEXn_E-bw", title: "The Discovery of Penicillin and How It Changed Medicine Forever!  Science for young learners.", channel: "Ignite",
          why: "The penicillin story told for kids, which is where the lesson starts. Preview it first, since it was not watched." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet starts with a one-page story about a boy and his grandfather, and then it asks you questions about what you just read.",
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
      "Fungi have given people three kinds of medicine.",
      "One kind fights bacteria, one fights a virus, and one helps a body keep a new organ that was put in.",
      "Each medicine works on one kind of thing, so a medicine that is great for one problem may do nothing for another.",
      "No medicine is perfect, because some stop working after a while, and some come with a price.",
      "There is also a big question about whether it is better to cure a disease or to prevent it.",
      "The story on your sheet tells about all of this, so read it slowly and take your time."
    ]},

    { title: "Check What You Read", s: [
      "In this part each question has four choices, and you pick the one that the story says is right.",
      "Don't pick the choice that just sounds smart, because the story has to back up your answer.",
      "The trick is to cross out the wrong choices one at a time until one is left.",
      "",
      "Here is a short story of our own, about something different from your sheet.",
      "",
      "[story] Maya's town had a lot of mosquitoes every summer.",
      "Some people at the town meeting said the money should go to medicines for the people who were already sick.",
      "Others said the town should control the mosquitoes, so that fewer people ever got sick.",
      "",
      "[walk] Why did some people want to control the mosquitoes?",
      "[step] Read the question and spot the key words, which are control and mosquitoes. || Question: Why did some people want to control the mosquitoes?",
      "[step] Find the sentence in the story that talks about controlling the mosquitoes. || Paragraph:  Others said the town should control the mosquitoes, so that fewer people ever got sick.",
      "[step] Read each choice, and cross out any one that the story doesn't say. || a. So the mosquitoes would grow bigger   (crossed out)\nb. So fewer people would ever get sick\nc. So the town could sell medicine   (crossed out)\nd. So nobody would hold a meeting   (crossed out)",
      "[step] One choice is left, and the story backs it up, so that's your answer. || Answer:  b",
      "",
      "[walk] Try one: what did the first group want the money to go to?",
      "[step] The sentence about the first group is the one that starts with some people. || Paragraph:  Some people at the town meeting said the money should go to medicines for the people who were already sick.",
      "[step] So the answer is the choice that says medicines for the sick. || Answer:  medicines for the people who were already sick"
    ]},

    { title: "True or False", s: [
      "In this part you get a statement, and you write True if the story says it and False if the story says something different.",
      "Find the sentence the statement is about, and hold the two up side by side.",
      "Watch for little words like only, never and always, because one small word can turn a true sentence into a false one.",
      "If the statement is false, the story tells you what is really true.",
      "",
      "[story] A cure helps the person who is already sick.",
      "Prevention keeps the next person from getting sick at all.",
      "In the end the town decided that both ideas were real, and it worked on both.",
      "",
      "[walk] Is it true that the town worked on both ideas?",
      "[step] Find the sentence about what the town decided. || Paragraph:  In the end the town decided that both ideas were real, and it worked on both.",
      "[step] The story says the town worked on both, and that matches the statement. || Statement  =  Story",
      "[step] They match, so the answer is true. || Answer:  True",
      "",
      "[walk] Is it true that prevention is only for people who are already sick?",
      "[step] Find the sentence about prevention. || Paragraph:  Prevention keeps the next person from getting sick at all.",
      "[step] The story says prevention is for the next person, and the statement says it is only for people who are already sick, so they don't match. || Statement  ≠  Story",
      "[step] They don't match, so the answer is false, and the story tells you what is really true. || Answer:  False.  Prevention keeps the next person from getting sick at all."
    ]},

    { title: "Key Words", s: [
      "In this part you get a clue, and you type the one word that the story uses for it.",
      "The word is nearly always in the story right next to its meaning, so look for a sentence that says something like is called or means.",
      "Type the word exactly as the story spells it, and you don't need to write a whole sentence.",
      "",
      "[story] Maya's teacher said that helping a person who is already sick is called a cure.",
      "She said that stopping a disease before anyone gets it is called prevention.",
      "",
      "[walk] What is it called when you stop a disease before anyone gets it?",
      "[step] Look for the clue words stopping a disease, and find the sentence that has them. || Paragraph:  She said that stopping a disease before anyone gets it is called prevention.",
      "[step] The word sits right after the words is called, so it is the word being explained. || is called  →  prevention",
      "[step] Type just that one word. || Answer:  prevention",
      "",
      "[walk] Try one: what is it called when you help a person who is already sick?",
      "[step] The first sentence says that helping a sick person is called a cure. || Paragraph:  ...helping a person who is already sick is called a cure.",
      "[step] Type the word. || Answer:  cure"
    ]},

    { title: "Think It Through", s: [
      "In this part you write a short answer, and the answer is a sentence from the story.",
      "Each question tells you which paragraph to look in, so go to that paragraph and don't read the whole story again.",
      "In that paragraph one sentence is printed in bold italic, and that sentence is your answer, so copy it word for word onto your answer line.",
      "",
      "[story] The town meeting went on for a long time.",
      "In the end the town decided that both ideas were real, and it worked on both.",
      "",
      "[walk] What did the town decide? (Paragraph 1)",
      "[step] The question names paragraph 1, so go straight to it. || Paragraph 1",
      "[step] Look for the sentence in bold italic, because that's the one that answers the question. || In the end the town decided that both ideas were real, and it worked on both.",
      "[step] Copy that sentence exactly onto your answer line. || Answer:  In the end the town decided that both ideas were real, and it worked on both."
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
      "Watch the video in the panel at the top if you'd like to see the story of medicine from fungi told a second way.",
      "Then press Show The Worksheet below.",
      "Read the story once, all the way through, and then do one part at a time.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a question gets stuck, scroll back up to the part with the same name and follow that example one line at a time."
  ] }
};
