/* english/first-person-narrator-and-history-homework-help
   Grade 7 · English · HOMEWORK HELP for U3-L6.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no word cards, no questions, then
   Show The Worksheet (`sheet.reveal`). Every example passage is OUR OWN, never the sheet's
   story, people or answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the U3-L6 lesson. */
'use strict';

module.exports = {
  id: "english/first-person-narrator-and-history-homework-help",
  slug: "first-person-narrator-and-history-homework-help",
  title: "Homework Help: First-Person Narrator and History",
  unit: "Literature · U3-L6",
  helpFor: "english/first-person-narrator-and-history",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 3, unitTitle: "Do the Right Thing", n: 6.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "English",
    blurb: "How to do every part of the First-Person Narrator and History homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the first-person narrator homework sheet on his own: spot a first-person narrator, say what he can and cannot know, and gather three clues before reaching a conclusion.",
    markers: [
      "SHEET parts: Check What You Read, True or False, Key Words, Which Kind of Clue, Think It Through.",
      "The sort asks whether a clue is something a character says or does, or how the other characters react to him.",
    ],
    method: "THREE CLUES BEFORE A CONCLUSION. Look at what he says and does and how others react, then decide. Many short example passages, one worked example per sheet part, then a Try One, all on our own text.",
    exampleOnly: ["A train platform, a schoolhouse, a bakery and a prairie farm. Our scenes, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U3-L6 lesson and the point of view lessons before it.",
    unclear: "",
  },

  sheet: { slug: "first-person-narrator-and-history-homework", subject: "english", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U3-L6", "First-Person Narrator and History"],
  dek: "How to do every part of the first-person narrator sheet, with plenty of examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the First-Person Narrator and History homework sheet alone. It teaches the skill with short example passages of our own, walks through each part of the sheet, and then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Thinking the narrator knows everything. He only knows what he saw, heard, did and guessed.",
        "Deciding from one clue. One clue can be a coincidence, so look for three that point the same way.",
        "Mixing up the two kinds of clue. What a character says or does is one kind, and how the other characters react to him is the other."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "hIJsmZrRgrs", title: "Viewpoint Voyage: Narrative Point of View - First, Second, and Third-Person Perspective", channel: "Miacademy & MiaPrep Learning Channel",
          why: "Made for seventh graders, and it covers first-person point of view." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet gives you a short story told by a character, and then it asks questions about it in five parts.",
      "The questions are about who is telling the story, what that narrator can know, and how to work out a mystery from clues.",
      "Every answer is in the story, so you never have to guess.",
      "Your job is to read once, and then go back and find the paragraph each question names.",
      "",
      "[walk] The plan for the whole sheet.",
      "[step] Read the story once, all the way through, without stopping. || Step 1:  read it all",
      "[step] Read a question, and find the paragraph it names. || Step 2:  find the paragraph",
      "[step] Answer from that paragraph, and nothing else. || Step 3:  answer from it"
    ]},

    { title: "How to Spot a First-Person Narrator", s: [
      "Point of view is who is telling the story.",
      "In first person the narrator is a character in the story who says I, me and my, but in third person an outside voice tells it and says he, she or they.",
      "So the first thing to look for is the word I, and if that I is a character in the story, you're in first person.",
      "",
      "Here is the very same moment told two ways, so you can see the clue words.",
      "",
      "[ex] I ran up the school steps, and my heart pounded because I knew I was late.",
      "",
      "That one is first person, because the clue words are I, my and I knew, and the narrator is the runner himself.",
      "",
      "[ex] Hal ran up the school steps, and his heart pounded because he knew he was late.",
      "",
      "That one is third person, because the clue words are Hal, his and he, and an outside voice is telling it.",
      "Nothing happened differently, and only the voice telling it changed.",
      "",
      "Now look at the clue words in four more lines, and notice how I shows up each time.",
      "",
      "[ex] I counted the coins in my pocket twice, and I still came up short.",
      "",
      "[ex] My brother shouted from the barn, and I dropped my bucket and ran.",
      "",
      "[ex] I never told anyone what I saw behind the schoolhouse that night.",
      "",
      "[ex] We sat on the porch and I listened to the train whistle far away.",
      "",
      "All four are first person, because a character inside the story is telling it with I or we."
    ]},

    { title: "What a First-Person Narrator Can and Can't Know", s: [
      "A first-person narrator is a person inside the story, so the narrator can only tell you what they saw, heard, did and guessed.",
      "They can't read anyone else's mind, and they don't know what happens in a room they aren't in.",
      "So a first-person narrator often has to guess, and you can spot it in words like maybe, I thought and I guessed.",
      "",
      "[walk] A passage, and what the narrator can't know.",
      "[story] I watched the baker count the loaves twice and then frown at the empty shelf.",
      "[story] I figured that someone had been taking bread, but I could not be sure.",
      "[step] The narrator watched the baker count the loaves and frown, and anything seen can be reported. || saw it = can tell",
      "[step] The narrator says I figured and I could not be sure, and those words mean it's only a guess. || figured = a guess",
      "[step] Nobody can see inside the baker's head, so the narrator can't tell us what the baker was thinking. || baker's mind = can't know",
      "[step] The answer is that the narrator only knows what they saw and guessed. || Answer:  what they saw and guessed",
      "",
      "[walk] Try one: what can't the narrator know?",
      "[story] I stood outside the closed door of the principal's office and heard only low voices.",
      "[story] I could not make out a single word, so I could only wonder what they were saying.",
      "[step] The narrator heard low voices, and anything heard can be reported. || low voices = heard",
      "[step] The narrator couldn't make out a single word, so there's no way to know what was said. || words = can't know",
      "[step] The answer is what was said behind the door. || Answer:  the talk behind the door"
    ]},

    { title: "Evidence and Conclusions", s: [
      "Evidence is a clue in the text, and a conclusion is what you decide after putting several clues together.",
      "One clue can be a coincidence, but three clues that point the same way make a conclusion you can trust.",
      "The clues come from what a character says and does, and from how the other characters react to him.",
      "",
      "[walk] Work out a conclusion from three clues.",
      "[story] The new girl at school never ate lunch in the lunchroom, and I saw her tuck a small notebook into her sleeve whenever the teacher walked by.",
      "[story] Whenever somebody asked where she was from, she changed the subject, and the boys at her table went quiet and watched her.",
      "[step] Clue one is something she does, which is hide the notebook from the teacher. || clue 1:  hides notebook",
      "[step] Clue two is something she says, which is changing the subject about where she is from. || clue 2:  changes the subject",
      "[step] Clue three is how others react, because the boys went quiet and watched her. || clue 3:  others go quiet",
      "[step] All three point the same way, so a good conclusion is that she is keeping a secret. || Conclusion:  she is keeping a secret",
      "",
      "[walk] Try one: what do these three clues point to?",
      "[story] The postmaster smiled at everyone but checked his watch every time the clock tower rang.",
      "[story] He asked me to carry the mail bag because he had to leave early, and the clerks all winked at each other.",
      "[step] A clue he does is checking his watch whenever the clock rang. || clue 1:  checks his watch",
      "[step] A clue he says is that he has to leave early. || clue 2:  leaves early",
      "[step] A clue from others is that the clerks all winked. || clue 3:  clerks wink",
      "[step] Together they point to him slipping away to something planned in secret, though the narrator never says what. || Conclusion:  a planned secret"
    ]},

    { title: "Two Kinds of Clues, Lots of Examples", s: [
      "The sheet sorts clues into two groups, so it helps to see plenty of each.",
      "A DOES clue is something the character says or does, and a REACT clue is how the other characters behave around that character.",
      "",
      "Here are six lines about a boy named Wes, who is new in town.",
      "",
      "[ex] Wes locked the door of his cabin every time he went to the well.",
      "",
      "That is DOES, because it is something Wes does.",
      "Locking the door just to walk to the well means he's guarding something inside.",
      "",
      "[ex] The shopkeeper moved the good knives behind the counter when Wes walked in.",
      "",
      "That is REACT, because it shows how the shopkeeper behaves around Wes.",
      "A shopkeeper only hides the good knives from someone he doesn't trust yet.",
      "",
      "[ex] Wes said he had never been west of the river, but his boots were covered in red dust.",
      "",
      "That is DOES, because it is something Wes says and something he wears.",
      "His words and his boots don't agree, and that's a clue he might be hiding where he came from.",
      "",
      "[ex] The children in the lane stopped playing and whispered when he passed.",
      "",
      "That is REACT, because it shows how the children behave around him.",
      "Children whisper about a stranger when the grown-ups have been talking about him.",
      "",
      "[ex] Wes paid for his flour with a coin he turned over twice before handing it across.",
      "",
      "That is DOES, because it is something Wes does.",
      "",
      "[ex] The pastor shook his hand and invited him to supper.",
      "",
      "That is REACT, because it shows how the pastor behaves toward Wes.",
      "Not everyone in town is afraid of him, so the clues don't all point the same way yet.",
      "",
      "Notice that the REACT clues are about other people, even though they teach you about Wes."
    ]},

    { title: "Historical Fiction", s: [
      "Historical fiction is a made-up story set in the real past, so the people and the plot are invented, but the time and the place are real.",
      "When a first-person narrator tells it, the narrator is often looking back from many years later.",
      "",
      "[ex] My grandfather's wagon rolled into the town in 1871, and I was only six that spring.",
      "",
      "The clue words are a real year, wagon and I was only six, so this is a narrator looking back at the real past.",
      "Look for dates, old-time objects like lanterns, trains and wagons, and a narrator saying they remember."
    ]},

    { title: "Check What You Read", s: [
      "This part is multiple choice, and each question names the paragraph the answer is in.",
      "Read the paragraph again, point at the words that prove an answer, and then choose.",
      "",
      "[walk] A made-up question on a made-up paragraph.",
      "[story] I rode out to the far field with my father every morning that summer.",
      "[story] I did not know why he kept looking at the sky, but I guessed that he was worried about rain.",
      "[step] The question is why the narrator guessed, so find the line with the word guessed. || find: guessed",
      "[step] The line says I did not know why he kept looking at the sky. || did not know",
      "[step] A first-person narrator can't read anyone else's mind, not even a father's, so the narrator has to guess. || can't read minds",
      "[step] The right choice is that the narrator can only guess what other people are thinking. || Answer:  the narrator has to guess",
      "",
      "The right choice came straight from the paragraph.",
      "If you can point to the words that prove your choice, you've got the right answer."
    ]},

    { title: "True or False", s: [
      "Each line is a statement, and you decide if it is True or False.",
      "A false statement usually changes one small thing, so read it slowly.",
      "Then go back to the paragraph and find the line that proves it either way.",
      "",
      "[walk] Three made-up statements about the far field story above.",
      "[step] The statement says the narrator rode out with their father, and the story says they did, every morning, so it is True. || True",
      "[step] The statement says the narrator knew why the father looked at the sky, but the story says I did not know why, so it is False. || False",
      "[step] The statement says the narrator guessed about the rain, and the story says I guessed that he was worried about rain, so it is True. || True",
      "",
      "Watch for words like always, never and only, because one wrong word can turn a true line into a false one."
    ]},

    { title: "Key Words", s: [
      "A key word question asks for one word, or a few, and the word is in the story.",
      "Read the question, find the paragraph it names, and look for the word that answers it.",
      "Type the word just the way the story spells it.",
      "",
      "[walk] A made-up key word question.",
      "[story] The old surveyor called his measuring chain the long rope of the land, and he never let anyone else carry it.",
      "[step] The question is what the surveyor called his measuring chain, so find the sentence about the chain. || find: measuring chain",
      "[step] The words right after called are the long rope of the land. || called ... the long rope of the land",
      "[step] That is the answer, written just as the story has it. || Answer:  the long rope of the land",
      "",
      "On this sheet a key word is often a term from the first paragraphs, like the name for the person who tells a story.",
      "Look for the sentence that explains the term, because the term is usually right next to its meaning."
    ]},

    { title: "Which Kind of Clue?", s: [
      "This part is a sort, which means each line is a clue and you write DOES or REACT next to it.",
      "DOES means the clue is something the character says or does, and REACT means it's how the other characters behave around that character.",
      "A quick test is to ask who the sentence is mainly about.",
      "",
      "[walk] Sort these lines about a made-up traveler.",
      "[step] The traveler kept his hat low over his eyes, and that is something he does, so it is DOES. || DOES",
      "[step] The innkeeper locked the money box when the traveler came in, and that is how someone else behaves, so it is REACT. || REACT",
      "[step] The traveler asked for a room at the back, and that is something he says, so it is DOES. || DOES",
      "[step] The stable boy hid behind the barn door, and that is how someone else behaves, so it is REACT. || REACT",
      "",
      "[walk] Try one: the horses shied away as he came near.",
      "[step] The horses are the ones acting, and they are reacting to him, so it is REACT. || REACT",
      "",
      "If a line mentions both the character and someone else, ask which one is doing the action."
    ]},

    { title: "Think It Through", s: [
      "In this part you write an answer, and the answer is a sentence from the story.",
      "The question names a paragraph, and one sentence in it is printed in bold italic, so copy that sentence word for word as your answer.",
      "",
      "[walk] How to do a written answer.",
      "[step] Read the question and find the paragraph it names. || find the paragraph",
      "[step] Look for the sentence in bold italic. || find the bold italic sentence",
      "[step] Check that the sentence really answers the question. || does it answer?",
      "[step] Copy it exactly, with the same words in the same order. || copy it",
      "",
      "If the sentence has a hard word in it, copy it slowly, one word at a time, so you don't skip a letter."
    ]},

    { title: "Before You Start", s: [
      "Read the whole story one time first, with no stopping.",
      "On the first read, ask yourself just one thing: who is telling this story, and what can that person see?",
      "Then go question by question, and for each one find the paragraph it names before you answer.",
      "If a question asks for a conclusion, look for three clues that point the same way, and if you're stuck on a clue, ask whether it's something the character does or how other people react."
    ]}
  ],

  words: [],
  questions: [],

  todo: { title: "What To Do Now", s: [
      "Watch the video in the panel at the top if you'd like to hear it explained a second way.",
      "Then press Show The Worksheet below.",
      "Read the whole story once, and then take the questions in order, finding the paragraph each one names.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a part gets stuck, scroll back up to the part with the same name and follow that example one line at a time."
  ] }
};
