/* maths/chapter-3-review
   Grade 7 · maths · Pre-Algebra Chapter 3 Review (book page 154).
   Built by tools/lessons.js. Edit the lesson here, not in the registry.

   🚨 A REVIEW IS A DIAGNOSTIC, NOT A TEST. Same rule as the other Math reviews: every hint
   names the lesson to go back to, so a wrong answer sends him somewhere.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. From McDougal Littell Pre-Algebra (California,
   2008) Chapter Review pp154-157, via the 2026-12-07 gather packet. The book's shape is kept
   (a goal, one worked example, then tries, per lesson 3.1-3.6, and the equivalent-inequality
   question) but every number is ours. ONE WORLD: a school fundraiser (T-shirts, bake sale,
   game booths, posters). The book's video club, spaghetti and snowboarding are not used.

   NO NEW WORDS: the vocabulary review is the three inequality words, as the book has it. */
'use strict';

const nl = (from, to, pt, closed, dir) => {
  const lab = ["  "], row = [dir === "left" ? "◀━" : "──"];
  for (let v = from; v <= to; v++) {
    lab.push(String(v).padEnd(5));
    row.push(v === pt ? (closed ? "●" : "○") : "┼");
    if (v < to) {
      const on = dir === "right" ? v >= pt : dir === "left" ? v + 1 <= pt : false;
      row.push((on ? "━" : "─").repeat(4));
    }
  }
  row.push(dir === "right" ? "━━▶" : "──▶");
  return lab.join("").trimEnd() + "\n" + row.join("");
};

const parts = [
    { title: "One Fundraiser, Six Skills", s: [
      "The school is running a fundraiser, and over the last two weeks you've learned six ways to answer the questions it raises.",
      "Each section below names the goal, shows one worked example, and then the questions at the bottom try you out on each one.",
      "This is a check, not a test, so every hint tells you which lesson to reopen if one slips."
    ]},

    { title: "3.1: Two-Step Equations", s: [
      "The goal is to solve an equation with two things stuck to the letter, by undoing the adding or subtracting first and the multiplying or dividing second.",
      "Here's how that looks at the fundraiser's T-shirt table.",
      "",
      "[walk] The class sells T-shirts for $8 each, and they have $20 in the cash box already, so how many shirts to reach $100?",
      "[step] Write the equation. || 8s + 20 = 100      let s be the shirts",
      "[step] Subtract 20 from each side, then divide each side by 8. || 8s = 80      subtract 20 from each side\ns = 10      divide each side by 8"
    ]},

    { title: "3.2: Parentheses and Like Terms", s: [
      "The goal is to clean up first, by distributing and combining like terms, and then solve the two-step equation that's left.",
      "So the only new work is the cleanup, and after that it's 3.1 all over again.",
      "",
      "[walk] Solve 3 times the quantity x plus 4, plus 2x, equals 42.",
      "[step] Distribute the 3, then combine 3x plus 2x. || 3x + 12 + 2x = 42\n5x + 12 = 42",
      "[step] Subtract 12 from each side, then divide each side by 5. || 5x = 30      subtract 12 from each side\nx = 6      divide each side by 5"
    ]},

    { title: "3.3: Letters on Both Sides", s: [
      "The goal is to gather the letters on one side by subtracting the smaller letter term from both sides, and then finish as usual.",
      "Two game booths with different prices are a good place to see why.",
      "",
      "[walk] Booth A charges $5 plus $2 a game, and Booth B charges $1 plus $3 a game, so after how many games do they cost the same?",
      "[step] Write the equation and subtract 2g from each side. || 5 + 2g = 1 + 3g      let g be the games\n5 = 1 + g      subtract 2g from each side",
      "[step] Subtract 1 from each side. || 4 = g      Both booths cost $13 for 4 games."
    ]},

    { title: "3.4: Adding or Subtracting in an Inequality", s: [
      "The goal is to solve an inequality with the same adding and subtracting moves, with the symbol staying put, and then graph and check it.",
      "The symbol never changes in this one, which makes it the easiest of the inequality lessons.",
      "",
      "[walk] The class has raised $23 and wants at least $60, so how much more m do they need?",
      "[step] Write the inequality, then subtract 23 from each side, and the symbol stays. || 23 + m ≥ 60      let m be the money still needed\nm ≥ 37      subtract 23 from each side",
      "[step] At least means a closed circle on 37, and shading to the right. || " + nl(35, 39, 37, true, "right")
    ]},

    { title: "3.5: Multiplying or Dividing in an Inequality", s: [
      "The goal is to multiply or divide both sides, and to reverse the symbol only when that number is a negative.",
      "The one question to ask each time is whether the number you used is negative.",
      "",
      "[walk] Solve x divided by negative 6 is greater than 2.",
      "[step] Multiply each side by negative 6, which is negative, so reverse the symbol. || x/-6 > 2\nx < -12      multiply each side by -6, reverse the symbol",
      "[step] A positive number is different, because in 5x at most 40 you divide by positive 5, so the symbol stays. || 5x ≤ 40\nx ≤ 8      divide each side by 5, no flip"
    ]},

    { title: "3.6: Multi-Step Inequalities", s: [
      "The goal is to use the whole solving order on an inequality, flip only for a negative, and say what the answer means.",
      "Posters are a good example, because printing and hand-making are two plans to compare.",
      "",
      "[walk] Printing posters costs $24 to set up plus $2 each, and making them by hand costs $5 each, so when is printing cheaper?",
      "[step] Write the verbal model, the cost of printing is less than the cost by hand. || 24 + 2p < 5p      let p be the posters",
      "[step] Subtract 2p from each side, then divide each side by 3, a positive number, so no flip. || 24 < 3p      subtract 2p from each side\n8 < p      divide each side by 3",
      "[step] Say it in words. || Printing is cheaper for more than 8 posters."
    ]},

    { title: "Equation or Inequality?", s: [
      "The last thing to review is how to tell which kind of problem you have, and the answer is to look at the middle.",
      "An equals sign means one answer, and an inequality symbol means a whole crowd of answers.",
      "Two inequalities are {{equivalent inequalities}} only when they have exactly the same solutions, and a forgotten flip is the easiest way to get that wrong.",
      "",
      "[walk] Are negative 4x is greater than 8 and x is greater than negative 2 equivalent?",
      "[step] Solve the first one by dividing each side by negative 4, which is negative, so reverse the symbol. || -4x > 8\nx < -2",
      "[step] The first one says x is less than negative 2, and the second says greater, so they are not equivalent. || x < -2 and x > -2      different crowds, not equivalent"
    ]}
];

const at = (kw) => {
  let n = 0;
  for (const p of parts) for (const t of p.s) {
    if (!String(t).trim()) continue;
    if (String(t).indexOf(kw) > -1) return n;
    n++;
  }
  throw new Error("chapter-3-review: no sentence holds \"" + kw + "\"");
};

module.exports = {
  id: "maths/chapter-3-review",
  slug: "chapter-3-review",
  title: "Chapter 3 Review: Equations and Inequalities",
  unit: "Pre-Algebra &middot; Ch 3 Review",
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 7 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. ML Pre-Algebra 2008 Chapter Review pp154-157. ── */
  plan: {
    objective: "Tell whether a problem is an equation or an inequality, and solve either kind from Chapter 3.",
    markers: [
      "BOOK: Chapter Review, a \"Goal\", then an \"Example\", then practice, for each of 3.1 to 3.6.",
      "BOOK: Vocabulary Review, three words: inequality, solution of an inequality, equivalent inequalities.",
      "BOOK: the equivalent-inequalities question, where the symbol should have been reversed.",
    ],
    method: "The book's shape: one short block per lesson (a goal and one worked example), then a mixed set of questions and the find-the-mistake flip question. Every hint names the lesson to reopen.",
    exampleOnly: [
      "Video club, spaghetti, snowboarding. WORLD: one school fundraiser (T-shirts, bake sale, game booths, posters), our numbers.",
    ],
    digitize: "Reading engine, same shape as the other Math reviews. Six short walks, one for each lesson, an equation-or-inequality walk, 10 questions with hints that name the lesson, one Your Turn, and the Pre-Algebra homework sheet.",
    assumes: "Everything in Chapter 3, 3.1 to 3.6. Nothing is taught new.",
    unclear: "",
  },

  sheet: { slug: "chapter-3-review-homework", subject: "maths",
    note: "Do it on screen or print it. Your score shows here once you check it." },

  shelf: { grades: [7], subject: "Math",
    blurb: "One school fundraiser, and every Chapter 3 skill: two-step equations, letters on both sides, and inequalities with a flip.",
    contains: [
      "One worked example for each lesson, 3.1 to 3.6",
      "Telling an equation from an inequality",
      "Are these two inequalities equivalent?",
      "A review with a hint that names the lesson to reopen",
    ] },
  eyebrow: ["Pre-Algebra", "Ch 3 Review", "Multi-Step Equations and Inequalities"],
  dek: "Six lessons, one fundraiser. See which ones stuck and which need another look before Chapter 4.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Bring Chapter 3 together, check which of the six lessons hold, and find the ones that need a second read before the next chapter starts.",
        "This is a diagnostic, not a test. Every question's hint names the lesson to reopen, so a wrong answer is a pointer and not a grade."
      ]},
      { h: "Where Students Get Stuck", p: [
        "🚨 Forgetting to reverse the symbol when dividing by a negative, or reversing it when dividing by a positive.",
        "Treating an inequality like an equation with one answer, and forgetting to say what the answer means."
      ]},
      { h: "Book Pages", p: [
        "McDougal Littell Pre-Algebra (2008), Chapter Review, pages 154 to 157. Read free on archive.org: https://archive.org/details/prealgebra0000unse_z0p2/page/154/mode/1up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "xOxvyeSl0uA", title: "Multi-step inequalities | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
          why: "A second look at multi-step inequalities, the last and biggest skill in the chapter." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "xOxvyeSl0uA", title: "Multi-step inequalities | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
    why: "A second look at multi-step inequalities, the last and biggest skill in the chapter." },

  parts,

  words: [
    ["Inequality", "A statement that compares two things with less than, greater than, at most or at least instead of an equals sign.", at("an inequality symbol means a whole crowd")],
    ["Solution of an inequality", "Any number that makes the inequality true. There are usually a whole crowd of them.", at("an inequality symbol means a whole crowd")],
    ["Equivalent inequalities", "Inequalities that have exactly the same solutions.", at("{{equivalent inequalities}}")],
  ],

  questions: [
    { tag: "3.1", q: "Solve 6x + 5 = 53.",
      find: [at("Subtract 20 from each side, then divide")],
      hint: "Undo the adding first, then the multiplying. Go back to 3.1, Solving Two-Step Equations.",
      choices: ["8", "58", "7", "9.7"], right: 0 },

    { tag: "3.2", q: "Solve 2(x + 3) + x = 21.",
      find: [at("Distribute the 3, then combine")],
      hint: "Distribute the 2, combine 2x and x, then finish. Go back to 3.2, Like Terms and Parentheses.",
      choices: ["5", "6", "4", "7.5"], right: 0 },

    { tag: "3.3", q: "Solve 7n - 4 = 3n + 20.",
      find: [at("Write the equation and subtract 2g")],
      hint: "Subtract 3n from both sides first. Go back to 3.3, Variables on Both Sides.",
      choices: ["6", "4", "24", "8"], right: 0 },

    { tag: "3.4", q: "Solve y + 8 < 3.",
      find: [at("Write the inequality, then subtract 23")],
      hint: "Subtract 8 from both sides, and the symbol stays. Go back to 3.4, Adding or Subtracting.",
      choices: ["y < -5", "y > -5", "y < 11", "y > 11"], right: 0 },

    { tag: "3.5", q: "Solve n/-3 ≥ 4.",
      find: [at("Multiply each side by negative 6")],
      hint: "Multiply both sides by -3, a negative, so reverse the symbol. Go back to 3.5, Multiplying or Dividing.",
      choices: ["n ≤ -12", "n ≥ -12", "n ≤ 12", "n ≥ 12"], right: 0 },

    { tag: "3.5", q: "Solve 8x > -48. Does the symbol flip?",
      find: [at("A positive number is different")],
      hint: "You divide by 8, which is positive, so no flip, even though -48 is negative. Go back to 3.5.",
      choices: ["No flip, x > -6", "Flip, x < -6", "No flip, x > 6", "Flip, x < 6"], right: 0 },

    { tag: "3.6", q: "Solve -3x + 5 > 17.",
      find: [at("Subtract 2p from each side")],
      hint: "Subtract 5, then divide by -3, a negative, so reverse the symbol. Go back to 3.6, Multi-Step Inequalities.",
      choices: ["x < -4", "x > -4", "x < 4", "x > 4"], right: 0 },

    { tag: "3.6", q: "Printing flyers costs $18 to set up plus $1 each, and copying costs $3 each. For how many flyers is printing cheaper?",
      find: [at("Write the verbal model, the cost of printing")],
      hint: "Write 18 + 1f < 3f, subtract f, then divide by 2. Go back to 3.6.",
      choices: ["More than 9 flyers", "Fewer than 9 flyers", "More than 18 flyers", "Exactly 9 flyers"], right: 0 },

    { tag: "Equivalent", q: "Are -5x > 10 and x > -2 equivalent?",
      find: [at("Solve the first one by dividing each side")],
      hint: "Divide the first by -5 and reverse the symbol. Go back to 3.5.",
      choices: ["No, the first one is x < -2", "Yes, they say the same thing", "Yes, both have -2", "No, the first one is x < 2"], right: 0 },

    { tag: "Kind", q: "Which one has exactly one solution?",
      find: [at("An equals sign means one answer")],
      hint: "Look at the middle. An equals sign gives one answer, and an inequality gives a crowd.",
      choices: ["3x + 1 = 10", "3x + 1 > 10", "3x + 1 ≥ 10", "3x + 1 < 10"], right: 0 }
  ],

  /* ⭐ YOUR TURN: a fresh problem that mixes a flip with a check. */
  work: [
    { title: "A Flip in the Middle",
      ask: "Solve 5 - 2x ≤ 13, then check it.",
      steps: [
        { ask: "Subtract 5 from both sides. What is 13 minus 5?", answer: 8, calc: "13-5",
          hint: "Undo the adding first.",
          why: "-2x ≤ 8." },
        { ask: "Divide 8 by -2 to find the number on the right.", answer: -4, calc: "8/-2",
          hint: "A positive divided by a negative is negative.",
          why: "The right side is -4." },
        { ask: "You divided by a negative. Type 1 if the symbol turns around to greater than or equal to, or 0 if it stays.", answer: 1,
          hint: "Go back to 3.5. Was the number you divided by negative?",
          why: "Yes, so the symbol reverses: x ≥ -4." },
        { ask: "Check with 0. What is 5 minus 2 times 0?", answer: 5, calc: "5-2*0",
          hint: "Do the multiplying first.",
          why: "5 ≤ 13 is true, so the solution checks." },
      ] },
  ],

  todo: { title: "What To Do Now", s: [
      "Every section above matches a lesson, and the questions come in the same order as the lessons, so each one tells you which lesson held and which did not.",
      "{c} word cards sit at the top of the page, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "Every hint names a lesson, so a wrong answer isn't a dead end; it's an address.",
      "When you miss one, open the lesson it names, read the section it points to, and then come back and try again.",
      "Last, open the Homework Sheet with the button at the bottom of the page, and either fill it out right on the screen or print it and do it on paper."
  ] }
};
