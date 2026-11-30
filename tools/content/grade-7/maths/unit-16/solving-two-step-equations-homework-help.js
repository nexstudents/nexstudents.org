/* maths/solving-two-step-equations-homework-help
   Grade 7 · maths · HOMEWORK HELP for Pre-Algebra 3.1.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): "build only teaching lessons with no vocab and
   no multiple choice options under it. it will only have click to reveal the worksheet ...
   build the lessons to explain what to do according to the worksheet, add a video from
   YouTube ... make it easy for him to understand and follow please. show plenty of examples
   for a 12 to 13 year old."
   So: no `words`, no `questions`, no Your Turn. It walks the sheet part by part, A to D, with
   worked examples in OUR numbers (never the sheet's own problems, so the answers stay his to
   find), and ends with Show The Worksheet (`sheet.reveal`).

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the 3.1 lesson (ML Pre-Algebra pp119-124). */
'use strict';

module.exports = {
  id: "maths/solving-two-step-equations-homework-help",
  slug: "solving-two-step-equations-homework-help",
  title: "Homework Help: Solving Two-Step Equations",
  unit: "Pre-Algebra &middot; 3.1",
  helpFor: "maths/solving-two-step-equations",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 1.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Math",
    blurb: "How to do every part of the 3.1 homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example and a Try One for each part",
      "Word problems written as equations",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the 3.1 homework sheet on his own: undo the adding or subtracting first, then the multiplying or dividing, and check.",
    markers: [
      "SHEET Part A: subtract or add, then divide. Part B: the letter is divided, so add or subtract, then multiply.",
      "SHEET Part C: the letter has a minus sign, so divide by a negative. Part D: write the equation from a word problem, then solve.",
    ],
    method: "UNDO IN REVERSE ORDER, the same as the lesson. One line per move with the reason, then put the answer back in to check. One worked example per sheet part, then a Try One, all in our numbers.",
    exampleOnly: ["A bike shop and a bowling alley. Our numbers, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The 3.1 lesson. One-step equations.",
    unclear: "",
  },

  sheet: { slug: "solving-two-step-equations-homework", subject: "maths", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "3.1", "Two-Step Equations"],
  dek: "How to do every part of the two-step equations sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Solving Two-Step Equations homework sheet alone. It walks through each part of the sheet with a worked example in different numbers, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Dividing first. The adding or subtracting comes off first, every time.",
        "Part C. In 12 - 3x the number stuck to x is -3, so the last step divides by -3.",
        "Part D. Writing the equation is the hard half. Have them say it in words first: what you start with, plus what each month adds, equals the total."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "LDIiYKYvvdA", title: "Algebra Basics: Solving 2-Step Equations - Math Antics", channel: "mathantics",
          why: "The same order this sheet uses, plus or minus first, then times or divide." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet has ten problems in four parts, and every one of them is a two-step equation.",
      "Two things happened to the letter, so you undo them one at a time, the last one first.",
      "In an equation like 2x + 5 = 17, the letter was multiplied by 2 first and then 5 was added, so you take the 5 off first and then divide by 2.",
      "On this sheet there are no parentheses, no like terms and no letters on both sides, so steps 1, 2 and 3 have nothing to do, and every problem starts at step 4."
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

    { title: "Part A: Subtract or Add, Then Divide", s: [
      "In Part A the letter is multiplied by a number, and then a number is added or taken away.",
      "Your first move is the opposite of that plus or minus, and your second move is dividing.",
      "",
      "[walk] Solve 3x + 4 = 25.",
      "[step] Step 4, undo the adding: the last thing done to x was adding 4, so subtract 4 from both sides. || 3x + 4 - 4 = 25 - 4",
      "[step] That leaves 3x on the left. || 3x = 21",
      "[step] Step 5, undo the multiplying: divide both sides by 3. || 3x ÷ 3 = 21 ÷ 3",
      "[step] So x is 7. || x = 7",
      "[step] Check it: 3 times 7 is 21, plus 4 is 25, so it works. || 3(7) + 4 = 25   ✓",
      "",
      "[walk] Solve 5n - 6 = 29.",
      "[step] This time 6 was taken away, so add 6 to both sides. || 5n - 6 + 6 = 29 + 6",
      "[step] That leaves 5n. || 5n = 35",
      "[step] Divide both sides by 5. || n = 7",
      "[step] Check: 5 times 7 is 35, minus 6 is 29. || 5(7) - 6 = 29   ✓",
      "",
      "[walk] Try one on paper: solve 4x + 3 = -13, then press Next Step to check each line.",
      "[step] Subtract 3 from both sides. || 4x = -16",
      "[step] Divide both sides by 4, and a negative divided by a positive is negative. || x = -4",
      "[step] Check: 4 times -4 is -16, plus 3 is -13. || 4(-4) + 3 = -13   ✓"
    ]},

    { title: "Part B: Add or Subtract, Then Multiply", s: [
      "In Part B the letter is divided, like k over 3, which means k ÷ 3.",
      "You still take the plus or minus off first, but the second move is multiplying, because multiplying undoes dividing.",
      "",
      "[walk] Solve a/4 + 2 = 7.",
      "[step] Step 4, undo the adding: subtract 2 from both sides. || a/4 + 2 - 2 = 7 - 2",
      "[step] That leaves a over 4. || a/4 = 5",
      "[step] Step 5, undo the dividing: the letter was divided by 4, so multiply both sides by 4. || a/4 × 4 = 5 × 4",
      "[step] So a is 20. || a = 20",
      "[step] Check: 20 divided by 4 is 5, plus 2 is 7. || 20/4 + 2 = 7   ✓",
      "",
      "[walk] Try one: solve w/6 - 3 = -5.",
      "[step] Add 3 to both sides. || w/6 = -2",
      "[step] Multiply both sides by 6. || w = -12",
      "[step] Check: -12 divided by 6 is -2, minus 3 is -5. || -12/6 - 3 = -5   ✓"
    ]},

    { title: "Part C: The Letter Has a Minus Sign", s: [
      "In Part C the letter comes after a minus sign, like 12 - 3x.",
      "The minus belongs to the 3, so the number stuck to x is really -3, and that's the number you divide by at the end.",
      "This is the part where most mistakes happen, so slow down on the last line.",
      "",
      "[walk] Solve 12 - 3x = 27.",
      "[step] Step 4, undo the adding: the 12 is added to negative 3x, so subtract 12 from both sides. || 12 - 3x - 12 = 27 - 12",
      "[step] That leaves -3x, with the minus sign still there. || -3x = 15",
      "[step] Step 5, undo the multiplying: divide both sides by negative 3, not by 3. || -3x ÷ -3 = 15 ÷ -3",
      "[step] A positive divided by a negative is negative, so x is -5. || x = -5",
      "[step] Check: 3 times -5 is -15, and 12 minus -15 is 12 + 15, which is 27. || 12 - 3(-5) = 27   ✓",
      "",
      "[walk] Try one: solve 10 - 2y = 4.",
      "[step] Subtract 10 from both sides. || -2y = -6",
      "[step] Divide both sides by -2, and a negative divided by a negative is positive. || y = 3",
      "[step] Check: 2 times 3 is 6, and 10 minus 6 is 4. || 10 - 2(3) = 4   ✓"
    ]},

    { title: "Part D: Word Problems", s: [
      "In Part D nobody hands you the equation, so you write it first and then solve it the same way.",
      "Look for two kinds of numbers: one that happens once, like a fee to join, and one that repeats, like a cost every month.",
      "The number that repeats gets multiplied by the letter, the one-time number gets added, and the total goes after the equals sign.",
      "",
      "[walk] A bike shop rents bikes for $8 plus $3 an hour, and Jordan paid $26, so how many hours did he ride?",
      "[step] Say it in words first. || $8 once + $3 each hour = $26",
      "[step] Let h be the hours, and write the equation. || 8 + 3h = 26",
      "[step] Subtract 8 from both sides. || 3h = 18",
      "[step] Divide both sides by 3. || h = 6",
      "[step] Answer with words, so Jordan rode for 6 hours. || 6 hours",
      "",
      "[walk] Try one: a bowling alley charges $5 for shoes plus $4 a game, and Lena spent $21, so how many games did she bowl?",
      "[step] Write the equation, with g for games. || 5 + 4g = 21",
      "[step] Subtract 5, then divide by 4. || 4g = 16, so g = 4",
      "[step] Lena bowled 4 games. || 4 games",
      "",
      "A word problem can also give you the total and ask for the payment, like a price paid partly up front and the rest in equal parts.",
      "Then the letter is the payment, the number of payments multiplies it, and the money paid up front gets added.",
      "",
      "[walk] A $250 skateboard is paid with $70 down and the rest in 4 equal payments, so how much is each payment?",
      "[step] In words, then as an equation with p for each payment. || 70 + 4p = 250",
      "[step] Subtract 70 from both sides. || 4p = 180",
      "[step] Divide both sides by 4, so each payment is $45. || p = 45"
    ]},

    { title: "Before You Start", s: [
      "Every problem on the sheet uses the same three moves you just watched.",
      "Start at step 4 and take off the plus or minus, then do step 5 and multiply or divide, and then check by putting your answer back in.",
      "If the letter has a minus sign in front of it, the number you divide by is negative.",
      "Write each move on its own line, the way the examples did, so you can find a mistake if one sneaks in."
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
