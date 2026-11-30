/* maths/solving-equations-with-like-terms-and-parentheses-homework-help
   Grade 7 · maths · HOMEWORK HELP for Pre-Algebra 3.2.

   🆕 A HOMEWORK HELP PAGE (Paul, 2026-11-30): teaching only, no vocab, no multiple choice, click to
   reveal the worksheet. Walks the sheet part by part, A to D, with worked examples in OUR numbers
   (never the sheet's own problems), then Show The Worksheet (`sheet.reveal`).

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-11-30. Method from the 3.2 lesson (ML Pre-Algebra pp125-129). */
'use strict';

module.exports = {
  id: "maths/solving-equations-with-like-terms-and-parentheses-homework-help",
  slug: "solving-equations-with-like-terms-and-parentheses-homework-help",
  title: "Homework Help: Solving Equations with Like Terms and Parentheses",
  unit: "Pre-Algebra &middot; 3.2",
  helpFor: "maths/solving-equations-with-like-terms-and-parentheses",
  /* n + 0.5: shelved right after its own lesson, and never anyone's prerequisite */
  seq: { unit: 16, unitTitle: "Pre-Algebra: Multi-Step Equations and Inequalities", n: 2.5 },
  natural: "2026-11-30",

  shelf: { grades: [7], subject: "Math",
    blurb: "How to do every part of the Solving Equations with Like Terms and Parentheses homework sheet, with worked examples first, then the sheet itself.",
    contains: [
      "What the sheet asks you to do",
      "A worked example for each part of the sheet",
      "The worksheet, on screen or printed",
    ] },

  plan: {
    objective: "Finish the 3.2 homework sheet on his own: distribute, combine like terms, undo the adding or subtracting, undo the multiplying or dividing, and check.",
    markers: [
      "SHEET Part A: combine like terms first. Part B: distribute the number outside the parentheses.",
      "SHEET Part C: distribute, then combine, watching the sign. Part D: a budget word problem, and find the mistake in a distributed line.",
    ],
    method: "CLEAN UP FIRST, then solve the two-step equation that is left, the same as the lesson. One line per move with the reason, then check. Two worked examples per sheet part, then a Try One, all in our numbers.",
    exampleOnly: ["A skate shop, a school store and a club budget. Our numbers, none from the sheet."],
    digitize: "Reading engine, teaching only: no word cards, no questions. Show The Worksheet at the bottom opens the sheet in the page.",
    assumes: "The 3.2 lesson. Two-step equations, and multiplying negative numbers.",
    unclear: "",
  },

  sheet: { slug: "solving-equations-with-like-terms-and-parentheses-homework", subject: "maths", reveal: true,
    note: "Do it on screen and press Check My Answers, or print it and do it on paper." },

  eyebrow: ["Homework Help", "3.2", "Like Terms and Parentheses"],
  dek: "How to do every part of the like terms and parentheses sheet, with worked examples first.",

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "This page gets your student ready to do the Solving Equations with Like Terms and Parentheses homework sheet alone. It walks through each part of the sheet with worked examples in different numbers, then opens the sheet at the bottom."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Multiplying only the first term inside the parentheses. The number outside has to reach every term inside.",
        "A negative outside the parentheses. -3(2 - x) gives -6 + 3x, because a negative times a negative is positive.",
        "Skipping the cleanup. Distribute and combine first, and only then start undoing the adding and multiplying."
      ]},
      { h: "Suggested Videos", videos: [
        { id: "YZBStgZGyDY", title: "Solving equations with the distributive property | Linear equations | Algebra I | Khan Academy", channel: "Khan Academy",
          why: "Same skill in the same order: distribute first, then solve the two-step equation that is left." },
      ]},
    ]
  },

  parts: [
    { title: "What This Sheet Asks You To Do", s: [
      "The sheet has ten problems in four parts, and every one of them needs a cleanup before you can solve it.",
      "Like terms are terms with the same letter, so 3x and 5x are like terms, and plain numbers go with plain numbers.",
      "When there are parentheses, the number outside multiplies every term inside.",
      "After the cleanup you've got a two-step equation, and you already know how to solve those.",
      "On this sheet every problem needs step 1, step 2 or both, and then steps 4 and 5 finish it, while step 3 has nothing to do because the letters are only on one side."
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

    { title: "Part A: Combine Like Terms First", s: [
      "In Part A the letter shows up in more than one place, and you add those pieces together first.",
      "Add the numbers in front of the letter, and keep the letter, so 3x + 5x is 8x.",
      "",
      "[walk] Solve 3x + 5x + 2 = 26.",
      "[step] Step 2, combine: 3x plus 5x is 8x. || 8x + 2 = 26",
      "[step] Step 4, undo the adding: subtract 2 from both sides. || 8x = 24",
      "[step] Step 5, undo the multiplying: divide both sides by 8. || x = 3",
      "[step] Check: 3 times 3 is 9, 5 times 3 is 15, and 9 plus 15 plus 2 is 26. || 3(3) + 5(3) + 2 = 26   ✓",
      "",
      "[walk] Solve 6n + n - 4 = 24.",
      "[step] A plain n means 1n, so 6n plus 1n is 7n. || 7n - 4 = 24",
      "[step] Add 4 to both sides. || 7n = 28",
      "[step] Divide both sides by 7. || n = 4",
      "[step] Check: 6 times 4 is 24, plus 4 is 28, minus 4 is 24. || 6(4) + 4 - 4 = 24   ✓",
      "",
      "[walk] Try one on paper: solve 2y + 9y + 7 = 40, then press Next Step to check each line.",
      "[step] Combine 2y and 9y to get 11y. || 11y + 7 = 40",
      "[step] Subtract 7, then divide by 11. || 11y = 33, so y = 3",
      "[step] Check: 2 times 3 is 6, 9 times 3 is 27, and 6 plus 27 plus 7 is 40. || 6 + 27 + 7 = 40   ✓"
    ]},

    { title: "Part B: Distribute First", s: [
      "In Part B there are parentheses with a number just outside them, like 3(x + 4).",
      "That number multiplies everything inside, not just the first term.",
      "",
      "[walk] Solve 3(x + 4) = 27.",
      "[step] Step 1, parentheses: distribute the 3 to both terms inside. || 3x + 12 = 27",
      "[step] Step 4, undo the adding: subtract 12 from both sides. || 3x = 15",
      "[step] Step 5, undo the multiplying: divide both sides by 3. || x = 5",
      "[step] Check: 5 plus 4 is 9, and 3 times 9 is 27. || 3(5 + 4) = 27   ✓",
      "",
      "[walk] Solve -2(x - 6) = 14.",
      "[step] Distribute negative 2, and a negative times a negative is positive. || -2x + 12 = 14",
      "[step] Subtract 12 from both sides. || -2x = 2",
      "[step] Divide both sides by negative 2. || x = -1",
      "[step] Check: negative 1 minus 6 is negative 7, and negative 2 times negative 7 is 14. || -2(-1 - 6) = 14   ✓",
      "",
      "[walk] Try one: solve 5(2n + 3) = 45.",
      "[step] Distribute the 5 to both terms. || 10n + 15 = 45",
      "[step] Subtract 15, then divide by 10. || 10n = 30, so n = 3",
      "[step] Check: 2 times 3 plus 3 is 9, and 5 times 9 is 45. || 5(2(3) + 3) = 45   ✓"
    ]},

    { title: "Part C: Distribute, Then Combine", s: [
      "In Part C you need both tools in one problem.",
      "Distribute first, then combine the like terms, and then solve what is left.",
      "Watch the sign in front of the parentheses, because a minus sign goes inside with the number.",
      "",
      "[walk] Solve 9x - 2(x + 4) = 20.",
      "[step] Step 1, parentheses: distribute negative 2 to both terms inside. || 9x - 2x - 8 = 20",
      "[step] Step 2, combine: 9x minus 2x is 7x. || 7x - 8 = 20",
      "[step] Step 4, undo the subtracting: add 8 to both sides. || 7x = 28",
      "[step] Step 5, undo the multiplying: divide both sides by 7. || x = 4",
      "[step] Check: 9 times 4 is 36, and 2 times 8 is 16, so 36 minus 16 is 20. || 9(4) - 2(4 + 4) = 20   ✓",
      "",
      "[walk] Solve 10n - 4(n - 2) = 26.",
      "[step] Distribute negative 4, and negative 4 times negative 2 is positive 8. || 10n - 4n + 8 = 26",
      "[step] Combine 10n minus 4n to get 6n. || 6n + 8 = 26",
      "[step] Subtract 8 from both sides. || 6n = 18",
      "[step] Divide both sides by 6. || n = 3",
      "[step] Check: 10 times 3 is 30, and 3 minus 2 is 1, so 30 minus 4 is 26. || 10(3) - 4(3 - 2) = 26   ✓",
      "",
      "[walk] Try one: solve 5k - 3(k + 5) = 1.",
      "[step] Distribute negative 3, then combine. || 5k - 3k - 15 = 1, so 2k - 15 = 1",
      "[step] Add 15, then divide by 2. || 2k = 16, so k = 8",
      "[step] Check: 5 times 8 is 40, and 3 times 13 is 39, so 40 minus 39 is 1. || 5(8) - 3(8 + 5) = 1   ✓"
    ]},

    { title: "Part D: Budget and Mistake", s: [
      "In Part D the first problem is a word problem about spending money, and the second asks you to find a mistake.",
      "For the word problem, add up everything that gets bought, and set it equal to the budget.",
      "",
      "[walk] A skate shop team spends $20 on a banner, then buys the same number of stickers at $2 and patches at $3, and the budget is $120, so how many of each can they buy?",
      "[step] Say it in words first. || $20 + $2 each sticker + $3 each patch = $120",
      "[step] Let n be the number of each, and write the equation. || 20 + 2n + 3n = 120",
      "[step] Combine 2n and 3n to get 5n. || 20 + 5n = 120",
      "[step] Subtract 20, then divide by 5. || 5n = 100, so n = 20",
      "[step] They can buy 20 of each. || 20 stickers and 20 patches",
      "[step] Check: 20 stickers cost 40, 20 patches cost 60, and 20 plus 40 plus 60 is 120. || 20 + 40 + 60 = 120   ✓",
      "",
      "[walk] Try one: a club spends $15 on a poster, then buys the same number of pens at $1 and notebooks at $3, and the budget is $55, so how many of each?",
      "[step] Write the equation, then combine the like terms. || 15 + 1n + 3n = 55, so 15 + 4n = 55",
      "[step] Subtract 15, then divide by 4. || 4n = 40, so n = 10",
      "[step] They can buy 10 of each. || 10 pens and 10 notebooks",
      "",
      "Now for the mistake problem, where a student made a sign error when distributing.",
      "",
      "[walk] A student changed -3(2 - x) = 18 into -6 - 3x = 18, so what went wrong, and what is the right answer?",
      "[step] The negative 3 has to multiply both terms inside, including the minus x. || -3 × 2 = -6 and -3 × -x = +3x",
      "[step] A negative times a negative is positive, so the right line has plus 3x. || -6 + 3x = 18",
      "[step] Add 6 to both sides. || 3x = 24",
      "[step] Divide both sides by 3. || x = 8",
      "[step] Check: 2 minus 8 is negative 6, and negative 3 times negative 6 is 18. || -3(2 - 8) = 18   ✓"
    ]},

    { title: "Before You Start", s: [
      "Every problem on the sheet uses the same order you just watched.",
      "Follow the solving order: step 1 clears the parentheses, step 2 combines like terms, and steps 4 and 5 finish the two-step equation that is left.",
      "A negative number outside the parentheses has to reach every term inside, and that flips their signs.",
      "Write each move on its own line, the way the examples did, and check by putting your answer back in the first equation."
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
