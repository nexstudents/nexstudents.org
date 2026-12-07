/* maths/solving-inequalities-using-addition-or-subtraction
   Grade 7 · maths · Pre-Algebra Chapter 3, Lesson 3.4.
   Built by tools/lessons.js. Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. From McDougal Littell Pre-Algebra (California,
   2008) pp138-142, via the 2026-12-07 gather packet (paraphrased book notes, OCR was noisy).
   Book facts are the book's; every number and name below is ours.

   SHAPE COPIED FROM 3.1-3.3: plain English first, one line per move with the reason on the
   right, a Try One after each, a Your Turn with typed steps. ONE WORLD: a theme-park day
   (height signs, prize tokens, ride tickets). The book's freezing water, triathlon,
   penguins and forklift are not used.

   RECAP ONLY, NEVER RE-TAUGHT: one-step equations (2.5). TAUGHT HERE: what the four symbols
   say in words (at least, at most), that an inequality has MANY answers, open and closed circle.
   OUT: compound inequalities (and / or) from the book's mixed review.

   The number lines are drawn as text (nl() below), a dot and shading, no new mechanic.
   FOR THE REVIEW QUEUE: the 8 questions and Your Turn are mine; the wrong answers are the real
   mistakes (wrong circle, wrong direction, forgetting the number itself may not count). */
'use strict';

/* a number line drawn as text. pt = the circled number, closed = filled dot, dir = shade "left",
   "right" or none. Every tick sits 5 characters apart, so the labels line up under them. */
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
    { title: "A Rule With Many Answers", s: [
      "You already know how to solve a one-step equation: whatever was done to the letter, you undo it with the opposite move, on both sides.",
      "Today those same moves work on something new, and the only new part is what an answer looks like.",
      "",
      "Picture the sign at the front of the big roller coaster at a theme park, the one that says you must be at least 48 inches tall to ride.",
      "That sign doesn't say you must be exactly 48 inches tall, because a rider who is 49 inches, or 52, or 60 gets on just as easily.",
      "So a rule like that has a whole crowd of numbers that fit it, and an equation, which has just one answer, can't describe a crowd.",
      "A statement that uses a symbol like less than or greater than instead of an equals sign can describe a crowd, and it's called an {{inequality}}.",
      "Every number that makes the inequality true is a {{solution of an inequality}}, so 49 and 52 and 60 are all solutions of the height sign, and 40 is not."
    ]},

    { title: "Four Symbols in Plain Words", s: [
      "There are four symbols, and each one is a short way to write a phrase you already say out loud.",
      "Two of them have a little line underneath, and that line means the number itself counts, like at least 48 means 48 is allowed.",
      "",
      "[walk] Match each symbol to the words you'd use at the park.",
      "[step] Less than means smaller than the number, and the number itself does not count. || x < 3      all numbers less than 3",
      "[step] Greater than means bigger than the number, and again the number itself does not count. || x > 3      all numbers greater than 3",
      "[step] At most, or no more than, means the number counts and so does everything smaller. || x ≤ 3      all numbers less than or equal to 3",
      "[step] At least, or no less than, means the number counts and so does everything bigger. || x ≥ 3      all numbers greater than or equal to 3"
    ]},

    { title: "Open Circle, Closed Circle", s: [
      "To show a whole crowd of numbers you draw them on a number line, with a circle on the number where the answers start and shading toward the numbers that work.",
      "Think of the circle as a seat: a closed circle is filled in, because that number gets a seat in the answer, and an open circle is empty, because that number is left out.",
      "So an {{open circle}} goes with less than and greater than, and a {{closed circle}} goes with at most and at least.",
      "",
      "[walk] Graph the height sign, where the rider's height h must be at least 48 inches.",
      "[step] At least means greater than or equal to, so write the sign as an inequality. || h ≥ 48",
      "[step] Put a closed circle on 48, because a rider who is exactly 48 inches tall is allowed. || " + nl(46, 50, 48, true, null),
      "[step] Shade to the right, toward the taller riders, because those numbers work too. || " + nl(46, 50, 48, true, "right"),
      "",
      "[walk] Try one: the kiddie ride is only for riders shorter than 44 inches.",
      "[step] Shorter than means less than, so write h less than 44. || h < 44",
      "[step] Put an open circle on 44, because a rider exactly 44 inches tall is left out, and shade to the left. || " + nl(42, 46, 44, false, "left")
    ]},

    { title: "The Same Moves as an Equation", s: [
      "Here's the good news: solving an inequality uses the very same moves as solving an equation.",
      "If a number is added to the letter, you subtract it from both sides, and if a number is subtracted, you add it to both sides.",
      "Two inequalities that have exactly the same solutions are called {{equivalent inequalities}}, and adding or subtracting the same number on both sides always gives you one.",
      "The symbol stays just as it was, so there's nothing new to remember about it today."
    ]},

    { title: "Example 1: Take Away the Plus", s: [
      "Leo wants the big stuffed bear at the ring toss, and it costs at least 15 tokens.",
      "He already has 6 tokens, and he'll win m more, so the tokens he'll have, m plus 6, must be at least 15.",
      "",
      "[walk] Solve m plus 6 is at least 15, then graph it and check.",
      "[step] Write the original inequality. || m + 6 ≥ 15      original inequality",
      "[step] Six is added to m, so subtract 6 from each side, and the symbol stays the same. || m + 6 - 6 ≥ 15 - 6      subtract 6 from each side\nm ≥ 9      simplify",
      "[step] Graph it with a closed circle on 9, because 9 counts, and shade to the right. || " + nl(7, 11, 9, true, "right"),
      "[step] Check by trying a number from the shaded side, like 12, in the original inequality. || 12 + 6 ≥ 15\n18 ≥ 15      true, so the solution checks",
      "[step] Try a number from the other side too, and it should fail. || 5 + 6 ≥ 15\n11 ≥ 15      false, so 5 is not a solution",
      "",
      "[walk] Try one: solve x plus 4 is greater than 10.",
      "[step] Subtract 4 from each side. || x + 4 > 10\nx + 4 - 4 > 10 - 4      subtract 4 from each side\nx > 6      simplify",
      "[step] Greater than leaves the number out, so the circle on 6 is open, and you shade to the right. || " + nl(4, 8, 6, false, "right")
    ]},

    { title: "A Check Is a Test, Not a Proof", s: [
      "When a number from the shaded side makes the original inequality true, that's good news, but it isn't a guarantee, because there are endless numbers you didn't try.",
      "What the check does catch is a slip with the direction, since a number from the wrong side will fail, so trying one from each side is a smart habit."
    ]},

    { title: "Example 2: Reading It Both Ways", s: [
      "Sometimes the letter ends up on the right side, and that's fine, because an inequality can be read from either end.",
      "The point of the symbol always aims at the smaller number, so 5 is greater than x says exactly the same thing as x is less than 5.",
      "Turning it around like that is only a way to read it; it isn't one of the solving moves.",
      "",
      "[walk] Solve negative 4 is greater than x minus 9, and graph it.",
      "[step] Write the original inequality. || -4 > x - 9      original inequality",
      "[step] Nine is subtracted from x, so add 9 to each side. || -4 + 9 > x - 9 + 9      add 9 to each side\n5 > x      simplify",
      "[step] Read it from the other end, with the letter first, and the point still aims at the smaller number. || x < 5      read it right to left",
      "[step] Open circle on 5, because x is less than 5, and shade to the left. || " + nl(3, 7, 5, false, "left"),
      "[step] Check with 2, which is on the shaded side. || -4 > 2 - 9\n-4 > -7      true, so the solution checks"
    ]},

    { title: "Example 3: Tickets Left", s: [
      "The park lets you spend at most 50 ride tickets in a day, and Sam has already used 34 of them on the games.",
      "He wants to know how many tickets he has left, and an inequality is the right tool because he can spend any number up to that limit.",
      "",
      "[walk] How many more tickets can Sam spend?",
      "[step] Let t be the tickets he can still spend, and write the verbal model, used plus still to spend is at most 50. || 34 + t ≤ 50      let t be the tickets left",
      "[step] Subtract 34 from each side, and the symbol stays the same. || 34 + t - 34 ≤ 50 - 34      subtract 34 from each side\nt ≤ 16      simplify",
      "[step] Say the answer in words, because a number alone doesn't answer the question. || Sam can spend at most 16 more tickets.\nTickets can't be negative, so in real life t is 0 up to 16.",
      "",
      "[walk] Try one: the coaster only runs when at least 20 riders are in line, and 13 are there now.",
      "[step] Write the inequality for r, the riders who still need to join. || 13 + r ≥ 20      let r be the riders still needed",
      "[step] Subtract 13 from each side, so at least 7 more riders must join. || 13 + r - 13 ≥ 20 - 13      subtract 13 from each side\nr ≥ 7      simplify"
    ]}
];

/* the position of the first sentence holding `kw`, counted the way the page counts (blank lines skipped) */
const at = (kw) => {
  let n = 0;
  for (const p of parts) for (const t of p.s) {
    if (!String(t).trim()) continue;
    if (String(t).indexOf(kw) > -1) return n;
    n++;
  }
  throw new Error("solving-inequalities-using-addition-or-subtraction: no sentence holds \"" + kw + "\"");
};

module.exports = {
  id: "maths/solving-inequalities-using-addition-or-subtraction",
  slug: "solving-inequalities-using-addition-or-subtraction",
  title: "Solving Inequalities Using Addition or Subtraction",
  unit: "Pre-Algebra &middot; 3.4",
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 4 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. ML Pre-Algebra 2008 pp138-142. ── */
  plan: {
    objective: "Solve a one-step inequality by adding or subtracting, graph it with an open or closed circle, and check it.",
    markers: [
      "BOOK: \"Addition and Subtraction Properties of Inequality\", adding or subtracting the same number on each side gives an equivalent inequality.",
      "BOOK: \"Reading Algebra\", an inequality can be read right to left, 2 > x is the same as x < 2.",
      "BOOK: \"Solve the inequality. Graph and check.\" Open circle for < and >, closed for ≤ and ≥.",
    ],
    method: "Same moves as a one-step equation: write it, do the same thing to both sides, simplify. Then GRAPH (open circle for < >, closed for ≤ ≥, shade the side the solutions are on) and CHECK one number from the shaded side in the ORIGINAL inequality. Read right to left when the letter is on the right.",
    exampleOnly: [
      "Freezing water, triathlon, penguins, forklift. WORLD: one theme-park day (height sign, prize tokens, ride tickets), our numbers.",
    ],
    digitize: "Reading engine. Walks for the four symbols, open and closed circle (drawn as text number lines), m + 6 ≥ 15, -4 > x - 9 and a tickets word problem, each with a Try One. No new graphing mechanic this week, so the graph is a text number line and the questions ask which graph. 8 questions, one Your Turn.",
    assumes: "RECAP: one-step equations (2.5). TAUGHT HERE: the four symbols in words (at least, at most, no more than), that an inequality has many answers, open versus closed circle.",
    unclear: "Compound inequalities (and / or) from the book's mixed review are out. The book's Example 2 symbol was uncertain in the OCR, so our own numbers are used.",
  },

  sheet: { slug: "solving-inequalities-using-addition-or-subtraction-homework", subject: "maths",
    note: "This is your work for the lesson. Do it on screen or print it." },

  shelf: { grades: [7], subject: "Math",
    blurb: "An inequality has a whole crowd of answers. Solve it with the same moves as an equation, then show the crowd on a number line.",
    contains: [
      "The four symbols in plain words, at least and at most",
      "Open circle, closed circle and shading",
      "Take away the plus, and read it both ways",
      "A ride-ticket problem written as an inequality",
      "Eight questions and a Your Turn problem",
    ] },
  eyebrow: ["Pre-Algebra", "3.4", "Multi-Step Equations and Inequalities"],
  dek: "An equation has one answer. An inequality has a whole crowd, and you solve it with the same moves you already know.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "By the end of this lesson your student should be able to solve an inequality like m + 6 ≥ 15 by adding or subtracting the same number on both sides, graph the answer with an open or closed circle, and check it with one number from the shaded side."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Using the wrong circle. Less than and greater than leave the number out (open circle); at most and at least keep it (closed circle).",
        "Shading the wrong way, especially when the letter is on the right side. 5 > x means x < 5, so the shading goes left.",
        "Thinking the answer is one number. An inequality's solution is a whole set of numbers, and the graph shows it."
      ]},
      { h: "Book Pages", p: [
        "McDougal Littell Pre-Algebra (2008), lesson 3.4, pages 138 to 142. Read free on archive.org: https://archive.org/details/prealgebra0000unse_z0p2/page/138/mode/1up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "17a443nL7Qw", title: "One-step inequality involving addition | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
          why: "Solves a one-step inequality by subtracting from both sides and graphs the answer, the same method as this page." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "17a443nL7Qw", title: "One-step inequality involving addition | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
    why: "Solves a one-step inequality by subtracting from both sides and graphs the answer, the same method as this page." },

  parts,

  words: [
    ["Inequality", "A statement that compares two things with less than, greater than, at most or at least instead of an equals sign.", at("called an {{inequality}}")],
    ["Solution of an inequality", "Any number that makes the inequality true. There are usually a whole crowd of them.", at("is a {{solution of an inequality}}")],
    ["Equivalent inequalities", "Inequalities that have exactly the same solutions.", at("are called {{equivalent inequalities}}")],
    ["Open circle", "The empty circle on a number line. It means that number is left out of the answer, so it goes with less than and greater than.", at("{{open circle}}")],
    ["Closed circle", "The filled circle on a number line. It means that number counts, so it goes with at most and at least.", at("{{closed circle}}")],
  ],

  questions: [
    { tag: "Name It", q: "A sign says you must be at least 52 inches tall to ride. Which inequality says that for the height h?",
      find: [at("at least 48 inches tall")],
      hint: "At least means the number counts, and everything bigger counts too.",
      choices: ["h ≥ 52", "h ≤ 52", "h > 52", "h < 52"], right: 0 },

    { tag: "Name It", q: "You graph x < 3. What goes on the number line?",
      find: [at("{{closed circle}} goes with")],
      hint: "Less than leaves the number out, so the circle is empty, and the answers are the smaller numbers.",
      choices: ["An open circle on 3, shaded to the left", "A closed circle on 3, shaded to the left", "An open circle on 3, shaded to the right", "A closed circle on 3, shaded to the right"], right: 0 },

    { tag: "Use It", q: "Solve z + 7 < 18.",
      find: [at("Subtract 4 from each side")],
      hint: "Seven is added to z, so subtract 7 from both sides. The symbol stays the same.",
      choices: ["z < 11", "z > 11", "z < 25", "z > 25"], right: 0 },

    { tag: "Use It", q: "Solve k - 5 ≥ 7.",
      find: [at("add 9 to each side")],
      hint: "Five is subtracted from k, so add 5 to both sides.",
      choices: ["k ≥ 12", "k ≤ 12", "k ≥ 2", "k ≤ 2"], right: 0 },

    { tag: "Careful", q: "Solve -6 > z - 10. Read the answer with the letter first.",
      find: [at("Read it from the other end")],
      hint: "Add 10 to both sides to get 4 > z, then read it from the other end.",
      choices: ["z < 4", "z > 4", "z < -16", "z > -16"], right: 0 },

    { tag: "Careful", q: "Is 9 a solution of t + 4 > 13?",
      find: [at("Greater than means bigger than the number")],
      hint: "Put 9 in for t and see whether the statement is true.",
      choices: ["No, because 13 is not greater than 13", "Yes, because 13 is greater than 9", "Yes, because 9 is a big number", "No, because 9 is less than 13"], right: 0 },

    { tag: "Use It", q: "A bus holds at most 40 riders, and 27 are already on it. Which inequality finds how many more riders r can get on?",
      find: [at("verbal model, used plus still to spend")],
      hint: "Riders on now plus riders still to come must be at most 40.",
      choices: ["27 + r ≤ 40", "27 + r ≥ 40", "27 + r < 27", "r - 27 ≤ 40"], right: 0 },

    { tag: "Careful", q: "Which one says exactly the same thing as 7 < w?",
      find: [at("5 is greater than x says")],
      hint: "Read it from the other end. The point of the symbol still aims at the smaller number.",
      choices: ["w > 7", "w < 7", "w ≥ 7", "w ≤ 7"], right: 0 }
  ],

  /* ⭐ YOUR TURN: a fresh problem, every step typed and checked. */
  work: [
    { title: "Solve It, Graph It, Check It",
      ask: "Solve n - 8 > 3, then graph it and check it.",
      steps: [
        { ask: "Eight is subtracted from n. What number do you add to both sides?", answer: 8,
          hint: "Undo the subtracting.",
          why: "Add 8 to each side, and the symbol stays the same." },
        { ask: "What is 3 plus 8? That is the number n is greater than.", answer: 11, calc: "3+8",
          hint: "Add the numbers on the right side.",
          why: "n > 11." },
        { ask: "Greater than leaves 11 out, so the circle on 11 is open. Pick a whole number from the shaded side, 15, and check it. What is 15 minus 8?", answer: 7, calc: "15-8",
          hint: "Put 15 in for n on the left side.",
          why: "7 > 3 is true, so the solution checks." },
      ] },
  ],

  todo: { title: "What To Do Now", s: [
      "You watched the four symbols, the open and closed circle, and three examples one line at a time, and tried one after each.",
      "First work through Your Turn below the reading, typing each step.",
      "Then come {c} word cards, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "If one is hard, go back to the example that matches it and read its lines again."
  ] }
};
