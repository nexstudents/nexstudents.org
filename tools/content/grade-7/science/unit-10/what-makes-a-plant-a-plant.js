/* science/what-makes-a-plant-a-plant
   Grade 7 · science · unit 10 (book unit 10, "Introduction to Plants"), lesson 1.
   Its home is this folder. Built by tools/lessons.js. Edit the lesson here, not in
   the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written from the week 12/07 teach plan and
   Merrill Life Science (1994) printed pp230-235, "10-1 Characteristics of Plants",
   via the gather notes (paraphrased). Paul has not read it. Word cards: 4 (Cellulose,
   Cuticle, Vascular plants, Nonvascular plants). "Division" is said in plain words only.

   🚨 ORIGINS RULE. The book says plants "evolved from plantlike protists" and gives
   fossils "about 400 million years old". Both sit in ONE short section, "Where Did
   Plants Come From?", as two accounts side by side. Everything else (cell wall,
   cuticle, vessels, the sort) is observable and stated plainly.
   ⚠️ ADDED FROM THE RECORD: the straw picture for a vessel, and the walk-in-the-park
   world. Book examples (jojoba oil, sequoias) are left out.
   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Genesis 1:11. Choosing the scripture
   is his, so it goes in the review queue.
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
  ["Oak tree", "Yes", "Vascular"],
  ["Moss on a log", "No", "Nonvascular"],
  ["Fern", "Yes", "Vascular"],
  ["Liverwort", "No", "Nonvascular"],
];
const SIDES = [
  ["The question", "What the world says", "What God tells us"],
  ["Where plants came from", "They came from plantlike protists", "God made plants on Day 3"],
  ["The oldest fossil plants", "About 400 million years old", "Plants buried long ago, and the dates rest on assumptions"],
];

module.exports = {
  id: "science/what-makes-a-plant-a-plant",
  slug: "what-makes-a-plant-a-plant",
  title: "What Makes a Plant a Plant",
  unit: "Life Science &middot; U10-L1",
  seq: { unit: 10, unitTitle: "Meet the Plants", n: 1 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. Merrill Life Science pp230-235. ── */
  plan: {
    objective: "Tell what every plant has in common, how cell walls and a cuticle let plants live on land, and sort plants into vascular and nonvascular.",
    markers: [
      "BOOK, objectives: List the characteristics of plants. Describe adaptations that made it possible for plants to survive on land. Compare vascular and nonvascular plants.",
      "BOOK, Section Review Q4 (a board left on grass, so no light and no photosynthesis).",
    ],
    method: "CHARACTERISTICS LIST -> THE DRYING-POOL STORY (WHY LAND IS HARD) -> THE TWO FIXES (CELLULOSE WALL, WAXY CUTICLE) -> THE SORTING QUESTION, DOES IT HAVE TUBES -> VASCULAR OR NONVASCULAR.",
    exampleOnly: [
      "Jojoba oil, sequoias and the park walk are the book's examples. The lesson uses its own backyard walk as the one world.",
    ],
    digitize: "Reading engine with one Watch It Worked sort (vascular or nonvascular) and find-in-text questions. The origin claims sit in one two-sided section.",
    assumes: "RECAP cells, cell wall and chlorophyll from units 2 and 3. TEACH vessel with the drinking-straw picture.",
    unclear: "",
  },

  shelf: { grades: [7], subject: "Science",
    blurb: "Take a walk past grass, an oak, a fern and a patch of moss. What do they share, how do they live on dry land, and which ones have tubes inside?",
    contains: [
      "What every plant has in common",
      "Why dry land is hard, and the two fixes a plant has",
      "A drinking straw that explains vascular and nonvascular",
      "Sorting four plants by one question",
      "Where plants came from, two accounts side by side",
      "Four word cards, each with a check question",
    ] },
  eyebrow: ["Life Science", "U10-L1", "Meet the Plants"],
  dek: "Grass, an oak, a fern and a patch of moss all count as plants. Here's what they share, and the one question that sorts them.",

  scripture: {
    ref: "Genesis 1:11",
    text: "And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Your student lists what every plant has in common, explains how a cell wall and a waxy cuticle let plants live on land, and sorts plants into vascular and nonvascular."
      ]},
      { h: "Key Concepts", p: [
        "Plants are many-celled, most have chlorophyll, and every plant cell has a cell wall. Most plants stay in one place.",
        "Dry land takes water away from a plant. A cellulose wall holds the plant up, and a waxy cuticle keeps water in.",
        "Vascular plants have tubes called vessels that carry water. Nonvascular plants, such as mosses, have none and stay small."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Thinking moss is not a plant because it has no real roots or leaves. It is a plant, a nonvascular one.",
        "Mixing up the two jobs. The cuticle keeps water in, and the cellulose wall gives support.",
        "Thinking nonvascular means the plant needs no water. It needs water, and it takes it in straight through its cells."
      ]},
      { h: "Both Sides", p: [
        "One short section gives two accounts of where plants came from. The book says plants came from plantlike protists and that the oldest fossil plants are about 400 million years old. The Bible says God made plants on the third day. The lesson names both and keeps the observable facts apart from the claims about the past."
      ]},
      { h: "Book Pages", p: [
        "Merrill Life Science (1994), pages 230 to 235. Read free on archive.org: https://archive.org/details/merrilllifescien0000dani/page/255/mode/2up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "lT18Uy2xA9o", title: "Plants: Vascular and Nonvascular", channel: "Roper Mountain",
          why: "A short classroom explanation of the two groups. Preview it first, since it was not watched." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "lT18Uy2xA9o", title: "Plants: Vascular and Nonvascular", channel: "Roper Mountain",
    why: "It explains the two groups the lesson sorts plants into." },

  parts: [
    { title: "A Walk Past Four Plants", s: [
      "Picture a walk through a backyard, past a patch of grass, a big oak, a fern by the fence and a green cushion of moss on a log.",
      "You already know from the cell lessons that a plant cell has a cell wall and holds chlorophyll, the green stuff that catches sunlight.",
      "Those two clues are part of a longer list that every plant shares.",
      "A plant is made of many cells, it has a nucleus in each one, and it makes its own food with chlorophyll.",
      "Most plants have roots, or rootlike parts, so they stay in one place and don't walk around.",
      "That makes them the food for nearly everything else, since an animal that can't make its own food has to eat something that does.",
      "Moss is on the list too, even though it has no real roots or leaves, because it passes every other test."
    ]},

    { title: "The Shrinking Pool", s: [
      "Think about a tiny green plantlike cell floating in a pool, with water all around it holding it up and bringing it what it needs.",
      "Now picture the pool drying up in the summer sun.",
      "Without water around it, the cell loses its own water to the air and dies.",
      "That's the problem of living on land, because the air takes water away from anything that is wet.",
      "Land has good things too, since there's more sunlight up there and more carbon dioxide in the air than in the water.",
      "So a plant on land needs a way to hold water in and a way to stand up without a pool holding it."
    ]},

    { title: "Two Fixes for Dry Land", s: [
      "The first fix is in the cell wall, which is made of {{cellulose}}, long chains of sugar that make the wall stiff and strong.",
      "That stiff wall is why a plant can stand up, and it's why wood is so hard, since about half of wood is cellulose.",
      "The second fix is a {{cuticle}}, a waxy layer on the outside of the stems and leaves that keeps water in.",
      "You can see it work on a rainy day, because the drops bead up on a leaf and roll off instead of soaking in.",
      "Even with both fixes a plant still needs water, so it has to get water in and carry it to every part."
    ]},

    { title: "Tubes or No Tubes", s: [
      "Here's a picture that makes the next idea easy, a drinking straw.",
      "A straw is a tube, and liquid can travel a long way up it without leaking out the sides.",
      "Many plants have tubes like that inside them, called vessels, and they carry water and food from one part of the plant to another.",
      "Plants with vessels are called {{vascular plants}}, and the oak, the grass and the fern are all in that group.",
      "Plants without vessels are {{nonvascular plants}}, and the moss and the liverwort, a flat green plant that grows in damp places, are in that group.",
      "A nonvascular plant is only a few cells thick, so water soaks in through its cell walls and has only a short way to go.",
      "That's why moss stays small and lives where it's damp, while a tree with tubes can grow tall.",
      "Scientists sort plants into big groups called divisions, and the simplest one holds the mosses and liverworts.",
      "",
      "[walk] Sort four plants with one question: does it have tubes?",
      "[step] An oak has vessels, so it is a vascular plant. || " + table(SORT.slice(0, 2)),
      "[step] Moss has no vessels, so it is a nonvascular plant. || " + table(SORT.slice(0, 3)),
      "[step] A fern has vessels, so it is a vascular plant. || " + table(SORT.slice(0, 4)),
      "[step] A liverwort has no vessels, so it is a nonvascular plant. || " + table(SORT)
    ]},

    { title: "Where Did Plants Come From?", s: [
      "So far everything has been something you can look at, like a wall, a waxy leaf or a tube, and anyone can check it.",
      "Where plants came from is a different kind of question, because nobody was there to watch.",
      "Many scientists say plants came from plantlike protists in the sea, since green algae and plants share the same kinds of chlorophyll.",
      "They point to the oldest fossil plants, which they date at about 400 million years old.",
      "The Bible says God made plants on the third day, already fitted for life on land.",
      "People who hold that account agree that the fossils are real, and they say the dates depend on assumptions about the past that nobody can check.",
      "",
      "[walk] Read the same question two ways.",
      "[step] Start with where plants came from. || " + table(SIDES.slice(0, 2)),
      "[step] Add the oldest fossil plants. || " + table(SIDES),
      "",
      "[verse] Genesis 1:11 says, “And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.”",
      "",
      "Both accounts agree on the wall, the cuticle and the tubes, and they differ on the story of the past.",
      "Keep the straw in mind, because most of the questions below come back to tubes or no tubes."
    ]}
  ],

  todo: { title: "What To Do Now", s: [
      "Grass, an oak, a fern and a patch of moss, and now it's your turn to say what makes each one a plant.",
      "Start with the questions, {Q} of them, and then the vocabulary check at the bottom, {v} questions on the word cards at the top of the page.",
      "When a question asks about vascular or nonvascular, ask yourself first whether the plant has tubes inside.",
      "Then, in your notebook, write four things that every plant has in common, one sentence each.",
      "Next, write two sentences that say how a plant keeps from drying out on land.",
      "Last, write one sentence for each account of where plants came from, in your own words."
  ] },

  words: [
    ["Cellulose", "Long chains of sugar that make a plant's cell wall stiff and strong.", 13],
    ["Cuticle", "A waxy layer on the outside of a plant's stems and leaves that keeps water in.", 15],
    ["Vascular plants", "Plants with tubes called vessels that carry water and food.", 21],
    ["Nonvascular plants", "Plants without vessels, such as mosses and liverworts.", 22],
  ],

  findsAt: 43,
  questions: [
    { q: "Which of these is something every plant has?",
      find: [3],
      hint: "Read A Walk Past Four Plants.",
      choices: [
        "Many cells, each with a nucleus, and chlorophyll to make food",
        "Legs to walk toward water",
        "A shell on the outside",
        "A mouth to eat with"
      ], right: 0 },

    { q: "Why does moss count as a plant even though it has no real roots or leaves?",
      find: [6],
      hint: "Read A Walk Past Four Plants.",
      choices: [
        "It does not count as a plant.",
        "It grows only on trees.",
        "It passes the other tests for a plant.",
        "It has vessels."
      ], right: 2 },

    { q: "What happens to a tiny plantlike cell when its pool dries up?",
      find: [9],
      hint: "Read The Shrinking Pool.",
      choices: [
        "It grows bigger.",
        "It loses its water to the air and dies.",
        "It turns into a tree.",
        "It makes more chlorophyll."
      ], right: 1 },

    { q: "Which of these is an advantage of living on land?",
      find: [11],
      hint: "Read The Shrinking Pool.",
      choices: [
        "More water all around",
        "Nothing takes water away",
        "More sunlight and more carbon dioxide",
        "A pool to hold the plant up"
      ], right: 2 },

    { q: "What does the stiff cell wall of cellulose do for a plant?",
      find: [13, 14],
      hint: "Read Two Fixes for Dry Land.",
      choices: [
        "It lets the plant stand up.",
        "It makes the plant green.",
        "It makes the plant move.",
        "It carries water in tubes."
      ], right: 0 },

    { q: "What does the waxy cuticle do?",
      find: [15, 16],
      hint: "Read Two Fixes for Dry Land.",
      choices: [
        "It makes food from sunlight.",
        "It lets more water out.",
        "It keeps water in, so rain drops bead up and roll off.",
        "It holds the plant in the soil."
      ], right: 2 },

    { q: "In the lesson, what does a drinking straw stand for?",
      find: [19, 20],
      hint: "Read Tubes or No Tubes.",
      choices: [
        "A cuticle",
        "A seed",
        "A cell wall",
        "The vessels inside a vascular plant"
      ], right: 3 },

    { q: "One kind of plant has tubes inside that carry water and food. What kind is it?",
      find: [21],
      hint: "Read Tubes or No Tubes.",
      choices: [
        "A vascular plant",
        "A nonvascular plant",
        "A protist",
        "A fungus"
      ], right: 0 },

    { q: "A plant is only a few cells thick and takes water in through its cell walls. Which kind is it, and why does it stay small?",
      find: [22, 23, 24],
      hint: "Read Tubes or No Tubes.",
      choices: [
        "Vascular, because it has tall tubes",
        "Nonvascular, because it has no vessels and water has only a short way to go",
        "Vascular, because it has a cuticle",
        "Nonvascular, because it has no cell walls"
      ], right: 1 },

    { q: "Which plant is nonvascular?",
      find: [22],
      hint: "Read Tubes or No Tubes.",
      choices: [
        "An oak tree",
        "A fern",
        "A moss",
        "Grass"
      ], right: 2 },

    { q: "The lesson says where plants came from is a different kind of question from how a cuticle works. Why?",
      find: [32],
      hint: "Read Where Did Plants Come From?",
      choices: [
        "Because nobody was there to watch it happen.",
        "Because plants do not have a cuticle.",
        "Because anyone can measure it.",
        "Because scientists do not study plants."
      ], right: 0 },

    { q: "Which statement is the account the Bible gives, as the lesson tells it?",
      find: [35],
      hint: "Read Where Did Plants Come From?",
      choices: [
        "Plants came from plantlike protists in the sea.",
        "Plants have no cell walls.",
        "God made plants on the third day, ready for land.",
        "Plants came from fungi."
      ], right: 2 }
  ],

  vocabQuestions: [
    { q: "What is <i>cellulose</i>?",
      choices: [
        "Long chains of sugar that make a plant's cell wall stiff and strong.",
        "A waxy layer on a leaf.",
        "A tube that carries water.",
        "A kind of moss."
      ], right: 0 },
    { q: "What does a plant's <i>cuticle</i> do?",
      choices: [
        "It carries food down to the roots.",
        "It keeps water in, as a waxy layer on stems and leaves.",
        "It makes chlorophyll.",
        "It holds spores."
      ], right: 1 },
    { q: "What are <i>vascular plants</i>?",
      choices: [
        "Plants with no cells.",
        "Plants that live only in water.",
        "Plants with tubes called vessels that carry water and food.",
        "Plants that grow only from spores."
      ], right: 2 },
    { q: "What are <i>nonvascular plants</i>?",
      choices: [
        "Trees with tall trunks.",
        "Plants with a thick cuticle.",
        "Plants that make seeds.",
        "Plants without vessels, such as mosses and liverworts."
      ], right: 3 }
  ]
};
