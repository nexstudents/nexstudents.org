/* english/tone-homework-help
   Grade 7 · English · HOMEWORK HELP for U3-L5.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no word cards, no questions, then
   Show The Worksheet (`sheet.reveal`). Every example passage is OUR OWN, never the sheet's
   story, people or clue words.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the U3-L5 lesson. */
'use strict';

module.exports = {
  id: "english/tone-homework-help",
  slug: "tone-homework-help",
  title: "Homework Help: Tone",
  unit: "Literature · U3-L5",
  helpFor: "english/tone",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 3, unitTitle: "Do the Right Thing", n: 5.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "English",
    blurb: "How to do every part of the Tone homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the tone homework sheet on his own: name a writer's attitude from the clue words, tell tone from mood, spot sarcasm, and sort clue words by the feeling they carry.",
    markers: [
      "SHEET parts: Check What You Read, True or False, Key Words, Warm or Harsh, Think It Through.",
      "The sort asks whether a clue word is gentle and friendly (warm) or rough and unpleasant (harsh).",
    ],
    method: "FIND THE FEELING WORDS, THEN ASK WHAT ATTITUDE WOULD CHOOSE THEM. Five example passages with five different tones, one worked example per sheet part, then a Try One, all on our own text.",
    exampleOnly: ["A rainy bus ride, a birthday cake, a gym class, a dentist visit and a lost game. Our passages, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U3-L5 lesson.",
    unclear: "",
  },

  sheet: { slug: "tone-homework", subject: "english", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U3-L5", "Tone"],
  dek: "How to do every part of the tone sheet, with plenty of examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Tone homework sheet alone. It teaches tone with several short example passages of our own, walks through each part of the sheet, and then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Mixing up tone and mood. Tone is what the writer feels about the subject, and mood is what the reader feels.",
        "Naming a tone from a hunch. The tone has to come from clue words, so point to the words first.",
        "Naming one tone for the whole piece. A writer's attitude can change, so read to the end before you decide."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "FP_DGIumkho", title: "Mood and Tone Mini Lesson with Terms and Examples- Perfect for Middle School!", channel: "Teaching Intentionally",
          why: "A short lesson on tone and mood with examples, made for middle school." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet gives you a short story, and then it asks questions about it in five parts.",
      "The questions are about tone, which is how a writer feels about the subject.",
      "Every answer is in the story, so you never have to guess.",
      "Your job is to read once, and then go back and find the paragraph each question names.",
      "",
      "[walk] The plan for the whole sheet.",
      "[step] Read the story once, all the way through, without stopping. || Step 1:  read it all",
      "[step] Read a question, and find the paragraph it names. || Step 2:  find the paragraph",
      "[step] Look at the feeling words in that paragraph, and answer from them. || Step 3:  use the words"
    ]},

    { title: "What Tone Is", s: [
      "Tone is the attitude of a writer or speaker toward the person, the subject or the thing being talked about.",
      "An attitude is how someone feels about something, like thankful, bored, proud, angry or nervous.",
      "When you talk, your voice shows the tone, because you can sound happy or grumpy.",
      "A writer has no voice on the page, so the tone has to live in the words the writer picks and the details the writer puts in.",
      "Those words are called clue words, and they are your evidence.",
      "",
      "Here is the whole skill in one question, and you can use it on any passage.",
      "",
      "[walk] The tone question.",
      "[step] Find the words that carry a feeling. || Step 1:  circle the feeling words",
      "[step] Ask what attitude would make a writer choose those words. || Step 2:  what attitude?",
      "[step] Name the tone, and say which words prove it. || Step 3:  name it and prove it"
    ]},

    { title: "Five Examples With Five Different Tones", s: [
      "Here are five short passages, and each one has a different tone.",
      "Read each one, look for the clue words, and notice how the words show the attitude.",
      "",
      "[ex] The rain tapped on the bus window like a drum, and Marcus pressed his nose to the glass, grinning at every puddle.",
      "",
      "The tone is joyful, because the clue words are tapped like a drum, grinning and pressed his nose, which all show someone enjoying himself.",
      "",
      "[ex] The movie dragged on and on, and Tessa stared at the ceiling tiles and counted them again.",
      "",
      "The tone is bored, because the clue words are dragged on and on, stared at the ceiling and counted them again.",
      "Counting ceiling tiles twice is what you do when nothing else is worth looking at.",
      "",
      "[ex] The referee blew his whistle again, and Carlos slammed the ball down so hard that it bounced over the fence.",
      "",
      "The tone is angry, because the clue words are slammed and so hard that it bounced over the fence.",
      "Nobody slams a ball that hard when they feel calm.",
      "",
      "[ex] Grandma set the birthday cake on the table, and Lucy stood tall and looked at every guest to be sure they saw it.",
      "",
      "The tone is proud, because the clue words are stood tall and looked at every guest.",
      "Lucy wants every person in the room to see what she made, and that's what pride looks like.",
      "",
      "[ex] The dentist's chair loomed in the corner, and Owen counted the steps to the door with a dry mouth.",
      "",
      "The tone is nervous, because the clue words are loomed, counted the steps to the door and dry mouth.",
      "",
      "It works the same way every time: point at the words first, and name the tone second."
    ]},

    { title: "The Same Facts With Two Different Tones", s: [
      "A writer can describe the exact same thing and make you feel two different ways, because the facts stay the same and only the word choices change.",
      "",
      "[ex] The old gym had high windows, a shiny floor and a scoreboard that buzzed to life each Friday night.",
      "",
      "That writer likes the gym, because the clue words are shiny and buzzed to life.",
      "",
      "[ex] The old gym had narrow windows, a scuffed floor and a scoreboard that squawked each Friday night.",
      "",
      "That writer is annoyed by the gym, because the clue words are narrow, scuffed and squawked.",
      "Each of those words is a small complaint.",
      "",
      "The room didn't change, but the writer's attitude did, and you can find it in the words."
    ]},

    { title: "Sarcasm", s: [
      "Sarcasm is saying the opposite of what you mean so that it stings or makes fun.",
      "A sarcastic line often sounds nice on the surface, so you have to check the situation around it.",
      "",
      "[ex] Mia spilled her juice all over the clean floor, and her brother said, \"Wow, you are so graceful.\"",
      "",
      "The brother said the opposite of what he meant, so the tone is sarcastic.",
      "Nobody who just spilled juice all over the floor is graceful, and he knows it.",
      "",
      "[ex] Mia carried six plates to the table without dropping one, and her brother said, \"Wow, you are so graceful.\"",
      "",
      "This time the same words are sincere, which means honest, because the situation backs them up.",
      "To tell the difference, ask whether the words match what just happened."
    ]},

    { title: "Tone Is Not Mood", s: [
      "Tone and mood sound alike, but they belong to different people.",
      "Tone is what the writer feels about the subject, and mood is the feeling you get as the reader.",
      "The two are often close, but they aren't always the same thing.",
      "",
      "[ex] The writer sneered at the fussy rules of the club, but you the reader felt amused by the silly list.",
      "",
      "The writer looks down on those rules, so the tone is scornful, but you were laughing, so the mood is amused.",
      "A good trick is to ask who has the feeling: if it's the writer, it's tone, and if it's you, it's mood."
    ]},

    { title: "When the Tone Changes", s: [
      "A writer's attitude can shift as a piece goes on, which is why you read all the way to the end before you settle on one tone.",
      "",
      "[ex] Ben dragged his feet toward the field, grumbling the whole way, but when he saw his friends waving he broke into a run and shouted their names.",
      "",
      "The tone starts out reluctant, because of dragged his feet and grumbling, and then it turns eager, because of broke into a run and shouted.",
      "When a piece changes, say both tones and name the words that mark the turn."
    ]},

    { title: "Check What You Read", s: [
      "This part is multiple choice, and each question names the paragraph the answer is in.",
      "Read the paragraph again, point at the words that prove an answer, and then choose.",
      "",
      "[walk] A made-up question on a made-up paragraph.",
      "[story] The soccer field was a swamp of mud, the wind bit through every jacket, and the bench felt like a block of ice.",
      "[step] The question is which words show the writer's attitude toward the field, so look for the feeling words. || circle: swamp, bit, ice",
      "[step] Swamp, bit and block of ice are all rough, unpleasant words. || rough words",
      "[step] So the attitude is that the writer dislikes the field, and the choice about harsh weather and a gloomy tone fits best. || Answer:  dislike, gloomy",
      "",
      "You can cross out any choice that talks about happy words, because those words aren't in the paragraph.",
      "If you can point to the words that prove your choice, you've got the right answer."
    ]},

    { title: "True or False", s: [
      "Each line is a statement, and you decide if it is True or False.",
      "A false statement usually changes one small thing, so read it slowly.",
      "Then go back to the paragraph and find the line that proves it either way.",
      "",
      "[walk] Three made-up statements about the soccer field paragraph above.",
      "[step] The statement says the wind was cold, and the story says it bit through every jacket, so it is True. || True",
      "[step] The statement says the bench felt warm, but the story says it felt like a block of ice, so it is False. || False",
      "[step] The statement says the writer used rough words, and swamp and bit are rough, so it is True. || True",
      "",
      "Watch for words like always, never and only, because one wrong word can turn a true line into a false one."
    ]},

    { title: "Key Words", s: [
      "A key word question asks for one word, or a few, and the word is in the story.",
      "Read the question, find the paragraph it names, and look for the word that answers it.",
      "Type the word just the way the story spells it.",
      "",
      "[walk] A made-up key word question.",
      "[story] Pip loved the word hullabaloo, and he said it was the name for a noisy, excited crowd.",
      "[step] The question is what Pip called a noisy, excited crowd, so find the sentence about the crowd. || find: crowd",
      "[step] The sentence says hullabaloo is the name for a noisy, excited crowd. || hullabaloo = a noisy, excited crowd",
      "[step] That is the answer, written just as the story has it. || Answer:  hullabaloo",
      "",
      "When the question asks for a term, like a kind of feeling, look for the sentence that explains it, because the term usually sits right next to its meaning."
    ]},

    { title: "Warm or Harsh", s: [
      "This part is a sort, which means you read each clue word and write WARM or HARSH next to it.",
      "A warm word is friendly, soft or pleasant, like a hug or a sunny afternoon.",
      "A harsh word is rough or unpleasant, like a scrape or a sour taste.",
      "Ask yourself how the word would feel if someone said it about you or your room.",
      "",
      "[walk] Sort these clue words from a made-up paragraph about a bakery.",
      "[step] The word fluffy is soft and nice, so it is WARM. || WARM",
      "[step] The word burnt is unpleasant, so it is HARSH. || HARSH",
      "[step] The word cheery is friendly, so it is WARM. || WARM",
      "[step] The word grimy is rough and dirty, so it is HARSH. || HARSH",
      "",
      "[walk] Try one: the word gloomy.",
      "[step] Ask how it feels, and a gloomy room is dark and sad, so it is HARSH. || HARSH",
      "[step] If the word were glowing, it would be WARM. || glowing = WARM",
      "",
      "A word on the sheet may be neutral in real life, so use the paragraph it came from to decide."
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
      "On the first read, ask yourself just one thing: how does the writer feel about the subject?",
      "Then go question by question, and for each one find the paragraph it names before you answer.",
      "Always point at the clue words first, because the words are your evidence.",
      "If a character says something nice in a bad situation, check for sarcasm."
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
