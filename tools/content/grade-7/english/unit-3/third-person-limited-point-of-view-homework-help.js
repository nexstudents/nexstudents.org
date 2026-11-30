/* english/third-person-limited-point-of-view-homework-help
   Grade 7 · English · HOMEWORK HELP for U3-L4.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no word cards, no questions, then
   Show The Worksheet (`sheet.reveal`). Every example passage is OUR OWN, with our own people and
   places, never the sheet's story or answers.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the U3-L4 lesson. */
'use strict';

module.exports = {
  id: "english/third-person-limited-point-of-view-homework-help",
  slug: "third-person-limited-point-of-view-homework-help",
  title: "Homework Help: Third-Person Limited Point of View",
  unit: "Literature · U3-L4",
  helpFor: "english/third-person-limited-point-of-view",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 3, unitTitle: "Do the Right Thing", n: 4.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "English",
    blurb: "How to do every part of the Third-Person Limited Point of View homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the third-person limited homework sheet on his own: tell whose mind the narrator is in, sort lines as inside or outside that mind, and name what the reader cannot know.",
    markers: [
      "SHEET parts: Check What You Read, True or False, Key Words, Inside or Outside, Think It Through.",
      "The sort asks whether a line shows a thought, a feeling or a want (inside) or only what the character sees, hears or does (outside).",
    ],
    method: "TWO TOOLS, the same as the lesson: mark the lines that show one mind, then ask what you cannot know. One worked example per sheet part on our own short paragraphs, then a Try One.",
    exampleOnly: ["A skate park, a lost-and-found desk, a science fair, an airport and a spelling bee. Our scenes, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The U3-L4 lesson and the first-person versus third-person idea from the last lesson.",
    unclear: "",
  },

  sheet: { slug: "third-person-limited-point-of-view-homework", subject: "english", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "U3-L4", "Third-Person Limited"],
  dek: "How to do every part of the third-person limited sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Third-Person Limited homework sheet alone. It teaches the skill with short example passages of our own, walks through each part of the sheet, and then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Mixing up what the character does with what the character thinks. An action is outside her mind, and a wish or a worry is inside it.",
        "Thinking the narrator is the character. The narrator says he, she or they and never I, even though he stays close to one person.",
        "Answering from memory. Every answer is in the story, so go back and find the paragraph the question names."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "_YNXPW8Jnak", title: "3rd Person POV: See Everything with Omniscient, Limited, and Objective (Point of View Tutorial)", channel: "The ELA Connection",
          why: "Defines third-person limited with examples and sets it beside the other third-person types." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet gives you a short story to read, and then it asks questions about it in five parts.",
      "Every question is about one thing, which is whose mind the narrator lets you into and what stays hidden.",
      "You don't need to know anything outside the story, because every answer is sitting in a paragraph on the page.",
      "Your job is to read once, and then go back and find the paragraph each question points to.",
      "",
      "[walk] The plan for the whole sheet.",
      "[step] Read the story once, all the way through, without stopping. || Step 1:  read it all",
      "[step] Read a question, and find the paragraph it names. || Step 2:  find the paragraph",
      "[step] Answer from that paragraph, and nothing else. || Step 3:  answer from it"
    ]},

    { title: "What Third-Person Limited Means", s: [
      "A story has a narrator, which is the voice telling it.",
      "In third person the narrator stands outside the story and says he, she or they, and never I.",
      "Third-person limited adds one more rule, which is that the narrator only lets you inside the head of one character.",
      "Picture one small lamp lit inside one person's head, where everything outside its glow stays dark.",
      "",
      "Here is the same moment told three different ways, so you can feel the difference.",
      "",
      "[ex] I stood at the edge of the skate park and my stomach twisted, because I had never tried the big ramp.",
      "",
      "That one is first person, because the narrator says I and is a character in the story.",
      "",
      "[ex] Theo stood at the edge of the skate park and his stomach twisted, because he had never tried the big ramp.",
      "",
      "That one is third-person limited, because the narrator says Theo and his, and we are still inside Theo's feelings.",
      "The clue words are the name Theo, the word he or his, and a twisting stomach that only Theo can feel.",
      "",
      "[ex] Theo stood at the edge of the skate park and worried, while the girl beside him wondered if he would quit and the man at the fence thought about his lunch.",
      "",
      "That one is third person but not limited, because the narrator jumps into three minds.",
      "If you can hear the private thoughts of only one person, and everyone else is just seen from the outside, you are reading third-person limited."
    ]},

    { title: "Whose Mind Are We In?", s: [
      "A lot of questions on the sheet ask you to name the character whose mind you're in.",
      "To find out, look for the person whose thoughts and feelings you're told, because that's the one the narrator shows from the inside.",
      "",
      "[walk] A short passage, and whose mind it is.",
      "[story] Rosa pushed open the door of the lost-and-found office and hoped nobody would laugh at the pink backpack she was looking for.",
      "[story] The clerk behind the desk glanced up and kept typing.",
      "[step] Look for a thought or a feeling, and Rosa hoped nobody would laugh, which is a thought. || hoped = inside Rosa",
      "[step] Now look at the clerk, where we only see him glance up and keep typing, so we get nothing from inside him. || glanced, typing = outside",
      "[step] So we are in Rosa's mind, and the clerk is someone we only watch. || Answer:  Rosa",
      "",
      "[walk] Try one: whose mind are we in?",
      "[story] Grandpa Joe carried the trophy to the front of the gym, feeling proud and nervous at the same time.",
      "[story] The team cheered, and one boy near the back looked at his shoes.",
      "[step] The narrator tells us Grandpa Joe felt proud and nervous, and that is a feeling from the inside. || proud, nervous = inside Grandpa Joe",
      "[step] We only see the boy look at his shoes, so we don't know why. || looked at his shoes = outside",
      "[step] The answer is Grandpa Joe. || Answer:  Grandpa Joe"
    ]},

    { title: "Tool One: Inside Lines and Outside Lines", s: [
      "The first tool is to sort each line of a story into two piles.",
      "An inside line tells what the character thinks, feels or wants, and an outside line only tells what the character sees, hears or does.",
      "A quick test is to ask whether a camera could film it, because a camera can film a person running but it can't film a worry, so a worry is an inside line.",
      "",
      "Here are six lines about an imaginary girl named Priya, who is waiting for a big envelope.",
      "",
      "[ex] Priya wanted the envelope to be thin, because thin meant good news.",
      "",
      "That one is inside, because it tells what she wants and what she believes.",
      "",
      "[ex] The mail carrier waved and drove away.",
      "",
      "That one is outside, because a camera could film it, and it only shows what Priya sees.",
      "It tells you what happened, but not how Priya feels about it.",
      "",
      "[ex] Her hands were so cold that she could barely hold the letter.",
      "",
      "That one is inside, because it is a feeling in her body that only she can notice.",
      "You could watch her hands all day and never know they were cold, unless the narrator told you.",
      "",
      "[ex] A dog barked two houses down.",
      "",
      "That one is outside, because it is a sound she hears and not something she thinks.",
      "",
      "[ex] She ripped the flap open and read the first line.",
      "",
      "That one is outside, because it is an action a camera could film.",
      "",
      "[ex] She was sure that everyone in her family was about to be disappointed.",
      "",
      "That one is inside, because it is a fear in her head, and only her mind can hold it."
    ]},

    { title: "Tool Two: What You Can't Know", s: [
      "The second tool is to ask what the reader cannot know.",
      "Since the narrator stays with one character, every other character is a closed door.",
      "You can see what they do and hear what they say, but not what they think.",
      "",
      "[walk] A passage, and what stays hidden.",
      "[story] Kai set his science project on the table and prayed the judge would not notice the crooked label.",
      "[story] The judge leaned in, wrote something on her clipboard and moved on to the next table.",
      "[step] We are in Kai's mind, because we're told what he was hoping, and a camera can't film a hope. || inside Kai",
      "[step] We can't know what the judge thought, because the narrator never goes into her head. || judge = hidden",
      "[step] We can't know what she wrote either, because Kai could not see it. || writing = hidden",
      "[step] So the answer is anything about the judge's thoughts or her notes. || Answer:  the judge's mind",
      "",
      "[walk] Try one: what can't the reader know?",
      "[story] Ana waved at her cousin across the airport, and her heart jumped.",
      "[story] Her cousin looked right at her, turned around and walked the other way.",
      "[step] We are in Ana's mind, because her heart jumped. || inside Ana",
      "[step] We can't know why the cousin turned away, because we only see what Ana sees. || cousin = hidden",
      "[step] The reader can't know the cousin's reason. || Answer:  why the cousin turned away"
    ]},

    { title: "What Third-Person Limited Does To a Reader", s: [
      "Some questions ask what this point of view does to you as a reader, and two answers work for any story.",
      "First, you only know what that one character knows, so some things stay a mystery until the character finds them out.",
      "Second, you feel close to that character, because you're living inside their worries.",
      "",
      "[ex] Jonah hurried into the hall because he was sure he had left the oven on, and nobody else in the house knew he was worried.",
      "",
      "Here you feel Jonah's worry because his is the only mind you can enter, and you don't know yet whether he was right.",
      "So when a question asks about the effect, think of three ideas: you feel close, some things stay a mystery, and you only get one person's mind."
    ]},

    { title: "Check What You Read", s: [
      "This part is multiple choice, and each question names the paragraph the answer is in.",
      "Don't pick the choice that sounds good, and don't pick from memory.",
      "Go to the paragraph, read it again, and then match one choice to what it says.",
      "",
      "[walk] A made-up question on a made-up paragraph.",
      "[story] Mara stood on the dock and watched the boat leave without her.",
      "[story] She was angry at herself for sleeping late, but she kept her face calm so the captain wouldn't see.",
      "[step] The question is why Mara kept her face calm, so find the line that talks about her face. || find: face calm",
      "[step] The line says she kept it calm so the captain wouldn't see. || so the captain wouldn't see",
      "[step] Now cross out the choices that don't match, like she was happy or the captain told her to. || cross out the wrong ones",
      "[step] The choice left is that she didn't want the captain to see her anger. || Answer:  she hid her anger",
      "",
      "The right choice came straight from the paragraph.",
      "If you can point to the words that prove your choice, you've got the right answer."
    ]},

    { title: "True or False", s: [
      "Each line is a statement, and you decide if it is True or False.",
      "A false statement usually changes one small thing, so read it slowly.",
      "Then go back to the paragraph and find the line that proves it either way.",
      "",
      "[walk] Three made-up statements about the dock story above.",
      "[step] The statement says Mara watched the boat leave, and the story says she watched it leave without her, so it is True. || True",
      "[step] The statement says the captain was angry at Mara, but the story never says that and it was Mara who was angry, so it is False. || False",
      "[step] The statement says Mara slept late, and the story says she was angry at herself for sleeping late, so it is True. || True",
      "",
      "Watch for words like always, never and only, because one wrong word can turn a true line into a false one."
    ]},

    { title: "Key Words", s: [
      "A key word question asks for one word, or a few, and the word is in the story.",
      "Read the question, find the paragraph it names, and look for the word that answers it.",
      "Type the word just the way the story spells it.",
      "",
      "[walk] A made-up key word question.",
      "[story] Eli kept a small notebook where he wrote down every bird he saw, and he called it his sightings book.",
      "[step] The question is what Eli called his notebook, so find the sentence about the notebook. || find: notebook",
      "[step] The words right after called are sightings book. || called it his sightings book",
      "[step] That is the answer, written just as the story has it. || Answer:  sightings book",
      "",
      "If a key word question asks you to name a kind of point of view, the paragraph will name it too, so find the term and copy it exactly."
    ]},

    { title: "Inside or Outside", s: [
      "This part is a sort, which means each line comes from a scene and you write INSIDE or OUTSIDE next to it.",
      "You already know the test: a thought, a feeling or a want is inside, and a sight, a sound or an action is outside.",
      "The sheet tells you which character's mind to use, so judge every line by that one person.",
      "",
      "[walk] Sort these lines about Noah, who is walking into a spelling bee.",
      "[step] Noah feared that he would forget the first word, and a fear is a thought, so it is INSIDE. || INSIDE",
      "[step] The judge rang a small bell, and we only hear it, so it is OUTSIDE. || OUTSIDE",
      "[step] Noah's mouth went dry, and that is how his body feels, so it is INSIDE. || INSIDE",
      "[step] The crowd clapped when he sat down, and we see and hear that, so it is OUTSIDE. || OUTSIDE",
      "",
      "[walk] Try one: Noah looked down at his shoes.",
      "[step] A camera could film that, and it tells no thought or feeling, so it is OUTSIDE. || OUTSIDE",
      "[step] If the line said he looked down because he was embarrassed, the reason would be INSIDE. || reason = INSIDE",
      "",
      "A tricky line can have both, like a sound and a feeling in the same sentence.",
      "When that happens, ask what the line mainly tells you about, and use the sheet's own paragraph to decide."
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
      "If the sentence has a name or a hard word in it, copy it slowly, one word at a time, so you don't skip a letter."
    ]},

    { title: "Before You Start", s: [
      "Read the whole story one time first, with no stopping.",
      "On the first read, ask yourself just one thing: whose mind am I in?",
      "Then go question by question, and for each one find the paragraph it names before you answer.",
      "If you're stuck on a sort line, ask whether a camera could film it, and if you're stuck on what the reader can't know, think of the other characters as closed doors."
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
