/* maths/solving-multi-step-inequalities
   Grade 7 · maths · Pre-Algebra Chapter 3, Lesson 3.6.
   Built by tools/lessons.js. Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. From McDougal Littell Pre-Algebra (California,
   2008) pp149-153, via the 2026-12-07 gather packet (paraphrased book notes; the book's
   Example 2 numbers were unreadable). Every number and name is ours.

   SHAPE: the 3.1-3.3 solving order, UNCHANGED and not re-taught (one recap line), plus the
   two things an inequality adds: flip only on multiply or divide by a negative, and say the
   answer in words. ONE WORLD: a lake and a kayak (rent or buy). The book's soccer record,
   ice-skating and health clubs are not used. The book's tip (move the letter so it ends up
   positive, no flip) is shown as the main way, with "Another Way" showing the flip.

   NO NEW WORDS (verbal model and like terms are recapped on the cards). */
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
    { title: "Same Order, New Symbol", s: [
      "You already know the order for solving an equation: clear the parentheses, combine like terms, get the letters on one side, then undo the adding or subtracting, and last the multiplying or dividing.",
      "You also know the one rule for inequalities, which is that the symbol turns around only when you multiply or divide by a negative.",
      "Nothing about the order changes today, because a multi-step inequality is just an equation with a different symbol in the middle.",
      "The one new habit is at the very end: you say what the answer means in the story, with words like more than or at least."
    ]},

    { title: "Example 1: A Negative at the Last Step", s: [
      "Here the letter is multiplied by a negative number and has a plain number added, so there are two steps.",
      "The adding gets undone first, the dividing second, and the dividing is where the flip question comes in.",
      "",
      "[walk] Solve negative 3x plus 7 is greater than 19, then graph it and check.",
      "[step] Write the original inequality. || -3x + 7 > 19      original inequality",
      "[step] Undo the adding first, so subtract 7 from each side, and the symbol stays the same. || -3x + 7 - 7 > 19 - 7      subtract 7 from each side\n-3x > 12      simplify",
      "[step] Now divide each side by negative 3, which is negative, so reverse the symbol. || -3x/-3 < 12/-3      divide each side by -3, reverse the symbol\nx < -4      simplify",
      "[step] Greater than became less than, so the circle on negative 4 is open and the shading goes to the left. || " + nl(-6, -2, -4, false, "left"),
      "[step] Check with negative 6, from the shaded side, in the original inequality. || -3(-6) + 7 > 19\n18 + 7 > 19\n25 > 19      true, so the solution checks",
      "",
      "[walk] Try one: solve 4x minus 5 is at least 11.",
      "[step] Add 5 to each side, and the symbol stays the same. || 4x - 5 ≥ 11\n4x - 5 + 5 ≥ 11 + 5      add 5 to each side\n4x ≥ 16      simplify",
      "[step] Divide each side by 4, which is positive, so there's no flip. || 4x/4 ≥ 16/4      divide each side by 4, no flip\nx ≥ 4      simplify"
    ]},

    { title: "Example 2: A Goal in Words", s: [
      "Mia wants to buy a kayak that costs $90, and she already has $20 saved.",
      "She'll save $7 more each week, and she wants to have at least $90.",
      "",
      "[walk] How many weeks does Mia need to save?",
      "[step] Write the verbal model, what she has plus what she saves each week times the weeks, is at least the price. || 20 + 7w ≥ 90      let w be the weeks",
      "[step] Subtract 20 from each side. || 20 + 7w - 20 ≥ 90 - 20      subtract 20 from each side\n7w ≥ 70      simplify",
      "[step] Divide each side by 7, a positive number, so no flip. || 7w/7 ≥ 70/7      divide each side by 7\nw ≥ 10      simplify",
      "[step] Say what the answer means in the story. || Mia needs to save for at least 10 weeks.",
      "",
      "[walk] Try one: Jo has $15 and saves $5 a week for a $60 game, so the total must be at least $60.",
      "[step] Write it, then subtract 15 from each side. || 15 + 5w ≥ 60\n5w ≥ 45      subtract 15 from each side",
      "[step] Divide each side by 5, so Jo needs at least 9 weeks. || w ≥ 9      divide each side by 5, no flip"
    ]},

    { title: "Example 3: Clean Up First", s: [
      "When parentheses or like terms are in the way, you clean them up before anything else, the same as in an equation.",
      "After that you're back to a two-step inequality like the ones you just did.",
      "",
      "[walk] Solve 4 times the quantity x minus 2, plus x, is at least 22.",
      "[step] Distribute the 4 to both terms inside the parentheses. || 4(x - 2) + x ≥ 22      original inequality\n4x - 8 + x ≥ 22      distribute",
      "[step] Combine the like terms, 4x plus x, on the left side. || 5x - 8 ≥ 22      combine like terms",
      "[step] Add 8 to each side, then divide each side by 5, a positive number, so no flip. || 5x ≥ 30      add 8 to each side\nx ≥ 6      divide each side by 5"
    ]},

    { title: "Example 4: Rent or Buy", s: [
      "At the lake, getting in costs $2 every visit, and you can rent a kayak for $7 a visit or buy one for $70.",
      "Renting costs 7 plus 2 each visit, which is 9 a visit once you combine them, and buying costs $70 once, plus the $2 to get in each time.",
      "The question is how many visits it takes before buying is the cheaper choice.",
      "",
      "[walk] After how many visits is buying cheaper than renting?",
      "[step] Write the verbal model, the cost of buying is less than the cost of renting. || 70 + 2v < 9v      let v be the visits",
      "[step] Move the letters to one side by subtracting 2v, the smaller letter term, so the letter ends up positive. || 70 + 2v - 2v < 9v - 2v      subtract 2v from each side\n70 < 7v      simplify",
      "[step] Divide each side by 7, a positive number, so no flip. || 70/7 < 7v/7      divide each side by 7\n10 < v      simplify",
      "[step] Read it from the other end and say it in words. || v > 10\nBuying costs less after more than 10 visits.",
      "",
      "A handy tip is to move the letter so it ends up positive, which avoids a flip, but you can move it the other way and get the same answer.",
      "Seeing both ways side by side shows that the flip is not a trick, because it keeps the answer the same either way.",
      "",
      "[walk] Another way: solve 70 plus 2v is less than 9v again, subtracting 9v first.",
      "[step] Subtract 9v from each side, and 2v minus 9v is negative 7v. || 70 + 2v - 9v < 9v - 9v      subtract 9v from each side\n70 - 7v < 0      simplify",
      "[step] Subtract 70 from each side, then divide each side by negative 7, a negative, so reverse the symbol. || -7v < -70      subtract 70 from each side\nv > 10      divide each side by -7, reverse the symbol, the same answer"
    ]},

    { title: "Find the Mistake", s: [
      "A student solved negative 2x plus 3 is less than 11 and wrote x is less than negative 4, so let's find what went wrong.",
      "Checking the last step is the quickest way to find a mistake, and it's the step where a flip is most often forgotten.",
      "",
      "[walk] Describe the error, then correct it.",
      "[step] The student subtracted 3 correctly, which gives negative 2x is less than 8. || -2x + 3 < 11\n-2x < 8      so far so good",
      "[step] Then the student divided by negative 2 but forgot to reverse the symbol, and that's the error. || -2x/-2 < 8/-2\nx < -4      wrong, the symbol should have turned",
      "[step] The corrected answer reverses the symbol, because the number divided by is negative. || x > -4      correct"
    ]}
];

const at = (kw) => {
  let n = 0;
  for (const p of parts) for (const t of p.s) {
    if (!String(t).trim()) continue;
    if (String(t).indexOf(kw) > -1) return n;
    n++;
  }
  throw new Error("solving-multi-step-inequalities: no sentence holds \"" + kw + "\"");
};

module.exports = {
  id: "maths/solving-multi-step-inequalities",
  slug: "solving-multi-step-inequalities",
  title: "Solving Multi-Step Inequalities",
  unit: "Pre-Algebra &middot; 3.6",
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 6 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. ML Pre-Algebra 2008 pp149-153. ── */
  plan: {
    objective: "Solve a multi-step inequality (like terms, both sides, two steps) and say what the answer means in the story.",
    markers: [
      "BOOK: \"Note Worthy\", summarize the solving process in your notes.",
      "BOOK: \"Verbal model\", a word sentence turned into an inequality.",
      "BOOK: \"Reverse inequality symbol\" on the multiply or divide by a negative step.",
      "BOOK: \"Describe and correct the error\".",
    ],
    method: "Exactly the 3.1-3.3 equation order (clear parentheses, combine like terms, letters to one side, add or subtract, multiply or divide), plus: flip only on multiply or divide by a negative, then state the answer in words (\"more than 10 visits\"). The book's tip: move the letter so it ends up positive and no flip is needed.",
    exampleOnly: [
      "Soccer record, ice-skating rental vs buy, health clubs. WORLD: one lake and a kayak (save up, rent or buy), our numbers.",
    ],
    digitize: "Reading engine. Walks for a negative divide (-3x + 7 > 19), a save-up word problem, a distribute-and-combine problem, the rent-or-buy comparison with the letter on both sides (and the other way, with a flip), and the find-the-mistake walk. 8 questions, one Your Turn.",
    assumes: "RECAP: the 3.1-3.3 solving order (one line, not re-taught) and the 3.5 flip rule.",
    unclear: "",
  },

  sheet: { slug: "solving-multi-step-inequalities-homework", subject: "maths",
    note: "This is your work for the lesson. Do it on screen or print it." },

  shelf: { grades: [7], subject: "Math",
    blurb: "The same solving order you know, with an inequality in the middle. Flip only for a negative, and say what the answer means.",
    contains: [
      "A negative at the last step, and when it flips",
      "A save-up goal turned into an inequality",
      "Rent or buy a kayak, with the letter on both sides",
      "Find the mistake: the forgotten flip",
      "Eight questions and a Your Turn problem",
    ] },
  eyebrow: ["Pre-Algebra", "3.6", "Multi-Step Equations and Inequalities"],
  dek: "The same steps you used on equations work on inequalities too. Flip the symbol only for a negative, and say what the answer means.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "By the end of this lesson your student should be able to solve a multi-step inequality, including one with parentheses, like terms, or the letter on both sides, reverse the symbol only when multiplying or dividing by a negative, and say what the answer means in the story."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Forgetting to reverse the symbol on the last step when dividing by a negative, as in -2x + 3 < 11, which gives x > -4.",
        "Reversing it when they divide by a positive. 4x - 5 ≥ 11 gives x ≥ 4, with no flip.",
        "Stopping at the number. The answer to a word problem is a sentence, like more than 10 visits."
      ]},
      { h: "Book Pages", p: [
        "McDougal Littell Pre-Algebra (2008), lesson 3.6, pages 149 to 153. Read free on archive.org: https://archive.org/details/prealgebra0000unse_z0p2/page/149/mode/1up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "xOxvyeSl0uA", title: "Multi-step inequalities | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
          why: "Solves multi-step inequalities one move at a time, the same method as this page." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "xOxvyeSl0uA", title: "Multi-step inequalities | Linear inequalities | Algebra I | Khan Academy", channel: "Khan Academy",
    why: "Solves multi-step inequalities one move at a time, the same method as this page." },

  parts,

  words: [
    ["Verbal model", "A word sentence that says how the numbers in a problem fit together, which you then turn into an equation or an inequality.", at("Write the verbal model, what she has plus")],
    ["Like terms", "Terms with the same letter, or plain numbers, that you can combine into one, like 4x plus x is 5x.", at("Combine the like terms, 4x plus x")],
  ],

  questions: [
    { tag: "Use It", q: "Solve 5x + 3 > 28.",
      find: [at("Undo the adding first")],
      hint: "Subtract 3 from both sides, then divide by 5, a positive number.",
      choices: ["x > 5", "x < 5", "x > 6.2", "x > 25"], right: 0 },

    { tag: "Careful", q: "Solve -2x + 9 ≤ 1.",
      find: [at("Now divide each side by negative 3")],
      hint: "Subtract 9 first. Then you divide by -2, a negative, so reverse the symbol.",
      choices: ["x ≥ 4", "x ≤ 4", "x ≥ -4", "x ≤ -4"], right: 0 },

    { tag: "Use It", q: "Solve 6y - 4 < 2y + 12.",
      find: [at("Move the letters to one side")],
      hint: "Subtract 2y from both sides, then add 4, then divide by 4.",
      choices: ["y < 4", "y > 4", "y < 2", "y < 8"], right: 0 },

    { tag: "Careful", q: "A student solved -5x - 2 ≥ 13 and wrote x ≥ -3. What is the correct answer?",
      find: [at("forgot to reverse the symbol")],
      hint: "Add 2, then divide by -5, which is negative.",
      choices: ["x ≤ -3", "x ≥ -3", "x ≤ 3", "x ≥ 3"], right: 0 },

    { tag: "Use It", q: "A bike can be rented for $5 a day or bought for $40. After how many days is buying cheaper?",
      find: [at("The question is how many visits")],
      hint: "Write 40 < 5d, divide by 5, and say the answer in words.",
      choices: ["After more than 8 days", "After fewer than 8 days", "After more than 35 days", "After exactly 8 days"], right: 0 },

    { tag: "Use It", q: "Solve 3(x - 2) > 12.",
      find: [at("Distribute the 4 to both terms")],
      hint: "Distribute the 3 first, or divide both sides by 3 first.",
      choices: ["x > 6", "x > 2", "x < 6", "x > 10"], right: 0 },

    { tag: "Name It", q: "In 4x - 5 > 2x + 9, which move gets the letters on one side?",
      find: [at("Move the letters to one side")],
      hint: "Subtract the smaller letter term from both sides.",
      choices: ["Subtract 2x from both sides", "Add 2x to the left side only", "Subtract 5 from both sides", "Divide both sides by 4"], right: 0 },

    { tag: "Careful", q: "Is 3 a solution of 2x + 5 ≥ 11?",
      find: [at("Check with negative 6")],
      hint: "Put 3 in for x and see whether the statement is true. Remember that at least lets the number count.",
      choices: ["Yes, because 11 ≥ 11 is true", "No, because 11 is not greater than 11", "No, because 3 is less than 5", "Yes, because 3 is positive"], right: 0 }
  ],

  /* ⭐ YOUR TURN: a fresh problem, every step typed and checked. */
  work: [
    { title: "Solve and Check",
      ask: "Solve -4x + 3 ≥ 19, then check it.",
      steps: [
        { ask: "Undo the adding first. What is 19 minus 3?", answer: 16, calc: "19-3",
          hint: "Subtract 3 from both sides.",
          why: "-4x ≥ 16." },
        { ask: "Divide 16 by -4 to find the number on the right.", answer: -4, calc: "16/-4",
          hint: "A positive divided by a negative is negative.",
          why: "The right side is -4." },
        { ask: "You divided by a negative. Type 1 if the symbol turns around to less than or equal to, or 0 if it stays.", answer: 1,
          hint: "Was the number you divided by negative?",
          why: "Yes, so the symbol reverses: x ≤ -4." },
        { ask: "Check with -6, from the shaded side. What is -4 times -6 plus 3?", answer: 27, calc: "-4*-6+3",
          hint: "Do the multiplying first, then add 3.",
          why: "27 ≥ 19 is true, so the solution checks." },
      ] },
  ],

  todo: { title: "What To Do Now", s: [
      "You used the same solving order as before, watched five examples one line at a time, and found a mistake with a forgotten flip.",
      "First work through Your Turn below the reading, typing each step.",
      "Then come {c} word cards, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "On every problem, ask the flip question at the last step, and say what the answer means in words when there's a story."
  ] }
};
