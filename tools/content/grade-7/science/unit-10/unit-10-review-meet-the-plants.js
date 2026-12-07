/* science/unit-10-review-meet-the-plants
   Grade 7 · science · unit 10 (book unit 10, "Introduction to Plants"), lesson 4 (the review).
   Its home is this folder. Built by tools/lessons.js. Edit the lesson here, not in
   the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written from the three unit 10 lessons
   (what-makes-a-plant-a-plant, mosses-ferns-and-plants-without-seeds,
   peat-fuel-and-using-a-bog) and the book's Chapter 10 Review (Merrill Life Science
   printed pp249-251, via the gather notes, paraphrased). Paul has not read it. Built
   like unit-9-review: each core idea re-shown briefly, every hint names the lesson to
   go back to. New examples where a lesson used one, so the review tests the idea and
   not the memory of the example. Same world as 10-1, the walk, with the creek bank
   and the bog town revisited.

   🚨 ONLY WORDS TAUGHT. Word cards: 6, all from 10-1 to 10-3 (Cuticle, Vascular plants,
   Gametophyte, Sporophyte, Pioneer species, Nonrenewable). Rhizoids, sori, prothallus
   and epiphyte were never carded, so they are not tested.
   🚨 ORIGINS RULE. The book's multiple choice item that plants probably evolved from
   protists, and the Summary line "plants evolved from the plantlike protists", are LEFT
   OUT. The lesson says only that where plants came from has two accounts (named in
   10-1), and asks nothing about it. Nothing here states deep time or ancestry.
   ⚠️ CUT from the book's review: the matching vocabulary list, the celery-and-food-
   coloring experiment, the Mini-Lab graph, the concept map, the pie graph of species and
   the coal-model project. The Think and Write questions have no answer key, so the
   notebook writing lives in `todo` (book Q13 to Q15, Q17, Q18, Q21).
   ⚠️ ADDED FROM THE RECORD: nothing beyond what lessons 10-1 to 10-3 already flagged.
   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Psalm 104:14, the grass and the herb.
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

const SORT = [
  ["Plant", "Has tubes?", "Kind"],
  ["Elm tree", "Yes", "Vascular"],
  ["Liverwort on a damp stone", "No", "Nonvascular"],
  ["Fern", "Yes", "Vascular"],
  ["Peat moss in a bog", "No", "Nonvascular"],
];
const SEE = [
  ["Plant", "The part you see", "Stage"],
  ["Moss", "The green, leafy plant", "Gametophyte"],
  ["Fern", "The leafy plant with fronds", "Sporophyte"],
];
const ROCK = [
  ["Step", "What happens"],
  ["1", "Spores blow onto bare rock"],
  ["2", "Moss grows and its chemicals break the rock down"],
  ["3", "The moss dies and leaves material behind"],
  ["4", "Bigger plants grow, and the rock turns to soil"],
];

module.exports = {
  id: "science/unit-10-review-meet-the-plants",
  slug: "unit-10-review-meet-the-plants",
  title: "Unit 10 Review: Meet the Plants",
  unit: "Life Science &middot; U10-L4",
  seq: { unit: 10, unitTitle: "Meet the Plants", n: 4 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. Merrill Life Science Chapter 10 Review, printed pp249-251,
        and the three unit 10 lessons. ── */
  plan: {
    objective: "Recall and use the Chapter 10 ideas: plant traits, vascular versus nonvascular, the moss and fern cycle, and peat and bogs.",
    markers: [
      "BOOK, Chapter Review: Summary, Key Science Words, Understanding Vocabulary, Think and Write Critically (Q13 to Q16), Apply (Q17 to Q21), and sequencing the moss life cycle.",
    ],
    method: "REVIEW = RECALL + SORTING, NOT NEW TEACHING. THE TUBES QUESTION FROM 10-1 IS THE SPINE, AND THE TWO-RUNNER RELAY FROM 10-2 IS THE SECOND.",
    exampleOnly: [
      "Specific plants are the content of a review, so they are fine. New examples stand in for the lessons' own where a lesson used one.",
    ],
    digitize: "Copy the unit-9-review shape. ONLY terms taught in 10-1 to 10-3. SKIP the book's evolution multiple choice item and Summary line, and the words never carded.",
    unclear: "",
  },

  shelf: { grades: [7], subject: "Science",
    blurb: "The whole unit in one more walk: what makes a plant a plant, which plants have tubes, how moss and ferns make more plants, and what to do with a bog.",
    contains: [
      "Sorting four plants with one question, tried on new plants",
      "How a plant lives on dry land",
      "The two-runner life cycle, moss against fern",
      "How moss turns bare rock into soil",
      "Peat, bogs and the choice a town faces",
      "Notebook questions from the book, with no answer key",
    ] },
  eyebrow: ["Life Science", "U10-L4", "Meet the Plants"],
  dek: "Plants with tubes, plants without them, moss and ferns, and a bog. Here's the whole unit on one more walk, with a few new plants to try the ideas on.",

  scripture: {
    ref: "Psalm 104:14",
    text: "He causeth the grass to grow for the cattle, and herb for the service of man: that he may bring forth food out of the earth;",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Bring the three Unit 10 lessons together and check which parts hold and which need a second read: what a plant is, how moss and ferns live and grow, and what a bog is worth."
      ]},
      { h: "Key Concepts", p: [
        "Every question is tied to one of the three lessons and the hint says which one, so a wrong answer is directions to the right page and not a mark against your student.",
        "The tubes question sorts plants into vascular and nonvascular. The two-runner relay explains the moss and fern life cycle."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Mixing up gametophyte and sporophyte. Gametophyte makes sex cells, sporophyte makes spores, and the part you see is the gametophyte in moss and the sporophyte in a fern.",
        "Thinking nonvascular plants need no water. They soak it in straight through their cells.",
        "Treating the You Decide question as having one right answer. It asks for clear reasons."
      ]},
      { h: "Left Out On Purpose", p: [
        "The book's chapter review has a question that plants probably evolved from protists. It is left out, because the lessons gave two accounts of where plants came from and the review does not ask the student to pick one. Words that were never given word cards, such as rhizoids, sori and epiphyte, are not tested."
      ]},
      { h: "Book Pages", p: [
        "Merrill Life Science (1994), Chapter 10 Review, pages 249 to 251. Read free on archive.org: https://archive.org/details/merrilllifescien0000dani/page/274/mode/2up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "MriAGFgsuHw", title: "Green Plants Without Seeds Song | Mosses, Ferns, and Algae Spores Reproduction | Elementary Science", channel: "Mrs. Feather",
          why: "A song that runs through mosses, ferns and spores. Preview it first, since it was not watched." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "MriAGFgsuHw", title: "Green Plants Without Seeds Song | Mosses, Ferns, and Algae Spores Reproduction | Elementary Science", channel: "Mrs. Feather",
    why: "It runs through the seedless plants the unit covered, in a song." },

  parts: [
    { title: "The Walk Again", s: [
      "Take the walk once more, but this time slow down by the creek and look at what is growing on the stones, the bank and the bog beyond.",
      "Unit 10 gave you one quick question for sorting plants, does it have tubes, and every plant on the walk can be sorted with it.",
      "",
      "[walk] Ask the tubes question of four new plants.",
      "[step] An elm tree has vessels inside, so it is a vascular plant. || " + table(SORT.slice(0, 2)),
      "[step] A liverwort on a damp stone has none, so it is a nonvascular plant. || " + table(SORT.slice(0, 3)),
      "[step] A fern has vessels, so it is a vascular plant. || " + table(SORT.slice(0, 4)),
      "[step] Peat moss in the bog has none, so it is a nonvascular plant. || " + table(SORT)
    ]},

    { title: "Living on Dry Land", s: [
      "Every plant is made of many cells with a nucleus in each one, and most plants make their own food with chlorophyll.",
      "Land takes water out of anything wet, so a plant has two fixes, a stiff cell wall made of cellulose and a waxy {{cuticle}} that keeps water in.",
      "The plants with tubes inside are the {{vascular plants}}, and the tubes carry water and food, so a tree can grow tall.",
      "A nonvascular plant has no tubes and is only a few cells thick, so it stays small and lives where it's damp."
    ]},

    { title: "Two Runners, Moss and Fern", s: [
      "Moss and ferns grow from spores, and each has two stages that take turns, like runners in a relay.",
      "The {{gametophyte}} is the runner that makes egg cells and sperm cells, and the {{sporophyte}} is the runner that makes spores.",
      "In a moss you see the gametophyte, and in a fern you see the sporophyte, and the sperm need dew or rain to swim to the egg.",
      "",
      "[walk] Say which stage you see.",
      "[step] The green, leafy mat on the rock is a moss, and what you see is the gametophyte. || " + table(SEE.slice(0, 2)),
      "[step] The tall leafy plant by the water is a fern, and what you see is the sporophyte. || " + table(SEE)
    ]},

    { title: "Rock, Bog and Choice", s: [
      "Moss is a {{pioneer species}}, a living thing that moves onto bare ground first and starts to change it.",
      "",
      "[walk] Follow moss from bare rock to soil.",
      "[step] Spores blow onto a bare rock. || " + table(ROCK.slice(0, 2)),
      "[step] Moss grows in the cracks, and the chemicals it gives off break the rock down. || " + table(ROCK.slice(0, 3)),
      "[step] The moss dies and leaves material behind. || " + table(ROCK.slice(0, 4)),
      "[step] Bigger plants grow there, and little by little the rock turns to soil. || " + table(ROCK),
      "",
      "A bog is wet ground where sphagnum moss dies and piles up as peat, and peat is a cheap fuel that burns slowly.",
      "Peat is {{nonrenewable}}, which means it can't be replaced as fast as people use it, and burning it makes air pollution.",
      "A bog is also a home for living things, and it soaks up rain and filters water, which is why the town in the last lesson had a hard choice."
    ]},

    { title: "Grass for the Cattle", s: [
      "On one walk you passed a stiff-walled tree, a plant with no tubes, a fern with its leaves unrolling and a bog that might one day be dug up.",
      "",
      "[verse] Psalm 104:14 says, “He causeth the grass to grow for the cattle, and herb for the service of man: that he may bring forth food out of the earth;”",
      "",
      "The verse says God grows plants to feed animals and people, which is why it matters how carefully we use them.",
      "Use the questions below to see how well it stuck."
    ]}
  ],

  todo: { title: "What To Do Now", s: [
      "Start with the questions, {Q} of them, and if one is hard the hint tells you which lesson to go back to.",
      "After that comes the vocabulary check at the bottom, {v} questions on the word cards at the top of the page.",
      "Then the part that matters most, and it happens on paper.",
      "In your notebook, write a few complete sentences on each of these, from the book: what would happen to a plant if its waxy cuticle were destroyed, and how a nonvascular plant gets water compared with a vascular plant.",
      "Then write a few sentences that explain why mosses are found on damp forest floors, and how mosses change a rocky place so other plants can take root.",
      "There's no answer key for the notebook part, and you'll be judged on whether your reasons are clear and use facts from the unit."
  ] },

  words: [
    ["Cuticle", "A waxy layer on the outside of a plant's stems and leaves that keeps water in.", 8],
    ["Vascular plants", "Plants with tubes called vessels that carry water and food.", 9],
    ["Gametophyte", "The stage of a plant's life that makes egg cells and sperm cells.", 12],
    ["Sporophyte", "The stage of a plant's life that makes spores.", 12],
    ["Pioneer species", "A living thing that moves in first on bare ground and starts to change it.", 17],
    ["Nonrenewable", "Something that can't be replaced as fast as people use it up.", 24],
  ],

  findsAt: 30,
  questions: [
    { q: "A plant has no tubes inside and is only a few cells thick. Which kind is it?",
      find: [10],
      hint: "Go back to What Makes a Plant a Plant, Tubes or No Tubes.",
      choices: [
        "A nonvascular plant",
        "A vascular plant",
        "A fungus",
        "A protist"
      ], right: 0 },

    { q: "Which of these plants is vascular?",
      find: [5, 9],
      hint: "Go back to What Makes a Plant a Plant, Tubes or No Tubes.",
      choices: [
        "A liverwort",
        "A fern",
        "A moss",
        "Peat moss"
      ], right: 1 },

    { q: "What does the waxy cuticle of a leaf do?",
      find: [8],
      hint: "Go back to What Makes a Plant a Plant, Two Fixes for Dry Land.",
      choices: [
        "It makes food.",
        "It carries water to the roots.",
        "It keeps water in.",
        "It holds spores."
      ], right: 2 },

    { q: "Why does a pool drying up cause trouble for a tiny plantlike cell?",
      find: [8],
      hint: "Go back to What Makes a Plant a Plant, The Shrinking Pool.",
      choices: [
        "It gets too much sunlight.",
        "It has no chlorophyll.",
        "It grows too fast.",
        "It loses its water to the air and dies."
      ], right: 3 },

    { q: "In a moss, which stage makes the egg cells and sperm cells?",
      find: [12],
      hint: "Go back to Mosses, Ferns, and Plants Without Seeds, A Relay Race With Two Runners.",
      choices: [
        "The gametophyte",
        "The sporophyte",
        "The rhizome",
        "The frond"
      ], right: 0 },

    { q: "A moss sperm has just reached an egg. What comes next in the cycle?",
      find: [13],
      hint: "Go back to Mosses, Ferns, and Plants Without Seeds, A Relay Race With Two Runners.",
      choices: [
        "The sporophyte scatters spores.",
        "The two cells join into a zygote, which grows into a sporophyte.",
        "A spore turns into a gametophyte.",
        "The moss dries up and dies."
      ], right: 1 },

    { q: "Which part of a fern is the sporophyte?",
      find: [16],
      hint: "Go back to Mosses, Ferns, and Plants Without Seeds, A Fern Turns It Around.",
      choices: [
        "The tiny heart-shaped plant on the soil",
        "The sperm cell",
        "The leafy fern you see, with its fronds",
        "The spore"
      ], right: 2 },

    { q: "Why do mosses grow in damp places?",
      find: [13],
      hint: "Go back to Mosses, Ferns, and Plants Without Seeds, A Relay Race With Two Runners.",
      choices: [
        "Because moss turns to stone when it is dry.",
        "Because spores need the dark.",
        "Because the cuticle needs mud.",
        "Because the sperm need water to swim to the egg."
      ], right: 3 },

    { q: "Why is moss called a pioneer species?",
      find: [17],
      hint: "Go back to Mosses, Ferns, and Plants Without Seeds, The First Plant on the Rock.",
      choices: [
        "It is often the first plant to grow on bare rock and starts turning it into soil.",
        "It lives the longest of any plant.",
        "It grows only on trees.",
        "It makes seeds."
      ], right: 0 },

    { q: "Which is one reason people burn peat?",
      find: [23],
      hint: "Go back to Peat, Fuel, and Using a Bog, The Case for Digging.",
      choices: [
        "It makes no smoke.",
        "It is cheap and burns slowly for a long while.",
        "It grows back in a year.",
        "It is a rock."
      ], right: 1 },

    { q: "Which is one reason to protect a bog?",
      find: [25],
      hint: "Go back to Peat, Fuel, and Using a Bog, The Case Against Digging.",
      choices: [
        "It is a dry place.",
        "It is easy to rebuild.",
        "It is a home for living things, and it soaks up rain like a sponge.",
        "It makes the air cleaner when it burns."
      ], right: 2 }
  ],

  vocabQuestions: [
    { q: "What does a plant's <i>cuticle</i> do?",
      choices: [
        "It keeps water in, as a waxy layer on stems and leaves.",
        "It carries food to the roots.",
        "It makes spores.",
        "It holds the plant up with sugar chains."
      ], right: 0 },
    { q: "What are <i>vascular plants</i>?",
      choices: [
        "Plants with no cells.",
        "Plants with tubes called vessels that carry water and food.",
        "Plants that live only in water.",
        "Plants that grow only on rock."
      ], right: 1 },
    { q: "What is a <i>gametophyte</i>?",
      choices: [
        "The leaf of a fern.",
        "The stage of a plant's life that makes spores.",
        "The stage of a plant's life that makes egg cells and sperm cells.",
        "The underground stem of a fern."
      ], right: 2 },
    { q: "What is a <i>sporophyte</i>?",
      choices: [
        "The stage that makes egg cells and sperm cells.",
        "A waxy layer on a leaf.",
        "A plant with tubes.",
        "The stage of a plant's life that makes spores."
      ], right: 3 },
    { q: "What is a <i>pioneer species</i>?",
      choices: [
        "A living thing that moves in first on bare ground and starts to change it.",
        "A very old plant.",
        "A plant that grows in a bog.",
        "A plant that has no spores."
      ], right: 0 },
    { q: "What does <i>nonrenewable</i> mean?",
      choices: [
        "Easy to find.",
        "It can't be replaced as fast as people use it up.",
        "Made of moss.",
        "Very cheap."
      ], right: 1 }
  ]
};
