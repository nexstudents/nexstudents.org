/* maths/solving-inequalities-using-multiplication-or-division
   Grade 7 · maths · Pre-Algebra Chapter 3, Lesson 3.5.
   Built by tools/lessons.js. Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. From McDougal Littell Pre-Algebra (California,
   2008) pp143-148 (concept activity on 143), via the 2026-12-07 gather packet (paraphrased
   book notes; the book's Example 1 numbers were unreadable, so every number here is ours).

   SHAPE: the book's discovery FIRST (a true statement, times a positive stays true, times a
   negative needs the symbol turned), then the rule, then solving. The COMMON MISTAKE is said out
   loud: flipping because a negative is anywhere in the problem (9x > -45 does NOT flip, you
   divided by +9). ONE WORLD: a family road trip (miles, hours, gas money). The book's geese,
   marathon calories and skates are not used.

   RECAP ONLY: 3.4 (graph and check) and multiplying negatives. NEW WORD: reverse (the symbol). */
'use strict';

/* a number line drawn as text (same helper as 3.4) */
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
    { title: "One New Thing to Watch", s: [
      "You already know how to solve an inequality by adding or subtracting, and how to graph the answer and check it.",
      "You also know that a negative times a negative is a positive.",
      "Multiplying and dividing join in today, and with them there's exactly one moment when the symbol has to turn around, so the whole lesson is about spotting that moment."
    ]},

    { title: "Test It With Real Numbers", s: [
      "Instead of just being handed the rule, let's catch it happening, using a statement that's true, like 2 is less than 8.",
      "If the symbol ever has to change, a true statement is where we'll see it break, so we'll multiply both sides and watch what happens.",
      "",
      "[walk] Start with a true statement and multiply both sides.",
      "[step] Begin with a statement you know is true. || 2 < 8      true",
      "[step] Multiply both sides by 4, a positive number, and the statement is still true, so the symbol stays. || 2 × 4 < 8 × 4\n8 < 32      still true",
      "[step] Now multiply both sides by negative 4 instead, and the first number becomes negative 8 and the second becomes negative 32. || 2 × -4 and 8 × -4\n-8 and -32",
      "[step] Negative 8 is farther to the right on the number line than negative 32, so it's the bigger one, and the symbol has to point the other way. || -8 > -32      the symbol is reversed",
      "",
      "The number line shows why: multiplying by a negative number is like holding a mirror at zero, and a mirror swaps left and right.",
      "The number that was on the left, the smaller one, lands on the right, so the bigger-and-smaller order flips and the symbol must {{reverse}} to stay true.",
      "",
      "[walk] The mirror at zero, with the same two numbers.",
      "[step] Before the mirror, 2 sits to the left of 8, so 2 is less than 8. || 2 < 8\n2 is left of 8",
      "[step] After the mirror, negative 2 sits to the right of negative 8, so the order is turned around. || -2 > -8\n-2 is right of -8"
    ]},

    { title: "The Rule and the Mistake", s: [
      "Here's the rule in one line: when you multiply or divide both sides by a negative number, you reverse the symbol, and in every other case you leave it alone.",
      "So there's one question to ask each time, and it's about the number you multiply or divide by: is that number negative?",
      "The most common mistake is flipping the symbol because a negative number is somewhere in the problem, when what matters is only the number you divide by.",
      "",
      "[walk] Two problems that look alike but are not.",
      "[step] In 9x greater than negative 45 there's a negative in the problem, but you divide by positive 9, so the symbol does not flip. || 9x > -45\nx > -5      divide by 9, no flip",
      "[step] In negative 9x greater than 45 you divide by negative 9, so this time the symbol does flip. || -9x > 45\nx < -5      divide by -9, flip"
    ]},

    { title: "Example 1: Divide by a Negative", s: [
      "Not every inequality comes with a story, and this first one is just the letter multiplied by a negative number, which is exactly where the new rule matters.",
      "In negative 6t is at least 18, the t is multiplied by negative 6, so you undo that by dividing both sides by negative 6.",
      "",
      "[walk] Solve negative 6t is at least 18, then graph it and check.",
      "[step] Write the original inequality. || -6t ≥ 18      original inequality",
      "[step] The t is multiplied by negative 6, so divide each side by negative 6, and since that number is negative, reverse the symbol. || -6t/-6 ≤ 18/-6      divide each side by -6, reverse the symbol\nt ≤ -3      simplify",
      "[step] Graph it with a closed circle on negative 3, because it counts, and shade to the left. || " + nl(-5, -1, -3, true, "left"),
      "[step] Check with negative 5, which is on the shaded side. || -6(-5) ≥ 18\n30 ≥ 18      true, so the solution checks",
      "",
      "[walk] Try one: solve negative 4k is less than 20.",
      "[step] Divide each side by negative 4, which is negative, so reverse the symbol. || -4k < 20\n-4k/-4 > 20/-4      divide each side by -4, reverse the symbol\nk > -5      simplify",
      "[step] Greater than leaves negative 5 out, so the circle is open and the shading goes to the right. || " + nl(-7, -3, -5, false, "right")
    ]},

    { title: "Example 2: Divide by a Positive", s: [
      "Gas costs $3 a gallon on the trip, and the family's budget for gas is at most $45.",
      "This time you'll multiply and divide by a positive number, so it's a good place to see the symbol stay exactly where it is.",
      "",
      "[walk] How many gallons g can they buy?",
      "[step] Write the verbal model, price per gallon times gallons is at most the budget. || 3g ≤ 45      let g be the gallons",
      "[step] The g is multiplied by 3, so divide each side by 3, and since 3 is positive, the symbol stays. || 3g/3 ≤ 45/3      divide each side by 3, no flip\ng ≤ 15      simplify",
      "[step] Say the answer in words. || They can buy at most 15 gallons.",
      "",
      "[walk] Try one: the trip is 330 miles and the family wants it to take no more than 6 hours.",
      "[step] Let s be the average speed, so hours times speed must be at least the miles. || 6s ≥ 330      let s be the average speed",
      "[step] Divide each side by 6, a positive number, so there's no flip, and they must average at least 55 miles per hour. || 6s/6 ≥ 330/6      divide each side by 6, no flip\ns ≥ 55      simplify"
    ]},

    { title: "Example 3: Multiply by a Negative", s: [
      "Dividing is only half of it, because the letter can also be the one being divided.",
      "If x is divided by negative 4, you undo that by multiplying both sides by negative 4, and that's a negative, so the symbol reverses again.",
      "",
      "[walk] Solve x divided by negative 4 is less than 5.",
      "[step] Write the original inequality. || x/-4 < 5      original inequality",
      "[step] The x is divided by negative 4, so multiply each side by negative 4 and reverse the symbol. || x/-4 × (-4) > 5 × (-4)      multiply each side by -4, reverse the symbol\nx > -20      simplify",
      "[step] Check with 0, which is on the shaded side. || 0/-4 < 5\n0 < 5      true, so the solution checks"
    ]},

    { title: "Flip or No Flip?", s: [
      "Before you solve anything, practice the one question: is the number I'm multiplying or dividing by negative?",
      "Say flip or no flip out loud first, and then solve, because deciding first is what keeps the mistake from sneaking in.",
      "",
      "[walk] Say flip or no flip, then solve.",
      "[step] Divide by 6, which is positive, so no flip. || 6x < 42\nx < 7",
      "[step] Divide by negative 3, which is negative, so flip. || -3x < 42\nx > -14",
      "[step] The x is divided by positive 5, so multiply by 5, which is positive, so no flip. || x/5 ≥ -2\nx ≥ -10",
      "[step] The x is divided by negative 2, so multiply by negative 2, which is negative, so flip. || x/-2 ≤ 8\nx ≥ -16"
    ]}
];

const at = (kw) => {
  let n = 0;
  for (const p of parts) for (const t of p.s) {
    if (!String(t).trim()) continue;
    if (String(t).indexOf(kw) > -1) return n;
    n++;
  }
  throw new Error("solving-inequalities-using-multiplication-or-division: no sentence holds \"" + kw + "\"");
};

module.exports = {
  id: "maths/solving-inequalities-using-multiplication-or-division",
  slug: "solving-inequalities-using-multiplication-or-division",
  title: "Solving Inequalities Using Multiplication or Division",
  unit: "Pre-Algebra &middot; 3.5",
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 5 },
  natural: "2026-12-07",

  /* ── /teach-plan, 2026-12-07. ML Pre-Algebra 2008 pp143-148. ── */
  plan: {
    objective: "Solve a one-step inequality by multiplying or dividing, and reverse the symbol only when multiplying or dividing by a negative.",
    markers: [
      "BOOK: \"Reverse inequality sign.\" 2 < 8, times 4 stays true, times -4 gives -8 > -32.",
      "BOOK: \"Multiplication Property of Inequality\" and the matching division property.",
      "BOOK: \"Describe and correct the error in solving 9x > -45.\"",
    ],
    method: "The book's discovery first: a true statement, times a positive is still true, times a negative needs the symbol turned. Then the rule, then solve: undo with multiply or divide, ask \"was that number negative?\", flip if yes. COMMON MISTAKE named out loud: flipping because a negative is anywhere in the problem (9x > -45 does NOT flip, you divided by +9).",
    exampleOnly: [
      "Canada geese, marathon calories, skates. WORLD: one family road trip (miles, hours, gas money), our numbers.",
    ],
    digitize: "Reading engine. A \"test it\" walk (2 < 8 times 4 and times -4) with a mirror-at-zero picture, the two look-alike problems 9x > -45 and -9x > 45, three examples (divide by a negative, divide by a positive, multiply by a negative) with a Try One each, and a Flip or No Flip walk. 8 questions, one Your Turn.",
    assumes: "RECAP: 3.4 (graph and check) and multiplying negatives. TAUGHT: why the flip happens, with the mirror picture.",
    unclear: "The book's Example 1 numbers were unreadable in the OCR, so every number is our own.",
  },

  sheet: { slug: "solving-inequalities-using-multiplication-or-division-homework", subject: "maths",
    note: "This is your work for the lesson. Do it on screen or print it." },

  shelf: { grades: [7], subject: "Math",
    blurb: "Multiply or divide both sides, and turn the symbol around only when that number is negative. Test it with real numbers first.",
    contains: [
      "Why the symbol turns, tested with 2 and 8",
      "The mirror at zero",
      "The common mistake: a negative in the problem is not the same as a negative you divide by",
      "A road-trip gas budget and a trip speed",
      "Eight questions and a Your Turn problem",
    ] },
  eyebrow: ["Pre-Algebra", "3.5", "Multi-Step Equations and Inequalities"],
  dek: "Multiplying or dividing both sides by a negative number turns the symbol around. Multiplying or dividing by a positive does not.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "By the end of this lesson your student should be able to solve an inequality like -6t ≥ 18 by dividing both sides, reverse the symbol only when that number is negative, graph the answer, and check it."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Flipping because a negative is anywhere in the problem. In 9x > -45 the negative is on the right, but you divide by positive 9, so x > -5 and the symbol stays.",
        "Forgetting to flip when the letter is divided by a negative, like x/-2 ≤ 8, where you multiply by -2.",
        "Flipping during adding or subtracting. The symbol only turns for multiplying or dividing by a negative."
      ]},
      { h: "Book Pages", p: [
        "McDougal Littell Pre-Algebra (2008), concept activity on page 143 and lesson 3.5, pages 144 to 148. Read free on archive.org: https://archive.org/details/prealgebra0000unse_z0p2/page/144/mode/1up"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "h2Pde3JTZ4g", title: "Solving One-Step Inequalities | Multiplication and Division | Math with Mr. J", channel: "Math with Mr. J",
          why: "Works one-step multiplication and division inequalities, including the flip for a negative, the same method as this page." },
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "h2Pde3JTZ4g", title: "Solving One-Step Inequalities | Multiplication and Division | Math with Mr. J", channel: "Math with Mr. J",
    why: "Works one-step multiplication and division inequalities, including the flip for a negative, the same method as this page." },

  parts,

  words: [
    ["Reverse", "To turn the inequality symbol the other way, so less than becomes greater than. You only do it when you multiply or divide both sides by a negative number.", at("{{reverse}}")],
    ["The flip question", "The one question to ask: is the number I'm multiplying or dividing by negative? If yes, reverse the symbol. If no, leave it alone.", at("is that number negative")],
  ],

  questions: [
    { tag: "Name It", q: "Which move makes you reverse the inequality symbol?",
      find: [at("Here's the rule in one line")],
      hint: "Only multiplying or dividing by a negative number turns the symbol.",
      choices: ["Dividing both sides by a negative number", "Adding a negative number to both sides", "Dividing both sides by a positive number", "Subtracting a number from both sides"], right: 0 },

    { tag: "Careful", q: "Solve 8x > -48.",
      find: [at("In 9x greater than negative 45")],
      hint: "There's a negative in the problem, but you divide by 8, which is positive.",
      choices: ["x > -6", "x < -6", "x > 6", "x < 6"], right: 0 },

    { tag: "Use It", q: "Solve -5y < 35.",
      find: [at("In negative 9x greater than 45")],
      hint: "You divide by negative 5, so reverse the symbol.",
      choices: ["y > -7", "y < -7", "y > 7", "y < 7"], right: 0 },

    { tag: "Use It", q: "Solve x/-3 ≥ 4.",
      find: [at("The x is divided by negative 4, so multiply each side")],
      hint: "Multiply both sides by negative 3, and reverse the symbol.",
      choices: ["x ≤ -12", "x ≥ -12", "x ≤ 12", "x ≥ 12"], right: 0 },

    { tag: "Careful", q: "A student solved 12k ≤ -60 and wrote k ≥ -5. What went wrong?",
      find: [at("The most common mistake")],
      hint: "Look at the number the student divided by.",
      choices: ["The symbol was reversed, but 12 is positive, so it should stay: k ≤ -5", "The student should have divided by negative 12", "Nothing, k ≥ -5 is correct", "The answer should be k ≥ 5"], right: 0 },

    { tag: "Use It", q: "Snacks cost $6 each, and the trip budget for snacks is at most $72. At most how many snacks can the family buy?",
      find: [at("price per gallon times gallons")],
      hint: "Write 6s ≤ 72 and divide both sides by 6, a positive number.",
      choices: ["12 snacks", "432 snacks", "66 snacks", "78 snacks"], right: 0 },

    { tag: "Name It", q: "Start with 3 < 5 and multiply both sides by -2. Which true statement do you get?",
      find: [at("Now multiply both sides by negative 4 instead")],
      hint: "Multiply each number by -2, then say which one is bigger.",
      choices: ["-6 > -10", "-6 < -10", "6 > 10", "-6 > 10"], right: 0 },

    { tag: "Careful", q: "Which inequality has the same solutions as -4x < 20?",
      find: [at("Divide by negative 3, which is negative")],
      hint: "Divide both sides by -4 and reverse the symbol.",
      choices: ["x > -5", "x < -5", "x > 5", "x < 5"], right: 0 }
  ],

  /* ⭐ YOUR TURN: a fresh problem, every step typed and checked. */
  work: [
    { title: "Divide and Decide",
      ask: "Solve -7x ≤ 35, then check it.",
      steps: [
        { ask: "What number do you divide both sides by?", answer: -7,
          hint: "Undo the multiplying by negative 7.",
          why: "Divide each side by -7." },
        { ask: "What is 35 divided by -7?", answer: -5, calc: "35/-7",
          hint: "A positive divided by a negative is negative.",
          why: "The right side is -5." },
        { ask: "You divided by a negative. Type 1 if the symbol turns around to greater than or equal to, or 0 if it stays.", answer: 1,
          hint: "Was the number you divided by negative?",
          why: "Yes, so the symbol reverses: x ≥ -5." },
        { ask: "Check with -2, from the shaded side. What is -7 times -2?", answer: 14, calc: "-7*-2",
          hint: "A negative times a negative is positive.",
          why: "14 ≤ 35 is true, so the solution checks." },
      ] },
  ],

  todo: { title: "What To Do Now", s: [
      "You tested the flip with real numbers, saw the mirror at zero, watched three examples one line at a time, and practiced saying flip or no flip.",
      "First work through Your Turn below the reading, typing each step.",
      "Then come {c} word cards, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "Before every answer, ask the flip question again: is the number I multiplied or divided by negative?"
  ] }
};
