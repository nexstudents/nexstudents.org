/* maths/solving-equations-using-multiplication-or-division-homework-help
   Grade 7 · maths · HOMEWORK HELP for Pre-Algebra 2.6.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab, no multiple choice, click to
   reveal the worksheet. Walks the sheet part by part, A to D, with worked examples in OUR numbers
   (never the sheet's own problems), then Show The Worksheet (`sheet.reveal`).

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the 2.6 lesson (ML Pre-Algebra pp96-101). */
'use strict';

module.exports = {
  id: "maths/solving-equations-using-multiplication-or-division-homework-help",
  slug: "solving-equations-using-multiplication-or-division-homework-help",
  title: "Homework Help: Solving Equations Using Multiplication or Division",
  unit: "Pre-Algebra &middot; 2.6",
  helpFor: "maths/solving-equations-using-multiplication-or-division",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 15, unitTitle: "Pre-Algebra: Solving Equations", n: 6.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Math",
    blurb: "How to do every part of the Solving Equations Using Multiplication or Division homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the 2.6 homework sheet on his own: divide to undo multiplying, multiply to undo dividing, watch the signs, and check.",
    markers: [
      "SHEET Part A: the letter is multiplied, so divide both sides. Part B: the letter is divided, so multiply both sides.",
      "SHEET Part C: distance equals rate times time, write the equation and solve for time. Part D: put the answer back in and say yes or no.",
    ],
    method: "DO THE OPPOSITE TO BOTH SIDES, the same as the lesson. One line per move with the reason, then put the answer back in to check. Two worked examples per sheet part, then a Try One, all in our numbers.",
    exampleOnly: ["A skate park, a bike ride and a drone. Our numbers, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The 2.6 lesson. Adding and subtracting negative numbers, and multiplying and dividing them.",
    unclear: "",
  },

  sheet: { slug: "solving-equations-using-multiplication-or-division-homework", subject: "maths", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "2.6", "Multiply or Divide"],
  dek: "How to do every part of the multiplication and division equations sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Solving Equations Using Multiplication or Division homework sheet alone. It walks through each part of the sheet with worked examples in different numbers, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Doing the wrong opposite. A letter that is multiplied needs dividing, and a letter that is divided needs multiplying.",
        "Signs. Two negatives make a positive, and one negative makes a negative, so slow down on the last line.",
        "Part C. The equation is distance equals rate times time, so the number you are looking for is the time, and it sits next to the rate."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "XhBlKqxFu08", title: "How to Solve One-Step Equations (Multiplication and Division) | Math with Mr. J", channel: "Math with Mr. J",
          why: "Shows dividing to undo multiplying and multiplying to undo dividing, the two moves on this sheet." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet has ten problems in four parts, and every one of them needs just one move.",
      "Something is stuck to the letter, and you undo it by doing the opposite to both sides.",
      "Multiplying and dividing are opposites, so one undoes the other.",
      "If the letter is multiplied, you divide, and if the letter is divided, you multiply.",
      "On this sheet only one thing is stuck to the letter, so steps 1 to 4 have nothing to do, and every problem is step 5 and then the check."
    ]},

    { title: "The Solving Order: Same Steps, Every Time", s: [
      "Every equation in these lessons and on these sheets gets solved with the same steps, in the same order, and that order never changes.",
      "Some problems skip a step because there's nothing to do there, but you never jump ahead and then come back.",
      "",
      "[walk] The Solving Order.",
      "[step] Clear the parentheses by multiplying the number outside by every term inside. || 1.  Parentheses:  distribute",
      "[step] Combine like terms on each side, letters with letters and plain numbers with plain numbers. || 2.  Combine like terms",
      "[step] Get the letters onto one side by subtracting the smaller letter term from both sides. || 3.  Letters to one side",
      "[step] Undo the adding or subtracting by doing the opposite to both sides. || 4.  Undo  +  or  -",
      "[step] Undo the multiplying or dividing by doing the opposite to both sides. || 5.  Undo  ×  or  ÷",
      "[step] Check by putting your answer back into the first equation. || 6.  Check",
      "",
      "When you work out a number, the rule is parentheses first, then multiplying and dividing, and adding and subtracting last.",
      "Solving an equation runs that rule backward, because you're unwrapping the letter, and whatever got wrapped on last comes off first.",
      "It's like socks and shoes: socks go on first and shoes go on second, but the shoes have to come off first.",
      "That's why adding and subtracting get undone in step 4, before multiplying and dividing get undone in step 5.",
      "",
      "[walk] Watch every step in one problem: 2(x + 3) + x = x + 14.",
      "[step] Step 1, parentheses: the 2 multiplies both the x and the 3. || 2x + 6 + x = x + 14",
      "[step] Step 2, combine: 2x plus x is 3x on the left side. || 3x + 6 = x + 14",
      "[step] Step 3, letters to one side: subtract x from both sides. || 2x + 6 = 14",
      "[step] Step 4, undo the adding: subtract 6 from both sides. || 2x = 8",
      "[step] Step 5, undo the multiplying: divide both sides by 2. || x = 4",
      "[step] Check, doing the parentheses first: 4 plus 3 is 7, times 2 is 14, plus 4 is 18, and on the right 4 plus 14 is 18. || 2(4 + 3) + 4 = 18  and  4 + 14 = 18   ✓"
    ]},

    { title: "Part A: Divide to Solve", s: [
      "In Part A the letter is multiplied by a number, like 3x, which means 3 times x.",
      "To get x alone, you divide both sides by that number.",
      "",
      "[walk] Solve 7x = 56.",
      "[step] The letter is multiplied by 7, so divide both sides by 7. || 7x ÷ 7 = 56 ÷ 7",
      "[step] The 7s cancel on the left, and 56 divided by 7 is 8. || x = 8",
      "[step] Check it: 7 times 8 is 56, so it works. || 7(8) = 56   ✓",
      "",
      "[walk] Solve -5x = 35.",
      "[step] The number stuck to x is negative 5, so divide both sides by negative 5. || -5x ÷ -5 = 35 ÷ -5",
      "[step] A positive divided by a negative is negative, so x is negative 7. || x = -7",
      "[step] Check: negative 5 times negative 7 is positive 35. || -5(-7) = 35   ✓",
      "",
      "[walk] Try one on paper: solve 12k = 96, then press Next Step to check each line.",
      "[step] Divide both sides by 12. || k = 8",
      "[step] Check: 12 times 8 is 96. || 12(8) = 96   ✓"
    ]},

    { title: "Part B: Multiply to Solve", s: [
      "In Part B the letter is divided, like p over 3, which means p ÷ 3.",
      "To get the letter alone, you multiply both sides by the number under it.",
      "",
      "[walk] Solve p/3 = 11.",
      "[step] The letter is divided by 3, so multiply both sides by 3. || p/3 × 3 = 11 × 3",
      "[step] The 3s cancel on the left, and 11 times 3 is 33. || p = 33",
      "[step] Check: 33 divided by 3 is 11. || 33/3 = 11   ✓",
      "",
      "[walk] Solve 8 = t/-5.",
      "[step] The letter is divided by negative 5, so multiply both sides by negative 5. || 8 × -5 = t/-5 × -5",
      "[step] A positive times a negative is negative, so t is negative 40. || t = -40",
      "[step] Check: negative 40 divided by negative 5 is positive 8. || -40/-5 = 8   ✓",
      "",
      "[walk] Try one: solve z/6 = -4.",
      "[step] Multiply both sides by 6. || z = -24",
      "[step] Check: negative 24 divided by 6 is negative 4. || -24/6 = -4   ✓"
    ]},

    { title: "Part C: Flights", s: [
      "In Part C a word problem gives you a rule for how far something goes.",
      "The rule is distance equals rate times time, and the rate is how fast it goes.",
      "Write the equation first, put in the two numbers you know, and then it's a Part A problem.",
      "",
      "[walk] Ty rides his bike 36 miles at 12 miles per hour, so how many hours does the ride take?",
      "[step] Write the rule, and put in what you know. || d = rt, so 36 = 12t",
      "[step] The letter is multiplied by 12, so divide both sides by 12. || 36 ÷ 12 = 12t ÷ 12",
      "[step] So t is 3, and the ride takes 3 hours. || t = 3 hours",
      "[step] Check: 12 miles an hour for 3 hours is 36 miles. || 12(3) = 36   ✓",
      "",
      "[walk] A bus drives 288 miles at 48 miles per hour, so how many hours is the trip?",
      "[step] Write the equation. || 288 = 48t",
      "[step] Divide both sides by 48. || t = 6",
      "[step] The trip takes 6 hours. || 6 hours",
      "[step] Check: 48 times 6 is 288. || 48(6) = 288   ✓",
      "",
      "[walk] Try one: a drone flies 150 meters at 25 meters per second, so how many seconds is the flight?",
      "[step] Write the equation, then divide both sides by 25. || 150 = 25t, so t = 6",
      "[step] The flight takes 6 seconds. || 6 seconds"
    ]},

    { title: "Part D: Check It", s: [
      "In Part D someone hands you an answer, and your job is to find out if it's right.",
      "Put the number in for the letter, do the math, and see if both sides match.",
      "Then write yes or no, and show your check.",
      "",
      "[walk] Is x = 4 the solution of -3x = 12?",
      "[step] Put 4 in for x. || -3(4) = ?",
      "[step] Negative 3 times 4 is negative 12, which is not 12. || -12 ≠ 12",
      "[step] The sides do not match, so the answer is no. || No   ✗",
      "",
      "[walk] Is n = -10 the solution of n/2 = -5?",
      "[step] Put negative 10 in for n. || -10/2 = ?",
      "[step] Negative 10 divided by 2 is negative 5, and that matches. || -10/2 = -5",
      "[step] The sides match, so the answer is yes. || Yes   ✓"
    ]},

    { title: "Before You Start", s: [
      "Every problem on the sheet is step 5 of the solving order, which is the same idea you just watched.",
      "Look at what is stuck to the letter, and do the opposite to both sides.",
      "Divide if it is multiplied, multiply if it is divided, and keep an eye on the signs.",
      "Write each move on its own line, the way the examples did, and always check by putting your answer back in."
    ]}
  ],

  words: [],
  questions: [],

  todo: { title: "What To Do Now", s: [
      "Watch the video in the panel at the top if you'd like to see it explained a second way.",
      "Then press Show The Worksheet below.",
      "Do it on screen and press Check My Answers, or press Print It and do it on paper.",
      "If a problem gets stuck, scroll back up to the part with the same letter and follow that example one line at a time."
  ] }
};
