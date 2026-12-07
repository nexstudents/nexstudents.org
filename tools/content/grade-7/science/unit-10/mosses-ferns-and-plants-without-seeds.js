/* science/mosses-ferns-and-plants-without-seeds
   Grade 7 · science · unit 10 (book unit 10, "Introduction to Plants"), lesson 2.
   Its home is this folder. Built by tools/lessons.js. Edit the lesson here, not in
   the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written from the week 12/07 teach plan and
   Merrill Life Science (1994) printed pp236-245, "10-2 Seedless Plants", via the
   gather notes (paraphrased). Paul has not read it. Word cards: 6 (Gametophyte,
   Sporophyte, Alternation of generations, Pioneer species, Rhizome, Frond). The book
   bolds 10; rhizoids, sori, the heart-shaped prothallus and epiphytes are said in plain
   words and get NO card (my call, per the six-word rule).

   🚨 ORIGINS RULE. The book dates the tree ferns to the Carboniferous and says coal
   formed from them. One short boxed section, "Coal From Ferns, Two Accounts", gives both.
   The life cycle, pioneer plants and fern parts are observable and stated plainly. The
   book's 15 m horsetails and club-moss flash powder are left out. Coal and peat get their
   main discussion in 10-3.
   ⚠️ ADDED FROM THE RECORD: the relay-race picture for the two stages. There is no
   ordering mechanic in the reading engine, so "put the stages in order" is done as
   "what comes next" multiple choice (no new engine work).
   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Psalm 147:8. Choosing the scripture is
   his, so it goes in the review queue.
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

const CYCLE = [
  ["Step", "What happens"],
  ["1", "A spore lands on wet soil and grows into a gametophyte"],
  ["2", "The gametophyte makes egg and sperm cells"],
  ["3", "Sperm swim through dew or rain to an egg"],
  ["4", "The joined cell, a zygote, grows into a sporophyte"],
  ["5", "The sporophyte makes spores, and the cycle starts again"],
];
const SIDES = [
  ["The question", "What the world says", "What God tells us"],
  ["Where coal came from", "Swamp ferns of a long age, buried slowly", "Huge plant beds buried fast in the Flood"],
  ["What both agree on", "Plants were buried and pressed", "Plants were buried and pressed"],
];

module.exports = {
  id: "science/mosses-ferns-and-plants-without-seeds",
  slug: "mosses-ferns-and-plants-without-seeds",
  title: "Mosses, Ferns, and Plants Without Seeds",
  unit: "Life Science &middot; U10-L2",
  seq: { unit: 10, unitTitle: "Meet the Plants", n: 2 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. Merrill Life Science pp236-245. ── */
  plan: {
    objective: "Describe the two-stage life cycle of mosses and ferns, and explain why mosses are pioneer plants.",
    markers: [
      "BOOK, objectives: Describe the life cycles of mosses and ferns. Compare simple nonvascular plants with simple vascular plants. State the importance of simple nonvascular and vascular plants.",
      "BOOK, Figure 10-9, the moss life cycle, and Section Review Q1 and Q3 (describe the moss cycle, explain the fern stages).",
    ],
    method: "THE CYCLE AS A LOOP: SPORE -> GAMETOPHYTE (MAKES SEX CELLS) -> SPERM SWIMS IN DEW OR RAIN -> ZYGOTE -> SPOROPHYTE (MAKES SPORES) -> REPEAT. MOSS: THE GREEN PART YOU SEE IS THE GAMETOPHYTE. FERN: THE LEAFY PLANT YOU SEE IS THE SPOROPHYTE. THEN PIONEER SPECIES, ROCK TO SOIL.",
    exampleOnly: [
      "Club mosses as flash powder, horsetails scouring pots and the resurrection plant are the book's side examples. The lesson uses its own creek bank as the one world.",
    ],
    digitize: "Reading engine with a Watch It Worked that builds the cycle one step at a time, and what-comes-next multiple choice for the order (no ordering mechanic exists). Six word cards only.",
    assumes: "RECAP spores from the fungi unit and the zygote idea from the cell units. TEACH the two-stage cycle with a relay-race picture.",
    unclear: "",
  },

  shelf: { grades: [7], subject: "Science",
    blurb: "A shady creek bank with moss and ferns. How do plants with no seeds make more plants, and how does a patch of moss start turning bare rock into soil?",
    contains: [
      "A two-stage life cycle told as a relay race",
      "The moss cycle built one step at a time",
      "What a fern's leaves, underground stem and brown dots are for",
      "Why moss is the first plant on bare rock",
      "Where coal came from, two accounts side by side",
      "Six word cards, each with a check question",
    ] },
  eyebrow: ["Life Science", "U10-L2", "Meet the Plants"],
  dek: "Moss and ferns grow from spores and live in two stages, like a relay race. Here's how the cycle works and why moss is a plant that starts the soil.",

  scripture: {
    ref: "Psalm 147:8",
    text: "Who covereth the heaven with clouds, who prepareth rain for the earth, who maketh grass to grow upon the mountains.",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Your student describes the two-stage life cycle of mosses and ferns and explains why mosses are called pioneer plants."
      ]},
      { h: "Key Concepts", p: [
        "Mosses and ferns grow from spores and not seeds. Their life has two stages: a gametophyte that makes egg and sperm cells, and a sporophyte that makes spores.",
        "In a moss the green leafy plant you see is the gametophyte. In a fern the leafy plant you see is the sporophyte.",
        "Moss is a pioneer plant. It grows first on bare rock and begins turning the rock into soil."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Mixing up the two stages. Gametophyte makes sex cells. Sporophyte makes spores.",
        "Thinking the fern you see is the gametophyte. The leafy fern is the sporophyte, and the gametophyte is a tiny heart-shaped plant on the soil.",
        "Forgetting that the sperm needs water to swim, which is why mosses live where it is damp."
      ]},
      { h: "Both Sides", p: [
        "One short section gives two accounts of where coal came from. The book dates tree ferns to the Carboniferous period and says they became coal over a long age. Those who hold a young earth say huge beds of plants were buried fast in the Flood. Both agree the plants were buried and pressed."
      ]},
      { h: "Left Out On Purpose", p: [
        "The book names ten new words. This lesson keeps six as word cards. Rhizoids, sori, the prothallus and epiphytes are explained in plain words and left off the cards."
      ]},
      { h: "Book Pages", p: [
        "Merrill Life Science (1994), pages 236 to 245. Read free on archive.org: https://archive.org/details/merrilllifescien0000dani/page/261/mode/2up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "5hGeUDWMffs", title: "Learn How Ferns Reproduce | Fern Life Cycle", channel: "Nature Clearly",
          why: "Shows the fern's own cycle with pictures. Preview it first, since it was not watched." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "5hGeUDWMffs", title: "Learn How Ferns Reproduce | Fern Life Cycle", channel: "Nature Clearly",
    why: "It shows a fern's life cycle, which the lesson builds step by step." },

  parts: [
    { title: "A Shady Creek Bank", s: [
      "Picture a shady creek bank with a thick green mat of moss on the rocks and tall ferns leaning over the water.",
      "Neither one grows from a seed, and you already know the thing they use instead, because fungi make spores too.",
      "A spore is a tiny cell that can grow into a whole new living thing.",
      "These plants have a life that comes in two stages, and the easiest way to see it is a relay race."
    ]},

    { title: "A Relay Race With Two Runners", s: [
      "In a relay race one runner carries the baton and hands it to a second runner, who carries it and hands it back.",
      "A moss or a fern has two plants in its life that work the same way, and they take turns.",
      "The first runner is the {{gametophyte}}, the plant that makes egg cells and sperm cells.",
      "The second runner is the {{sporophyte}}, the plant that makes spores.",
      "This back-and-forth, one stage making sex cells and the next making spores, is called {{alternation of generations}}.",
      "Every plant does it, and a moss shows it most clearly.",
      "",
      "[walk] Build the life cycle of a moss, one step at a time.",
      "[step] A spore lands on wet soil and grows into a thin green thread, and small gametophyte plants grow along it. || " + table(CYCLE.slice(0, 2)),
      "[step] The gametophyte makes egg cells and sperm cells. || " + table(CYCLE.slice(0, 3)),
      "[step] When dew or rain comes, the sperm swim to an egg, and the sperm needs that water to get there. || " + table(CYCLE.slice(0, 4)),
      "[step] The two cells join into a zygote, and the zygote grows into a sporophyte. || " + table(CYCLE.slice(0, 5)),
      "[step] The sporophyte, a stalk with a little capsule on top, makes spores, and the capsule opens and scatters them. || " + table(CYCLE),
      "",
      "The green, leafy moss you see on the rock is the gametophyte, and the sporophyte is the thin stalk growing out of it.",
      "A moss sporophyte can't feed itself well, so it depends on the gametophyte for water and food.",
      "That's why the cycle needs a damp place, since the sperm have to swim to reach the egg."
    ]},

    { title: "A Fern Turns It Around", s: [
      "A fern runs the same relay, but you meet the other runner.",
      "The leafy fern you see by the creek is the sporophyte, and each leaf is called a {{frond}}.",
      "The fronds grow up from an underground stem called a {{rhizome}}, and the roots grow down from the rhizome.",
      "When a young frond first pushes up, it is curled up tight like the top of a violin, which is why people call it a fiddlehead.",
      "Flip a grown frond over and you may see rust-brown dots on the underside, and those little dots are where the spores are made.",
      "When the dots open, the spores shoot out and land on damp soil.",
      "Each spore grows into the other runner, a tiny, flat, heart-shaped gametophyte that you'd miss unless you knelt down and looked.",
      "That little plant makes eggs and sperm, the sperm swim through a film of water, and the zygote grows into a new leafy fern.",
      "Unlike moss, the fern's two plants each make their own food, so neither one depends on the other.",
      "A fern also has vessels inside, so it's a vascular plant, but it still grows from spores, so it shares something with the moss."
    ]},

    { title: "The First Plant on the Rock", s: [
      "Now picture a stretch of bare rock, with no soil on it at all, left behind after a fire or a flow of hot lava.",
      "Almost nothing can grow there, and yet spores blow in on the wind.",
      "Moss is often the first plant to try, and a plant that moves in first on bare ground is called a {{pioneer species}}.",
      "Its tiny root-threads slip into cracks in the rock, and the moss gives off chemicals that slowly break the rock down.",
      "When the moss dies and rots, it leaves a thin layer of material that other plants can use.",
      "Bigger plants with real roots can then grow, and their roots crack the rock even more.",
      "Little by little the rock and the rotted plants turn into soil, which is why a patch of moss is a small start of something bigger."
    ]},

    { title: "Coal From Ferns, Two Accounts", s: [
      "Ferns lead to one more idea, because huge tree ferns are often named as the plants that turned into coal.",
      "What anyone can observe is that coal is the pressed remains of plants, and that it burns.",
      "Many scientists say the tree ferns grew in swamps during the Carboniferous period, which they date to hundreds of millions of years ago, and that coal formed slowly over that long age.",
      "The Bible tells of a worldwide Flood, and people who hold that account say it buried huge beds of plants fast under mud and water, which would press them into coal.",
      "",
      "[walk] Read the same coal two ways.",
      "[step] Start with where coal came from. || " + table(SIDES.slice(0, 2)),
      "[step] Add what both accounts agree on. || " + table(SIDES),
      "",
      "[verse] Psalm 147:8 says, “Who covereth the heaven with clouds, who prepareth rain for the earth, who maketh grass to grow upon the mountains.”",
      "",
      "The next lesson comes back to peat and coal and asks what people should do with them.",
      "Keep the relay race in mind, because the questions below ask which runner is which."
    ]}
  ],

  todo: { title: "What To Do Now", s: [
      "A creek bank with moss on the rocks and ferns over the water, and now it's your turn to explain how they make more of themselves.",
      "Start with the questions, {Q} of them, and then the vocabulary check at the bottom, {v} questions on the word cards at the top of the page.",
      "When a question asks what comes next in the cycle, picture the relay race and ask which runner has the baton.",
      "Then, in your notebook, write the steps of the moss life cycle in order, one short sentence for each step.",
      "Next, write two sentences that say how the fern you see differs from the moss you see.",
      "Last, write two sentences that explain why moss is a pioneer species."
  ] },

  words: [
    ["Gametophyte", "The stage of a plant's life that makes egg cells and sperm cells.", 6],
    ["Sporophyte", "The stage of a plant's life that makes spores.", 7],
    ["Alternation of generations", "The back-and-forth in a plant's life between the stage that makes sex cells and the stage that makes spores.", 8],
    ["Pioneer species", "A living thing that moves in first on bare ground and starts to change it.", 31],
    ["Rhizome", "The underground stem of a fern.", 21],
    ["Frond", "The leaf of a fern.", 20],
  ],

  findsAt: 46,
  questions: [
    { q: "What do mosses and ferns grow from, in place of seeds?",
      find: [1, 2],
      hint: "Read A Shady Creek Bank.",
      choices: [
        "Spores",
        "Fruit",
        "Flowers",
        "Pollen"
      ], right: 0 },

    { q: "In the relay race picture, which runner makes the egg cells and sperm cells?",
      find: [6],
      hint: "Read A Relay Race With Two Runners.",
      choices: [
        "The sporophyte",
        "The gametophyte",
        "The frond",
        "The cuticle"
      ], right: 1 },

    { q: "In the relay race picture, which runner makes the spores?",
      find: [7],
      hint: "Read A Relay Race With Two Runners.",
      choices: [
        "The gametophyte",
        "The rhizome",
        "The sporophyte",
        "The sperm"
      ], right: 2 },

    { q: "In a moss, a spore has landed on wet soil and grown into a gametophyte. What comes next?",
      find: [12],
      hint: "Read A Relay Race With Two Runners, the Watch It Worked.",
      choices: [
        "The sporophyte makes spores.",
        "The sperm swim to an egg.",
        "The zygote grows.",
        "The gametophyte makes egg cells and sperm cells."
      ], right: 3 },

    { q: "The sperm cells of a moss are ready, and it has just rained. What happens next?",
      find: [13],
      hint: "Read A Relay Race With Two Runners, the Watch It Worked.",
      choices: [
        "The sperm swim through the water to an egg.",
        "The spores shoot out.",
        "The moss turns into a fern.",
        "The sporophyte dries up."
      ], right: 0 },

    { q: "An egg and a sperm have joined into a zygote. What does the zygote grow into?",
      find: [14],
      hint: "Read A Relay Race With Two Runners, the Watch It Worked.",
      choices: [
        "A gametophyte",
        "A sporophyte",
        "A rhizome",
        "A cuticle"
      ], right: 1 },

    { q: "Which part of a moss is the green, leafy plant you see on a rock?",
      find: [16],
      hint: "Read A Relay Race With Two Runners.",
      choices: [
        "The sporophyte",
        "A frond",
        "The gametophyte",
        "A rhizome"
      ], right: 2 },

    { q: "Why does the moss cycle need a damp place?",
      find: [18],
      hint: "Read A Relay Race With Two Runners.",
      choices: [
        "Because spores need to be dry.",
        "Because the cuticle needs water.",
        "Because the sporophyte eats water.",
        "Because the sperm have to swim to the egg."
      ], right: 3 },

    { q: "Which part of a fern is the plant you see, with leaves, and what is it called?",
      find: [20],
      hint: "Read A Fern Turns It Around.",
      choices: [
        "The sporophyte, with leaves called fronds",
        "The gametophyte, with leaves called fronds",
        "The sporophyte, with leaves called rhizomes",
        "The gametophyte, with leaves called spores"
      ], right: 0 },

    { q: "What is a rhizome?",
      find: [21],
      hint: "Read A Fern Turns It Around.",
      choices: [
        "The brown dots on a frond",
        "The underground stem of a fern",
        "A tiny heart-shaped plant",
        "A spore"
      ], right: 1 },

    { q: "What grows from a fern spore that lands on damp soil?",
      find: [25],
      hint: "Read A Fern Turns It Around.",
      choices: [
        "A big leafy fern at once",
        "A seed",
        "A tiny, flat, heart-shaped gametophyte",
        "A rhizome"
      ], right: 2 },

    { q: "Why is moss called a pioneer species?",
      find: [31],
      hint: "Read The First Plant on the Rock.",
      choices: [
        "It lives only in the desert.",
        "It makes seeds first.",
        "It is the biggest plant in the forest.",
        "It is often the first plant to move onto bare rock."
      ], right: 3 },

    { q: "How does moss help turn bare rock into soil?",
      find: [32, 33],
      hint: "Read The First Plant on the Rock.",
      choices: [
        "It gives off chemicals that break the rock down, and when it dies it leaves material other plants use.",
        "It melts the rock with heat.",
        "It carries soil in from far away.",
        "It covers the rock so nothing changes."
      ], right: 0 },

    { q: "Which part of the coal story do both accounts agree on, as the lesson tells it?",
      find: [37],
      hint: "Read Coal From Ferns, Two Accounts.",
      choices: [
        "That coal needed a Flood.",
        "That coal is the pressed remains of plants.",
        "That coal formed in exactly the same amount of time.",
        "That coal is made of rock only."
      ], right: 1 }
  ],

  vocabQuestions: [
    { q: "What is a <i>gametophyte</i>?",
      choices: [
        "The stage of a plant's life that makes spores.",
        "The leaf of a fern.",
        "The stage of a plant's life that makes egg cells and sperm cells.",
        "The underground stem of a fern."
      ], right: 2 },
    { q: "What is a <i>sporophyte</i>?",
      choices: [
        "The stage of a plant's life that makes egg cells and sperm cells.",
        "The stage of a plant's life that makes spores.",
        "A kind of moss.",
        "A waxy layer on a leaf."
      ], right: 1 },
    { q: "What is <i>alternation of generations</i>?",
      choices: [
        "The back-and-forth in a plant's life between the stage that makes sex cells and the stage that makes spores.",
        "A plant changing color in the fall.",
        "A seed growing into a tree.",
        "A plant moving from one place to another."
      ], right: 0 },
    { q: "What is a <i>pioneer species</i>?",
      choices: [
        "A plant that grows only in a garden.",
        "A plant with no cells.",
        "A plant that has lived the longest.",
        "A living thing that moves in first on bare ground and starts to change it."
      ], right: 3 },
    { q: "What is a <i>rhizome</i>?",
      choices: [
        "The leaf of a fern.",
        "The underground stem of a fern.",
        "A tiny spore.",
        "A kind of moss."
      ], right: 1 },
    { q: "What is a <i>frond</i>?",
      choices: [
        "The underground stem of a fern.",
        "A cell that makes spores.",
        "The leaf of a fern.",
        "A drop of dew."
      ], right: 2 }
  ]
};
