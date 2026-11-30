/* ─────────────────────────────────────────────────────────────────────────
   math-homework.js — the PRACTICE half of every grade 7 Math lesson.

   Paul, 2026-10-05: "we have graphs and doing decimals and stuff but there is
   not full examples or questions that put that into practice what he learned.
   I'm concerned we either need worksheets and more." The reading lesson
   teaches the skill with a few multiple-choice checks; this sheet is where he
   actually works the problems, on paper, the way Glencoe's Guided and
   Independent Practice does (ROADMAP 36).

   Rendered by homework-sheet.js (kind "homework", part kind "solve"), joined
   onto SHEETS in worksheets.js, linked from the lesson by `sheet: { slug }`.

   🚨 EVERY NUMERIC ANSWER CARRIES `calc` AND THE BUILD CHECKS IT. A wrong key
   fails the build; it never reaches Kolten. calc = plain arithmetic, plus
   r(x,n) round, up(x,n) round up, down(x,n) round down.
   🚨 NEVER THE LESSON'S OWN NUMBERS. The build fails a problem the lesson
   already worked. Same world as the lesson is fine and preferred.
   ⚠️ Mixed Review (earlier lessons) is NOT on these sheets yet. Paul: "the mix
   review can stay off for now."
   ───────────────────────────────────────────────────────────────────────── */
'use strict';

const sheet = (o) => Object.assign({
  subject: "Math", grade: 7, grades: [7], kind: "homework",
  unit: "Homework &middot; answer key included",
  price: "$0", buy: null, art: false, thumb: true,   /* cover = page 1, tools/make-previews.js (2026-10-18) */
}, o);


/* one problem, one answer; calc is the arithmetic the build checks it against */
const q = (problem, answer, calc) => (calc ? { problem, answer, calc } : { problem, answer });
/* a line plot as rows of X over a number line (same drawing as the Line Plots lesson) */
const plot = (counts, lo, step) => {
  const h = Math.max(...counts), rows = [];
  for (let r = h; r >= 1; r--) rows.push(counts.map((c) => (c >= r ? "X" : " ").padEnd(3)).join("").trimEnd());
  rows.push(counts.map((_, i) => String(lo + i * step).padEnd(3)).join("").trimEnd());
  return rows.join("\n");
};

const MATH_HOMEWORK = [

sheet({
  slug: "comparing-and-ordering-decimals-homework", lesson: "maths/comparing-and-ordering-decimals",
  includedWith: "maths/comparing-and-ordering-decimals",
  title: "Comparing and Ordering Decimals: Homework",
  /* ⭐ THE PATTERN SHEET, 2026-10-05, rebuilt after Paul compared it with Glencoe
     pp48-50: "some really interesting examples way better than our examples ...
     even the critical thinking ones is brilliant", "it even tells the student to
     create a number line and ours doesn't", "you dont have to do that many but
     you can be more complex", and "you dont need to give so many lines".
     Shape: A number lines + warm-up · B tricky practice · C two real data sets,
     lettered · D critical thinking · E make up a problem. Our numbers, never the
     book's; the 100 m times are real (London 2012 final; world record
     progression), checked 2026-10-05. */
  dek: "Plot it, line up the points, compare place by place, and watch for the decimal that only looks bigger.",
  blurb: "Homework for the Comparing and Ordering Decimals lesson. Number lines, tricky comparisons, real Olympic sprint times, a critical thinking puzzle, and an answer key.",
  contains: [
    "Two number lines to plot and compare on",
    "Tricky comparisons where the longer decimal is not the bigger one",
    "Real 100 meter times from the Olympics and the world record book",
    "A decimal point puzzle, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L1",
  signoff: "A longer decimal is not a bigger one. Add zeros on the end until both numbers are the same length, then compare.",
  howTo: {
    steps: [
      "Write the two numbers in a stack with the decimal points lined up, so every digit sits above the digit in the same place.",
      "If one number is shorter, write zeros on the end of it until both have the same number of places. The zeros don't change its value.",
      "Read down the columns from the left. Stop at the first place where the digits are different.",
      "The number with the bigger digit in that place is the greater number. If every place matches, the numbers are equal.",
      "For the symbols, the open side of < or > faces the bigger number.",
      "To put a list in order, compare two numbers at a time until every number has its spot. Numbers that are equal share a spot.",
    ],
    example: {
      problem: "Which is greater, 19.9 or 19.875?",
      work: [
        ["Stack them with the decimal points lined up.", "19.9\n19.875"],
        ["19.9 is shorter, so write zeros on the end until both have three places.", "19.900\n19.875"],
        ["Read down from the left. The tens match and the ones match. In the tenths place, 9 is bigger than 8.", ""],
        ["Stop there. The longer number was not the bigger one.", "19.9 > 19.875"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Plot and Compare",
      note: "For 1 and 2, put a dot on the number line for each decimal, then write which is greater using > or <. For 3 to 12, write <, > or =.",
      key: "the comparison.",
      items: [
        { problem: "Plot 3.4 and 3.7. Which is greater?", numberline: { from: 3, to: 4, step: 0.1 }, answer: "3.7 > 3.4" },
        { problem: "Plot 0.58 and 0.505. (0.505 sits halfway between two marks.) Which is greater?", numberline: { from: 0.5, to: 0.6, step: 0.01 }, answer: "0.58 > 0.505" },
        q("6.07 ___ 6.7", "<"),
        q("12.40 ___ 12.4", "="),
        /* Paul, 2026-10-05: "it doesn't have greater than less than or equals as
           much now." The thinking problems stay; the plain drill comes back. */
        q("3.14 ___ 3.141", "<"),
        q("0.70 ___ 0.07", ">"),
        q("8.2 ___ 8.20", "="),
        q("15.009 ___ 15.09", "<"),
        q("0.48 ___ 0.408", ">"),
        q("2.500 ___ 2.5", "="),
        q("9.99 ___ 10.1", "<"),
        q("0.3 ___ 0.29", ">"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Annex zeros so the numbers are the same length before you decide.",
      key: "the answer.",
      items: [
        q("0.9 ___ 0.899", ">"),
        q("4.05 ___ 4.050", "="),
        q("Least to greatest: 2.3, 2.03, 2.303, 2.033", "2.03 < 2.033 < 2.3 < 2.303"),
        q("Greatest to least: 0.6, 0.66, 0.606, 0.066", "0.66 > 0.606 > 0.6 > 0.066"),
        q("Write a decimal that is greater than 1.39 but less than 1.4.", "Any decimal between them, such as 1.395 or 1.391. (1.4 is 1.40, so anything from 1.391 to 1.399 works.)"),
      ] },
    { kind: "solve", heading: "The Fastest Race on Earth",
      note: "These are real times, in seconds. In a race the SMALLER time wins, so read each question carefully.",
      key: "the answers.",
      items: [
        { problem: "The medal winners in the men's 100 meters at the 2012 London Olympics:",
          table: [["Runner", "Time"], ["Usain Bolt", "9.63"], ["Yohan Blake", "9.75"], ["Justin Gatlin", "9.79"]],
          sub: [
            { q: "Order the three times from fastest to slowest.", answer: "9.63 < 9.75 < 9.79 (Bolt, Blake, Gatlin)" },
            { q: "Say a fourth runner finished in 9.8. Did he beat Gatlin? Why?", answer: "No. 9.8 is 9.80, which is more than 9.79, so it is slower." },
            { q: "How many seconds faster was Bolt than Blake?", answer: "0.12 seconds", calc: "9.75-9.63" },
          ] },
        { problem: "Some of the world records in the men's 100 meters. Each new record had to be a smaller time than the one before it.",
          table: [["Year", "Runner", "Record"], ["1968", "Jim Hines", "9.95"], ["1991", "Carl Lewis", "9.86"], ["1994", "Leroy Burrell", "9.85"],
                  ["1996", "Donovan Bailey", "9.84"], ["1999", "Maurice Greene", "9.79"], ["2007", "Asafa Powell", "9.74"], ["2009", "Usain Bolt", "9.58"]],
          sub: [
            { q: "Are the records in the table in order from greatest to least?", answer: "Yes. Each time is less than the one above it." },
            { q: "Which record cut the most time off the one before it on this table, and by how much?", answer: "0.16 seconds, by Bolt's record in 2009", calc: "9.74-9.58" },
            { q: "A runner says his 9.6 beats Bolt's 9.58 because 6 is less than 58. Is he right?", answer: "No. 9.6 is 9.60, and 9.60 is more than 9.58, so his time is slower." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("The numbers 512, 384, 270 and 196 are in order from greatest to least. Put a decimal point in each one, without moving any digits or changing the order of the numbers, so they read from least to greatest.",
          "One way: 0.512 < 3.84 < 27.0 < 196. Other answers work if each number is less than the next."),
        q("Put a zero into 4.5 in three different places: 04.5, 4.50 and 4.05. Which ones change the value, and why?",
          "Only 4.05 changes. A zero at the front or the end leaves 4.5 the same, but a zero after the point pushes the 5 into the hundredths place, so 4.05 is smaller."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then trade with someone or solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Write four decimals that all start with 7. and put them in order from least to greatest. Make at least one of them a trap: a longer decimal that is actually smaller.",
          "Answers vary. A good one mixes lengths, such as 7.09 < 7.1 < 7.15 < 7.2, where 7.09 has more digits than 7.1 but is smaller."),
      ] },
  ],
}),

sheet({
  slug: "rounding-decimals-homework", lesson: "maths/rounding-decimals",
  includedWith: "maths/rounding-decimals",
  title: "Rounding Decimals: Homework",
  /* REAL DATA, checked 2026-10-05. NASA Planetary Fact Sheet, rotation period in
     hours: Earth 23.9345, Mars 24.6229, Jupiter 9.9250 (https://nssdc.gsfc.nasa.gov/planetary/factsheet/ ,
     checked against https://spaceplace.nasa.gov/days/en/ and the Mars and Jupiter pages on Wikipedia).
     pi 3.14159265, e 2.71828182, golden ratio 1.61803398 are mathematical constants (first eight decimal places).
     The $22 bill, the vans and the number lines are made up for practice. */
  dek: "Find the place, look one digit to the right, and watch for the times a number must go UP no matter what.",
  blurb: "Homework for the Rounding Decimals lesson. Number lines, rounding to every place, real NASA spin times, famous numbers that never end, a critical thinking puzzle, and an answer key.",
  contains: [
    "Two number lines to plot on before you round",
    "Rounding to the whole number, tenth, hundredth and thousandth",
    "Traps: the 9 that carries, and a bill that rounds up",
    "Real spin times of Earth, Mars and Jupiter, and pi, e and the golden ratio",
    "When you must always round up, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L2",
  signoff: "Underline the place, circle the digit to its right, and decide: 0 to 4 stays, 5 to 9 goes up. A 9 that goes up turns into a 0 and carries.",
  howTo: {
    steps: [
      "Find the place you're rounding to, like the ones, tenths or hundredths. That's your digit.",
      "Look at the one digit just to its right. That digit alone decides.",
      "If it's 0, 1, 2, 3 or 4, your digit stays the same.",
      "If it's 5, 6, 7, 8 or 9, your digit goes up by 1. A 9 becomes 0 and carries 1 to the digit on its left.",
      "Drop everything to the right of your place. Keep a zero on the end if the place calls for it, like 14.30.",
    ],
    example: {
      problem: "Round 64.77 to the nearest tenth.",
      work: [
        ["The tenths place is the first digit after the decimal point.", "64.77: the tenths digit is 7"],
        ["Look at the digit just to its right.", "It's 7"],
        ["7 is 5 or more, so the tenths digit goes up by 1.", "7 + 1 = 8"],
        ["Drop everything to the right of the tenths place.", "64.8"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Plot and Round",
      note: "For 1 and 2, put a dot on the number line, then round. For 3 to 12, write the rounded number.",
      key: "the rounded numbers.",
      items: [
        { problem: "Plot 6.38. Is it closer to 6.3 or 6.4? Round it to the nearest tenth.", numberline: { from: 6.3, to: 6.4, step: 0.01 }, answer: "6.4 (6.38 is closer to 6.4)", calc: "r(6.38,1)" },
        { problem: "Plot 17.46. Which whole number is it closer to? Round it to the nearest whole number.", numberline: { from: 17, to: 18, step: 0.1 }, answer: "17 (17.46 is left of the halfway mark, 17.5)", calc: "r(17.46,0)" },
        q("5.27 to the nearest tenth", "5.3", "r(5.27,1)"),
        q("18.643 to the nearest hundredth", "18.64", "r(18.643,2)"),
        q("9.5 to the nearest whole number", "10", "r(9.5,0)"),
        q("0.0372 to the nearest thousandth", "0.037", "r(0.0372,3)"),
        q("82.449 to the nearest tenth", "82.4", "r(82.449,1)"),
        q("4.996 to the nearest hundredth", "5.00", "r(4.996,2)"),
        q("0.8051 to the nearest hundredth", "0.81", "r(0.8051,2)"),
        q("299.97 to the nearest tenth", "300.0", "r(299.97,1)"),
        q("12.0449 to the nearest hundredth", "12.04", "r(12.0449,2)"),
        q("7.0961 to the nearest thousandth", "7.096", "r(7.0961,3)"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Look at only ONE digit, the one right next to the place.",
      key: "the answer.",
      items: [
        q("Round 6.449 to the nearest tenth. A student rounds 6.449 to 6.45, then 6.45 to 6.5. What is the real answer?", "6.4. Only the 4 right next to the tenths place matters, so you never round twice.", "r(6.449,1)"),
        q("Round 3.96 to the nearest tenth. Does your answer still have a digit in the tenths place?", "4.0. The 9 goes up and carries, and the zero stays to show you rounded to tenths.", "r(3.96,1)"),
        q("Round 1.296 to the nearest hundredth. Should the answer be written 1.3?", "1.30. The zero on the end shows the number was rounded to hundredths.", "r(1.296,2)"),
        q("Round 5.6 to the nearest whole number. Ben says the 5 in the ones place stays, so it is 5. Is he right?", "No. Look at the digit to the right, 6, so the 5 goes up to 6."),
        q("Round 8.5 and 8.49 to the nearest whole number. Do they land on the same number?", "No. 8.5 rounds up to 9, but 8.49 has a 4 next door, so it stays 8."),
        q("Which skill? Round 8.3333 to the nearest hundredth. Then a $22 bill is split among 3 friends: 22 ÷ 3 = 7.3333... Each friend must pay enough to cover the bill. What does each friend pay, and why is it not the nearest cent? (Rounding a decimal is U2-L2. Rounding a quotient is U2-L8.)",
          "$7.34 each. The nearest cent is 7.33, but 3 × 7.33 = 21.99 is a cent short, so a bill rounds UP. (And 8.3333 to hundredths is 8.33.)", "up(22/3,2)"),
      ] },
    { kind: "solve", heading: "How Long Is a Day?",
      note: "These are real times from NASA's Planetary Fact Sheet: how many hours each planet takes to spin once.",
      key: "the answers.",
      items: [
        { problem: "The time for one spin, in hours:",
          table: [["Planet", "Hours per spin"], ["Earth", "23.9345"], ["Mars", "24.6229"], ["Jupiter", "9.9250"]],
          sub: [
            { q: "Round Mars to the nearest tenth of an hour.", answer: "24.6 hours", calc: "r(24.6229,1)" },
            { q: "Round Jupiter to the nearest hundredth.", answer: "9.93 hours", calc: "r(9.925,2)" },
            { q: "Round Earth to the nearest whole hour. Is it the number you expected?", answer: "24 hours. Yes, that is the length of a day on the clock.", calc: "r(23.9345,0)" },
          ] },
        { problem: "Numbers that never end. These are the first eight decimal places of each:",
          table: [["Number", "First digits"], ["pi", "3.14159265"], ["e", "2.71828182"], ["The golden ratio", "1.61803398"]],
          sub: [
            { q: "Round pi to the nearest thousandth.", answer: "3.142", calc: "r(3.14159265,3)" },
            { q: "Round e to the nearest hundredth.", answer: "2.72", calc: "r(2.71828182,2)" },
            { q: "Round the golden ratio to the nearest tenth. Then round it to the nearest whole number.", answer: "1.6, and then 2", calc: "r(1.61803398,1)" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("A school needs rides for 25 students, and each van seats 8. 25 ÷ 8 = 3.125. Rounding to the nearest whole number gives 3 vans. Does 3 vans work? What kind of rounding does this need, and name one other time in real life you would always round up.",
          "No. 3 vans seat only 24, so one student is left behind. You must round UP to 4 vans. Other times: buying boxes, tickets or paint, where a little left over is better than too little."),
        q("A number rounds to 6.5 when you round to the nearest tenth. What is the smallest hundredths number it could be, and what is the greatest hundredths number it could be?",
          "The smallest is 6.45 and the greatest is 6.54. 6.45 has a 5 next door so it rounds up to 6.5, and 6.55 would round up to 6.6."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Write a decimal with three decimal places that rounds to a different number at the whole number, the tenth and the hundredth. Show all three roundings.",
          "Answers vary. A good one shows each rounding and they all differ, such as 3.648: whole number 4, tenth 3.6, hundredth 3.65."),
      ] },
  ],
}),

sheet({
  slug: "estimating-with-decimals-homework", lesson: "maths/estimating-with-decimals",
  includedWith: "maths/estimating-with-decimals",
  title: "Estimating with Decimals: Homework",
  /* REAL DATA, checked 2026-10-05. Atomic weights: IUPAC standard atomic weights
     (https://iupac.qmul.ac.uk/AtWt/): H 1.008, C 12.011, O 15.999, Na 22.990 (22.98977), Cl 35.45.
     Coin widths: United States Mint coin specifications, via
     https://en.wikipedia.org/wiki/United_States_Mint_coin_sizes : penny 19.05, nickel 21.21,
     dime 17.91, quarter 24.26 mm. The prices in the traps are made up. */
  dek: "Round to easy numbers, do the quick arithmetic, and use the estimate to catch an answer that cannot be right.",
  blurb: "Homework for the Estimating with Decimals lesson. Estimate sums, differences, products and quotients, real atomic weights and coin sizes, traps, and an answer key.",
  contains: [
    "A number line to round on, and ten estimates",
    "Traps: the small number that is not zero, and a misplaced decimal point",
    "Real atomic weights, used to estimate the mass of water and salt",
    "Real coin widths from the U.S. Mint",
    "Two sums with the same estimate, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L3",
  signoff: "An estimate is the answer you should expect. If the exact answer lands far from it, go back and check.",
  howTo: {
    steps: [
      "An estimate is a quick, rounded answer that shows what the exact answer should be close to.",
      "If all the numbers sit close to one value, pretend each one equals that value and multiply. This is called clustering.",
      "If they don't, round each number to its greatest place value, which is the place of its first digit on the left. Then add, subtract or multiply the rounded numbers.",
      "For division, round the divisor, then pick a nearby dividend that divides evenly.",
      "Compare your estimate with the exact answer. If they're far apart, something went wrong.",
    ],
    example: {
      problem: "Cheese costs $4.19 a pound and you buy 3.8 pounds. About how much is that?",
      work: [
        ["Round each number to its greatest place value.", "3.8 rounds to 4\n4.19 rounds to 4"],
        ["Multiply the rounded numbers.", "4 x 4 = 16"],
        ["The cheese should cost about $16. If the label says $1.60 or $160, the decimal point is in the wrong place.", ""],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Estimate It",
      note: "Round each number to its greatest place value, then do the easy arithmetic. For a list that bunches near one number, cluster. For division, pick numbers that divide evenly.",
      key: "the estimates.",
      items: [
        { problem: "Plot 2.7 and 5.4 and circle the whole number each is nearest. Then estimate 2.7 + 5.4.", numberline: { from: 2, to: 6, step: 1 }, answer: "about 8 (3 + 5)", calc: "3+5" },
        q("6.8 + 3.2 + 9.1", "about 19", "7+3+9"),
        q("24.7 + 38.2 + 11.6", "about 70", "20+40+10"),
        q("83.6 - 41.9", "about 40", "80-40"),
        q("3.9 × 6.1", "about 24", "4*6"),
        q("58.3 ÷ 7.8", "about 7", "56/8"),
        q("41.7 + 38.2 + 40.5 + 39.6 (cluster)", "about 160", "4*40"),
        q("$9.89 + $5.15 + $2.95", "about $18", "10+5+3"),
        q("0.48 × 52", "about 25", "0.5*50"),
        q("19.7 ÷ 4.1", "about 5", "20/4"),
        q("612.4 - 387.9", "about 200", "600-400"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Think before you round.",
      key: "the answer.",
      items: [
        q("Estimate 3.2 × 0.48 by rounding each number to its greatest place. A student rounds 0.48 down to 0 and says the answer is about 0. Fix it.", "about 1.5. The greatest place of 0.48 is tenths, so it rounds to 0.5, and 3 × 0.5 = 1.5.", "3*0.5"),
        q("A calculator says 8.3 × 4.9 = 4067. Use an estimate to decide where the decimal point really belongs.", "about 40, so the answer is 40.67. The point goes after the 0.", "8*5"),
        q("Estimate 5.4 + 0.3 + 0.2 + 0.4 by rounding each number to its greatest place. Do NOT turn the small ones into zero.", "about 5.9", "5+0.3+0.2+0.4"),
        q("Without multiplying, will 7.8 × 0.9 be more or less than 7.8? Why?", "Less. 0.9 is less than one whole, so you take less than one whole 7.8. (The exact answer is 7.02.)"),
        q("A clerk rings up $3.98, $6.02, $5.95 and $4.05 and says the total is $24.00. Estimate to see if that can be right.", "about 20 (4 + 6 + 6 + 4), so $24.00 is too high. The exact total is $20.00.", "4+6+6+4"),
        q("Which skill? A friend buys items for $4.95, $2.10 and $7.89 and says the total is $29.94. Estimate the total yourself (Estimating, U2-L3), then say whether his answer is reasonable (judging an answer, U2-L10).",
          "about 15 (5 + 2 + 8). His $29.94 is not reasonable; it is about double. The exact total is $14.94.", "5+2+8"),
      ] },
    { kind: "solve", heading: "Weighing Atoms and Counting Coins",
      note: "Real numbers. Atomic weights come from IUPAC and the coin widths from the U.S. Mint. Round to the nearest whole number first, then estimate.",
      key: "the estimates.",
      items: [
        { problem: "Atomic weights (the mass of one atom, in atomic mass units):",
          table: [["Atom", "Weight"], ["Hydrogen", "1.008"], ["Carbon", "12.011"], ["Oxygen", "15.999"], ["Sodium", "22.990"], ["Chlorine", "35.45"]],
          sub: [
            { q: "Water has 2 hydrogen atoms and 1 oxygen atom. Estimate its mass.", answer: "about 18", calc: "2*1+16" },
            { q: "Carbon dioxide has 1 carbon atom and 2 oxygen atoms. Estimate its mass.", answer: "about 44", calc: "12+2*16" },
            { q: "Table salt has 1 sodium atom and 1 chlorine atom. Estimate its mass.", answer: "about 58", calc: "23+35" },
            { q: "About how many times heavier is a chlorine atom than a hydrogen atom?", answer: "about 35 times", calc: "35/1" },
          ] },
        { problem: "How wide each U.S. coin is, in millimeters:",
          table: [["Coin", "Width"], ["Penny", "19.05"], ["Nickel", "21.21"], ["Dime", "17.91"], ["Quarter", "24.26"]],
          sub: [
            { q: "Line up a penny, nickel, dime and quarter edge to edge. Estimate the length of the row.", answer: "about 82 mm", calc: "19+21+18+24" },
            { q: "About how many quarters in a row would fit in 100 mm?", answer: "about 4", calc: "100/25" },
            { q: "About how much wider is a quarter than a dime?", answer: "about 6 mm", calc: "24-18" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Round each number to the nearest whole number to estimate 4.4 + 4.4 and 3.6 + 4.4. Both estimates are the same. Find both exact sums. Which estimate is closer, and why?",
          "Both estimates are 8. The sums are 8.8 and 8.0. The second estimate is exact. In the first sum both numbers rounded DOWN, so the errors piled up. In the second, 3.6 rounded up by 0.4 and 4.4 rounded down by 0.4, so the errors cancelled."),
        q("Estimate 3.7 × 5.8 by rounding each factor to the nearest whole number. Without finding the exact answer, will the estimate be more or less than the exact product? Then check.",
          "The estimate is 4 × 6 = 24. It is more, because both factors rounded UP. The exact answer is 21.46."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Write an addition problem with three decimals whose estimate is exactly 30 but whose exact sum is not 30. Show the estimate and the exact sum.",
          "Answers vary. A good one shows the rounding and both sums, such as 9.6 + 10.4 + 9.8: the estimate is 10 + 10 + 10 = 30, and the exact sum is 29.8."),
      ] },
  ],
}),

sheet({
  slug: "multiplying-decimals-homework", lesson: "maths/multiplying-decimals",
  includedWith: "maths/multiplying-decimals",
  title: "Multiplying Decimals: Homework",
  /* REAL DATA, checked 2026-10-05. United States Mint coin specifications
     (https://en.wikipedia.org/wiki/United_States_Mint_coin_sizes ; also listed at
     https://www.supermoney.com/dime-weigh): mass penny 2.500 g, nickel 5.000 g, dime 2.268 g,
     quarter 5.670 g; thickness penny 1.52 mm, nickel 1.95, dime 1.35, quarter 1.75. */
  dek: "Multiply as if the decimal points are not there, then count the places and put the point back.",
  blurb: "Homework for the Multiplying Decimals lesson. Ten products, traps about where the decimal point goes, real U.S. coin weights and thicknesses, a critical thinking puzzle, and an answer key.",
  contains: [
    "Ten products, easy to hard",
    "Traps: the product that is smaller, and the point that lands in the wrong place",
    "Real weights and thicknesses of U.S. coins",
    "A product that shows fewer places than you expect, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L4",
  signoff: "Count the decimal places in BOTH numbers. That total is how many places the product has. A zero on the very end can be dropped.",
  howTo: {
    steps: [
      "Ignore the decimal points and multiply the digits like whole numbers.",
      "Count the decimal places in both numbers you multiplied. Those are the digits to the right of each point. Add the two counts together.",
      "Start at the right end of your answer and count in that many places. Put the decimal point there.",
      "If you run out of digits, write zeros on the left to make room.",
      "Check with an estimate. Round both numbers and see if your answer is about that size.",
    ],
    example: {
      problem: "A piano string vibrates 440 times a second. The next key up vibrates 1.06 times as fast. Find 440 x 1.06.",
      work: [
        ["Ignore the decimal point and multiply.", "440 x 106 = 46640"],
        ["Count the decimal places. 440 has none and 1.06 has two.", "0 + 2 = 2 places"],
        ["Count 2 places in from the right of 46640 and put the point there.", "466.40"],
        ["Check it. 1.06 is a little more than 1, so the answer should be a little more than 440.", "466.40 is a little more than 440"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Multiply",
      note: "Multiply, then count the decimal places. Use the margin for your work.",
      key: "the products.",
      items: [
        q("0.7 × 0.3", "0.21", "0.7*0.3"),
        q("4.2 × 3", "12.6", "4.2*3"),
        q("1.5 × 2.4", "3.6", "1.5*2.4"),
        q("0.08 × 0.5", "0.04", "0.08*0.5"),
        q("6.25 × 4", "25", "6.25*4"),
        q("3.7 × 2.8", "10.36", "3.7*2.8"),
        q("0.45 × 0.12", "0.054", "0.45*0.12"),
        q("12.4 × 0.05", "0.62", "12.4*0.05"),
        q("9.6 × 0.25", "2.4", "9.6*0.25"),
        q("1.35 × 4.2", "5.67", "1.35*4.2"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Count the places and ask whether your answer is reasonable.",
      key: "the answer.",
      items: [
        q("0.3 × 0.2. Is it 0.6, 0.06 or 0.006?", "0.06. One place plus one place makes two places.", "0.3*0.2"),
        q("8 × 0.5. Is the product more or less than 8?", "4, which is less than 8. Taking half of something makes less.", "8*0.5"),
        q("A student multiplies 25 × 4 = 100 and then writes 2.5 × 4 = 100 with no point. Where does the point go?", "10. 2.5 has one decimal place, so 100 becomes 10.0, or 10.", "2.5*4"),
        q("0.04 × 0.5. The digits give 20. How many places should the product have, and what is it?", "0.02. Two places plus one place is three places, 0.020, and the zero on the end can be dropped.", "0.04*0.5"),
        q("Without multiplying, which is greater, 6.8 × 1.1 or 6.8 × 0.9? Why?", "6.8 × 1.1. Times more than 1 makes it bigger than 6.8, and times less than 1 makes it smaller. (7.48 against 6.12.)"),
      ] },
    { kind: "solve", heading: "Money in Your Pocket",
      note: "Real numbers from the U.S. Mint. Multiply to find the weight or the height.",
      key: "the answers.",
      items: [
        { problem: "How much each coin weighs, in grams:",
          table: [["Coin", "Grams"], ["Penny", "2.500"], ["Nickel", "5.000"], ["Dime", "2.268"], ["Quarter", "5.670"]],
          sub: [
            { q: "What do 8 quarters weigh?", answer: "45.36 grams", calc: "5.67*8" },
            { q: "What do 12 dimes weigh?", answer: "27.216 grams", calc: "2.268*12" },
            { q: "What do 3 quarters and 4 pennies weigh together?", answer: "27.01 grams", calc: "3*5.67+4*2.5" },
          ] },
        { problem: "How thick each coin is, in millimeters:",
          table: [["Coin", "Thickness"], ["Penny", "1.52"], ["Nickel", "1.95"], ["Dime", "1.35"], ["Quarter", "1.75"]],
          sub: [
            { q: "How tall is a stack of 20 quarters?", answer: "35 mm", calc: "1.75*20" },
            { q: "How tall is a stack of 15 nickels?", answer: "29.25 mm", calc: "1.95*15" },
            { q: "Which stack is taller, 30 dimes or 25 pennies? Give the taller height.", answer: "40.5 mm, the 30 dimes. (25 pennies are 38 mm.)", calc: "30*1.35" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Two decimals with two places each should make a product with four places. Write two such decimals whose product shows only THREE places, and show the product.",
          "Answers vary. One that works is 0.25 × 0.14 = 0.0350, written 0.035. The product has four places, but its last digit is a zero, so it shows only three."),
        q("0.6 times what number equals 0.18? Use a multiplication fact to help.", "0.3, because 6 × 3 = 18, and 0.6 × 0.3 has two places, 0.18.", "0.18/0.6"),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Write a multiplication of two decimals whose product is smaller than BOTH of the numbers you multiplied. Show it and explain why it works.",
          "Answers vary. A good one uses two numbers less than 1, such as 0.5 × 0.4 = 0.2. Taking part of a part leaves less than either one."),
      ] },
  ],
}),

sheet({
  slug: "powers-of-ten-homework", lesson: "maths/powers-of-ten",
  includedWith: "maths/powers-of-ten",
  title: "Powers of Ten: Homework",
  /* REAL DATA, checked 2026-10-05. A U.S. $1 bill is 0.0043 inch thick and weighs
     about one gram (Bureau of Engraving and Printing figures, as listed at
     https://en.wikipedia.org/wiki/United_States_one-dollar_bill ). The marathon is
     42.195 km (https://artsandculture.google.com/story/exactly-42-195-kilometres-the-olympic-museum/UQUxmUDpLTLLUA ),
     and the half marathon is half of that, 21.0975 km. */
  dek: "Multiplying by a power of ten moves the decimal point right. Dividing moves it left. The exponent says how far.",
  blurb: "Homework for the Powers of Ten lesson. Ten shifts of the decimal point, traps, a stack of real dollar bills, real marathon distances, a critical thinking puzzle, and an answer key.",
  contains: [
    "Ten problems that move the decimal point",
    "Traps: 10 to the zero, multiplying by 0.1, and the exponent you have to find",
    "A stack of real dollar bills, and the real marathon in meters and centimeters",
    "Finding the power of ten, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L5",
  signoff: "Count the zeros in 10, 100 and 1,000, or read the exponent. That many places: right to multiply, left to divide.",
  howTo: {
    steps: [
      "A power of ten is 10, 100, 1,000 and so on. Count its zeros. With an exponent, 10⁵ means five zeros.",
      "Multiplying by a power of ten moves the decimal point to the right, one place for every zero.",
      "The digits never change. Only the point moves.",
      "If the point runs out of digits, write zeros to fill the empty places.",
      "The answer should always get bigger. If it got smaller, the point went the wrong way.",
    ],
    example: {
      problem: "How far did three astronauts travel to the moon? It's 2.39 x 10⁵ miles.",
      work: [
        ["Count the zeros in the power of ten. 10⁵ is 100,000.", "5 zeros, so move the point 5 places right"],
        ["Move the point right one place at a time. After two moves it's past the 9, so each of the last three moves needs a zero.", "2.39 x 10⁵ = 239,000"],
        ["Check that the answer got bigger.", "239,000 is bigger than 2.39"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Move the Point",
      note: "Write the answer. Add zeros as placeholders when the point runs out of digits.",
      key: "the answers.",
      items: [
        q("4.7 × 10", "47", "4.7*10"),
        q("0.083 × 100", "8.3", "0.083*100"),
        q("25.6 × 1,000", "25,600", "25.6*1000"),
        q("36.2 ÷ 10", "3.62", "36.2/10"),
        q("540 ÷ 100", "5.4", "540/100"),
        q("9.4 × 10^3", "9,400", "9.4*1000"),
        q("0.7 × 10^2", "70", "0.7*100"),
        q("6,350 ÷ 1,000", "6.35", "6350/1000"),
        q("12.5 ÷ 10^2", "0.125", "12.5/100"),
        q("0.0046 × 10^4", "46", "0.0046*10000"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Say which way the point moves and how far before you write.",
      key: "the answer.",
      items: [
        q("36 × 0.1. Does the point move right or left?", "3.6. Times 0.1 is the same as dividing by 10, so the point moves LEFT one place.", "36*0.1"),
        q("4.5 × 10^0. A student says the point moves zero places and writes 0. What is right?", "4.5. 10^0 equals 1, so nothing changes.", "4.5*1"),
        q("0.052 × 10^2. Count the zeros in 100, not the digits in 0.052.", "5.2", "0.052*100"),
        q("63 ÷ 1,000. Where do you need placeholder zeros?", "0.063. The point moves left three places, so a zero goes in front of the 6.", "63/1000"),
        q("Fill in the exponent: 7.2 × 10^? = 72,000.", "4. The point moves from 7.2 to 72,000, which is four places right."),
      ] },
    { kind: "solve", heading: "Real Stacks and Real Races",
      note: "Real numbers. A U.S. $1 bill is 0.0043 inch thick, and a marathon is 42.195 kilometers.",
      key: "the answers.",
      items: [
        { problem: "Each $1 bill is 0.0043 inch thick. How tall is a stack of:",
          sub: [
            { q: "10 bills", answer: "0.043 inch", calc: "0.0043*10" },
            { q: "100 bills", answer: "0.43 inch", calc: "0.0043*100" },
            { q: "1,000 bills", answer: "4.3 inches", calc: "0.0043*1000" },
            { q: "10^5 bills", answer: "430 inches", calc: "0.0043*100000" },
          ] },
        { problem: "Real race distances, in kilometers:",
          table: [["Race", "Kilometers"], ["Marathon", "42.195"], ["Half marathon", "21.0975"]],
          sub: [
            { q: "How many meters is the marathon? (1 km = 1,000 m)", answer: "42,195 meters", calc: "42.195*1000" },
            { q: "How many meters is the half marathon?", answer: "21,097.5 meters", calc: "21.0975*1000" },
            { q: "How many centimeters is the marathon? (1 km = 10^5 cm)", answer: "4,219,500 centimeters", calc: "42.195*100000" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Find the power of ten that turns 0.047 into 470. How many places does the point move, and which way?", "10^4. The point moves four places to the right: 0.047 to 0.47 to 4.7 to 47 to 470."),
        q("Maya says 10^3 × 10^2 = 10^6 because 3 × 2 = 6. Check her by writing out 1,000 × 100. Is she right?", "No. 1,000 × 100 = 100,000, which is 10^5. The exponents ADD: 3 + 2 = 5."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Write a decimal and a power of ten that turn it into a whole number when you multiply. Show the answer and say how many places the point moved.",
          "Answers vary. A good one matches the places to the exponent, such as 0.0072 × 10^4 = 72, where the point moves four places right."),
      ] },
  ],
}),

sheet({
  slug: "scientific-notation-homework", lesson: "maths/scientific-notation",
  includedWith: "maths/scientific-notation",
  title: "Scientific Notation: Homework",
  /* REAL DATA, checked 2026-10-05. Speed of light 299,792,458 m/s exactly (shown rounded to
     300,000,000); one light-year is about 9.461 trillion km (shown as 9,460,000,000,000),
     both at https://en.wikipedia.org/wiki/Speed_of_light and https://www.space.com/15830-light-speed.html .
     A year of 365 days is 365 x 24 x 3600 = 31,536,000 seconds (arithmetic).
     U.S. population 1950: 151,325,798 and 2020: 331,449,281 (census.gov, decennial counts),
     shown rounded to the nearest million. World population passed 8 billion in November 2022 (United Nations),
     shown as 8,000,000,000. */
  dek: "One digit in front of the point, then a power of ten. Count the moves and you have the exponent.",
  blurb: "Homework for the Scientific Notation lesson. Ten conversions each way, traps, real numbers for light and for people, a puzzle that orders big numbers, and an answer key.",
  contains: [
    "Ten conversions, standard form to scientific notation and back",
    "Traps: 45 × 10^3 is not scientific notation, and the zeros you miscount",
    "The real speed of light and light-year, and real census populations",
    "Ordering numbers that are all in scientific notation",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L6",
  signoff: "The first number must be at least 1 and less than 10. The exponent is how many places the point moved.",
  howTo: {
    steps: [
      "Scientific notation writes a number as two pieces multiplied together: a number that's at least 1 but less than 10, and a power of ten.",
      "Move the decimal point to the left until only one digit is in front of it. A whole number's point sits at its far right end.",
      "Count how many places the point moved. That count is the exponent on the 10.",
      "If the front number is long, round it to the hundredths place.",
      "To go back to the long form, move the point right as many places as the exponent says, writing zeros as you need them.",
    ],
    example: {
      problem: "Mercury is 36,000,000 miles from the sun. Write that in scientific notation.",
      work: [
        ["Move the point left until one digit is in front of it.", "3.6"],
        ["Count the places the point moved.", "7 places"],
        ["Write the front number times 10 with that exponent.", "36,000,000 = 3.6 x 10⁷"],
        ["Check by going backward. Move the point 7 places right.", "3.6 x 10⁷ = 36,000,000"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Convert",
      note: "For 1 to 5, write the number in scientific notation. For 6 to 10, write it in standard form.",
      key: "the converted numbers.",
      items: [
        q("5,400", "5.4 × 10^3", "5400/1000"),
        q("72,000,000", "7.2 × 10^7", "72000000/10000000"),
        q("380,000", "3.8 × 10^5", "380000/100000"),
        q("46,000,000,000", "4.6 × 10^10", "46000000000/10000000000"),
        q("3,250,000", "3.25 × 10^6", "3250000/1000000"),
        q("2.5 × 10^4", "25,000", "2.5*10000"),
        q("6.03 × 10^6", "6,030,000", "6.03*1000000"),
        q("8.1 × 10^2", "810", "8.1*100"),
        q("1.7 × 10^9", "1,700,000,000", "1.7*1000000000"),
        q("9.1 × 10^2 written as a plain number", "910", "9.1*100"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Check that the first number is at least 1 and less than 10.",
      key: "the answer.",
      items: [
        q("Is 45 × 10^3 in scientific notation? If not, rewrite it.", "4.5 × 10^4. It was not in scientific notation, because 45 is not between 1 and 10.", "45000/10000"),
        q("Write 0.6 × 10^5 in scientific notation.", "6 × 10^4. 0.6 × 100,000 is 60,000, and the 6 needs to be in the ones place.", "60000/10000"),
        q("Write 7,000,000 in scientific notation. Count the zeros carefully.", "7 × 10^6. There are six zeros.", "7000000/1000000"),
        q("Which is greater, 9.9 × 10^4 or 1.1 × 10^5? The first has the bigger front number.", "1.1 × 10^5 is greater. 99,000 is less than 110,000, so compare the exponents first."),
        q("Write 6.2 × 10^1 as a plain number.", "62. An exponent of 1 moves the point one place.", "6.2*10"),
      ] },
    { kind: "solve", heading: "Light and People",
      note: "Real numbers, rounded to make them easy to write: the speed of light and the light-year, and census counts of the people in the United States.",
      key: "the answers.",
      items: [
        { problem: "Light, rounded:",
          table: [["Fact", "Number"], ["Speed of light, meters per second", "300,000,000"], ["One light-year, kilometers", "9,460,000,000,000"]],
          sub: [
            { q: "Write the speed of light in scientific notation.", answer: "3 × 10^8", calc: "300000000/100000000" },
            { q: "Write one light-year in scientific notation.", answer: "9.46 × 10^12", calc: "9460000000000/1000000000000" },
            { q: "How many seconds are in a 365 day year? Then write it in scientific notation, to three digits.", answer: "31,536,000 seconds, which is about 3.15 × 10^7", calc: "365*24*3600" },
          ] },
        { problem: "People, rounded to the nearest million:",
          table: [["Who", "How many"], ["United States, 1950", "151,000,000"], ["United States, 2020", "331,000,000"], ["The whole world, 2022", "8,000,000,000"]],
          sub: [
            { q: "Write all three in scientific notation.", answer: "1.51 × 10^8, 3.31 × 10^8 and 8 × 10^9" },
            { q: "Put the three in order from least to greatest.", answer: "1.51 × 10^8 < 3.31 × 10^8 < 8 × 10^9" },
            { q: "How many people did the United States gain from 1950 to 2020 (using the rounded numbers)? Write it in scientific notation too.", answer: "180,000,000, or 1.8 × 10^8", calc: "331000000-151000000" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Put these in order from least to greatest without writing them in standard form: 4.2 × 10^6, 9.1 × 10^5, 4.15 × 10^6, 1.0 × 10^7. Tell what you compared first.",
          "9.1 × 10^5 < 4.15 × 10^6 < 4.2 × 10^6 < 1.0 × 10^7. Compare the exponents first. The two with 10^6 tie, so compare the front numbers, 4.15 and 4.2."),
        q("The number 6.5 × 10^k is between 1,000,000 and 10,000,000. What is k? Write the number out to check.", "6. 6.5 × 10^6 = 6,500,000, which is between the two."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Pick a big number you know about, such as a distance, a population or a count of something. Write it rounded in standard form and in scientific notation, and say how many places the point moved.",
          "Answers vary. A good one rounds first and counts the moves, such as 24,000,000 = 2.4 × 10^7, where the point moved seven places."),
      ] },
  ],
}),

sheet({
  slug: "dividing-decimals-homework", lesson: "maths/dividing-decimals",
  includedWith: "maths/dividing-decimals",
  online: true,   /* typing boxes, Paul 2026-10-12: "i want this sheet to have typing boxes but also i want it printable" */
  thumb: true,    /* cover = its own printed page 1, tools/make-cover.js (2026-10-12) */
  gated: true,    /* 🔒 ROADMAP 42 first slice: owners only, through the worker's /sheet */
  title: "Dividing Decimals: Homework",
  /* REAL DATA, checked 2026-10-05. Densities in g/cm^3 (pure metals at room temperature):
     aluminum 2.70, iron 7.87, gold 19.32 (https://www.engineersedge.com/materials/densities_of_metals_and_elements_table_13976.htm
     and https://periodictable.com/Properties/A/Density.al.html ). The masses we divide are made up.
     Coin masses: United States Mint (https://en.wikipedia.org/wiki/United_States_Mint_coin_sizes):
     nickel 5.000 g, dime 2.268 g, quarter 5.670 g. One pound is 453.59 g, shown as 453.6. */
  dek: "Move the point in the divisor until it is a whole number, move the dividend's point the same distance, then divide.",
  blurb: "Homework for the Dividing Decimals lesson. Ten quotients, traps about dividing by less than 1, real metal densities and U.S. coin weights, a decimal point puzzle, and an answer key.",
  contains: [
    "Ten quotients, easy to hard",
    "Traps: dividing makes the answer bigger, and the zeros that keep the place",
    "Real densities of aluminum, iron and gold, turned into volumes",
    "How many real coins make a given weight, including a pound of dimes",
    "A decimal point puzzle, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L7",
  signoff: "Make the divisor a whole number by moving its point, and move the dividend's point the same number of places. Then divide as usual.",
  howTo: {
    steps: [
      "Look at the divisor, the number you're dividing by. If it has a decimal point, move the point right until the divisor is a whole number.",
      "Move the point in the dividend, the number being divided, the same number of places. Write zeros on the end if you run out of digits.",
      "Divide as whole numbers. Put the decimal point in your answer straight above the point in the dividend.",
      "Estimate to check where the point goes. Round both numbers to easy ones and divide.",
      "Check by multiplying your answer by the divisor. You should get the dividend back.",
    ],
    example: {
      problem: "A painting covers 0.4 square meter and is 0.5 meter wide. Its height is 0.4 ÷ 0.5.",
      work: [
        ["The divisor 0.5 has a point. Move it one place right to make 5.", "0.5 becomes 5"],
        ["Move the point in 0.4 the same one place.", "0.4 becomes 4"],
        ["Divide as whole numbers.", "4 ÷ 5 = 0.8"],
        ["Check by multiplying back.", "0.5 x 0.8 = 0.4"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Divide",
      note: "Write the quotient. Check each one by multiplying back.",
      key: "the quotients.",
      items: [
        q("8.4 ÷ 2", "4.2", "8.4/2"),
        q("0.96 ÷ 4", "0.24", "0.96/4"),
        q("7.5 ÷ 0.5", "15", "7.5/0.5"),
        q("3.6 ÷ 0.09", "40", "3.6/0.09"),
        q("12.6 ÷ 0.7", "18", "12.6/0.7"),
        q("0.288 ÷ 0.12", "2.4", "0.288/0.12"),
        q("45 ÷ 1.5", "30", "45/1.5"),
        q("0.5 ÷ 0.8", "0.625", "0.5/0.8"),
        q("2.07 ÷ 0.09", "23", "2.07/0.09"),
        q("18.9 ÷ 0.003", "6,300", "18.9/0.003"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Estimate first so you know about how big the answer should be.",
      key: "the answer.",
      items: [
        q("0.6 ÷ 3. Is the answer 2 or 0.2?", "0.2. 6 tenths divided by 3 is 2 tenths.", "0.6/3"),
        q("2.4 ÷ 0.6. A student divides the small number into the big one wrong and gets 0.4. What is the real answer?", "4. 0.6 fits into 2.4 four times, and 4 × 0.6 = 2.4.", "2.4/0.6"),
        q("6 ÷ 0.25. Will the quotient be more or less than 6? Find it.", "24. Dividing by less than 1 makes the answer BIGGER, because 0.25 fits into 6 twenty-four times.", "6/0.25"),
        q("A student says 15.5 ÷ 0.5 = 3.1. Dividing by a number less than 1 gives a bigger answer than 15.5. What is the real answer?", "31. 0.5 fits into 15.5 thirty-one times.", "15.5/0.5"),
        q("0.9 ÷ 0.003. Keep the zeros that hold the place.", "300", "0.9/0.003"),
      ] },
    { kind: "solve", heading: "Metals and Money",
      note: "Real numbers. Density is how much a cubic centimeter weighs, so volume equals mass divided by density. The masses are made up; the densities and coin weights are real.",
      key: "the answers.",
      items: [
        { problem: "Density, in grams per cubic centimeter:",
          table: [["Metal", "Density"], ["Aluminum", "2.7"], ["Iron", "7.87"], ["Gold", "19.32"]],
          sub: [
            { q: "A block of aluminum has a mass of 54 grams. What is its volume in cubic centimeters?", answer: "20 cubic centimeters", calc: "54/2.7" },
            { q: "A piece of iron has a mass of 157.4 grams. What is its volume?", answer: "20 cubic centimeters", calc: "157.4/7.87" },
            { q: "A gold nugget has a mass of 96.6 grams. What is its volume?", answer: "5 cubic centimeters", calc: "96.6/19.32" },
          ] },
        { problem: "How much each coin weighs, in grams:",
          table: [["Coin", "Grams"], ["Nickel", "5.000"], ["Dime", "2.268"], ["Quarter", "5.670"]],
          sub: [
            { q: "How many dimes weigh 45.36 grams?", answer: "20 dimes", calc: "45.36/2.268" },
            { q: "How many quarters weigh 283.5 grams?", answer: "50 quarters", calc: "283.5/5.67" },
            { q: "One pound is about 453.6 grams. How many dimes weigh a pound? How much money is that?", answer: "200 dimes, which is $20.00", calc: "453.6/2.268", check: {"Dimes":200,"Money":20} },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Place decimal points in 756 and 18 so that 756 ÷ 18 = 4.2.", "One way: 7.56 ÷ 1.8 = 4.2, because 1.8 × 4.2 = 7.56. Another is 0.756 ÷ 0.18 = 4.2."),
        q("Dividing by a number less than 1 makes the answer bigger. Explain it using 1.2 ÷ 0.15, and give the answer.", "8. The question asks how many 0.15s fit in 1.2. Each piece is small, so many fit. 8 × 0.15 = 1.2.", "1.2/0.15"),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Write a division with a decimal divisor whose quotient is exactly 40. Check it by multiplying back.",
          "Answers vary. A good one checks, such as 3.2 ÷ 0.08 = 40, because 0.08 × 40 = 3.2."),
      ] },
  ],
}),

sheet({
  slug: "rounding-quotients-homework", lesson: "maths/rounding-quotients",
  includedWith: "maths/rounding-quotients",
  title: "Rounding Quotients: Homework",
  /* REAL DATA, checked 2026-10-05. Ted Williams 1941: 185 hits in 456 at bats, .406; Tony Gwynn 1994:
     165 hits in 419 at bats, .394 (https://baseballhall.org/discover/inside-pitch/ted-williams-goes-6-for-8 ,
     https://sabr.org/gamesproj/game/august-11-1994-tony-gwynn-ends-strike-shortened-season-at-394/ ).
     Usain Bolt, 100 m in 9.58 s and 200 m in 19.19 s, Berlin 2009 (https://worldathletics.org/news/news/bolt-again-958-world-record-in-berlin-updat).
     The $20 and $50 bills and the vans are made up. */
  dek: "Divide, find the place you are rounding to, and ask what the answer is FOR. A bill rounds up; a batting average rounds to the nearest.",
  blurb: "Homework for the Rounding Quotients lesson. Divide and round to every place, traps where money must round up, real batting averages and Olympic speeds, a critical thinking puzzle, and an answer key.",
  contains: [
    "Eight divisions rounded to the nearest place asked",
    "Traps: rounding twice, rounding up for a bill, and rounding up for vans",
    "Real batting averages, hits divided by at bats",
    "Real speeds for Bolt's world records, distance divided by time",
    "When rounding and cutting off give the same answer, and a problem you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L8",
  signoff: "Divide one place past where you are rounding, then round. When the answer must COVER something, like a bill, round up.",
  howTo: {
    steps: [
      "Divide until you've found the digit one place past the place you're rounding to.",
      "Look at that digit. If it's 0 to 4, the digit before it stays. If it's 5 to 9, the digit before it goes up by 1.",
      "Don't stop dividing too early. Stopping one digit short is the most common mistake.",
      "When money is being shared, round up to the next cent, even if the usual rule says to round down. That way the bill is covered.",
      "Check by multiplying one share by the number of people. It should cover the total.",
    ],
    example: {
      problem: "Four friends split a $14.65 pizza bill evenly. How much does each pay?",
      work: [
        ["Divide 14.65 by 4, and keep going past the hundredths.", "14.65 ÷ 4 = 3.6625"],
        ["Cents are hundredths, so the next digit decides. It's 2, so the usual rounding gives this.", "3.66"],
        ["Check by multiplying back.", "4 x 3.66 = 14.64, which is a cent short"],
        ["Shared money rounds up to the next cent.", "4 x 3.67 = 14.68, so each pays $3.67"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Divide and Round",
      note: "Divide, then round to the place asked.",
      key: "the rounded quotients.",
      items: [
        q("7 ÷ 3, to the nearest tenth", "2.3", "r(7/3,1)"),
        q("5 ÷ 6, to the nearest hundredth", "0.83", "r(5/6,2)"),
        q("19 ÷ 7, to the nearest tenth", "2.7", "r(19/7,1)"),
        q("8.3 ÷ 9, to the nearest hundredth", "0.92", "r(8.3/9,2)"),
        q("45 ÷ 11, to the nearest tenth", "4.1", "r(45/11,1)"),
        q("2.7 ÷ 0.7, to the nearest hundredth", "3.86", "r(2.7/0.7,2)"),
        q("31 ÷ 4.5, to the nearest tenth", "6.9", "r(31/4.5,1)"),
        q("1 ÷ 12, to the nearest thousandth", "0.083", "r(1/12,3)"),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Ask what the answer is for before you round.",
      key: "the answer.",
      items: [
        q("5 ÷ 9. Round it to the nearest hundredth. Then cut it off at the hundredths without rounding. Are the two answers the same?", "0.56 rounded, but 0.55 cut off. They are different, because the digit next door is 5.", "r(5/9,2)"),
        q("Six friends share a $20 snack bill equally, and each must pay enough to cover it. What does each pay?", "$3.34. The nearest cent is $3.33, but six of those make $19.98, short by 2 cents, so the bill rounds UP.", "up(20/6,2)"),
        q("50 students need rides, and each van seats 8. 50 ÷ 8 = 6.25. How many vans?", "7 vans. 6 vans seat only 48, so you round UP.", "up(50/8,0)"),
        q("A student rounds 2 ÷ 3 to 0.6 for the tenths place. What went wrong?", "0.7. 2 ÷ 3 = 0.666..., and the 6 next door is 5 or more, so it rounds up. Cutting it off at 0.6 is not rounding.", "r(2/3,1)"),
        q("Which skill? Round 8.3333 to the nearest hundredth. Then split a $50 bill among 6 friends, each paying enough to cover it. Do both answers match? Why or why not? (Rounding a decimal is U2-L2. Rounding a quotient is U2-L8.)",
          "8.33 for the plain decimal. But the bill is 50 ÷ 6 = 8.3333..., and 6 × 8.33 = 49.98 is short, so each friend pays $8.34. The bill rounds up.", "r(8.3333,2)"),
      ] },
    { kind: "solve", heading: "Averages and Speeds",
      note: "Real numbers. A batting average is hits divided by at bats. A speed is distance divided by time.",
      key: "the answers.",
      items: [
        { problem: "Two of the best batting seasons in baseball. Round each average to the nearest thousandth.",
          table: [["Player, year", "Hits", "At bats"], ["Ted Williams, 1941", "185", "456"], ["Tony Gwynn, 1994", "165", "419"]],
          sub: [
            { q: "Williams: hits ÷ at bats", answer: "0.406", calc: "r(185/456,3)" },
            { q: "Gwynn: hits ÷ at bats", answer: "0.394", calc: "r(165/419,3)" },
            { q: "How much higher was Williams's average than Gwynn's, using the rounded numbers?", answer: "0.012", calc: "0.406-0.394" },
          ] },
        { problem: "Usain Bolt's world records, set in Berlin in 2009: 100 meters in 9.58 seconds and 200 meters in 19.19 seconds. Speed is meters divided by seconds.",
          sub: [
            { q: "His speed in the 100 meters, to the nearest hundredth of a meter per second.", answer: "10.44 meters per second", calc: "r(100/9.58,2)" },
            { q: "His speed in the 200 meters, to the nearest hundredth.", answer: "10.42 meters per second", calc: "r(200/19.19,2)" },
            { q: "To the nearest tenth, are the two speeds different? Which race was a little faster?", answer: "10.4 and 10.4, the same to the nearest tenth. But hundredths show the 100 meters was a little faster.", calc: "r(100/9.58,1)" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write a division of two whole numbers whose quotient, rounded to the nearest tenth, is the SAME as the quotient cut off at the tenths. Then write one where they are different.",
          "Answers vary. 1 ÷ 3 = 0.333..., and both give 0.3. But 7 ÷ 9 = 0.777..., which rounds to 0.8 and cuts off to 0.7. They match when the digit next door is 0 to 4."),
        q("Name one situation where a quotient must be rounded UP, and one where you round to the NEAREST. Write a division for each.",
          "Answers vary. Up: vans, boxes, or a bill that must be covered, such as 45 ÷ 4 vans. Nearest: an average or a measurement, such as a batting average of 185 ÷ 456."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then work it.",
      key: "what a good problem looks like.",
      items: [
        q("Write a money problem where dividing gives a decimal that does not end, and the share must be rounded UP to the cent. Solve it and show why rounding down would be wrong.",
          "Answers vary. A good one checks that the rounded shares cover the bill, such as $10 shared by 3: each pays $3.34, because 3 × $3.33 = $9.99 is a cent short."),
      ] },
  ],
}),

sheet({
  slug: "the-metric-system-homework", lesson: "maths/the-metric-system",
  includedWith: "maths/the-metric-system",
  title: "The Metric System: Homework",
  /* 🔁 REPLACED 2026-10-14 with the BOOK'S Exercises (Glencoe Course 2 p80, problems 14-38),
     same order and kinds, our numbers. Paul: "build the Exercises into a homework sheet" and
     push the book-method lesson as the replacement. The earlier sheet (golf ball, soccer ball,
     marathon, real data) is in git history before this date. */
  dek: "Find both units on the chart, then multiply going to a smaller unit and divide going to a larger one.",
  blurb: "Homework for the Metric System lesson, following the textbook's exercises: eighteen conversions, four review problems from earlier lessons, a research question, an ordering puzzle, a triangle problem, and an answer key.",
  contains: [
    "Eighteen conversions in length, mass and capacity",
    "Mixed review from Lessons 1-9, 2-1, 2-7 and 2-8",
    "Research: four more metric prefixes",
    "Ordering lengths in different units",
    "Could these three lengths make a triangle?",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L9",
  signoff: "Going to a smaller unit makes the number bigger, so multiply. Going to a larger unit makes the number smaller, so divide.",
  howTo: {
    steps: [
      "The meter measures length, the gram measures mass, and the liter measures how much a container holds.",
      "Every other unit is one of those with a prefix: kilo (1,000), hecto (100), deka (10), the basic unit, deci (0.1), centi (0.01), milli (0.001).",
      "Ask first: is the unit you're changing to smaller or larger than the one you started with?",
      "Smaller means you need more of them, so multiply. Larger means you need fewer, so divide.",
      "Write the fact that links the two units, like 1 km = 1,000 m. That number is what you multiply or divide by, and it moves the decimal point one place for every zero.",
    ],
    example: {
      problem: "A trail is 2.5 kilometers long. How many meters is that?",
      work: [
        ["A meter is smaller than a kilometer, so multiply.", "1 km = 1,000 m"],
        ["Multiply by 1,000, which moves the decimal point three places right.", "2.5 x 1,000 = 2,500"],
        ["Write the new unit.", "2.5 km = 2,500 m"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Independent Practice",
      note: "Complete each one, and write the answer with its unit.",
      key: "the conversions.",
      items: [
        q("318 mm = ___ cm", "31.8 cm", "318/10"),
        q("4.7 m = ___ cm", "470 cm", "4.7*100"),
        q("25.6 cm = ___ m", "0.256 m", "25.6/100"),
        q("0.8 cm = ___ mm", "8 mm", "0.8*10"),
        q("53 km = ___ m", "53,000 m", "53*1000"),
        q("8,400 m = ___ km", "8.4 km", "8400/1000"),
        q("745 mg = ___ g", "0.745 g", "745/1000"),
        q("60 g = ___ kg", "0.06 kg", "60/1000"),
        q("0.35 kg = ___ mg", "350,000 mg", "0.35*1000*1000"),
        q("91.2 kg = ___ g", "91,200 g", "91.2*1000"),
        q("36.5 g = ___ mg", "36,500 mg", "36.5*1000"),
        q("6.3 L = ___ mL", "6,300 mL", "6.3*1000"),
        q("482 mL = ___ L", "0.482 L", "482/1000"),
        q("85 L = ___ kL", "0.085 kL", "85/1000"),
        q("0.74 kL = ___ mL", "740,000 mL", "0.74*1000*1000"),
      ] },
    { kind: "solve", heading: "How Many?",
      note: "Ask first whether the new unit is smaller or larger.",
      key: "the answers.",
      items: [
        q("How many milliliters are in 0.03 liter?", "30 mL", "0.03*1000"),
        q("How many centimeters are in 4.815 kilometers?", "481,500 cm", "4.815*1000*100"),
        q("How many milligrams are in 0.027 kilogram?", "27,000 mg", "0.027*1000*1000"),
      ] },
    { kind: "solve", heading: "Mixed Review",
      note: "These come from earlier lessons. The lesson number is in brackets.",
      key: "the answers.",
      items: [
        q("Evaluate 3 to the 4th power. (Lesson 1-9)", "81", "3*3*3*3"),
        q("Which is greater, 4.06 or 4.6? (Lesson 2-1)", "4.6, because 6 tenths is more than 0 tenths."),
        q("Solve the equation 12.6 ÷ 3 = n. (Lesson 2-7)", "n = 4.2", "12.6/3"),
        q("A 60-second radio ad costs $2,150. To the nearest cent, how much does each second cost? (Lesson 2-8)", "$35.83", "r(2150/60,2)"),
      ] },
    { kind: "solve", heading: "Problem Solving", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Research: look up the metric system in a book or online. What do the prefixes micro-, mega-, giga- and nano- mean?",
          "Micro- is one millionth, mega- is one million, giga- is one billion and nano- is one billionth."),
        q("Put these lengths in order from least to greatest: 0.0052 km, 4.8 cm, 61.25 mm, 0.38 m. Change them all to millimeters first.",
          "4.8 cm (48 mm) < 61.25 mm < 0.38 m (380 mm) < 0.0052 km (5,200 mm)."),
        q("Geometry: three lengths can be the sides of a triangle only if any two of them added together are greater than the third. Could 2.4 cm, 15 mm and 0.05 m be the sides of a triangle? Draw a diagram to explain.",
          "No. In millimeters the sides are 24, 15 and 50, and 24 + 15 = 39, which is not greater than 50, so the two short sides can't meet."),
      ] },
  ],
}),

sheet({
  slug: "reasonable-answers-with-decimals-homework", lesson: "maths/reasonable-answers-with-decimals",
  includedWith: "maths/reasonable-answers-with-decimals",
  title: "Reasonable Answers with Decimals: Homework",
  /* REAL DATA, checked 2026-10-05. Kipchoge, Berlin 2022, 2:01:09, and Kiptum, Chicago 2023, 2:00:35,
     were the men's marathon world records when they were set (the sheet never says they still are;
     a later record was seen in a search but NOT verified, so it is not used);
     https://worldathletics.org/news/report/eliud-kipchoge-world-record-berlin-marathon-2022 and
     https://worldathletics.org/competitions/world-athletics-label-road-races/news/chicago-marathon-2023-kiptum-world-record-hassan .
     The marathon is 42.195 km (https://artsandculture.google.com/story/exactly-42-195-kilometres-the-olympic-museum/UQUxmUDpLTLLUA).
     Every price, weight and bill in Part A is made up for practice. */
  dek: "Estimate first, solve second, and then ask whether the answer makes sense. A claim that is ten times too big is not a rounding error.",
  blurb: "Homework for the Reasonable Answers with Decimals lesson. Multi-step problems where you estimate, solve and check, real marathon world record times, two thinking puzzles, and an answer key.",
  contains: [
    "Nine multi-step problems: estimate, solve, then check",
    "A claimed answer with the decimal point in the wrong place",
    "Real marathon world record times, turned into seconds and speed",
    "Two puzzles about when an answer should worry you",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L10",
  signoff: "If the estimate and the claim are farther apart than rounding could explain, the claim is not reasonable.",
  howTo: {
    steps: [
      "A word problem has four steps: Explore, Plan, Solve and Examine.",
      "Examine is the last step, and it's the one people skip. You ask if the answer makes sense.",
      "Round every number to an easy one, like a price to the nearest dollar or five dollars, and work the problem in your head.",
      "Compare your estimate with the answer or claim. If they're farther apart than rounding could explain, it isn't reasonable.",
      "Also look for a decimal point in the wrong place, or an answer too big for the situation.",
    ],
    example: {
      problem: "Marcus has $70. He buys two hoodies at $24.99 and two caps at $9.50. He says he'll have about $15 left. Is that reasonable?",
      work: [
        ["Round each price to an easy number.", "$24.99 is about $25\n$9.50 is about $10"],
        ["Estimate the total.", "2 x $25 + 2 x $10 = $70"],
        ["About $70 spent out of $70 leaves about nothing, so $15 left is far off. Rounding can't explain a gap that big.", ""],
        ["Check with the exact prices.", "2 x 24.99 + 2 x 9.50 = 68.98\n70 - 68.98 = 1.02"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Estimate, Solve, Check", lines: 1,
      note: "Every price, weight and bill here is made up for practice. Estimate first and write it down, then find the exact answer, then say whether the two agree.",
      key: "the exact answer and what the estimate said.",
      items: [
        q("You have $60. You want 3 shirts at $14.95 each and 2 hats at $9.50 each. Estimate to see whether $60 is enough, then find the exact total.", "$63.85. It is not enough. The estimate 3 × 15 + 2 × 10 = 65 already said so.", "3*14.95+2*9.5"),
        q("A truck can carry 25 kg. 12 bags of rice weigh 1.9 kg each. Estimate, then find the exact weight. Does it fit?", "22.8 kg, so yes, it fits. The estimate was 12 × 2 = 24.", "12*1.9"),
        q("A car holds 12.5 gallons and goes 28.4 miles on each gallon. A friend says it can go 355 miles on a full tank. Estimate to check, then find the exact distance.", "355 miles. The estimate 12 × 30 = 360 agrees, so the claim is reasonable.", "12.5*28.4"),
        q("A phone case costs $8.25. How many can a store buy with $100? Estimate, then find the number it can really buy.", "12 cases. 100 ÷ 8.25 is about 12.1, and 12 cases cost $99.00. A 13th would not be paid for.", "down(100/8.25,0)"),
        q("Four friends share a $73.60 bill equally. Estimate each share, then find it.", "$18.40. The estimate was 72 ÷ 4 = 18.", "73.6/4"),
        q("Your calculator says 6.8 × 4.2 = 285.6. Estimate to decide whether that is reasonable. If not, find the real product.", "28.56. The estimate 7 × 4 = 28 shows 285.6 has the decimal point in the wrong place.", "6.8*4.2"),
        q("Which skill? Skill A (U2-L3, estimating) finds a quick answer when you do not have one. Skill B (this lesson, reasonable answers) checks an answer somebody already gave you. A calculator says 5.9 × 3.1 = 182.9. Which skill are you using, and is the answer reasonable? What should it be?",
          "18.29 is the real answer. This is Skill B. 6 × 3 = 18, so 182.9 is not reasonable; its decimal point is in the wrong place.", "5.9*3.1"),
        q("You buy 7 adult tickets at $12.75 and 5 child tickets at $8.25, and you have $150. Estimate whether that is enough, then find the exact total.", "$130.50. Yes, $150 is enough. The estimate was 7 × 13 + 5 × 8 = 131.", "7*12.75+5*8.25"),
        q("A recipe uses 0.75 cup of sugar for 12 cookies. How much sugar for 36 cookies? Estimate first.", "2.25 cups. 36 is 3 times 12, and 3 × about 1 cup is about 3.", "0.75*3"),
      ] },
    { kind: "solve", heading: "Two Marathon Records",
      note: "Real times. A marathon is 42.195 km, which is 42,195 meters. Times are hours:minutes:seconds. Both were world records when they were set.",
      key: "the answers.",
      items: [
        { problem: "The men's marathon world record, twice:",
          table: [["Runner", "Race", "Time"], ["Eliud Kipchoge", "Berlin, 2022", "2:01:09"], ["Kelvin Kiptum", "Chicago, 2023", "2:00:35"]],
          sub: [
            { q: "Change Kipchoge's time into seconds.", answer: "7,269 seconds", calc: "2*3600+1*60+9" },
            { q: "Change Kiptum's time into seconds.", answer: "7,235 seconds", calc: "2*3600+0*60+35" },
            { q: "How many seconds faster was Kiptum?", answer: "34 seconds", calc: "7269-7235" },
            { q: "Estimate Kiptum's average speed in meters per second with 42,000 ÷ 7,000. Then find it to the nearest tenth.", answer: "5.8 meters per second. The estimate was 6.", calc: "r(42195/7235,1)" },
            { q: "A student says Kiptum averaged 58 meters per second. Use your estimate to say whether that is reasonable.", answer: "No. The estimate is about 6, so 58 is ten times too big. The decimal point is in the wrong place." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("You estimate a shopping trip at about $40. One day the register says $38.46. Another day it says $84.60. Which would you question, and how close does an answer need to be to its estimate before you trust it?",
          "The $84.60. It is about double the estimate, and rounding cannot cause that. $38.46 is close to $40, which is what rounding to easy numbers would give."),
        q("A friend says a 3.9 meter board cut into 0.6 meter shelves makes 65 shelves. Use one quick estimate to show it cannot be right, then give the real number of whole shelves.",
          "About 4 ÷ 0.5 = 8, so 65 is ten times too big. The real answer is 6 whole shelves (3.9 ÷ 0.6 = 6.5, and you cannot make half a shelf)."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then trade with someone or solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Write a shopping problem that has a claimed total, where a quick estimate shows the claim cannot be right. Give your estimate and the real total.",
          "Answers vary. A good one has a claim that is far off, and an estimate that shows it quickly, such as: three items at $9.95, $4.10 and $6.05 with a claimed total of $40.10. The estimate 10 + 4 + 6 = 20 shows it is too high. The real total is $20.10."),
      ] },
  ],
}),

sheet({
  slug: "unit-2-review-homework", lesson: "maths/unit-2-review",
  includedWith: "maths/unit-2-review",
  title: "Unit 2 Review: Homework",
  /* REAL DATA, checked 2026-10-05. Surface gravity in meters per second squared: Moon 1.622
     (shown 1.62), Mars 3.72076 (shown 3.72), Earth 9.81, Jupiter 24.79 :
     https://en.wikipedia.org/wiki/Moon , https://en.wikipedia.org/wiki/Mars , https://en.wikipedia.org/wiki/Jupiter ,
     and https://phys.org/news/2016-01-strong-gravity-planets.html . The 4.5 kg rock is made up.
     Every other number is made up for practice. */
  dek: "Two problems from every lesson in the unit, and one table that uses several of them at once.",
  blurb: "Homework for the Unit 2 Review. Two problems from each of the ten lessons, each tagged so you know which lesson to reopen, real gravity numbers for four worlds, a puzzle, and an answer key.",
  contains: [
    "Two problems from each lesson, U2-L1 to U2-L10, tagged",
    "Real gravity numbers for the Moon, Mars, Earth and Jupiter",
    "A puzzle that mixes comparing, powers of ten and scientific notation",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U2-L11",
  signoff: "Each problem is tagged with its lesson. A miss tells you which lesson to reopen.",
  howTo: {
    steps: [
      "Comparing and rounding: line up the decimal points and compare place by place from the left. To round, the digit just to the right of your place decides, and 5 or more rounds up.",
      "Estimating: round every number to an easy one so you know about where the answer should land.",
      "Multiplying, powers of ten and scientific notation: multiply the digits first, then place the point. Multiplying by 10, 100 or 1,000 slides the point right. Scientific notation is one digit in front times a power of ten.",
      "Dividing: move the divisor's point right until it's whole, move the dividend's point the same number of places, then divide.",
      "Rounding quotients and metric units: divide one place past, and round shared money up. To a smaller unit you multiply, to a larger unit you divide.",
      "Last, check every answer against your estimate. An answer nobody has checked is only a guess.",
    ],
    example: {
      problem: "Multiply 0.6 x 0.07.",
      work: [
        ["Ignore the points and multiply the digits.", "6 x 7 = 42"],
        ["Count the decimal places in both numbers.", "0.6 has 1 and 0.07 has 2, so 1 + 2 = 3 places"],
        ["Count 3 places in from the right of 42. There are only 2 digits, so write a zero on the left to make room.", "0.042"],
        ["Check it. 0.6 is less than 1, so the answer has to be smaller than 0.07.", "0.042 is smaller than 0.07"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Lessons 1 to 5",
      note: "Each problem says which lesson it came from. Write the answer.",
      key: "the answers.",
      items: [
        q("(U2-L1) 0.45 ___ 0.405", ">"),
        q("(U2-L1) Least to greatest: 5.2, 5.02, 5.22, 5.202", "5.02 < 5.2 < 5.202 < 5.22"),
        q("(U2-L2) 63.847 to the nearest hundredth", "63.85", "r(63.847,2)"),
        q("(U2-L2) 9.96 to the nearest tenth", "10.0", "r(9.96,1)"),
        q("(U2-L3) Estimate 7.9 × 5.2", "about 40", "8*5"),
        q("(U2-L3) Estimate 48.3 + 21.8 + 29.6", "about 100", "50+20+30"),
        q("(U2-L4) 0.6 × 0.35", "0.21", "0.6*0.35"),
        q("(U2-L4) 4.8 × 2.5", "12", "4.8*2.5"),
        q("(U2-L5) 3.07 × 1,000", "3,070", "3.07*1000"),
        q("(U2-L5) 8.5 ÷ 100", "0.085", "8.5/100"),
      ] },
    { kind: "solve", heading: "Lessons 6 to 10",
      note: "Same as before. Work the ones you know first.",
      key: "the answers.",
      items: [
        q("(U2-L6) Write 540,000 in scientific notation", "5.4 × 10^5", "540000/100000"),
        q("(U2-L6) Write 2.9 × 10^4 in standard form", "29,000", "2.9*10000"),
        q("(U2-L7) 1.44 ÷ 0.6", "2.4", "1.44/0.6"),
        q("(U2-L7) 7.2 ÷ 0.08", "90", "7.2/0.08"),
        q("(U2-L8) 11 ÷ 6, to the nearest tenth", "1.8", "r(11/6,1)"),
        q("(U2-L8) Seven friends share a $30 bill and each must pay enough to cover it. How much does each pay?", "$4.29", "up(30/7,2)"),
        q("(U2-L9) 7.5 km = ___ m", "7,500 m", "7.5*1000"),
        q("(U2-L9) 640 mL = ___ L", "0.64 L", "640/1000"),
        q("(U2-L10) A calculator says 9.8 × 6.1 = 597.8. Is it reasonable? What should it be?", "59.78. It is not reasonable: 10 × 6 = 60, so the decimal point is in the wrong place.", "9.8*6.1"),
        q("(U2-L10) You have $50 and want items that cost $11.95, $18.40 and $24.99. Round each price to the nearest dollar to see whether $50 is enough.", "about 55 (12 + 18 + 25), so $50 is not enough. The exact total is $55.34.", "12+18+25"),
      ] },
    { kind: "solve", heading: "Gravity Around the Solar System",
      note: "Real numbers: how fast something speeds up when it falls, in meters per second each second. Each question says which lesson it uses.",
      key: "the answers.",
      items: [
        { problem: "Surface gravity:",
          table: [["World", "Gravity"], ["Earth", "9.81"], ["Jupiter", "24.79"], ["The Moon", "1.62"], ["Mars", "3.72"]],
          sub: [
            { q: "(U2-L1) Put the four worlds in order from least to greatest gravity.", answer: "1.62 < 3.72 < 9.81 < 24.79 (Moon, Mars, Earth, Jupiter)" },
            { q: "(U2-L2) Round Jupiter's gravity to the nearest whole number.", answer: "25", calc: "r(24.79,0)" },
            { q: "(U2-L3) Estimate how many times as strong Jupiter's gravity is as Earth's. Round each to a whole number you can divide.", answer: "about 2.5 times", calc: "25/10" },
            { q: "(U2-L4) A rock with a mass of 4.5 kg is pulled with a force of mass × gravity, in newtons. How hard is it pulled on Mars?", answer: "16.74 newtons", calc: "4.5*3.72" },
            { q: "(U2-L8) How many times as strong is Earth's gravity as the Moon's? Round to the nearest tenth.", answer: "6.1 times", calc: "r(9.81/1.62,1)" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Put these in order from least to greatest without a calculator: 3.5 × 10^3, 3,480 and 0.35 × 10^4. Which two are equal, and how do you know?",
          "3,480 < 3.5 × 10^3 = 0.35 × 10^4. 3.5 × 10^3 is 3,500. 0.35 × 10^4 moves the point four places and is also 3,500. 3,480 is smaller. (U2-L1, U2-L5, U2-L6)"),
      ] },
  ],
}),

sheet({
  slug: "use-a-graph-homework", lesson: "maths/use-a-graph",
  includedWith: "maths/use-a-graph",
  title: "Use a Graph: Homework",
  /* REAL DATA, checked 2026-10-05. U.S. census resident population (census.gov, decennial counts;
     https://www.census.gov/about/history/historical-censuses-and-surveys/decade-facts.2020.html ),
     shown in millions to one decimal: 1950 151,325,798; 1980 226,542,199; 2000 281,421,906;
     2020 331,449,281. Everything in Part A is made up for practice. */
  dek: "Sketch the graph first, then read it: the scale, what each bar or point means, and what happens next.",
  blurb: "Homework for the Use a Graph lesson. Multi-step problems that start from a bar, line, double bar or circle graph, real U.S. census counts, a puzzle about misleading graphs, and an answer key.",
  contains: [
    "Eight problems that start from a graph you sketch yourself",
    "Real U.S. census populations from 1950 to 2020, read like a graph",
    "A puzzle about a scale that starts at the wrong place",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U3-L1",
  signoff: "Read the title, the labels and the scale before you read a single bar. Then work out what the question really asks.",
  howTo: {
    steps: [
      "Read the title first. It tells you what the graph is about.",
      "Read the labels on both sides and the scale. Check what each gridline stands for.",
      "On a double bar or double line graph, read the key. It tells you what each color means.",
      "Read the actual values, then do the arithmetic the question asks for, like subtracting to find how many more.",
      "A line graph shows a trend over time. A circle graph shows a whole split into parts, and the parts should add up to 100 percent.",
      "Check your answer. Did you read the scale right, use the key, and subtract the right two values?",
    ],
    example: {
      problem: "A bar graph is titled Speakers of Five Languages, in Millions. The bars read Mandarin 920, Spanish 480, English 380, Hindi 340 and Arabic 310. How many more speakers does Spanish have than Arabic?",
      work: [
        ["Read the title and the side labels. The numbers are in millions.", ""],
        ["Find the two bars the question asks about and read each value.", "Spanish 480\nArabic 310"],
        ["\"How many more\" means subtract.", "480 - 310 = 170"],
        ["Say the answer with its unit.", "170 million more speakers"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Sketch It, Then Read It", lines: 1,
      note: "Each graph is described in words, and the numbers are made up. Sketch the graph on scrap paper first, then answer.",
      key: "the answer.",
      items: [
        q("A bar graph shows cups of lemonade sold: Monday 14, Tuesday 9, Wednesday 16, Thursday 11. Each cup costs $0.75. How much money came in on the two best days?", "$22.50. The best days are Wednesday and Monday: (16 + 14) × 0.75.", "(16+14)*0.75"),
        q("A line graph shows the temperature: 6 am 48 degrees, 9 am 55, noon 67, 3 pm 74. Between which two readings did the temperature rise the most, and by how much?", "12 degrees, from 9 am to noon. The other jumps were 7 and 7.", "67-55"),
        q("A line graph shows a plant: 2 cm at week 1, 5 cm at week 2, 8 cm at week 3. Keeping the line going the same way, how tall will it be at week 6?", "17 cm. It grows 3 cm each week, and week 6 is five weeks after week 1.", "2+3*5"),
        q("A double bar graph shows pizza sales for two classes. Class A: September 40, October 52. Class B: September 35, October 61. How many more did Class B grow than Class A?", "14 more. Class B grew 26 and Class A grew 12.", "(61-35)-(52-40)"),
        q("A circle graph shows how you spend a $60 allowance. Half goes to savings, a quarter goes to games, and the rest goes to snacks. How much goes to snacks?", "$15", "60-30-15"),
        q("A bar graph's scale counts by 5s starting at 0. One bar ends exactly halfway between the 15 line and the 20 line. How tall is the bar?", "17.5", "(15+20)/2"),
        q("A line graph shows weekly sales. Store A: week 1 is 20, week 2 is 35, week 3 is 50. Store B: 60, 55, 50. Keep both lines going the same way. In week 4, how many more does Store A sell than Store B?", "20 more. Store A is 65 and Store B is 45.", "(50+15)-(50-5)"),
        q("Which skill? For each, say whether you would read a graph (U3-L1) or make a table (U3-L2). (a) You are handed a finished bar graph and asked which month sold the most. (b) You are handed a loose list of the favorite colors of 20 students and asked how many chose blue.",
          "(a) Read a graph. Find the tallest bar, check its label and the scale. (b) Make a table. Tally each color into a row, then count the blue tally."),
      ] },
    { kind: "solve", heading: "The People of the United States",
      note: "Real numbers from the U.S. Census, in millions of people. Imagine them as a bar graph, one bar for each year.",
      key: "the answers.",
      items: [
        { problem: "The census counts every person in the country every ten years:",
          table: [["Year", "People (millions)"], ["1950", "151.3"], ["1980", "226.5"], ["2000", "281.4"], ["2020", "331.4"]],
          sub: [
            { q: "You will draw a bar graph of these. Which scale is better: 0 to 350 counting by 50s, or 0 to 100 counting by 10s? Why?", answer: "0 to 350 by 50s. The scale has to reach the greatest number, 331.4, and 100 is too small." },
            { q: "How many millions of people were added from 1950 to 2020?", answer: "180.1 million", calc: "331.4-151.3" },
            { q: "Which stretch added the most people: 1950 to 1980, 1980 to 2000, or 2000 to 2020? Is it a fair comparison?", answer: "75.2 million, from 1950 to 1980. But it covers 30 years and the other two cover 20, so it is not quite fair.", calc: "226.5-151.3" },
            { q: "From 2000 to 2020 the country added about 50 million people. If it adds the same amount again in the next 20 years, what would a graph predict for 2040?", answer: "381.4 million", calc: "331.4+50" },
            { q: "Round the 1950 to 2020 growth to the nearest ten million.", answer: "180 million", calc: "r(180.1,-1)" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("A bar graph's scale starts at 100 instead of 0. One bar is 105 tall and another is 110. The second bar looks more than twice as tall. Why is the graph misleading, and what would an honest graph look like?",
          "The bars are cut off at 100, so you are only seeing the part above 100: a 5 and a 10. The real numbers are only a little different. An honest graph starts its scale at 0, and then 110 looks only a little taller than 105."),
        q("A line graph goes up by 10 each week for three weeks. A friend says it will keep going up by 10, so in week 100 the value will be 1,000. When is it not safe to extend a graph like this? Give an example.",
          "Answers vary. A trend can stop or turn. A plant stops growing when it is full height, and sales level off. Extending the line is a guess that works for a short stretch, not for a long one."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Make up a bar graph problem with four bars. Describe the bars, then ask a question that takes two steps to answer. Give the answer.",
          "Answers vary. A good one needs two steps, such as bars of 6, 9, 4 and 12 books, asking how many more the top bar is than the average of the other three: 12 - (6 + 9 + 4) ÷ 3 = 12 - 6.33... = 5.67."),
      ] },
  ],
}),

sheet({
  slug: "make-a-table-homework", lesson: "maths/make-a-table",
  includedWith: "maths/make-a-table",
  title: "Make a Table: Homework",
  /* REAL DATA, checked 2026-10-05. Sound travels about 343 meters per second in air at 20 degrees
     Celsius (https://en.wikipedia.org/wiki/Thunder and https://phys.libretexts.org/Courses/Coalinga_College/Physical_Science_for_Educators_Volume_2/07:_Property_of_Sound_Doppler_Effect_and_Interferences/7.04:_Speed_of_Sound),
     so the rule "count the seconds and divide by 3 for kilometers" works. Everything in Part A is made up for practice. */
  dek: "When a problem gets too tangled to do in your head, make a table. Each row is one step, and the pattern shows up on its own.",
  blurb: "Homework for the Make a Table lesson. Eight problems that are solved by building a table, real thunder and lightning math with the speed of sound, two puzzles about patterns, and an answer key.",
  contains: [
    "Eight problems that are easiest with a table: saving, handshakes, a snail, coins and doubling",
    "Real thunder and lightning: how far away is the storm?",
    "Finding the rule from a table",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U3-L2",
  signoff: "Label the columns, fill in the first few rows, and look for what changes from row to row. That change is the rule.",
  howTo: {
    steps: [
      "A frequency table gathers every copy of an answer into one row, so you can count them.",
      "List each different answer once down the left side. Leave room for a tally and a frequency beside each one.",
      "Go through the raw list one answer at a time and make one tally mark in that answer's row. Draw every fifth mark across the four before it.",
      "Count the tally marks in each row and write that number in the frequency column.",
      "Add up all the frequencies. The total should match the number of answers you started with.",
      "Read the table. The biggest frequency is the most popular answer.",
    ],
    example: {
      problem: "Twenty students guessed the year the telephone was patented: 1876, 1850, 1898, 1876, 1862, 1876, 1825, 1850, 1876, 1898, 1862, 1876, 1850, 1876, 1854, 1876, 1862, 1898, 1876, 1850. Make a frequency table.",
      work: [
        ["List each different answer once, smallest first.", "1825, 1850, 1854, 1862, 1876, 1898"],
        ["Go through the list and make one tally mark per answer.", "1825: |\n1850: ||||\n1854: |\n1862: |||\n1876: |||| |||\n1898: |||"],
        ["Count each row's marks. That's its frequency.", "1825: 1\n1850: 4\n1854: 1\n1862: 3\n1876: 8\n1898: 3"],
        ["Add the frequencies to check.", "1 + 4 + 1 + 3 + 8 + 3 = 20, and 20 students answered"],
        ["Read it. The biggest frequency is the most popular answer.", "1876, with a frequency of 8"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Build a Table", lines: 1,
      note: "Every problem here is made up for practice. Draw a table on scrap paper for each one, label the columns, and fill it in row by row.",
      key: "the answer.",
      items: [
        q("You save $3 in week 1, and each week you save $2 more than the week before. How much have you saved in all after 5 weeks?", "$35. The weeks are 3, 5, 7, 9 and 11.", "3+5+7+9+11"),
        q("Five people each shake hands once with every other person. How many handshakes?", "10. The first person has 4 handshakes, the next has 3 new ones, then 2, then 1.", "4+3+2+1"),
        q("A snail at the bottom of a 10 foot well climbs 3 feet each day and slips back 1 foot each night. On which day does it get out?", "Day 5. After each night it is at 2, 4, 6 and 8, so on day 5 it climbs from 8 to 11 and is out before it can slip."),
        q("How many ways can you make exactly 30 cents using only nickels and dimes?", "4 ways: 6 nickels; 1 dime and 4 nickels; 2 dimes and 2 nickels; 3 dimes."),
        q("One bacterium splits into two every 20 minutes, and every new one splits too. How many are there after 2 hours?", "64. The counts are 2, 4, 8, 16, 32 and 64, six splits in two hours.", "2*2*2*2*2*2"),
        q("A bike rental costs $5 plus $2.50 for every hour. Make a table for 1 to 6 hours. What does 6 hours cost?", "$20", "5+2.5*6"),
        q("A theater's first row has 8 seats, and each row after it has 2 more. How many seats are in the first 6 rows?", "78. The rows have 8, 10, 12, 14, 16 and 18 seats.", "8+10+12+14+16+18"),
        q("Which skill? You are told a pizza shop's sales for each month in a finished graph, and asked which month was best. Then you are given a pile of 25 test scores in the order they were handed in and asked how many were above 80. For each, say whether you read a graph (U3-L1) or make a table (U3-L2), and why.",
          "The first is reading a graph (U3-L1), because the data is already drawn and you find the tallest bar. The second is making a table (U3-L2), because the data is a loose list. Sort the scores into groups and count."),
      ] },
    { kind: "solve", heading: "How Far Away Is the Storm?",
      note: "Real science. Sound travels about 343 meters each second in air. Light arrives almost instantly, so the seconds between the flash and the thunder tell you the distance.",
      key: "the answers.",
      items: [
        { problem: "Make a table with the seconds 1, 2, 3, 4, 5 in one column and how far sound has traveled in meters in the other. Then use it:",
          sub: [
            { q: "How far does sound travel in 5 seconds?", answer: "1,715 meters", calc: "343*5" },
            { q: "About how many seconds does sound take to travel one kilometer (1,000 meters)? Extend your table to see.", answer: "3 seconds. In 3 seconds it travels 1,029 meters.", calc: "1029/343" },
            { q: "You see lightning and hear thunder 9 seconds later. How far away is the strike?", answer: "3,087 meters", calc: "343*9" },
            { q: "You hear thunder 6 seconds after the flash. Is the storm closer than 2 kilometers?", answer: "2,058 meters, which is just over 2 kilometers, so no, it is not closer than 2 km.", calc: "343*6" },
            { q: "People use a rule: divide the seconds by 3 to get the kilometers. Use the rule for a 12 second gap, then check it against the table rule.", answer: "about 4 km. The exact distance is 343 × 12 = 4,116 meters.", calc: "12/3" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("A table shows step 1 gives 4, step 2 gives 7, step 3 gives 10, step 4 gives 13. Find the rule, then find the value at step 8.", "25. The values go up by 3 each step, so the rule is 3 × step + 1, and 3 × 8 + 1 = 25.", "3*8+1"),
        q("In the snail problem, you stop making the table at day 5. Why is that the right place to stop, and what would go wrong if you kept going?", "The snail is out on day 5, so the question is answered. Rows after that would describe a snail that is no longer in the well, and the numbers would mean nothing."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Write a problem that is easiest to solve by making a table. Then give the first four rows of your table and the answer.",
          "Answers vary. A good one grows by a pattern, such as a plant that doubles its leaves every week, with rows 1 leaf, 2, 4, 8, and a question about week 6, which is 32."),
      ] },
  ],
}),

sheet({
  slug: "range-and-scales-homework", lesson: "maths/range-and-scales",
  includedWith: "maths/range-and-scales",
  title: "Range and Scales: Homework",
  /* REAL DATA, checked 2026-10-05. Five highest mountains in meters: Everest 8,848.86, K2 8,611,
     Kangchenjunga 8,586, Lhotse 8,516, Makalu 8,485 (https://www.nepalhikingteam.com/highest-5-mountains
     and Wikipedia's Himalayas page, matched). U.S. coin widths in millimeters: penny 19.05, nickel 21.21,
     dime 17.91, quarter 24.26 (https://en.wikipedia.org/wiki/United_States_Mint_coin_sizes). Everything else is made up. */
  dek: "The range tells you how spread out the data is. The scale has to cover it, with equal steps all the way across.",
  blurb: "Homework for the Range and Scales lesson. Number lines to plot on, ranges, scales and intervals, the real heights of the five highest mountains, real coin sizes, a critical thinking puzzle, and an answer key.",
  contains: [
    "Two number lines to plot on, and nine problems on range and scale",
    "Traps: a scale that is too small, a step that is not equal",
    "The real heights of Everest and the next four mountains",
    "The real widths of four U.S. coins",
    "More than one right scale, and a data set you write yourself",
    "An answer key, and a blank total to add up and sign by hand",
  ],
  eyebrow: "Math 7 &middot; U3-L3",
  signoff: "Range is the greatest number minus the least. A good scale starts below the least, ends above the greatest, and every step is the same size.",
  howTo: {
    steps: [
      "Find the least number and the greatest number in the data.",
      "The range is the greatest minus the least. It tells you how spread out the data is.",
      "A scale is the set of numbers along the number line. It has to start below the least number and end above the greatest, so nothing gets cut off.",
      "Split the scale into equal steps, called intervals. Pick a size that fits the spread: small when the data sits close together.",
      "Check three things: the least number fits, the greatest number fits, and every step is the same size.",
      "More than one scale can be right, as long as all the data fits and the steps are equal.",
    ],
    example: {
      problem: "Eleven classmates spend this many hours a week on the phone: 6.5, 9, 7.5, 13, 8, 10.5, 9.5, 11, 7, 8.5, 10. Build a number line.",
      work: [
        ["Find the least and the greatest.", "least 6.5, greatest 13"],
        ["Subtract for the range.", "13 - 6.5 = 6.5"],
        ["Pick a scale that starts below the least and ends above the greatest.", "6 to 14"],
        ["Pick equal steps. Intervals of 1 fit this data.", "6, 7, 8, 9, 10, 11, 12, 13, 14"],
        ["Check it. 6.5 and 13 both fit on the line, and every step is the same size.", ""],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Plot, Range and Scale",
      note: "For 1 and 2, put a dot on the number line for each data value, then find the range. For 3 to 11, write the answer.",
      key: "the answers.",
      items: [
        { problem: "Plot the data 22, 47, 31 and 18. Then find the range.", numberline: { from: 10, to: 50, step: 5 }, answer: "29 (47 - 18)", calc: "47-18" },
        { problem: "Plot the data 2.3, 3.8 and 4.6. Then find the range.", numberline: { from: 2, to: 5, step: 0.5 }, answer: "2.3 (4.6 - 2.3)", calc: "4.6-2.3" },
        q("Find the range: 12, 7, 19, 4, 15", "15", "19-4"),
        q("Find the range: 3.6, 8.2, 5.9, 1.4", "6.8", "8.2-1.4"),
        q("Find the range: 45, 45, 45", "0", "45-45"),
        q("Find the range: 102, 88, 95, 120, 77", "43", "120-77"),
        q("Find the range: $4.50, $9.25, $6.75", "$4.75", "9.25-4.5"),
        q("Find the range: 0.52, 0.8, 0.35", "0.45", "0.8-0.35"),
        q("A scale runs from 0 to 60 in 6 equal steps. How big is each step?", "10", "60/6"),
        q("A scale runs from 20 to 50 counting by 5s. How many marks are there, counting both ends?", "7", "(50-20)/5+1"),
        q("A data value is 38. What is the smallest end for a scale that starts at 0 and counts by 5s?", "40. The scale has to reach 38, and the next mark is 40."),
      ] },
    { kind: "solve", heading: "Don't Get Fooled",
      note: "Each of these has a trap. Check that the scale covers the data, and that the steps are equal.",
      key: "the answer.",
      items: [
        q("A scale runs from 10 to 30 for the data 8, 14 and 29. What is wrong?", "8 is below 10, so one data value has nowhere to go. The scale must start lower, at 5 or 0."),
        q("Find the range of 5.5, 0.5 and 9. Be careful with the 0.5.", "8.5", "9-0.5"),
        q("A scale is marked 0, 5, 10, 20, 25. What is wrong with it?", "The step from 10 to 20 is 10, but every other step is 5. The mark between them, 15, is missing, so the steps are not equal."),
        q("Set A is 80, 82, 84. Set B is 10, 50, 90. Which has the greater range, and what is it?", "80 is the range of Set B, and Set A's is only 4. Set B is more spread out.", "90-10"),
        q("The data are 20, 50 and 80. A student says the range is 80 because it is the greatest number. What is the real range?", "60. The range is the greatest minus the least, 80 - 20.", "80-20"),
      ] },
    { kind: "solve", heading: "Mountains and Coins",
      note: "Real numbers. Heights are in meters, and coin widths are in millimeters.",
      key: "the answers.",
      items: [
        { problem: "The five highest mountains in the world:",
          table: [["Mountain", "Height (meters)"], ["Everest", "8,848.86"], ["K2", "8,611"], ["Kangchenjunga", "8,586"], ["Lhotse", "8,516"], ["Makalu", "8,485"]],
          sub: [
            { q: "Find the range of the five heights.", answer: "363.86 meters", calc: "8848.86-8485" },
            { q: "You want a scale for a line graph of these heights. Give a start, an end and a step that fit all five.", answer: "From 8,400 to 8,900 counting by 100 works, because 8,485 and 8,848.86 both fit, and it has 6 marks." },
            { q: "How much taller is Everest than K2?", answer: "237.86 meters", calc: "8848.86-8611" },
          ] },
        { problem: "How wide each U.S. coin is, in millimeters:",
          table: [["Coin", "Width"], ["Penny", "19.05"], ["Nickel", "21.21"], ["Dime", "17.91"], ["Quarter", "24.26"]],
          sub: [
            { q: "Find the range of the four widths.", answer: "6.35 millimeters", calc: "24.26-17.91" },
            { q: "A scale runs from 16 to 26 counting by 2. How many marks does it have, and does it hold all four widths?", answer: "6 marks. Yes, 17.91 and 24.26 both fall between 16 and 26.", calc: "(26-16)/2+1" },
            { q: "Would a scale from 0 to 100 counting by 10 also hold all four? Is it a good choice?", answer: "Yes, it holds them, but it is a poor choice. All four widths crowd between the 10 and 30 marks, so the differences are hard to see." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking", lines: 2,
      note: "Think it through, then write your answer and one sentence about how you knew.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("The data are 12, 30, 18 and 25. Maya picks a scale from 0 to 40 counting by 10. Ben picks one from 10 to 35 counting by 5. Do both work? How many ranges does this data have, and what does that show about scales?",
          "18. Both scales hold all the data. The data has only one range, 30 - 12 = 18, but there can be many good scales and intervals, as long as they cover the data in equal steps.", "30-12"),
        q("Two scales both run from 0 to 100. One counts by 25 and one counts by 10. Which would you use for the data 33, 47 and 52, and why?",
          "Counting by 10. The three values are close together, and steps of 25 would put all three between two marks. Steps of 10 show how they differ."),
      ] },
    { kind: "solve", heading: "Make Up a Problem", lines: 2,
      note: "Write your own, then solve it yourself.",
      key: "what a good problem looks like.",
      items: [
        q("Write a data set of five numbers whose range is exactly 20. Then pick a scale and a step that fit it, and say why they work.",
          "Answers vary. A good one checks the range and the scale, such as 14, 22, 9, 29, 17: the range is 29 - 9 = 20, and a scale from 5 to 35 counting by 5 holds every value in equal steps."),
      ] },
  ],
}),

sheet({
  slug: "mean-median-and-mode-homework", lesson: "maths/mean-median-and-mode",
  includedWith: "maths/mean-median-and-mode",
  online: true,   /* type-in-and-check on screen, 2026-10-11 pilot (homework-sheet.js onlineBlock) */
  title: "Mean, Median, and Mode: Homework",
  /* REBUILT 2026-10-11 to follow the lesson's new order (Paul: "redo the worksheet
     with the new lesson understanding"): the mean as evening out block stacks, then
     the median (odd, then even), then the mode (the number, not the count), then all
     three, traps, real data, and choosing the measure that fits.
     REAL DATA: days in each month of a non-leap year (calendar fact), and players per
     side on the field or court: baseball 9, basketball 5, soccer 11, American football
     11, ice hockey 6 (goalie included), volleyball 6. Everything else is made up.
     Answers lead with the computed number; any second measure in the same answer, and
     every answer with no calc, was checked BY HAND (Opus, 2026-10-11). */
  dek: "Even it out for the mean, line it up for the median, and look for repeats for the mode.",
  blurb: "Homework for the Mean, Median, and Mode lesson. Block stacks to even out, medians with one middle and with two, modes that trip people up, real calendar and sports data, choosing the right measure, and an answer key.",
  contains: [
    "Block stacks to draw and even out, then means to work out",
    "Medians with one middle number and with two",
    "Modes, including no mode, two modes, and the classic trap",
    "The real number of days in every month, and players on six sports teams",
    "Choosing the measure that tells the truth, and an answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L5",
  signoff: "Mean: add them all, divide by how many. Median: put them in order, find the middle. Mode: the number you see most.",
  howTo: {
    steps: [
      "The mean is the average. Add up all the numbers, then divide by how many numbers you added.",
      "Divide by the count of numbers you started with, never by a number that just splits the total nicely. A mean doesn't have to be a whole number.",
      "The median is the middle number. Put the numbers in order from least to greatest first, then cross off the lowest and highest together until one is left.",
      "If two numbers are left in the middle, the median is halfway between them. Add them and divide by 2.",
      "The mode is the number that shows up most. Answer with the number, not how many times it showed up. A set can have no mode, or two.",
      "Check the mean. It always lands between the lowest and the highest number.",
    ],
    example: {
      problem: "Eli's seven quiz scores are 72, 91, 88, 90, 64, 90 and 93. Find the mean, median and mode.",
      work: [
        ["Mean: add all seven scores.", "72 + 91 + 88 + 90 + 64 + 90 + 93 = 588"],
        ["Divide the total by how many scores there are, which is 7.", "588 ÷ 7 = 84"],
        ["Median: put the scores in order.", "64, 72, 88, 90, 90, 91, 93"],
        ["Cross off the lowest and highest in pairs. The one left in the middle is the median.", "Median = 90"],
        ["Mode: the score that shows up most. 90 appears twice and the rest appear once.", "Mode = 90"],
        ["Check that the mean is between the lowest and the highest.", "64 < 84 < 93"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "The Mean: Even It Out",
      note: "For 1 to 3, even out the stacks so they're all the same height (sketch the blocks beside the problem if it helps). For all of them: add the numbers, count how many there are, and divide the total by that count.",
      key: "the mean.",
      items: [
        q("Even out stacks of 3, 5 and 7 blocks. How tall is each stack?", "5. 3 + 5 + 7 = 15 blocks, and 15 ÷ 3 = 5.", "(3+5+7)/3"),
        q("Even out stacks of 1, 4, 4 and 7 blocks. How tall is each stack?", "4. 1 + 4 + 4 + 7 = 16 blocks, and 16 ÷ 4 = 4.", "(1+4+4+7)/4"),
        q("Even out stacks of 6, 2, 9 and 3 blocks. How tall is each stack?", "5. 6 + 2 + 9 + 3 = 20 blocks, and 20 ÷ 4 = 5.", "(6+2+9+3)/4"),
        q("Find the mean: 12, 18, 15, 11", "14", "(12+18+15+11)/4"),
        q("Find the mean: 40, 55, 70, 35, 50", "50", "(40+55+70+35+50)/5"),
        q("Find the mean: 2.4, 3.1, 1.8, 2.7", "2.5", "(2.4+3.1+1.8+2.7)/4"),
        q("Find the mean: 105, 98, 112, 101, 94, 110. Round to the nearest hundredth.", "103.33 (620 ÷ 6)", "r(620/6,2)"),
      ] },
    { kind: "solve", heading: "The Median: Find the Middle",
      note: "Put the numbers in order first, every time. If two numbers are left in the middle, the median is halfway between them.",
      key: "the median.",
      items: [
        Object.assign(q("13, 7, 21, 9, 15", "13. In order: 7, 9, 13, 15, 21."), { check: 13 }),
        Object.assign(q("44, 38, 51, 47, 40, 39, 50", "44. In order: 38, 39, 40, 44, 47, 50, 51."), { check: 44 }),
        q("6, 11, 3, 8", "7. In order: 3, 6, 8, 11, and halfway between 6 and 8 is 7.", "(6+8)/2"),
        q("25, 30, 20, 35, 40, 45", "32.5. In order: 20, 25, 30, 35, 40, 45, and halfway between 30 and 35 is 32.5.", "(30+35)/2"),
        q("1.5, 0.9, 2.2, 1.1", "1.3. In order: 0.9, 1.1, 1.5, 2.2, and halfway between 1.1 and 1.5 is 1.3.", "(1.1+1.5)/2"),
        q("60, 61, 60, 75", "60.5. In order: 60, 60, 61, 75, and halfway between 60 and 61 is 60.5.", "(60+61)/2"),
      ] },
    { kind: "solve", heading: "The Mode: The One You See Most",
      note: "Write the mode. Some sets have no mode, and some have two.",
      key: "the mode.",
      items: [
        Object.assign(q("5, 3, 5, 8, 2, 5", "5. It appears three times."), { check: 5 }),
        Object.assign(q("14, 12, 17, 12, 14, 19", "Two modes, 12 and 14. Each appears twice."), { check: [12,14] }),
        Object.assign(q("21, 34, 18, 27", "No mode. Every number appears once."), { check: "none" }),
        Object.assign(q("Favorite colors in a class: red, blue, blue, green, red, blue", "Blue. A mode works on words too, not only numbers."), { check: "blue" }),
        Object.assign(q("In 2, 9, 9, 9, 9, 4 a student writes 4 for the mode, because 9 showed up four times. What is the real mode?", "9. The mode is the number that repeats, not how many times it repeats."), { check: 9 }),
      ] },
    { kind: "solve", heading: "All Three, and the Traps",
      note: "For 1 to 3, find the mean, the median and the mode. For 4 to 7, each problem has a trap in it, so read carefully.",
      key: "for 1 to 3, the mean first, then the median and the mode; for 4 to 7, the answer.",
      items: [
        Object.assign(q("9, 4, 6, 4, 7", "6 (mean). Median 6, mode 4.", "(9+4+6+4+7)/5"), { check: {"Mean":6,"Median":6,"Mode":4} }),
        Object.assign(q("16, 22, 18, 16, 25, 23", "20 (mean). Median 20, mode 16.", "(16+22+18+16+25+23)/6"), { check: {"Mean":20,"Median":20,"Mode":16} }),
        Object.assign(q("3.5, 2.0, 4.0, 2.5, 3.0", "3 (mean). Median 3.0, no mode.", "(3.5+2+4+2.5+3)/5"), { check: {"Mean":3,"Median":3,"Mode":"none"} }),
        q("Find the mean of 0, 10, 0, 20, 5. Do the zeros count?", "7. Yes, each 0 is a value, so you divide by 5, not 3.", "(0+10+0+20+5)/5"),
        q("A student says the median of 11, 4, 8, 2, 6, 15 is 8, because 8 is in the middle of the list as written. What is the real median?", "7. In order it is 2, 4, 6, 8, 11, 15, and halfway between 6 and 8 is 7.", "(6+8)/2"),
        q("Five scores have a mean of 12. Four of them are 10, 14, 9 and 15. What is the fifth score?", "12. Five scores with a mean of 12 add to 60, and 10 + 14 + 9 + 15 = 48.", "12*5-(10+14+9+15)"),
        q("Can the median be a number that isn't in the set? Give an example.", "Yes. In 1, 2, 3, 4 the two middle numbers are 2 and 3, so the median is 2.5, which isn't in the set."),
      ] },
    { kind: "solve", heading: "Real Numbers, and Which One Fits",
      note: "The calendar and the teams are real. For the last two, give the numbers and name the measure you'd use.",
      key: "the answers.",
      items: [
        { problem: "The number of days in each month of a year that is not a leap year:",
          table: [["Month", "Days"], ["January", "31"], ["February", "28"], ["March", "31"], ["April", "30"], ["May", "31"], ["June", "30"], ["July", "31"], ["August", "31"], ["September", "30"], ["October", "31"], ["November", "30"], ["December", "31"]],
          sub: [
            { q: "What is the mean number of days in a month? Round to the nearest hundredth.", answer: "30.42 (365 ÷ 12)", calc: "r(365/12,2)" },
            { q: "What is the median? (There are 12 months, so there are two middle values.)", answer: "31. In order, the 6th and 7th values are both 31.", calc: "(31+31)/2" },
            { check: {"Mode":31,"Month":"february"}, q: "What is the mode, and which month pulls the mean below 31?", answer: "31 is the mode. February, with 28 days, pulls the mean down." },
          ] },
        { problem: "How many players each team has on the field or court at once:",
          table: [["Sport", "Players per side"], ["Baseball", "9"], ["Basketball", "5"], ["Soccer", "11"], ["American football", "11"], ["Ice hockey", "6"], ["Volleyball", "6"]],
          sub: [
            { q: "Find the mean.", answer: "8 (48 ÷ 6)", calc: "(9+5+11+11+6+6)/6" },
            { q: "Find the median.", answer: "7.5. In order it is 5, 6, 6, 9, 11, 11, and halfway between 6 and 9 is 7.5.", calc: "(6+9)/2" },
            { check: [6,11], q: "What is the mode?", answer: "There are two modes, 6 and 11." },
          ] },
        Object.assign(q("Maya's last five bowling scores were 110, 115, 112, 118 and 40, the night she hurt her wrist. Find the mean and the median. Which one better describes how she usually bowls?",
          "99 (mean). The median is 112. The median describes her usual bowling better, because the one bad night pulls the mean down but doesn't move the middle.", "(110+115+112+118+40)/5"), { check: {"Mean":99,"Median":112,"Which one":"median"} }),
        Object.assign(q("A shoe store is deciding which size to order the most of. Should it look at the mean, the median or the mode of the sizes it sold?",
          "The mode, because the store wants the size people actually buy most often. A mean like 7.6 isn't even a size you can order."), { check: "mode" }),
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write a set of numbers that fits each rule. The last one is yours to make up.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write a set of five whole numbers where the mean, the median and the mode are all the same number.",
          "Answers vary. One that works is 4, 5, 5, 5, 6: the mode and median are 5, and the total is 25, so the mean is 25 ÷ 5 = 5. Numbers that balance evenly around the middle keep the mean on the median."),
        q("Write a set of five whole numbers where the mean is bigger than the median. What kind of number makes that happen?",
          "Answers vary. One is 1, 2, 3, 4, 20: the median is 3 and the mean is 30 ÷ 5 = 6. One very large number pulls the mean up but doesn't move the median."),
        q("Collect six real numbers from your own week, such as minutes spent reading each day. Find the mean, median and mode, and say which one describes your week best.",
          "Answers vary. A good answer puts the six numbers in order, takes the halfway number between the two middle values for the median, divides the total by 6 for the mean, and picks the measure that isn't thrown off by one unusual day."),
      ] },
  ],
}),

sheet({
  slug: "line-plots-homework", lesson: "maths/line-plots",
  includedWith: "maths/line-plots",
  online: true,
  title: "Line Plots: Homework",
  /* REAL DATA: the number of letters in the English names of the seven days of the week:
     Sunday 6, Monday 6, Tuesday 7, Wednesday 9, Thursday 8, Friday 6, Saturday 8 (spelling, checked by hand
     2026-10-11). Everything else is made up for practice. */
  dek: "Find the range, build the number line, count the Xs, and spot the outlier.",
  blurb: "Homework for the Line Plots lesson. Ranges and number lines, plots to read, the usual mistakes, the letters in the days of the week, and an answer key.",
  contains: [
    "Ranges and number lines to figure out",
    "Line plots to read for the mode, a cluster and an outlier",
    "The mistakes people make when they draw a plot",
    "Real data: the letters in the names of the days of the week",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L4",
  signoff: "Sort the data, find the range, draw every number on the line, and put one X over it for every value.",
  howTo: {
    steps: [
      "Put the numbers in order from least to greatest, writing out every repeat.",
      "Find the range: the greatest number minus the least number.",
      "Draw a number line from the least number to the greatest. Count by 1s when the numbers are small, or by 5s or 10s when they're big. Keep every number on the line, even ones nobody picked.",
      "Put one X above a number for every time it shows up in the list. Repeats stack up.",
      "Count the Xs. You should have exactly as many Xs as the list had numbers.",
      "Read it: the tallest stack is the mode, a group of Xs sitting close together is a cluster, and a lone X far from the rest is an outlier.",
    ],
    example: {
      problem: "Eli asked 15 kids how many books they read last month: 4, 2, 3, 2, 5, 3, 2, 4, 3, 12, 3, 2, 4, 3, 1. Make a line plot.",
      work: [
        ["Sort the list.", "1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 5, 12"],
        ["Find the range.", "12 - 1 = 11"],
        ["The numbers are small, so the line counts by 1s from 0 to 12.", ""],
        ["Put one X over each number. Nobody picked 6 through 11, but they stay on the line.", plot([0,1,4,5,3,1,0,0,0,0,0,0,1], 0, 1)],
        ["Count the Xs to check.", "1 + 4 + 5 + 3 + 1 + 1 = 15, and the list had 15 numbers"],
        ["Read it.", "Mode = 3 (the tallest stack). Cluster = 2 to 4. Outlier = 12."],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Range and the Number Line",
      note: "The range is the greatest value minus the least. A number line has to reach both ends.",
      key: "the answers.",
      items: [
        q("Find the range: 14, 3, 9, 21, 8", "18", "21-3"),
        q("Find the range: 40, 75, 55, 90, 60", "50", "90-40"),
        Object.assign(q("Data: 12, 7, 15, 9, 10. A number line has to reach the least and the greatest value. What are they?", "Least 7, greatest 15."), { check: {"Least":7,"Greatest":15} }),
        q("A number line runs from 20 to 60 and counts by 5. How many marks does it have?", "9 (20, 25, 30, 35, 40, 45, 50, 55, 60)", "(60-20)/5+1"),
        q("A number line runs from 0 to 100 and counts by 10. How many marks does it have?", "11", "(100-0)/10+1"),
      ] },
    { kind: "solve", heading: "Reading a Plot",
      note: "Each row of the table tells you how many Xs are over a number.",
      key: "the answers.",
      items: [
        { problem: "A line plot has these stacks of Xs:",
          table: [["Number", "0", "1", "2", "3", "4", "5", "6"], ["Xs", "1", "3", "5", "2", "0", "0", "1"]],
          sub: [
            { q: "How many values are in the data set?", answer: "12", calc: "1+3+5+2+1" },
            { check: 2, q: "What is the mode?", answer: "2, the tallest stack." },
            { check: 6, q: "Which value is the outlier?", answer: "6, far from the rest." },
            { check: {"From":1,"To":3}, q: "The cluster runs from which number to which number?", answer: "From 1 to 3." },
            { q: "How many values are greater than 2?", answer: "3 (two 3s and one 6)", calc: "2+1" },
          ] },
      ] },
    { kind: "solve", heading: "Spot the Mistake",
      note: "Each problem has a mistake or a trap in it.",
      key: "the answers.",
      items: [
        Object.assign(q("The data is 8, 8, 8, 11. A student draws one X over the 8. How many Xs should be over the 8?", "3. Every value gets its own X."), { check: 3 }),
        Object.assign(q("Find the outlier: 31, 29, 33, 30, 2, 32", "2. It is far below the others."), { check: 2 }),
        Object.assign(q("Eli's friend says a line plot has to start at zero. Is that right? Type yes or no.", "No. Unlike a line graph, a line plot only needs to reach the least and the greatest value."), { check: "no" }),
        q("A student leaves 4 and 5 off a number line because nobody picked them, and the data runs from 3 to 8. What is wrong with that?",
          "Answers vary. Every number from the least to the greatest stays on the line, even the empty ones, or the plot gives a false picture of how far apart the values are."),
      ] },
    { kind: "solve", heading: "Real Numbers: The Days of the Week",
      note: "Count the letters in the English name of each day. The table is real.",
      key: "the answers.",
      items: [
        { problem: "Letters in each day's name:",
          table: [["Day", "Letters"], ["Sunday", "6"], ["Monday", "6"], ["Tuesday", "7"], ["Wednesday", "9"], ["Thursday", "8"], ["Friday", "6"], ["Saturday", "8"]],
          sub: [
            { q: "What is the range?", answer: "3", calc: "9-6" },
            { check: 6, q: "Which letter count shows up most often?", answer: "6, which appears three times." },
            { q: "How many Xs go over the 8?", answer: "2 (Thursday and Saturday)", calc: "1+1" },
            { check: 9, q: "Which value stands alone, farthest from the rest?", answer: "9, Wednesday." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write a set of eight numbers that has one cluster and one outlier. Say where each one is.",
          "Answers vary. One that works is 5, 6, 6, 7, 7, 7, 8, 30: the cluster runs from 5 to 8 and 30 is the outlier."),
        q("How is a line plot like a bar graph, and how is it different?",
          "Answers vary. Both show how many times each value shows up with a stack, but a line plot stacks Xs over a number line, so it shows the exact values, while a bar graph usually shows categories with bars."),
      ] },
  ],
}),

sheet({
  slug: "stem-and-leaf-plots-homework", lesson: "maths/stem-and-leaf-plots",
  includedWith: "maths/stem-and-leaf-plots",
  online: true,
  title: "Stem-and-Leaf Plots: Homework",
  /* REAL DATA: atomic numbers of the noble gases (helium 2, neon 10, argon 18, krypton 36, xenon 54, radon 86)
     and the halogens (fluorine 9, chlorine 17, bromine 35, iodine 53, astatine 85), from the periodic table,
     checked 2026-10-11. Everything else is made up for practice. */
  dek: "Split each number into a stem and a leaf, keep the empty stems, and read the plot.",
  blurb: "Homework for the Stem-and-Leaf Plots lesson. Stems and leaves, plots to read, common mistakes, the atomic numbers of eleven real elements, and an answer key.",
  contains: [
    "Splitting numbers into stems and leaves",
    "Plots to read for the mode, the median and the spread",
    "The mistakes people make when they build one",
    "Real data: the atomic numbers of the noble gases and the halogens",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L6",
  signoff: "The tens digit is the stem, the ones digit is the leaf, and every empty stem stays on the plot.",
  howTo: {
    steps: [
      "Split each number into a stem, which is the tens digit, and a leaf, which is the ones digit. The number 34 has stem 3 and leaf 4. A single-digit number like 8 has a stem of 0.",
      "Find the least and the greatest number. They tell you which stems you need. Write the stems in a column from least to greatest, with a line to their right.",
      "Go down the list and write each number's leaf next to its stem. Every repeat gets its own leaf.",
      "Rewrite each row with its leaves in order, least to greatest.",
      "Add a key, like 4 | 1 means 41, so a reader knows how to read it.",
      "Count the leaves. There should be one for every number on the list. Keep a stem even when it has no leaves, because the gap tells a story.",
    ],
    example: {
      problem: "Sixteen kids jumped rope. Their jump counts were 34, 47, 52, 38, 45, 41, 52, 29, 38, 44, 61, 38, 47, 33, 52 and 46. Make a stem-and-leaf plot.",
      work: [
        ["Find the least and greatest. They decide the stems.", "Least = 29, greatest = 61, so the stems are 2, 3, 4, 5 and 6"],
        ["Go down the list and drop each leaf onto its stem, in the order the numbers appear.", "2 | 9\n3 | 4 8 8 8 3\n4 | 7 5 1 4 7 6\n5 | 2 2 2\n6 | 1"],
        ["Rewrite each row with the leaves in order.", "2 | 9\n3 | 3 4 8 8 8\n4 | 1 4 5 6 7 7\n5 | 2 2 2\n6 | 1"],
        ["Add a key.", "Key: 4 | 1 means 41"],
        ["Count the leaves to check.", "1 + 5 + 6 + 3 + 1 = 16 leaves, and there were 16 scores"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Stems and Leaves",
      note: "The tens digit is the stem and the ones digit is the leaf. A single-digit number has a stem of 0.",
      key: "the answers.",
      items: [
        Object.assign(q("What is the leaf of 58?", "8"), { check: 8 }),
        Object.assign(q("What is the stem of 7?", "0. A number with no tens digit has a stem of 0."), { check: 0 }),
        Object.assign(q("A key says 3 | 6 means 36. What number is 5 | 2?", "52"), { check: 52 }),
        Object.assign(q("List the stems you need for 14, 39, 22, 45 and 31.", "1, 2, 3, 4"), { check: [1,2,3,4] }),
        q("The stems for a data set run from 2 to 9. How many stems are there?", "8", "9-2+1"),
      ] },
    { kind: "solve", heading: "Reading a Plot",
      note: "Use the plot to answer. The key is 6 | 4 means 64.",
      key: "the answers.",
      items: [
        { problem: "A plot of quiz times, in seconds:",
          table: [["Stem", "Leaves"], ["4", "2 5 5 9"], ["5", "0 1 3 3 3 8"], ["6", "4 7"], ["7", ""], ["8", "6"]],
          sub: [
            { q: "How many values are in the data set?", answer: "13", calc: "4+6+2+0+1" },
            { check: 53, q: "Which value is the mode?", answer: "53, which appears three times." },
            { check: 86, q: "Which value is the outlier?", answer: "86." },
            { q: "What is the range?", answer: "44", calc: "86-42" },
            { q: "What is the median? (There are 13 values, so count to the 7th.)", answer: "53", calc: "53" },
          ] },
      ] },
    { kind: "solve", heading: "Spot the Mistake",
      note: "Each problem has a mistake in it.",
      key: "the answers.",
      items: [
        Object.assign(q("A student builds the 20s row for 23, 27, 23 and 29 as 2 | 3 7 9. How many leaves should it have?", "4. The repeated 23 needs its own leaf."), { check: 4 }),
        Object.assign(q("The data is 5, 14, 17, 41 and 44. A student writes stems 0, 1 and 4 only. Which stems did he leave off?", "2 and 3. Empty stems stay on the plot."), { check: [2,3] }),
        q("A student leaves the key off a plot. What could go wrong?",
          "Answers vary. The reader can't tell whether 3 | 8 means 38, 3.8 or 308."),
        q("A student leaves the leaves in the order they came from the list. Is the plot still correct? What should he do?",
          "Answers vary. The leaves should be rewritten in order from least to greatest, or reading the median and the mode gets much harder."),
      ] },
    { kind: "solve", heading: "Real Numbers: The Elements",
      note: "The noble gases and the halogens are two families on the periodic table. These are their atomic numbers, and they are real.",
      key: "the answers.",
      items: [
        { problem: "Atomic numbers: 2, 9, 10, 17, 18, 35, 36, 53, 54, 85, 86. The plot has stems from 0 to 8, and the key is 5 | 3 means 53.",
          table: [["Stem", "Leaves"], ["0", "2 9"], ["1", "0 7 8"], ["2", ""], ["3", "5 6"], ["4", ""], ["5", "3 4"], ["6", ""], ["7", ""], ["8", "5 6"]],
          sub: [
            { q: "How many stems are on the plot?", answer: "9", calc: "8-0+1" },
            { q: "How many of those stems are empty?", answer: "4 (the 20s, 40s, 60s and 70s)", calc: "9-5" },
            { check: 3, q: "How many leaves are on the 1 stem?", answer: "3." },
            { q: "How many elements are on the plot?", answer: "11", calc: "2+3+0+2+0+2+0+0+2" },
            { check: 35, q: "What is the median atomic number?", answer: "35, the 6th of the 11 values." },
            { check: "none", q: "What is the mode?", answer: "No mode. Every value appears once." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write ten two-digit numbers whose plot has an empty stem in the middle. Say which stem is empty.",
          "Answers vary. One that works is 12, 15, 18, 21, 24, 52, 55, 58, 59, 63: the 3 and 4 stems are empty."),
        q("When is a stem-and-leaf plot a better choice than a line plot?",
          "Answers vary. A stem-and-leaf plot is better for many different two-digit values, since a line plot would need a long number line with mostly one X at each spot, and the stems group the numbers while keeping every value."),
      ] },
  ],
}),

sheet({
  slug: "making-predictions-homework", lesson: "maths/making-predictions",
  includedWith: "maths/making-predictions",
  online: true,
  title: "Making Predictions: Homework",
  /* REAL DATA: United States presidential elections are held every four years, in the years divisible by 4
     (2008, 2012, 2016, 2020, 2024), checked 2026-10-11. Everything else is made up for practice. */
  dek: "Find the change per step, extend the trend, and check whether the prediction can really happen.",
  blurb: "Homework for the Making Predictions lesson. Changes per step, predictions from tables, trends that can't keep going, real election years, and an answer key.",
  contains: [
    "Finding the change per step, with falling numbers too",
    "Predictions from tables and from a poll",
    "Trends that can't keep going",
    "Real data: United States election years",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L7",
  signoff: "Find the change per step, add it once for every step you go past the data, and ask whether it can really happen.",
  howTo: {
    steps: [
      "Describe the trend first. Are the numbers going up, going down or staying level?",
      "Find the change per step: the last value minus the first value, divided by the number of steps between them. Steps are the gaps, so five values only have 4 steps.",
      "Keep adding that change, one step at a time, until you reach the step you want. A negative change means the numbers go down.",
      "Say \"about\" when you give your prediction. It's a good guess, not a fact.",
      "Check that the answer makes sense. A trend followed far past the data can give nonsense, like a negative time.",
    ],
    example: {
      problem: "Eli ran the mile in 12, 11.5, 11, 10.5 and 10 minutes in weeks 1 to 5. Predict his time in week 8.",
      work: [
        ["Describe the trend.", "The times are going down"],
        ["Find the change per step. Weeks 1 to 5 have 4 steps, not 5.", "(10 - 12) ÷ 4 = -0.5 minutes per week"],
        ["Keep adding the change, one week at a time.", "Week 6: 10 - 0.5 = 9.5\nWeek 7: 9.5 - 0.5 = 9\nWeek 8: 9 - 0.5 = 8.5"],
        ["Check with a jump. Week 8 is 3 steps past week 5.", "10 + 3 x (-0.5) = 8.5"],
        ["Say it with \"about\".", "Eli will run about 8.5 minutes in week 8"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Change per Step",
      note: "Last value minus first value, divided by the number of steps between them. A falling pattern has a negative change.",
      key: "the change per step.",
      items: [
        q("5, 9, 13, 17", "4", "(17-5)/3"),
        q("40, 34, 28, 22", "-6", "(22-40)/3"),
        q("2.5, 3, 3.5, 4", "0.5", "(4-2.5)/3"),
        q("100, 85, 70, 55, 40", "-15", "(40-100)/4"),
      ] },
    { kind: "solve", heading: "Predict It",
      note: "Find the change per step, then keep adding it. Write about before your answer if you like.",
      key: "the predictions.",
      items: [
        q("A tree is 30 cm tall in week 1 and grows 4 cm every week. Predict its height in week 6.", "50 cm", "30+5*4"),
        q("Savings were $12, $20, $28 and $36 in months 1 to 4. Predict month 8.", "$68", "36+4*8"),
        q("A tank holds 90 gallons at 1 P.M., 75 at 2 P.M. and 60 at 3 P.M. Predict the gallons at 5 P.M.", "30", "60-2*15"),
        q("Mia's weekly quiz scores were 70, 74, 78 and 82. Predict week 7.", "94", "82+3*4"),
        q("In a poll of 50 students, 30 chose dogs. Predict how many of 200 students would choose dogs.", "120", "30/50*200"),
      ] },
    { kind: "solve", heading: "Can the Trend Keep Going?",
      note: "Use the same tank and the same quiz scores as above.",
      key: "the answers.",
      items: [
        q("The tank loses 15 gallons an hour from 90 gallons at 1 P.M. How many hours after 1 P.M. is it empty?", "6 hours", "90/15"),
        q("Mia's scores go up 4 each week, starting at 70 in week 1. What does the trend predict for week 20?", "146", "70+19*4"),
        Object.assign(q("The quiz is out of 100 points. Can Mia really score what the trend predicts for week 20? Type yes or no.", "No. The trend can't go past 100."), { check: "no" }),
        q("Name one thing that could make Mia's real week 7 score different from the prediction.",
          "Answers vary. She could be sick, get a harder quiz, study more, or just have a bad day. A prediction only uses the pattern in the numbers."),
      ] },
    { kind: "solve", heading: "Real Numbers: Election Years",
      note: "United States presidential elections come every four years, and these years are real.",
      key: "the answers.",
      items: [
        { problem: "Presidential election years: 2008, 2012, 2016, 2020, 2024.",
          sub: [
            { q: "What is the change per step?", answer: "4", calc: "(2024-2008)/4" },
            { q: "Predict the next election year after 2024.", answer: "2028", calc: "2024+4" },
            { q: "Predict the election year that is 4 steps past 2024.", answer: "2040", calc: "2024+4*4" },
            { q: "How many more elections will there be between 2024 and 2056, counting 2056 but not 2024?", answer: "8", calc: "(2056-2024)/4" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("A child is 100 cm tall at age 4 and 110 cm at age 6. A student predicts a height of 250 cm at age 30. Is the prediction reasonable? Why or why not?",
          "Answers vary. No. Growth slows down and stops, so a trend from two years can't be stretched to age 30. A good answer says the trend only holds close to the data."),
        q("Name a time when a store, a school or a team would want to make a prediction from a graph.",
          "Answers vary. A good one, such as how many pizzas to make or how many seats to set out, names what the graph shows and what the prediction is used for."),
      ] },
  ],
}),

sheet({
  slug: "misleading-statistics-homework", lesson: "maths/misleading-statistics",
  includedWith: "maths/misleading-statistics",
  online: true,
  title: "Misleading Statistics: Homework",
  /* REAL DATA: the values of the six United States coins in everyday and collector use in cents (penny 1,
     nickel 5, dime 10, quarter 25, half dollar 50, dollar coin 100), and the number of sides of eight named
     polygons (triangle 3, quadrilateral 4, pentagon 5, hexagon 6, heptagon 7, octagon 8, decagon 10,
     icosagon 20), checked 2026-10-11. Everything else is made up for practice. */
  dek: "Check the scale, look for the outlier, and ask who was counted.",
  blurb: "Homework for the Misleading Statistics lesson. Axes that start in the wrong place, means pulled by outliers, polls that skip people, real coin and polygon data, and an answer key.",
  contains: [
    "Bar graphs whose axes start in the wrong place",
    "Means pulled away from the middle by one outlier",
    "Polls that leave people out",
    "Real data: United States coins and polygons",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L8",
  signoff: "Where does the scale start? Is there an outlier? Who was counted?",
  howTo: {
    steps: [
      "A graph or number can be made of true facts and still send you the wrong way. Ask three questions each time.",
      "Where does the scale start? If a bar graph doesn't start at 0, a small difference looks huge. Compare the real numbers, not just the bar heights.",
      "Is there an outlier, a value far from all the others? One outlier drags the mean, so find the median too.",
      "For the mean, add all the values and divide by how many. For the median, put them in order and take the middle one, or halfway between the two middle ones.",
      "Who was counted? A fair poll asks a mix of people. Ask how many were asked, how they were picked and who was left out.",
    ],
    example: {
      problem: "A bakery sign says the average pay is $49,000. The eight pay amounts, in thousands of dollars, are 24, 26, 28, 28, 30, 32, 34 and 190.",
      work: [
        ["Mean: add all eight and divide by 8.", "24 + 26 + 28 + 28 + 30 + 32 + 34 + 190 = 392\n392 ÷ 8 = 49, so $49,000"],
        ["Spot the outlier. The owner's 190 is far from all the others, and 7 of the 8 people earn less than the mean.", ""],
        ["Median: the halfway point between the two middle values.", "(28 + 30) ÷ 2 = 29, so $29,000"],
        ["The median describes a typical worker much better. The sign's number is true, but it misleads.", ""],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Where Does the Scale Start?",
      note: "A bar rises above the starting line of the axis. Compare how tall the bars look with how different the numbers really are.",
      key: "the answers.",
      items: [
        q("An axis starts at 90, and two bars show 92 and 98. How tall does each bar rise above the start? Find how many times taller the second looks than the first.", "4", "(98-90)/(92-90)"),
        q("An axis starts at 40, and bars show 45 and 55. How many times taller does the second bar look?", "3", "(55-40)/(45-40)"),
        q("The same two bars, 92 and 98, are drawn from zero. How many times as large is the second as the first? Round to the nearest hundredth.", "1.07", "r(98/92,2)"),
        q("Where should a bar graph's scale start to be fair?",
          "At zero. Your eye compares the sizes of the bars, so a scale that starts higher stretches small differences."),
      ] },
    { kind: "solve", heading: "Means and Outliers",
      note: "Find the mean and the median. The mean is pulled toward an outlier, and the median isn't.",
      key: "the answers.",
      items: [
        q("Find the mean: 12, 14, 15, 13, 96", "30", "(12+14+15+13+96)/5"),
        Object.assign(q("Find the median: 12, 14, 15, 13, 96", "14. In order: 12, 13, 14, 15, 96."), { check: 14 }),
        Object.assign(q("Pay in thousands: 31, 33, 35, 35, 36, 220. Find the mean and the median.", "65 (mean). The median is 35.", "(31+33+35+35+36+220)/6"), { check: {"Mean":65,"Median":35} }),
        Object.assign(q("For the pay above, which number is the fairer picture of a typical worker, the mean or the median?", "The median, because the 220 pulls the mean up."), { check: "median" }),
        q("Take the 220 out. What is the mean of the other five pay amounts?", "34", "(31+33+35+35+36)/5"),
      ] },
    { kind: "solve", heading: "Who Was Counted?",
      note: "Type yes or no, then explain in your head why.",
      key: "the answers.",
      items: [
        Object.assign(q("A shoe store asks only the people leaving its own store whether they like shoes. Is the answer a fair picture of the whole town? Type yes or no.", "No. They had all just shopped for shoes."), { check: "no" }),
        Object.assign(q("Eight kids at a chess club all say chess is their favorite game. Does that show that most kids love chess? Type yes or no.", "No. The kids at a chess club are not a mix of all kids."), { check: "no" }),
        q("A poll says 8 out of 10 people like a movie. What three things would you want to know before you believe it?",
          "Answers vary. Good answers ask who was asked, how many people were asked, and how they were picked."),
      ] },
    { kind: "solve", heading: "Real Numbers: Coins and Polygons",
      note: "The coin values and the sides of the polygons are real.",
      key: "the answers.",
      items: [
        { problem: "The values of six United States coins, in cents: penny 1, nickel 5, dime 10, quarter 25, half dollar 50, dollar coin 100.",
          sub: [
            { q: "Find the mean value. Round to the nearest hundredth.", answer: "31.83", calc: "r((1+5+10+25+50+100)/6,2)" },
            { q: "Find the median value.", answer: "17.5", calc: "(10+25)/2" },
            { check: 4, q: "How many of the six coins are worth less than the mean?", answer: "4 (the penny, nickel, dime and quarter)." },
            { check: "median", q: "Which fits a typical coin better, the mean or the median?", answer: "The median, because the dollar coin pulls the mean up." },
          ] },
        { problem: "The number of sides of eight polygons: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, heptagon 7, octagon 8, decagon 10, icosagon 20.",
          sub: [
            { q: "Find the mean. Round to the nearest hundredth.", answer: "7.88", calc: "r((3+4+5+6+7+8+10+20)/8,2)" },
            { q: "Find the median.", answer: "6.5", calc: "(6+7)/2" },
            { check: 20, q: "Which value is the outlier?", answer: "20, the icosagon." },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write five numbers whose mean is much bigger than their median. Say which number does it.",
          "Answers vary. One that works is 3, 4, 5, 6, 82: the median is 5, the mean is 100 ÷ 5 = 20, and the 82 does it."),
        q("Find a graph or an ad and say how it could mislead. Which of the three questions catches it?",
          "Answers vary. A good answer names the trick, such as a scale that starts above zero, one huge value in an average, or a poll of only some people."),
      ] },
  ],
}),

sheet({
  slug: "unit-3-review-homework", lesson: "maths/unit-3-review",
  includedWith: "maths/unit-3-review",
  online: true,
  title: "Unit 3 Review: Homework",
  /* REAL DATA: days in each month of a year that is not a leap year (calendar fact, checked 2026-10-11):
     January 31, February 28, March 31, April 30, May 31, June 30, July 31, August 31, September 30,
     October 31, November 30, December 31. Every other number is made up for practice. */
  dek: "Two problems from every skill in the unit, tagged by lesson, and one real table that uses several of them at once.",
  blurb: "Homework for the Unit 3 Review. Problems from each lesson, each tagged so you know which lesson to reopen, a real calendar table, a puzzle, and an answer key.",
  contains: [
    "Problems from each lesson, U3-L1 to U3-L8, tagged",
    "The real number of days in every month",
    "A puzzle that mixes the mean, the median and an outlier",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U3-L9",
  signoff: "Each problem is tagged with its lesson. A miss tells you which lesson to reopen.",
  howTo: {
    steps: [
      "Set up: the range is the greatest value minus the least. Pick a scale that holds both ends and an interval that gives a handful of marks.",
      "Line plot: use it for small numbers that repeat. Put one X over each value and keep the empty numbers on the line.",
      "Stem-and-leaf plot: use it for two-digit numbers. The tens digit is the stem and the ones digit is the leaf. Add a key and count the leaves.",
      "Describe: the mean is the total divided by how many. The median is the middle once the numbers are in order. The mode is the value that shows up most.",
      "Predict: the change per step is the last value minus the first, divided by the number of steps, not points. Add it again and again, then ask if the trend can really go on.",
      "Check: where does the scale start, is there an outlier, and who was counted? One outlier drags the mean, so look at the median.",
    ],
    example: {
      problem: "The Hawks scored 42, 35, 51, 28, 44, 35, 60, 38 and 35 points in nine games. Find the mean, median and mode.",
      work: [
        ["Put the scores in order.", "28, 35, 35, 35, 38, 42, 44, 51, 60"],
        ["Mode: the score that shows up most.", "Mode = 35"],
        ["Median: with nine scores, the middle one is the fifth.", "Median = 38"],
        ["Mean: add all the scores and divide by 9 games.", "368 ÷ 9 = about 40.9"],
        ["Check that the mean is between the lowest and the highest.", "28 < 40.9 < 60"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Lessons 1 to 4",
      note: "Each problem says which lesson it came from. Write the answer.",
      key: "the answers.",
      items: [
        q("(U3-L3) Find the range: 63, 18, 45, 90, 27", "72", "90-18"),
        q("(U3-L3) A scale runs from 0 to 200 and counts by 25. How many marks does it have?", "9", "(200-0)/25+1"),
        Object.assign(q("(U3-L4) In the data 14, 15, 15, 16, 15, 14, 52, which value is the outlier?", "52."), { check: 52 }),
        Object.assign(q("(U3-L4) A line plot has 3 Xs over 6, 5 Xs over 7 and 2 Xs over 8. How many values are in the data?", "10", "3+5+2"), { check: 10 }),
        q("(U3-L3) A graph's data runs from 120 to 480. What is the range?", "360", "480-120"),
      ] },
    { kind: "solve", heading: "Lessons 5 and 6",
      note: "The mean, the median, the mode, and stem-and-leaf plots.",
      key: "the answers.",
      items: [
        q("(U3-L5) Find the mean: 9, 14, 11, 6, 15", "11", "(9+14+11+6+15)/5"),
        q("(U3-L5) Find the median: 22, 18, 30, 26, 25, 21", "23.5", "(22+25)/2"),
        Object.assign(q("(U3-L5) Find the mode: 8, 3, 8, 5, 3, 8, 1", "8."), { check: 8 }),
        Object.assign(q("(U3-L6) A stem-and-leaf plot has the row 5 | 0 2 2 7. How many values are on that row?", "4."), { check: 4 }),
        Object.assign(q("(U3-L6) The key says 3 | 9 means 39. What number is 6 | 4?", "64."), { check: 64 }),
      ] },
    { kind: "solve", heading: "Lessons 7 and 8",
      note: "Predictions, and numbers that might be misleading.",
      key: "the answers.",
      items: [
        q("(U3-L7) A puppy weighs 6, 9, 12 and 15 pounds in weeks 1 to 4. Predict week 8.", "27", "15+4*3"),
        q("(U3-L7) A puppy gains 3 pounds a week. In what week would it weigh 60 pounds if it weighed 6 in week 1?", "19", "(60-6)/3+1"),
        Object.assign(q("(U3-L7) Can that puppy really keep gaining 3 pounds a week for its whole life? Type yes or no.", "No."), { check: "no" }),
        q("(U3-L8) Pay in thousands: 25, 27, 27, 29, 31, 240. Find the mean.", "63.17 (379 ÷ 6)", "r((25+27+27+29+31+240)/6,2)"),
        Object.assign(q("(U3-L8) For the pay above, which describes a typical worker better, the mean or the median?", "The median, because the 240 pulls the mean up."), { check: "median" }),
      ] },
    { kind: "solve", heading: "The Calendar",
      note: "Real numbers: the days in each month of a year that is not a leap year. Each question says which lesson it uses.",
      key: "the answers.",
      items: [
        { problem: "Days in each month: January 31, February 28, March 31, April 30, May 31, June 30, July 31, August 31, September 30, October 31, November 30, December 31.",
          sub: [
            { q: "(U3-L3) What is the range?", answer: "3", calc: "31-28" },
            { q: "(U3-L4) On a line plot of these twelve values, how many Xs go over 30?", answer: "4", calc: "1+1+1+1" },
            { check: 28, q: "(U3-L4) Which value is the outlier on that line plot?", answer: "28, February." },
            { q: "(U3-L5) What is the mean number of days? Round to the nearest hundredth.", answer: "30.42", calc: "r(365/12,2)" },
            { q: "(U3-L5) What is the median?", answer: "31", calc: "(31+31)/2" },
            { check: 31, q: "(U3-L5) What is the mode?", answer: "31, which appears seven times." },
            { q: "(U3-L6) On a stem-and-leaf plot with the key 3 | 1 means 31, how many leaves are on the 3 stem?", answer: "11", calc: "12-1" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two, and say which lesson helped.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("A data set has a mean of 50 and a median of 20. What does that tell you about the data, and which lesson is it from?",
          "Answers vary. The mean is much bigger than the median, so at least one very large value is pulling it up, an outlier. This is from U3-L8 and U3-L5."),
        q("A bar graph shows two bars that look very different, and the numbers beside them are 97 and 99. What did the person who drew it do?",
          "Answers vary. The scale probably starts near 96 or 97 instead of zero, so a gap of 2 looks huge. This is from U3-L8."),
      ] },
  ],
}),

sheet({
  slug: "divisibility-patterns-homework", lesson: "maths/divisibility-patterns",
  includedWith: "maths/divisibility-patterns",
  online: true,
  title: "Divisibility Patterns: Homework",
  /* REAL DATA: feet in a mile 5,280; days in a common year 365; degrees in a circle 360; yards in a mile 1,760;
     minutes in a day 1,440 (checked 2026-10-11). Everything else is made up for practice. */
  dek: "Seven quick tests for which numbers divide evenly, without dividing.",
  blurb: "Homework for the Divisibility Patterns lesson. The ones-digit rules, the digit-sum rules, the last-two-digits rule, all seven at once, the traps, real measurement numbers, and an answer key.",
  contains: [
    "The rules for 2, 5 and 10 from the last digit",
    "The rules for 3 and 9 from the digit sum, and the rule for 4",
    "All seven tests on one number at once",
    "Real numbers: feet in a mile, days in a year, degrees in a circle",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U4-L1",
  signoff: "Ones digit for 2, 5 and 10. Digit sum for 3 and 9. Last two digits for 4. Both 2 and 3 for 6.",
  howTo: {
    steps: [
      "A number is divisible by another when it divides with nothing left over. The one you divide by is a factor.",
      "For 2, the ones digit is even (0, 2, 4, 6 or 8). For 5, the ones digit is 0 or 5. For 10, the ones digit is 0.",
      "For 3 and 9, add up all the digits. If that sum divides by 3, the number does too. If the sum divides by 9, the number does too.",
      "For 4, look at the last two digits. If that two-digit number divides by 4, the whole number does.",
      "For 6, the number has to pass both the rule for 2 and the rule for 3.",
      "There's no quick rule here for 7 or 8. Just divide and look for a remainder of zero.",
    ],
    example: {
      problem: "Test 1,764 for 2, 3, 4, 5, 6, 9 and 10.",
      work: [
        ["Look at the ones digit, 4. It's even, so it passes for 2. It isn't 0 or 5, so it fails for 5 and 10.", "2: yes   5: no   10: no"],
        ["Add all the digits and test the sum for 3 and 9.", "1 + 7 + 6 + 4 = 18\n3: yes   9: yes"],
        ["Take the last two digits, 64, and test them for 4.", "64 ÷ 4 = 16, so 4: yes"],
        ["For 6, the number needs both 2 and 3, and it passed both.", "6: yes"],
        ["Collect the ones that passed.", "1,764 is divisible by 2, 3, 4, 6 and 9"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Digit Sums and Last Digits",
      note: "Find the number each rule asks for, then answer.",
      key: "the answers.",
      items: [
        q("What is the digit sum of 6,284?", "20", "6+2+8+4"),
        q("What is the digit sum of 9,153?", "18", "9+1+5+3"),
        q("The last two digits of 3,872 make the number 72. What is 72 ÷ 4?", "18", "72/4"),
        Object.assign(q("Is 8,310 divisible by 10? Type yes or no.", "Yes. The ones digit is 0."), { check: "yes" }),
        Object.assign(q("Is 6,017 divisible by 2? Type yes or no.", "No. The ones digit 7 is odd."), { check: "no" }),
      ] },
    { kind: "solve", heading: "Which Ones Work?",
      note: "Test each number against 2, 3, 4, 5, 6, 9 and 10. List the divisors that work, with commas between.",
      key: "the divisors that work.",
      items: [
        Object.assign(q("2,520", "2, 3, 4, 5, 6, 9, 10. The ones digit is 0, the digit sum is 9, and 20 ÷ 4 = 5."), { check: [2,3,4,5,6,9,10] }),
        Object.assign(q("4,716", "2, 3, 4, 6, 9. The digit sum is 18 and 16 ÷ 4 = 4, but it doesn't end in 0 or 5."), { check: [2,3,4,6,9] }),
        Object.assign(q("1,085", "5. It ends in 5, but it is odd and the digit sum is 14."), { check: [5] }),
        Object.assign(q("6,102", "2, 3, 6, 9. The digit sum is 9, but 02 is not divisible by 4."), { check: [2,3,6,9] }),
        Object.assign(q("7,313", "None. It's odd, the digit sum is 14, and it doesn't end in 0 or 5."), { check: "none" }),
      ] },
    { kind: "solve", heading: "Spot the Mistake",
      note: "Each problem has a mistake or a trap in it.",
      key: "the answers.",
      items: [
        Object.assign(q("A student says 5,126 is divisible by 4 because 6 is even. The last two digits are 26. Is 26 divisible by 4? Type yes or no.", "No. 26 ÷ 4 = 6 remainder 2, so 5,126 is not divisible by 4."), { check: "no" }),
        Object.assign(q("A student says 4,015 is divisible by 3 because it ends in 5. What is the real digit sum, and is it divisible by 3?", "10. No. The ones digit has nothing to do with the rule for 3.", "4+0+1+5"), { check: {"Digit sum":10,"Divisible by 3":"no"} }),
        Object.assign(q("A student says 4,130 is divisible by 6 because it's even. Is it? Type yes or no.", "No. The digit sum is 8, so it fails the rule for 3, and 6 needs both 2 and 3."), { check: "no" }),
        q("Write a number that is divisible by 3 but not by 9, and show how you know.",
          "Answers vary. One that works is 2,001: the digit sum is 3, which divides by 3 and not by 9."),
      ] },
    { kind: "solve", heading: "Real Numbers: Measuring",
      note: "These numbers are real. Test each against 2, 3, 4, 5, 6, 9 and 10.",
      key: "the divisors that work.",
      items: [
        { problem: "Real measurements:",
          table: [["What", "Number"], ["Feet in a mile", "5,280"], ["Days in a common year", "365"], ["Degrees in a circle", "360"], ["Yards in a mile", "1,760"], ["Minutes in a day", "1,440"]],
          sub: [
            { check: [2,3,4,5,6,10], q: "Which of 2, 3, 4, 5, 6, 9 and 10 divide the feet in a mile?", answer: "2, 3, 4, 5, 6, 10. The digit sum is 15, so it fails for 9." },
            { check: [5], q: "Which divide the days in a common year?", answer: "5 only." },
            { check: [2,3,4,5,6,9,10], q: "Which divide the degrees in a circle?", answer: "All of them: 2, 3, 4, 5, 6, 9, 10." },
            { check: [2,4,5,10], q: "Which divide the yards in a mile?", answer: "2, 4, 5, 10. The digit sum is 14, so it fails for 3, 6 and 9." },
            { q: "How many of the seven divisors divide the minutes in a day?", answer: "7", calc: "7" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Write a four-digit number that is divisible by 2, 3, 4, 5, 6, 9 and 10 all at once. How did you build it?",
          "Answers vary. Make it end in 00 so it passes 2, 4, 5 and 10, then make the digits add to 9 so it passes 3, 6 and 9, such as 3,600 or 4,500."),
        q("Is every multiple of 9 also a multiple of 3? Is every multiple of 3 also a multiple of 9? Explain.",
          "Answers vary. Yes to the first, since 9 is 3 times 3. No to the second, since 6 is a multiple of 3 and not of 9."),
      ] },
  ],
}),

sheet({
  slug: "prime-factorization-homework", lesson: "maths/prime-factorization",
  includedWith: "maths/prime-factorization",
  online: true,
  title: "Prime Factorization: Homework",
  /* REAL DATA: the numbers of days in a week 7, hours in a day 24, minutes in an hour 60, seconds in a minute 60,
     months in a year 12, and the inches in a foot 12 and feet in a yard 3 (checked 2026-10-11). Each is factored
     below. Everything else is made up for practice. */
  dek: "Prime or composite, factor trees, dividing by the least prime, and exponents.",
  blurb: "Homework for the Prime Factorization lesson. Primes and composites, factor trees, dividing by the least prime, the traps, the primes inside everyday measurements, and an answer key.",
  contains: [
    "Prime or composite, with the rule for 3 as a helper",
    "Factor trees and the divide-by-the-least-prime ladder",
    "The mistakes people make with 1 and with unfinished trees",
    "Real numbers: hours, minutes, seconds and months",
    "An answer key",
  ],
  eyebrow: "Math 7 &middot; U4-L2",
  signoff: "Prime means exactly two factors. Break a composite number down until every piece is prime, and use an exponent for repeats.",
  howTo: {
    steps: [
      "A prime number has exactly two factors, 1 and itself. A composite number has more than two. The number 1 is neither.",
      "To test a number, try the divisibility rules for small numbers like 2, 3 and 5 first. Any factor besides 1 and itself makes it composite.",
      "To find the prime factors with a factor tree, split the number into any two factors. Keep splitting every branch that isn't prime, and stop when every branch ends in a prime.",
      "Or divide by the smallest prime that works (2, then 3, then 5 and so on) until the quotient is a prime.",
      "Write the primes you ended with, multiplied together. Use an exponent for repeats, like 2³.",
      "Check by multiplying the primes back together. You should get the number you started with.",
    ],
    example: {
      problem: "Find the prime factors of 168 by dividing.",
      work: [
        ["168 is even, so divide by 2.", "168 ÷ 2 = 84"],
        ["84 is even, so divide by 2 again.", "84 ÷ 2 = 42"],
        ["42 is still even, so divide by 2 once more.", "42 ÷ 2 = 21"],
        ["21 is odd. Its digits add to 3, so divide by 3.", "21 ÷ 3 = 7"],
        ["7 is prime, so stop. The answer is every divisor you used, plus that last 7.", "168 = 2 x 2 x 2 x 3 x 7 = 2³ x 3 x 7"],
        ["Check by multiplying back.", "8 x 3 x 7 = 168"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Prime or Composite?",
      note: "Type prime or composite.",
      key: "prime or composite.",
      items: [
        Object.assign(q("37", "Prime. Nothing but 1 and 37 divides it."), { check: "prime" }),
        Object.assign(q("57", "Composite. The digit sum is 12, so 57 = 3 × 19."), { check: "composite" }),
        Object.assign(q("91", "Composite. 91 = 7 × 13."), { check: "composite" }),
        Object.assign(q("53", "Prime."), { check: "prime" }),
        Object.assign(q("1", "Neither. It has only one factor."), { check: "neither" }),
      ] },
    { kind: "solve", heading: "Factor It",
      note: "Write the prime factors from least to greatest, with commas between. You can use a factor tree or divide by the least prime.",
      key: "the prime factors.",
      items: [
        Object.assign(q("20", "2, 2, 5"), { check: [2,2,5] }),
        Object.assign(q("72", "2, 2, 2, 3, 3"), { check: [2,2,2,3,3] }),
        Object.assign(q("105", "3, 5, 7"), { check: [3,5,7] }),
        Object.assign(q("196", "2, 2, 7, 7"), { check: [2,2,7,7] }),
        Object.assign(q("Multiply your answer to 72 back together. What do you get?", "72", "2*2*2*3*3"), { check: 72 }),
      ] },
    { kind: "solve", heading: "Spot the Mistake",
      note: "Each problem has a mistake in it.",
      key: "the answers.",
      items: [
        Object.assign(q("A student writes 2 × 3 × 6 for the prime factorization of 36. Which number should be split again?", "6. It is not prime."), { check: 6 }),
        Object.assign(q("A student says 1 is the smallest prime. What is the smallest prime?", "2"), { check: 2 }),
        Object.assign(q("A student says 2 is not prime because it is even. Is 2 prime? Type yes or no.", "Yes. 2 has exactly two factors, 1 and 2, and it is the only even prime."), { check: "yes" }),
        q("Two students factor 48. One writes 2 × 24, then 2 × 2 × 12 and keeps going. The other writes 6 × 8 and keeps going. Will they end with the same primes? Explain.",
          "Answers vary. Yes. Every composite number has exactly one prime factorization, ignoring order, so both end with 2 × 2 × 2 × 2 × 3."),
      ] },
    { kind: "solve", heading: "Real Numbers: Time and Measure",
      note: "These numbers are real. Break each one into primes.",
      key: "the prime factors.",
      items: [
        { problem: "Real numbers:",
          table: [["What", "Number"], ["Hours in a day", "24"], ["Minutes in an hour", "60"], ["Seconds in a minute", "60"], ["Months in a year", "12"], ["Days in a week", "7"]],
          sub: [
            { check: [2,2,2,3], q: "Prime factors of the hours in a day.", answer: "2, 2, 2, 3" },
            { check: [2,2,3,5], q: "Prime factors of the minutes in an hour.", answer: "2, 2, 3, 5" },
            { check: "prime", q: "Is the number of days in a week prime or composite?", answer: "Prime." },
            { q: "How many prime factors does 60 have, counting repeats?", answer: "4", calc: "1+1+1+1" },
          ] },
      ] },
    { kind: "solve", heading: "Critical Thinking",
      note: "Write your answer in a sentence or two.",
      key: "one correct answer, and what a good explanation says.",
      items: [
        q("Chairs are set out in equal rows. Explain why 31 chairs can only be set out in one row, and why 32 chairs can be set out in several ways.",
          "Answers vary. 31 is prime, so its only factors are 1 and 31. 32 is composite, so it has more factors, such as 2 and 16 or 4 and 8."),
        q("Write 360 as a product of primes with exponents, and check it by multiplying.",
          "Answers vary. 360 = 2 × 2 × 2 × 3 × 3 × 5, which is 2³ × 3² × 5. Check: 8 × 9 × 5 = 360."),
      ] },
  ],
}),

/* 🆕 PRE-ALGEBRA (ML 2008), Paul's new shape, 2026-11-01: the lesson teaches, this sheet IS
   the work. About 10 problems on ONE page, a worked example in the BOOK's shape (one line per
   move, the reason on the right), room to show the work, key on page 2. Must stand on its own
   (it may be sold). Third build: copies the book's teaching shape, adds nothing.
   Book pp63-66, our numbers, all made up for practice. */
sheet({
  slug: "properties-and-operations-homework", lesson: "maths/properties-and-operations",
  includedWith: "maths/properties-and-operations",
  online: true,
  onePage: true,
  title: "Properties and Operations: Homework",
  dek: "Move the numbers, group the easy ones, and give the reason for each line.",
  blurb: "Homework for Pre-Algebra 2.1. The commutative, associative and identity properties in plain English, a worked example one line at a time, ten problems and an answer key.",
  contains: [
    "What commutative and associative mean, in numbers and in algebra",
    "A worked example with the reason for each line",
    "Evaluate, simplify and name the property",
    "Changing units with a conversion factor",
    "An answer key",
  ],
  eyebrow: "Pre-Algebra &middot; 2.1",
  signoff: "Commute means move, associate means group.",
  howTo: {
    steps: [
      "Commutative property: commute means move. You can add or multiply in any order. 5 + 8 = 8 + 5, and a + b = b + a. 3 × 4 = 4 × 3, and ab = ba.",
      "Associative property: associate means group. You can move the parentheses when adding or multiplying. (2 + 6) + 4 = 2 + (6 + 4), and (a + b) + c = a + (b + c).",
      "Identity property: adding 0 or multiplying by 1 changes nothing. 9 + 0 = 9, and 9 × 1 = 9.",
      "These work for adding and multiplying only. 10 - 4 is not 4 - 10.",
    ],
    example: {
      problem: "Evaluate 16 + 37 + 84. Give the reason for each line.",
      work: [
        ["You'd normally go left to right.", "(16 + 37) + 84      order of operations"],
        ["Swap 16 and 37.", "(37 + 16) + 84      commutative property"],
        ["Group 16 and 84, which make 100.", "37 + (16 + 84)      associative property"],
        ["Add the easy pair.", "37 + 100"],
        ["Add what's left.", "137"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Evaluate",
      note: "Use the properties to make it easy. Write one line per move, with the reason, the way the example does.",
      key: "the answers. A full answer gives the reason for each line.",
      lines: 1,
      items: [
        q("35 + 48 + 65", "148", "35+65+48"),
        q("4 × 13 × 25", "1300", "4*25*13"),
        q("2xy, when x = 50 and y = -9", "-900", "2*50*(-9)"),
        q("25 + 19 + 75", "119", "25+75+19"),
      ] },
    { kind: "solve", heading: "Simplify", cols: 2,
      note: "Group the plain numbers together and work them out. The letter stays.",
      key: "the simplified expressions.",
      items: [
        Object.assign(q("(x + 9) + 6", "x + 15. Group 9 and 6 (associative), then add."), { check: "x + 15" }),
        Object.assign(q("7(4m)", "28m. Group 7 and 4 (associative), then multiply."), { check: "28m" }),
      ] },
    { kind: "solve", heading: "Name the Property", cols: 3,
      note: "Write commutative, associative or identity.",
      key: "the property each one shows.",
      items: [
        Object.assign(q("12 · 1 = 12", "Identity. The 1 changes nothing."), { check: "identity" }),
        Object.assign(q("(3 + p) + 8 = 3 + (p + 8)", "Associative. Only the parentheses moved."), { check: "associative" }),
        Object.assign(q("-6 · 11 = 11 · (-6)", "Commutative. The numbers changed places."), { check: "commutative" }),
      ] },
    { kind: "solve", heading: "Change the Units", cols: 2,
      note: "Multiply by a conversion factor with the unit you want on top. 1 yard = 3 feet, 1 hour = 60 minutes.",
      key: "the answers.",
      items: [
        q("5 yards = ? feet", "15 feet", "5*3"),
        q("210 minutes = ? hours", "3.5 hours", "210/60"),
      ] },
  ],
}),

/* 🆕 WEEKS 10-12 HOMEWORK (2026-11-26). Kolten goes back to public school Jan 5 and his dad
   wants proof the lessons stuck, so every lesson from plan week 10 on gets a sheet. A
   plain-English how-to, one worked example (a sentence, then the math under it), about ten
   problems, one per row, spaced exactly like the Prime Factorization sheet Paul approved (no `space`, no `lines`). NOT onePage (Paul, 2026-11-26: two pages is
   fine; the one-page squeeze left no room to work). Word problems never print the equation.
   Our numbers, all made up for practice. */
sheet({
  slug: "solving-equations-using-multiplication-or-division-homework", lesson: "maths/solving-equations-using-multiplication-or-division",
  includedWith: "maths/solving-equations-using-multiplication-or-division",
  gated: true, price: "$2", buy: true,   /* 💲 $2 on its own, free through its lesson or grade:7 (Paul, 2026-11-30) */
  online: true,
  title: "Solving Equations Using Multiplication or Division: Homework",
  dek: "Undo the multiplying by dividing, undo the dividing by multiplying, and check every answer.",
  blurb: "Homework for Pre-Algebra 2.6. How to undo multiplying and dividing in plain English, a worked example one line at a time, ten problems with flights and an answer key.",
  contains: [
    "What to do when the letter is multiplied, and when it is divided",
    "A worked example with the reason for each line",
    "Dividing, multiplying and signs",
    "Flight problems with distance, rate and time",
    "An answer key",
  ],
  eyebrow: "Pre-Algebra &middot; 2.6",
  signoff: "Multiplying and dividing undo each other, so do the opposite to both sides.",
  howTo: {
    steps: [
      "Your goal is to get the letter alone. Whatever is stuck to the letter, do the opposite to both sides.",
      "If the letter is multiplied, divide both sides by that number. 5x = 30 becomes x = 6, because 30 ÷ 5 = 6.",
      "If the letter is divided, multiply both sides by that number. y/4 = 3 becomes y = 12, because 4 × 3 = 12.",
      "Watch the signs. Two negatives make a positive: -20 ÷ -4 = 5. One negative makes a negative: 20 ÷ -4 = -5.",
      "Never divide by 0. Then check: put your answer back in the first equation and see if both sides match.",
    ],
    example: {
      problem: "Solve -6x = 42 and check it.",
      work: [
        ["Start with the equation.", "-6x = 42"],
        ["The letter is multiplied by -6, so divide both sides by -6.", "-6x/-6 = 42/-6"],
        ["A positive divided by a negative is negative.", "x = -7"],
        ["Put -7 back in for x.", "-6(-7) = 42"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Divide to Solve",
      note: "The letter is multiplied. Divide both sides by its number. Show one line per move.",
      key: "the answers. A full answer divides both sides by the number stuck to the letter.",
      items: [
        q("6x = 54", "x = 9", "54/6"),
        q("-8x = 72", "x = -9", "72/-8"),
        q("105 = 15k", "k = 7", "105/15"),
        q("-9m = -45", "m = 5", "-45/-9"),
      ] },
    { kind: "solve", heading: "Multiply to Solve",
      note: "The letter is divided. Multiply both sides by the number under it.",
      key: "the answers.",
      items: [
        q("n/5 = 12", "n = 60", "5*12"),
        q("-3 = y/7", "y = -21", "7*-3"),
        q("w/-4 = -6", "w = 24", "-4*-6"),
      ] },
    { kind: "solve", heading: "Flights",
      note: "Sam's plane uses d = rt: distance equals rate (speed) times time. Write the equation, then solve for t.",
      key: "the equation and the answer.",
      items: [
        q("Sam flies 600 miles at 120 miles per hour. How many hours is the flight?", "t = 5 hours, from 600 = 120t", "600/120"),
        q("A cargo plane flies 910 miles at 130 miles per hour. How many hours is the flight?", "t = 7 hours, from 910 = 130t", "910/130"),
      ] },
    { kind: "solve", heading: "Check It",
      note: "Put the answer in the equation. Write yes or no, and show the check.",
      key: "yes or no, with the check.",
      items: [
        Object.assign(q("Is x = -6 the solution of -7x = 42?", "Yes. -7(-6) = 42, so it checks."), { check: "yes" }),
      ] },
  ],
}),

sheet({
  slug: "solving-two-step-equations-homework", lesson: "maths/solving-two-step-equations",
  includedWith: "maths/solving-two-step-equations",
  gated: true, price: "$2", buy: true,   /* 💲 $2 on its own, free through its lesson or grade:7 (Paul, 2026-11-30) */
  online: true,
  title: "Solving Two-Step Equations: Homework",
  dek: "Undo the adding or subtracting first, then the multiplying or dividing, like taking off shoes before socks.",
  blurb: "Homework for Pre-Algebra 3.1. The two-step plan in plain English, a worked example one line at a time, ten problems with a gym and a music shop, and an answer key.",
  contains: [
    "The order for undoing two steps",
    "A worked example with the reason for each line",
    "Subtract then divide, add then multiply, and a letter with a minus sign",
    "Word problems from a gym and a music shop",
    "An answer key",
  ],
  eyebrow: "Pre-Algebra &middot; 3.1",
  signoff: "Undo the last thing done first: the adding or subtracting, then the multiplying or dividing.",
  howTo: {
    steps: [
      "A two-step equation has two things stuck to the letter. In 2x + 5 = 17, x was multiplied by 2, then 5 was added.",
      "Step 1: undo the adding or subtracting. Step 2: undo the multiplying or dividing. Do each to both sides.",
      "If the letter has a minus sign, like 9 - 2y, the number stuck to y is -2. Divide by -2, not 2.",
      "Check by putting your answer back in the first equation.",
    ],
    example: {
      problem: "Solve 5x - 8 = 22 and check it.",
      work: [
        ["Start with the equation.", "5x - 8 = 22"],
        ["The last thing done was subtracting 8, so add 8 to both sides.", "5x - 8 + 8 = 22 + 8"],
        ["Simplify.", "5x = 30"],
        ["Now undo the multiplying: divide both sides by 5.", "5x/5 = 30/5"],
        ["Simplify.", "x = 6"],
        ["Put 6 back in for x.", "5(6) - 8 = 22"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Subtract or Add, Then Divide",
      note: "Undo the adding or subtracting first. Then divide.",
      key: "the answers. A full answer undoes the adding or subtracting first.",
      items: [
        q("2x + 7 = 19", "x = 6", "(19-7)/2"),
        q("4x + 9 = 1", "x = -2", "(1-9)/4"),
        q("3x - 8 = 13", "x = 7", "(13+8)/3"),
        q("6y + 11 = 41", "y = 5", "(41-11)/6"),
      ] },
    { kind: "solve", heading: "Add or Subtract, Then Multiply",
      note: "The letter is divided here. Undo the adding or subtracting first, then multiply.",
      key: "the answers.",
      items: [
        q("k/3 + 4 = 9", "k = 15", "(9-4)*3"),
        q("m/5 - 2 = -6", "m = -20", "(-6+2)*5"),
      ] },
    { kind: "solve", heading: "The Letter Has a Minus Sign",
      note: "The number stuck to the letter is negative, so divide by a negative.",
      key: "the answers.",
      items: [
        q("9 - 2y = 15", "y = -3", "(15-9)/-2"),
        q("4 - 5n = -16", "n = 4", "(-16-4)/-5"),
      ] },
    { kind: "solve", heading: "Word Problems",
      note: "Write the equation first, then solve it.",
      key: "the equation and the answer.",
      items: [
        q("A gym charges $35 to join plus $20 a month. Maya has paid $155 in all. How many months has she been a member?", "m = 6 months", "(155-35)/20"),
        q("A guitar costs $360 at a music shop. Eli pays $90 down and the rest in 5 equal payments. How much is each payment?", "p = $54", "(360-90)/5"),
      ] },
  ],
}),

sheet({
  slug: "solving-equations-with-like-terms-and-parentheses-homework", lesson: "maths/solving-equations-with-like-terms-and-parentheses",
  includedWith: "maths/solving-equations-with-like-terms-and-parentheses",
  gated: true, price: "$2", buy: true,   /* 💲 $2 on its own, free through its lesson or grade:7 (Paul, 2026-11-30) */
  online: true,
  title: "Solving Equations with Like Terms and Parentheses: Homework",
  dek: "Clean up first: distribute, combine like terms, then solve the two-step equation that's left.",
  blurb: "Homework for Pre-Algebra 3.2. Distributing and combining like terms in plain English, a worked example one line at a time, ten problems with a cheerleaders' budget and an answer key.",
  contains: [
    "The order: distribute, combine, undo adding, undo multiplying, check",
    "A worked example with the reason for each line",
    "Like terms, parentheses, and a negative outside the parentheses",
    "A budget word problem and a spot-the-mistake item",
    "An answer key",
  ],
  eyebrow: "Pre-Algebra &middot; 3.2",
  signoff: "Distribute first, combine like terms, then solve the two-step equation.",
  howTo: {
    steps: [
      "Like terms have the same letter. 2x + 7x is 9x. Plain numbers combine with plain numbers.",
      "The distributive property: the number outside the parentheses multiplies every term inside. 4(x + 3) = 4x + 12.",
      "The order every time: 1) distribute, 2) combine like terms, 3) undo the adding or subtracting, 4) undo the multiplying or dividing, 5) check.",
      "A negative outside must reach every term inside. -5(x - 2) = -5x + 10, because a negative times a negative is positive.",
    ],
    example: {
      problem: "Solve 6x - 2(x + 3) = 10 and check it.",
      work: [
        ["Start with the equation.", "6x - 2(x + 3) = 10"],
        ["Distribute -2 to both terms inside.", "6x - 2x - 6 = 10"],
        ["Combine like terms: 6x - 2x is 4x.", "4x - 6 = 10"],
        ["Add 6 to both sides.", "4x - 6 + 6 = 10 + 6"],
        ["Divide both sides by 4.", "x = 4"],
        ["Put 4 back in for x.", "6(4) - 2(4 + 3) = 24 - 14 = 10, so it checks"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Combine Like Terms First",
      note: "Add the like terms, then solve.",
      key: "the answers. A full answer combines like terms before undoing anything.",
      items: [
        q("4.50n + 0.50n + 30 = 130", "n = 20", "(130-30)/(4.5+0.5)"),
        q("2x + 7x - 5 = 31", "x = 4", "(31+5)/9"),
      ] },
    { kind: "solve", heading: "Distribute First",
      note: "Multiply the number outside by every term inside.",
      key: "the answers.",
      items: [
        q("4(x + 3) = 32", "x = 5", "32/4-3"),
        q("-5(x - 2) = 20", "x = -2", "(20-10)/-5"),
        q("3(2m + 1) = 27", "m = 4", "(27/3-1)/2"),
      ] },
    { kind: "solve", heading: "Distribute, Then Combine",
      note: "Both tools in one problem. Watch the sign in front of the parentheses.",
      key: "the answers.",
      items: [
        q("7x - 3(x + 2) = 14", "x = 5", "(14+6)/4"),
        q("8n - 2(n - 3) = 30", "n = 4", "(30-6)/6"),
      ] },
    { kind: "solve", heading: "Budget and Mistake",
      note: "The cheerleaders are buying for a game. Then find the mistake and fix it.",
      key: "the answers.",
      items: [
        q("The cheerleaders spend $25 on a banner, then buy the same number of ribbons at $1.25 and bows at $0.75. Their budget is $85. How many of each can they buy?", "n = 30 of each", "(85-25)/(1.25+0.75)"),
        Object.assign(q("A student changed -4(5 - x) = 8 to -20 - 4x = 8. What is wrong with that line? Then solve the equation the right way.", "x = 7. The -4 must also multiply -x, so the line is -20 + 4x = 8.", "(8+20)/4"), { check: "7" }),
      ] },
  ],
}),

sheet({
  slug: "solving-equations-with-variables-on-both-sides-homework", lesson: "maths/solving-equations-with-variables-on-both-sides",
  includedWith: "maths/solving-equations-with-variables-on-both-sides",
  gated: true, price: "$2", buy: true,   /* 💲 $2 on its own, free through its lesson or grade:7 (Paul, 2026-11-30) */
  online: true,
  title: "Solving Equations with Variables on Both Sides: Homework",
  dek: "Get all the letters on one side and all the plain numbers on the other, and spot the equations with no solution.",
  blurb: "Homework for Pre-Algebra 3.3. Moving the letter terms in plain English, a worked example one line at a time, nine problems with a Spanish club and an answer key.",
  contains: [
    "How to gather the letter terms on one side",
    "A worked example with the reason for each line",
    "Solving, and the two special endings: no solution and every number",
    "Word problems that compare two plans",
    "An answer key",
  ],
  eyebrow: "Pre-Algebra &middot; 3.3",
  signoff: "Gather the letters on one side, the numbers on the other, then solve what's left.",
  howTo: {
    steps: [
      "Now the letter is on both sides, like 6x + 4 = 2x + 20. You can't undo two of them at once.",
      "Subtract the smaller letter term from both sides, so the letters end up on one side. Then it's a two-step equation.",
      "Sometimes the letters vanish. If you get a false statement like 5 = 0, there is no solution. If you get a true one like 6 = 6, every number is a solution.",
      "Check by putting your answer in for the letter on both sides. Both sides must match.",
    ],
    example: {
      problem: "Solve 8x + 3 = 5x + 18 and check it.",
      work: [
        ["Start with the equation.", "8x + 3 = 5x + 18"],
        ["Subtract 5x, the smaller letter term, from both sides.", "8x + 3 - 5x = 5x + 18 - 5x"],
        ["Subtract 3 from both sides.", "3x = 15"],
        ["Divide both sides by 3.", "x = 5"],
        ["Put 5 in for x on both sides.", "8(5) + 3 = 43 and 5(5) + 18 = 43, so it checks"],
      ],
    },
  },
  parts: [
    { kind: "solve", heading: "Letters on Both Sides",
      note: "Subtract the smaller letter term from both sides first.",
      key: "the answers. A full answer gathers the letter terms on one side first.",
      items: [
        q("6x + 4 = 2x + 20", "x = 4", "(20-4)/(6-2)"),
        q("9n - 8 = 5n + 12", "n = 5", "(12+8)/(9-5)"),
        q("3a - 10 = 8a + 5", "a = -3", "(5+10)/(3-8)"),
        q("4 - 3y = y - 12", "y = 4", "(4+12)/4"),
      ] },
    { kind: "solve", heading: "One Solution, None, or Every Number",
      note: "Simplify until the letters are gone or you have one answer. Write what you find.",
      key: "what each one has.",
      items: [
        Object.assign(q("3(x + 2) = 3x + 9", "No solution. It ends at 6 = 9, which is false."), { check: "no solution" }),
        Object.assign(q("2(3x + 4) = 6x + 8", "Every number. It ends at 8 = 8, which is true."), { check: "every number" }),
        Object.assign(q("5x - 6 = 5x + 2", "No solution. It ends at -6 = 2, which is false."), { check: "no solution" }),
      ] },
    { kind: "solve", heading: "Compare Two Plans",
      note: "Write the equation, solve it, and say what the answer means.",
      key: "the equation and the answer.",
      items: [
        q("The Spanish club can rent a bus from Company A for $30 plus $6 per student, or from Company B for $90 plus $3 per student. For how many students do both cost the same?", "s = 20 students", "(90-30)/(6-3)"),
        q("Plan A costs $8 plus $3 a ride. Plan B costs $2 plus $5 a ride. After how many rides do the plans cost the same?", "r = 3 rides", "(8-2)/(5-3)"),
      ] },
  ],
}),

];

module.exports = { MATH_HOMEWORK };
