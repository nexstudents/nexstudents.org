/* science/peat-fuel-and-using-a-bog
   Grade 7 · science · unit 10 (book unit 10, "Introduction to Plants"), lesson 3.
   Its home is this folder. Built by tools/lessons.js. Edit the lesson here, not in
   the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written from the week 12/07 teach plan and
   Merrill Life Science (1994) printed pp246-247, "10-3 Science and Society: Peat Moss
   as Fuel" (the unit row said p245, fixed to 246), via the gather notes (paraphrased).
   Paul has not read it. Word cards: 3 (Bog, Peat, Nonrenewable). Fossil fuel is
   recapped in the story, not carded.
   Shape: a Science and Society weighing, like 8-2 and 7-3. A town decides whether to dig
   its bog. What a bog and peat are, the case for burning it, the case against, then
   "You Decide" as a notebook answer (no free-write mechanic exists, so it lives in
   `todo`, the same as 8-2, 7-3 and 2-4). The book's Mini-Lab (does moss hold much water?)
   is offered as an optional at-home try.

   🚨 ORIGINS RULE. The book says bogs "took nature 10,000 years to build", mentions
   7000-year-old bodies, and calls peat the first step toward coal. One short section,
   "How Old Is a Bog?", gives both accounts. What anyone can observe (peat grows slowly,
   it burns, bogs hold water) is stated plainly.
   ⚠️ ADDED FROM THE RECORD: the town council with two speakers. The book's examples
   (Ireland, the Maine power plant, bog bodies) are left out so the one world stays the
   town. No percentage or tonnage figures are used.
   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Genesis 2:15, keeping the garden.
   Choosing the scripture is his, so it goes in the review queue.
   ⚠️ The video passed oEmbed but nobody watched it. Preview it for any talk of
   evolution or millions of years before a student sees it. */
'use strict';

/* draws a small table with a header row; rows is a list of equal-length lists */
const table = (rows) => {
  const n = rows[0].length, w = [];
  for (let i = 0; i < n; i++) w[i] = Math.max(...rows.map((r) => [...r[i]].length)) + 2;
  const line = (l, m, r) => l + w.map((x) => "─".repeat(x)).join(m) + r;
  const row = (r) => "│" + r.map((c, i) => " " + c + " ".repeat(w[i] - 1 - [...c].length)).join("│") + "│";
  return [line("┌", "┬", "┐"), row(rows[0]), line("├", "┼", "┤")]
    .concat(rows.slice(1).map(row), [line("└", "┴", "┘")]).join("\n");
};

const WEIGH = [
  ["Side", "What it says"],
  ["For digging", "Peat is cheap, burns slowly and is found close to home"],
  ["Against digging", "Peat can't be replaced, burning it makes air pollution, and the bog is a home and a sponge"],
];
const SIDES = [
  ["The question", "What the world says", "What God tells us"],
  ["How long a bog takes to build", "About 10,000 years", "Not that long, since the ages rest on assumptions"],
  ["What both agree on", "Peat builds up slowly", "Peat builds up slowly"],
];

module.exports = {
  id: "science/peat-fuel-and-using-a-bog",
  slug: "peat-fuel-and-using-a-bog",
  title: "Peat, Fuel, and Using a Bog",
  unit: "Life Science &middot; U10-L3",
  seq: { unit: 10, unitTitle: "Meet the Plants", n: 3 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. Merrill Life Science pp246-247. ── */
  plan: {
    objective: "Give two reasons people burn peat and two reasons to protect bogs, then decide where you stand.",
    markers: [
      "BOOK, objectives: State two advantages of using peat as fuel. Understand the environmental cost of using peat as fuel.",
      "BOOK, You Decide! and the Mini-Lab, does moss hold much water.",
    ],
    method: "A SCIENCE-AND-SOCIETY WEIGHING: WHAT A BOG AND PEAT ARE -> THE CASE FOR BURNING IT -> THE CASE AGAINST -> YOU DECIDE, A WRITTEN ANSWER.",
    exampleOnly: [
      "Ireland, the Maine power plant and the bog bodies are the book's examples. The lesson uses its own town deciding whether to dig its bog as the one world.",
    ],
    digitize: "Reading engine, one Watch It Worked that sets the two sides in a table, find-in-text questions, and the You Decide as a notebook paragraph in the todo (no free-write mechanic exists). The Mini-Lab is an optional at-home try.",
    assumes: "RECAP mosses from 10-2 and fossil fuels from earth science. TEACH nonrenewable plainly.",
    unclear: "",
  },

  shelf: { grades: [7], subject: "Science",
    blurb: "A town sits next to a bog full of peat that could heat homes cheaply. Should it dig? Weigh both sides, then write what you think.",
    contains: [
      "What a bog is and how peat forms",
      "Two reasons people burn peat",
      "Two reasons to protect a bog",
      "How old a bog is, two accounts side by side",
      "A You Decide written answer, with no answer key",
      "An optional try at home: does moss hold much water?",
      "Three word cards, each with a check question",
    ] },
  eyebrow: ["Life Science", "U10-L3", "Meet the Plants"],
  dek: "A town can heat its homes with peat from the bog next door, or it can protect the bog. Here's what each side says, and then you decide.",

  scripture: {
    ref: "Genesis 2:15",
    text: "And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Your student gives two reasons people burn peat and two reasons to protect bogs, then writes what they think and why."
      ]},
      { h: "Key Concepts", p: [
        "A bog is wet, spongy ground made mostly of dead plants, with sphagnum moss on top. Peat is the dead moss that has built up and been pressed.",
        "Peat is cheap and burns slowly, which is why people use it. It is also nonrenewable, burning it pollutes the air, and a bog is a home for living things that also holds water and cleans it.",
        "There is no single right answer. The lesson asks for a judgment, with reasons."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Thinking the lesson wants one correct side. The notebook part is graded on clear reasons that take both sides seriously.",
        "Thinking a bog is just mud. It is a living place with its own plants and animals.",
        "Mixing up peat and the peat moss sold for gardens. They are related, but the lesson is about peat as fuel."
      ]},
      { h: "Both Sides", p: [
        "One short section gives two accounts of how old a bog is. The book says a bog takes about 10,000 years to build. Those who hold a young earth say the ages rest on assumptions about the past. Both agree peat builds up slowly, which is the point that matters for the decision."
      ]},
      { h: "Try It At Home (optional)", p: [
        "The book's Mini-Lab asks whether moss holds much water. At home you can try a version of it: weigh a handful of dry moss from a garden store, soak it in a bowl of water for 15 minutes, let it drain, and weigh it again. The difference is the water it held."
      ]},
      { h: "Book Pages", p: [
        "Merrill Life Science (1994), pages 246 and 247. Read free on archive.org: https://archive.org/details/merrilllifescien0000dani/page/271/mode/2up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "6sVJ3oaNEQk", title: "Canadian Peat Bog Harvesting & Restoration", channel: "OklahomaGardening",
          why: "Shows peat being harvested and a bog being restored. Preview it first, since it was not watched." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "6sVJ3oaNEQk", title: "Canadian Peat Bog Harvesting & Restoration", channel: "OklahomaGardening",
    why: "It shows peat being harvested and a bog being put back, which is the choice the town faces." },

  parts: [
    { title: "The Town Next to the Bog", s: [
      "Picture a small town with a big, soggy bog on its edge, and a town council that has to decide whether to dig it up.",
      "You met moss in the last lesson, and here's what a whole field of it can turn into.",
      "A {{bog}} is wet, spongy ground that drains badly and is made mostly of dead plants.",
      "The main plant is sphagnum moss, a nonvascular plant that spreads over the water in a thick mat.",
      "The water in a bog is very sour, or acidic, and it holds very little oxygen, which slows down the tiny living things that would normally rot a dead plant.",
      "So when the moss dies, it doesn't rot away, and it piles up layer on layer and gets pressed.",
      "That pressed pile of partly rotted moss is called {{peat}}."
    ]},

    { title: "The Case for Digging", s: [
      "Now picture the first person to speak at the town meeting, a man who runs the power company.",
      "He says peat has been used as fuel for a very long time, because people can cut it in blocks, dry it in the sun and burn it for heat.",
      "It's cheap, and it burns slowly for a long while, so a small pile heats a house for a good stretch.",
      "The town sits far from any oil or coal, so fuel for the winter has to be trucked in at a high price.",
      "Peat is right there next door, which saves the town money, and that's a real reason.",
      "That makes two reasons for digging, since peat is cheap and it's close."
    ]},

    { title: "The Case Against Digging", s: [
      "The second speaker is a teacher who takes her class to the bog every spring.",
      "She starts with a word, {{nonrenewable}}, which means it can't be replaced as fast as people use it up.",
      "Peat is a fossil fuel, like coal, oil and natural gas, and all of those are made from plants or other living things that were buried and pressed.",
      "Once a peat bog is dug up and burned, it can't grow back in anyone's lifetime.",
      "Burning peat also puts smoke and gases into the air, and those make air pollution.",
      "She adds that a bog is a home for plants and animals that live nowhere else, so digging it takes away their home.",
      "A bog also acts like a giant sponge that soaks up rain and helps prevent floods, and it filters dirt and chemicals out of the water before it reaches rivers and lakes.",
      "That makes at least two reasons for saving it, since peat can't be replaced and the bog does work for the whole town.",
      "",
      "[walk] Put the two sides on one table.",
      "[step] The power company says to dig the bog, because peat is cheap, burns slowly and is close by. || " + table(WEIGH.slice(0, 2)),
      "[step] The teacher says to save the bog, because peat can't be replaced, burning it pollutes, and the bog is a home and a sponge. || " + table(WEIGH)
    ]},

    { title: "How Old Is a Bog?", s: [
      "Both speakers agree on one thing, which is that peat builds up slowly, and you can see that by how thin one layer is.",
      "How long it has been building is another question, because nobody was there to watch the first layer start.",
      "Many scientists say a bog like this took about 10,000 years to build, and they point to old bodies pulled out of bogs and dated at thousands of years.",
      "The Bible's timeline points to an earth only thousands of years old, and people who hold that account say the ages rest on assumptions about how fast peat built up in the past, which no one can check.",
      "",
      "[walk] Read the same bog two ways.",
      "[step] Start with how long a bog takes to build. || " + table(SIDES.slice(0, 2)),
      "[step] Add what both accounts agree on. || " + table(SIDES),
      "",
      "Notice that the town's choice doesn't change, because on either account a dug-up bog won't be back for a very long time."
    ]},

    { title: "You Decide", s: [
      "The council can vote to dig the bog, to leave it alone, or to dig a little and protect the rest.",
      "There's no answer key for this one, because it's a question where careful people land in different places.",
      "A good answer says what each side wants, and then picks one with a reason that uses a fact from the lesson.",
      "",
      "[verse] Genesis 2:15 says, “And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.”",
      "",
      "The verse says people were given the garden to use and to look after, and the town's question is how to do both.",
      "The questions below check the facts, and the notebook part asks you to decide."
    ]}
  ],

  todo: { title: "What To Do Now", s: [
      "A town, a bog full of moss and a vote to take, and now it's your turn to weigh it.",
      "Start with the questions, {Q} of them, and then the vocabulary check at the bottom, {v} questions on the word cards at the top of the page.",
      "When a question asks about one side, ask yourself whether it is a reason to dig or a reason to save.",
      "Then, in your notebook, write what the side for digging would say, in one paragraph of complete sentences.",
      "After that, write what the side against digging would say, in another paragraph.",
      "Last, write a third paragraph about what you think the town should do and why, using at least one fact from the lesson.",
      "There's no answer key for the notebook part, and you'll be judged on whether your reasons are clear and take both sides seriously.",
      "If you'd like to try something at home, soak a handful of dry moss in water for 15 minutes, weigh it before and after it drains, and see how much water it held, and that's optional."
  ] },

  words: [
    ["Bog", "Wet, spongy ground that drains badly and is made mostly of dead plants.", 2],
    ["Peat", "Dead, partly rotted moss that has piled up and been pressed. It can be dried and burned as fuel.", 6],
    ["Nonrenewable", "Something that can't be replaced as fast as people use it up.", 14],
  ],

  findsAt: 38,
  questions: [
    { q: "What is a bog?",
      find: [2],
      hint: "Read The Town Next to the Bog.",
      choices: [
        "A dry field of grass",
        "Wet, spongy ground made mostly of dead plants",
        "A kind of fern",
        "A pond with no plants"
      ], right: 1 },

    { q: "Which plant is the main plant of a bog?",
      find: [3],
      hint: "Read The Town Next to the Bog.",
      choices: [
        "An oak",
        "A fern",
        "Sphagnum moss",
        "A tulip"
      ], right: 2 },

    { q: "Why doesn't the dead moss in a bog rot away?",
      find: [4, 5],
      hint: "Read The Town Next to the Bog.",
      choices: [
        "Because the bog is too dry.",
        "Because the bog is too hot.",
        "Because moss never dies.",
        "Because the water is sour and has little oxygen, which slows the rot."
      ], right: 3 },

    { q: "What is peat?",
      find: [6],
      hint: "Read The Town Next to the Bog.",
      choices: [
        "Dead, partly rotted moss that has piled up and been pressed",
        "A kind of rock",
        "A living moss",
        "A kind of oil"
      ], right: 0 },

    { q: "Which is one reason people burn peat?",
      find: [8, 9],
      hint: "Read The Case for Digging.",
      choices: [
        "It makes no smoke.",
        "It is cheap, and it burns slowly for a long while.",
        "It can be replaced in a year.",
        "It is far from the town."
      ], right: 1 },

    { q: "Why is peat close by a good reason for the town to dig?",
      find: [10, 11],
      hint: "Read The Case for Digging.",
      choices: [
        "Because the town wants to pollute the air.",
        "Because the bog is a fossil fuel.",
        "Because other fuel has to be trucked in at a high price.",
        "Because peat grows back in a week."
      ], right: 2 },

    { q: "What does nonrenewable mean?",
      find: [14],
      hint: "Read The Case Against Digging.",
      choices: [
        "It burns quickly.",
        "It grows back every year.",
        "It is very cheap.",
        "It can't be replaced as fast as people use it up."
      ], right: 3 },

    { q: "Which is a reason to protect a bog?",
      find: [18, 19],
      hint: "Read The Case Against Digging.",
      choices: [
        "A bog is a home for plants and animals, and it soaks up rain like a sponge.",
        "A bog has no use at all.",
        "A bog makes the air dirtier.",
        "A bog is a fuel that cannot burn."
      ], right: 0 },

    { q: "What does burning peat put into the air?",
      find: [17],
      hint: "Read The Case Against Digging.",
      choices: [
        "Fresh oxygen only",
        "Smoke and gases that make air pollution",
        "Rain",
        "Nothing"
      ], right: 1 },

    { q: "Which job does a bog do for people who live downstream?",
      find: [19],
      hint: "Read The Case Against Digging.",
      choices: [
        "It makes electricity.",
        "It burns the trash.",
        "It soaks up rain, helps prevent floods and filters the water.",
        "It makes the water hotter."
      ], right: 2 },

    { q: "Which statement do both accounts of how old a bog is agree on, as the lesson tells it?",
      find: [24],
      hint: "Read How Old Is a Bog?",
      choices: [
        "A bog is exactly 10,000 years old.",
        "A bog is younger than a week.",
        "Peat grows back fast.",
        "Peat builds up slowly."
      ], right: 3 },

    { q: "What does the You Decide part of the lesson ask you to do?",
      find: [34],
      hint: "Read You Decide.",
      choices: [
        "Pick a side and give a reason that uses a fact from the lesson.",
        "Copy the key.",
        "Choose the side that is already marked correct.",
        "Say nothing."
      ], right: 0 }
  ],

  vocabQuestions: [
    { q: "What is a <i>bog</i>?",
      choices: [
        "A dry hill with tall trees.",
        "Wet, spongy ground that drains badly and is made mostly of dead plants.",
        "A kind of fern.",
        "A kind of coal."
      ], right: 1 },
    { q: "What is <i>peat</i>?",
      choices: [
        "A kind of rock.",
        "A living fern.",
        "Dead, partly rotted moss that has piled up and been pressed, and it can be burned.",
        "A kind of seed."
      ], right: 2 },
    { q: "What does <i>nonrenewable</i> mean?",
      choices: [
        "Easy to replace.",
        "Very cheap.",
        "Made of moss.",
        "It can't be replaced as fast as people use it up."
      ], right: 3 }
  ]
};
