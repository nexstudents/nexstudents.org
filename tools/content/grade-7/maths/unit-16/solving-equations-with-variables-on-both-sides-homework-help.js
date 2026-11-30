/* maths/solving-equations-with-variables-on-both-sides-homework-help
   Grade 7 · maths · HOMEWORK HELP for Pre-Algebra 3.3.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab, no multiple choice, click to
   reveal the worksheet. Walks the sheet part by part, A to C, with worked examples in OUR numbers
   (never the sheet's own problems), then Show The Worksheet (`sheet.reveal`).

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the 3.3 lesson (ML Pre-Algebra pp130-135). */
'use strict';

module.exports = {
  id: "maths/solving-equations-with-variables-on-both-sides-homework-help",
  slug: "solving-equations-with-variables-on-both-sides-homework-help",
  title: "Homework Help: Solving Equations with Variables on Both Sides",
  unit: "Pre-Algebra &middot; 3.3",
  helpFor: "maths/solving-equations-with-variables-on-both-sides",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 3.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Math",
    blurb: "How to do every part of the Solving Equations with Variables on Both Sides homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the 3.3 homework sheet on his own: gather the letters on one side, solve, spot no solution and every number, and compare two plans.",
    markers: [
      "SHEET Part A: letters on both sides, subtract the smaller letter term from both sides first.",
      "SHEET Part B: simplify until the letters are gone, then say one solution, no solution, or every number. Part C: two plans, write the equation and say what the answer means.",
    ],
    method: "GATHER THE LETTERS ON ONE SIDE, then it is a two-step equation, the same as the lesson. One line per move with the reason, then check on both sides. Two or three worked examples per sheet part, then a Try One, all in our numbers.",
    exampleOnly: ["A skate rink, a bike shop and an arcade. Our numbers, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The 3.3 lesson. Two-step equations, and combining like terms.",
    unclear: "",
  },

  sheet: { slug: "solving-equations-with-variables-on-both-sides-homework", subject: "maths", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "3.3", "Variables on Both Sides"],
  dek: "How to do every part of the variables on both sides sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Solving Equations with Variables on Both Sides homework sheet alone. It walks through each part of the sheet with worked examples in different numbers, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Trying to undo both letters at once. Move one letter term across first, so only one side has a letter.",
        "Forgetting to do the same thing to both sides. Whatever you subtract on the left, you subtract on the right.",
        "Part B. When the letters vanish, a false statement like 4 = 7 means no solution, and a true one like 5 = 5 means every number works."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "CGS0vihzSlc", title: "Example 1: Variables on both sides | Linear equations | Algebra I | Khan Academy", channel: "Khan Academy",
          why: "Moves the variable terms to one side, the same method as this page. It may not show the no-solution and every-number cases." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet has nine problems in three parts, and in every one the letter shows up on both sides of the equals sign.",
      "You can't undo two letters at once, so your first job is to get the letters onto one side.",
      "Subtract the smaller letter term from both sides, and the letter disappears from that side.",
      "After that it's a two-step equation, and you already know how to solve those.",
      "On this sheet step 3 is the new one, because the letters start out on both sides, and a few problems need step 1 first because they have parentheses."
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

    { title: "Part A: Letters on Both Sides", s: [
      "In Part A there is a letter term on each side, like 7x on the left and 3x on the right.",
      "Pick the smaller letter term, and subtract it from both sides.",
      "",
      "[walk] Solve 7x + 5 = 3x + 25.",
      "[step] Step 3, letters to one side: the smaller letter term is 3x, so subtract 3x from both sides. || 7x + 5 - 3x = 3x + 25 - 3x",
      "[step] That leaves 4x on the left and no letter on the right. || 4x + 5 = 25",
      "[step] Step 4, undo the adding: subtract 5 from both sides. || 4x = 20",
      "[step] Step 5, undo the multiplying: divide both sides by 4. || x = 5",
      "[step] Check both sides: 7 times 5 plus 5 is 40, and 3 times 5 plus 25 is 40. || 7(5) + 5 = 40 and 3(5) + 25 = 40   ✓",
      "",
      "[walk] Solve 2a - 6 = 5a + 9.",
      "[step] The smaller letter term is 2a, so subtract 2a from both sides. || 2a - 6 - 2a = 5a + 9 - 2a",
      "[step] That leaves the plain number on the left and 3a plus 9 on the right. || -6 = 3a + 9",
      "[step] Subtract 9 from both sides. || -15 = 3a",
      "[step] Divide both sides by 3, so a is negative 5. || a = -5",
      "[step] Check both sides: 2 times negative 5 minus 6 is negative 16, and 5 times negative 5 plus 9 is negative 16. || 2(-5) - 6 = -16 and 5(-5) + 9 = -16   ✓",
      "",
      "[walk] Try one on paper: solve 10n - 7 = 4n + 11, then press Next Step to check each line.",
      "[step] Subtract 4n from both sides. || 6n - 7 = 11",
      "[step] Add 7 to both sides. || 6n = 18",
      "[step] Divide both sides by 6. || n = 3",
      "[step] Check: 10 times 3 minus 7 is 23, and 4 times 3 plus 11 is 23. || 30 - 7 = 12 + 11   ✓"
    ]},

    { title: "Part B: One Solution, None, or Every Number", s: [
      "In Part B you simplify, and then the equation ends one of three ways.",
      "It might give you one answer for the letter, like x = 5, and that's a normal solution.",
      "It might leave a false statement, like 4 = 7, and that means no solution, because no number can make it true.",
      "Or it might leave a true statement, like 5 = 5, and that means every number is a solution.",
      "",
      "[walk] Solve 4(x + 1) = 4x + 7.",
      "[step] Step 1, parentheses: distribute the 4 on the left. || 4x + 4 = 4x + 7",
      "[step] Step 3, letters to one side: subtract 4x from both sides, and the letters vanish. || 4 = 7",
      "[step] That is false, so there is no solution. || No solution",
      "",
      "[walk] Solve 5(x - 2) = 5x - 10.",
      "[step] Distribute the 5 on the left. || 5x - 10 = 5x - 10",
      "[step] Subtract 5x from both sides, and the letters vanish. || -10 = -10",
      "[step] That is true no matter what x is, so every number is a solution. || Every number",
      "",
      "[walk] Solve 3x + 9 = 2x + 14.",
      "[step] Subtract 2x from both sides, and a letter is still left. || x + 9 = 14",
      "[step] Subtract 9 from both sides. || x = 5",
      "[step] One solution, so check it on both sides: 3 times 5 plus 9 is 24, and 2 times 5 plus 14 is 24. || 15 + 9 = 10 + 14   ✓",
      "",
      "[walk] Try one: solve 7x - 4 = 7x + 1.",
      "[step] Subtract 7x from both sides. || -4 = 1",
      "[step] That is false, so there is no solution. || No solution"
    ]},

    { title: "Part C: Compare Two Plans", s: [
      "In Part C two plans each charge a starting fee plus a price for every time you use it.",
      "Write a cost for each plan, set them equal, and solve to find when they cost the same.",
      "The letter is the number of times, and the answer tells you where the two plans meet.",
      "",
      "[walk] Rink A charges $14 plus $2 an hour, and Rink B charges $6 plus $4 an hour, so after how many hours do they cost the same?",
      "[step] Write each cost, with h for hours, and set them equal. || 14 + 2h = 6 + 4h",
      "[step] Step 3, letters to one side: the smaller letter term is 2h, so subtract 2h from both sides. || 14 = 6 + 2h",
      "[step] Step 4, undo the adding: subtract 6 from both sides. || 8 = 2h",
      "[step] Step 5, undo the multiplying: divide both sides by 2. || h = 4",
      "[step] After 4 hours both rinks cost the same, which is 22 dollars. || 14 + 2(4) = 22 and 6 + 4(4) = 22   ✓",
      "",
      "[walk] Bike shop X charges $25 plus $4 a day, and bike shop Y charges $10 plus $7 a day, so after how many days do they cost the same?",
      "[step] Write each cost, with d for days, and set them equal. || 25 + 4d = 10 + 7d",
      "[step] Subtract 4d from both sides. || 25 = 10 + 3d",
      "[step] Subtract 10 from both sides. || 15 = 3d",
      "[step] Divide both sides by 3. || d = 5",
      "[step] After 5 days both shops cost the same, which is 45 dollars. || 25 + 4(5) = 45 and 10 + 7(5) = 45   ✓",
      "",
      "[walk] Try one: Arcade A charges $9 for a card plus $2 a game, and Arcade B charges $3 plus $3 a game, so after how many games do they cost the same?",
      "[step] Write the equation, then subtract 2g from both sides. || 9 + 2g = 3 + 3g, so 9 = 3 + g",
      "[step] Subtract 3 from both sides. || g = 6",
      "[step] After 6 games both arcades cost 21 dollars. || 9 + 2(6) = 21 and 3 + 3(6) = 21   ✓"
    ]},

    { title: "Before You Start", s: [
      "Every problem on the sheet uses the same plan you just watched.",
      "Follow the solving order: clear any parentheses in step 1, move the letters to one side in step 3, and finish with steps 4 and 5.",
      "If the letters vanish, a false statement means no solution, and a true statement means every number.",
      "Write each move on its own line, the way the examples did, and check by putting your answer in on both sides."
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
