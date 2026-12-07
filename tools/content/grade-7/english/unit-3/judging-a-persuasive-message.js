/* english/judging-a-persuasive-message
   Grade 7 · English · Unit 3 (Do the Right Thing), lesson 8. Built by tools/lessons.js.
   Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written to the 2026-12-07 teach plan and Holt Elements
   of Literature, First Course (2000), p266, "Reading for Life: Evaluating a Persuasive Message",
   via the gather packet (paraphrased notes). Paul has not read it.

   THE BOOK'S THREE CHECKS, in its order: (1) identify the writer and the main idea, (2) check
   whether the writer shows more than one side or is slanted, (3) evaluate the writer's choice of
   words, including LOADED WORDS. The book's sample (a school web page about uniforms, Juniper
   Academy) is NOT used. The example world is ours: two made-up flyers about a skate park in a
   town called Riverside, one from a skate shop that wants it and one from neighbors who don't.
   Both are written by us and boxed with [story]. No real shop, club or town is meant.

   🚨 NO "POINT OF VIEW", NO "PERSPECTIVE". Kolten is tired of POV lessons, and the book's check 2
   uses the phrase for a different meaning than the narrator's point of view he already
   studied. This lesson says "the writer's side", "one-sided" and "slanted", and it does NOT
   recap narrator POV. The word "bias" carries the idea.

   ⚠️ RECAP, ONE LINE: fact against opinion (Unit 2). Nothing else is re-taught.
   ⚠️ NO FREE-WRITE BOX EXISTS, so the written "convinced? why" answer lives in `todo` on paper,
   the same way writing-about-your-life-plan-and-draft does it.

   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Proverbs 18:17, KJV word for word (its
   British spelling there is allowed in check-spelling.js). Choosing the scripture is his, so it goes in the
   review queue.
   ⚠️ The video passed oEmbed but nobody watched it. Preview it first. */
'use strict';
const table = (rows) => {
  const n = rows[0].length, w = [];
  for (let i = 0; i < n; i++) w[i] = Math.max(...rows.map((r) => [...r[i]].length)) + 2;
  const line = (l, m, r) => l + w.map((x) => "─".repeat(x)).join(m) + r;
  const row = (r) => "│" + r.map((c, i) => " " + c + " ".repeat(w[i] - 1 - [...c].length)).join("│") + "│";
  return [line("┌", "┬", "┐"), row(rows[0]), line("├", "┼", "┤")]
    .concat(rows.slice(1).map(row), [line("└", "┴", "┘")]).join("\n");
};
const SWAP = [
  ["Loaded phrase", "Plain version"],
  ["an amazing place to ride", "a place to ride"],
  ["stuck on dangerous sidewalks", "riding on sidewalks"],
  ["a safe, awesome home", "a home"],
  ["the coolest town in the county", "a town with a skate park"],
];
module.exports = {
  id: "english/judging-a-persuasive-message",
  slug: "judging-a-persuasive-message",
  title: "Judging a Persuasive Message",
  unit: "Literature · U3-L8",
  seq: { unit: 3, unitTitle: "Do the Right Thing", n: 8 },

  plan: {
    objective: "Decide whether a persuasive message is convincing by checking who wrote it and why, whether it shows only one side, and its loaded words.",
    markers: [
      "HOLT p266 (paraphrased), Reading for Life: Evaluating a Persuasive Message. Strategy 1: identify the writer and the main idea. Strategy 2: check whether the writer shows more than one side or is slanted toward one. Strategy 3: evaluate the writer's choice of words, including LOADED WORDS, which call up strong feelings.",
      "Using the Strategies: name the subject and how the writers' position affects what they say, give the reasons, find loaded words, and say whether the message convinced you and why.",
    ],
    method: "THE BOOK'S THREE CHECKS IN ORDER, APPLIED TO ONE SHORT PERSUASIVE MESSAGE WE WRITE, THEN A SECOND MESSAGE HE JUDGES ALONE, THEN A WRITTEN CONVINCED-OR-NOT ANSWER.",
    exampleOnly: [
      "The book's school-uniform web page (Juniper Academy) is example-only. WORLD: two made-up flyers about a skate park in the town of Riverside, one from a skate shop and one from the neighbors.",
    ],
    digitize: "Reading engine, the first flyer [story]-boxed, a Watch It Worked for each of the three checks, loaded-word swap table, a second flyer [story]-boxed with find-in-text questions, and a written convinced-or-not answer on paper in the todo.",
    assumes: "RECAP fact against opinion (Unit 2) in one line. TEACH the three checks and motive.",
    unclear: "NO POINT OF VIEW: the book's check 2 says perspective, or point of view. This lesson says the writer's side, one-sided and slanted, and does not recap narrator point of view.",
  },
  natural: "2026-12-07",
  findsAt: 52,

  shelf: { grades: [7], subject: "English",
    blurb: "A skate shop and a group of neighbors each hand out a flyer about a skate park. Three checks to tell whether a message is fair, and whether it should convince you.",
    contains: [
      "A made-up flyer about a skate park, read aloud one line at a time",
      "Three checks, one at a time, with a worked example for each",
      "Loaded words, and what is left when you swap them for plain ones",
      "A second flyer from the other side for you to judge alone",
      "Five word cards, each with a check question",
      "A short written answer on whether you were convinced",
    ] },
  eyebrow: ["English 7", "U3-L8", "Do the Right Thing"],
  dek: "A flyer, an ad or a speech that tries to win you over isn't always being fair. Here are three checks to run on any persuasive message before you agree with it.",
  scripture: {
    ref: "Proverbs 18:17",
    text: "He that is first in his own cause seemeth just; but his neighbour cometh and searcheth him.",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Students will run the book's three checks on a persuasive message, who wrote it and why, whether it shows only one side, and whether its words are loaded, and then decide whether it convinces them and say why."
      ]},
      { h: "Key Concepts", p: [
        "Persuasive writing tries to get the reader to agree or to act. A message can be convincing and still be one-sided, so the checks come before the agreement.",
        "One-sided does not mean wrong. It means the reader is only hearing half. Loaded words are not banned either. A writer can use strong words, and the reader should notice when they are doing the pushing."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Treating a message as true because it sounds sure. Ask him who wrote it and what that person gains.",
        "Calling every strong word loaded. A loaded word calls up a feeling the facts don't earn, so he should test it by swapping in a plain word and seeing what is left.",
        "Judging the second flyer as 'wrong' because it disagrees with the first. Both are one-sided, and the lesson says so."
      ]},
      { h: "Teaching Suggestion", p: [
        "Have him cover the loaded words in the second flyer with plain ones and read it again. Then ask which parts of either flyer he could check as facts, such as the cost or the noise level, and where he would look.",
        "Both flyers are made up for this lesson. No real shop, club or town is meant. The book's own example, a school's web page about uniforms, is not used."
      ]},
      { h: "Book Pages", p: [
        "Holt Elements of Literature, First Course (2000), page 266. Read free on archive.org: https://archive.org/details/elementsoflitera0000unse_i0h7"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "6R6-2_8m4Co", title: "How to Detect Bias in Media - Explained by Common Craft", channel: "Common Craft Explainer Videos",
          why: "A short, plain explainer on spotting bias. It was not watched, so preview it first for ads and clarity." }
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "6R6-2_8m4Co", title: "How to Detect Bias in Media - Explained by Common Craft", channel: "Common Craft Explainer Videos",
    why: "A short explainer on how to notice when a message leans toward one side." },

  parts: [
    { title: "A Flyer on the Door", s: [
      "You already know that a fact is something you can check and an opinion is what a person thinks, and you'll need both of those today.",
      "Picture a flyer taped to the door of a store, with big letters, an exclamation point and a promise that something is going to be great.",
      "A writer who wants you to agree isn't always a writer who is being fair, so how do you tell?"
    ]},

    { title: "What Persuasive Means", s: [
      "{{Persuasive}} writing tries to get you to agree with the writer or to do something, like sign a petition or buy a game.",
      "The side the writer takes on an issue is the {{position}}, and a clear message states it and then gives reasons.",
      "A message can sound convincing and still not be fair, so here are three checks to run before you say yes.",
      "Run them in order: who wrote it and why, whether it shows only one side, and whether its words are loaded.",
      "Here is a flyer we made up for this lesson, about a skate park in a town called Riverside, and we'll run all three checks on it."
    ]},

    { title: "The Flyer", s: [
      "[story] Build the Riverside Skate Park!",
      "Every kid in Riverside deserves an amazing place to ride.",
      "Right now our skaters are stuck on dangerous sidewalks, dodging cars and angry neighbors.",
      "A safe, awesome skate park would give them a home, and it would make Riverside the coolest town in the county.",
      "This once-in-a-lifetime chance will roll right past us if we do nothing.",
      "Sign the petition today at Ramp Up Skate Shop, home of Riverside skaters.",
      "Posted by the owners of Ramp Up Skate Shop."
    ]},

    { title: "Check One: Who Wrote It, and Why", s: [
      "The first check is to find the writer and the main idea, and then ask what the writer stands to get out of it.",
      "A {{motive}} is the reason a person does something, and it isn't always the reason written on the page.",
      "",
      "[walk] Run check one on the flyer.",
      "[step] The writer is Ramp Up Skate Shop, and the main idea is that the town should build a skate park. || WRITER: Ramp Up Skate Shop\nMAIN IDEA: build the skate park",
      "[step] The position is stated clearly, so the flyer passes that part of the check. || POSITION: stated clearly",
      "[step] A skate shop sells boards and gear, so more skaters in town could mean more customers, and the flyer never says that. || MOTIVE: more customers for the shop",
      "",
      "That doesn't mean the shop is lying, but it's a reason to read the rest of the flyer a little more slowly."
    ]},

    { title: "Check Two: Is It One-Sided?", s: [
      "The second check asks whether the writer shows more than one side of the issue.",
      "{{Bias}} means leaning toward one side, and a message that leans that way is called one-sided, or slanted.",
      "A fair message gives its reasons and also admits what the other side might say, like the cost, the noise or the neighbors.",
      "",
      "[walk] Run check two on the flyer.",
      "[step] The flyer gives reasons to build, which are a safe place, a home for skaters and a cooler town. || REASONS GIVEN: safe, a home, a cooler town",
      "[step] It says nothing about what the park would cost, how loud it would be or how the neighbors feel. || LEFT OUT: cost, noise, the neighbors",
      "[step] So the flyer is slanted toward one side. || VERDICT: one-sided",
      "",
      "One-sided doesn't mean wrong; it only means you're hearing half the story."
    ]},

    { title: "Check Three: The Words", s: [
      "The third check looks at the words, because some words are picked to make you feel something and not to tell you something.",
      "{{Loaded words}} are words that call up strong feelings, like greatest or rotten, and a writer uses them to push you toward their side.",
      "To test a word, swap in a plain one and see what is left.",
      "",
      "[walk] Run check three on the flyer.",
      "[step] Look for words that carry a feeling, and here they are amazing, stuck, dangerous, awesome and coolest. || LOADED: amazing, stuck, dangerous, awesome, coolest",
      "[step] Swap each loaded phrase for a plain one. || " + table(SWAP),
      "[step] What is left is plain and small, so the flyer was getting its push from the words and not from the facts. || VERDICT: loaded words",
      "",
      "Strong words aren't banned, and you can use them in your own writing, but a good reader notices when the words are doing the pushing."
    ]},

    { title: "Now You Judge One", s: [
      "Here is a flyer from the other side of the same fight, and this time you run the three checks yourself.",
      "",
      "[story] Stop the Skate Park!",
      "Our peaceful riverside lot is about to be wrecked by a loud, dangerous mob of skaters.",
      "Crashing boards will rattle our windows from morning until night, and trash and graffiti will follow.",
      "No sensible family wants to live next to a noise factory.",
      "Our hard-earned tax dollars should protect our homes, not pay for a playground for troublemakers.",
      "Join the Quiet Streets Club and save our neighborhood today.",
      "Posted by the Quiet Streets Club, a group of families who live next to the empty lot on River Street.",
      "",
      "Run the same three checks in order, who wrote it, what it leaves out and which words push, and the questions below will walk you through them."
    ]},

    { title: "Convinced?", s: [
      "Notice that both flyers are one-sided, and that each has loaded words and a writer with something to gain.",
      "That is why you don't stop after reading one, and why a careful reader looks for facts he can check somewhere else.",
      "",
      "[verse] Proverbs 18:17 says, “He that is first in his own cause seemeth just; but his neighbour cometh and searcheth him.”",
      "",
      "The verse says the first person to speak sounds right until someone asks the other side, which is exactly why you run the checks.",
      "When the questions are done, you'll write a short answer saying whether either flyer convinced you and why."
    ]}
  ],

  words: [
    ["Persuasive", "Trying to get the reader to agree or to do something.", 3],
    ["Position", "The side a writer takes on an issue.", 4],
    ["Motive", "The reason a person does something.", 16],
    ["Bias", "Leaning toward one side, so that a message is one-sided or slanted.", 23],
    ["Loaded words", "Words that call up strong feelings, used to push the reader toward the writer's side.", 31]
  ],

  vocabQuestions: [
    { q: "A flyer tries to get you to sign a petition. What kind of writing is that, <i>persuasive</i> or not?",
      choices: ["Persuasive, because it tries to get you to agree or act", "A weather report", "A recipe", "A poem"],
      right: 0, why: "Persuasive writing tries to get the reader to agree or act." },
    { q: "What is a <i>position</i> in a persuasive message?",
      choices: ["The page number", "The side the writer takes on an issue", "A kind of loaded word", "The last line"],
      right: 1, why: "The position is the side the writer takes." },
    { q: "A shop wants a park because skaters will buy boards. That is the shop's <i>motive</i>. What is a motive?",
      choices: ["A kind of motor", "A punctuation mark", "The reason a person does something", "A loud noise"],
      right: 2, why: "A motive is the reason behind what someone does." },
    { q: "A message gives only one side and leaves out the rest. What is that leaning called, <i>bias</i>?",
      choices: ["Leaning toward one side", "A fair summary", "A list of facts", "A kind of poem"],
      right: 0, why: "Bias means leaning toward one side." },
    { q: "What are <i>loaded words</i>?",
      choices: ["Words in a long sentence", "Words that call up strong feelings and push the reader", "Words that are spelled wrong", "Words from another language"],
      right: 1, why: "Loaded words carry a strong feeling to push you." }
  ],

  questions: [
    { q: "What does persuasive writing try to do?", find: [3],
      hint: "Read What Persuasive Means.",
      choices: [
        "Get the reader to agree or to do something",
        "Teach a recipe",
        "Describe the weather",
        "Tell a bedtime story"
      ], right: 0,
      why: "Persuasive writing tries to win you over." },

    { q: "Who wrote the Riverside flyer, and what is its main idea?", find: [18],
      hint: "Read Check One.",
      choices: [
        "The town council, and the main idea is to stop the park",
        "Ramp Up Skate Shop, and the main idea is that the town should build a skate park",
        "The neighbors, and the main idea is to save money",
        "A newspaper, and the main idea is the weather"
      ], right: 1,
      why: "The flyer is signed by the owners of the skate shop." },

    { q: "What motive might the skate shop have that the flyer never mentions?", find: [20],
      hint: "Read Check One.",
      choices: [
        "It wants the town to have fewer skaters.",
        "It wants quiet streets.",
        "More skaters in town could mean more customers.",
        "It wants to close the shop."
      ], right: 2,
      why: "A shop that sells boards gains when more people skate." },

    { q: "What does the Riverside flyer leave out?", find: [27],
      hint: "Read Check Two.",
      choices: [
        "A safe place for skaters",
        "A home for skaters",
        "The name of the town",
        "The cost, the noise and how the neighbors feel"
      ], right: 3,
      why: "It gives only reasons to build." },

    { q: "Which of these is a loaded word in the Riverside flyer?", find: [9],
      hint: "Read Check Three.",
      choices: [
        "Amazing",
        "Petition",
        "Posted",
        "Sidewalks"
      ], right: 0,
      why: "Amazing calls up a strong feeling that the facts don't prove." },

    { q: "Which sentence in the Riverside flyer is an opinion and not a fact you can check?", find: [11],
      hint: "Think about fact against opinion.",
      choices: [
        "Posted by the owners of Ramp Up Skate Shop.",
        "Sign the petition today at Ramp Up Skate Shop.",
        "A safe, awesome skate park would give them a home, and it would make Riverside the coolest town in the county.",
        "This flyer has a title."
      ], right: 2,
      why: "Coolest town and awesome are opinions, and nobody can check them." },

    { q: "Who wrote the second flyer, and what do they have in common with the skate shop?", find: [45],
      hint: "Read Now You Judge One.",
      choices: [
        "The Quiet Streets Club, a group of families who live next to the lot, and like the shop they have something to gain",
        "A judge, and they have nothing to gain",
        "The mayor, and they want a park",
        "A reporter, and they don't care"
      ], right: 0,
      why: "The neighbors live next to the lot, so they want to keep it quiet." },

    { q: "What does the second flyer leave out?", find: [43],
      hint: "Read Now You Judge One.",
      choices: [
        "That the lot is on River Street",
        "That kids in town might need a safe place to ride",
        "That the club is a group of families",
        "That the park could be loud"
      ], right: 1,
      why: "It gives only the case against the park." },

    { q: "Which words in the second flyer are loaded?", find: [40],
      hint: "Read Now You Judge One.",
      choices: [
        "Lot, riverside and families",
        "Join, club and neighborhood",
        "Wrecked, mob and troublemakers",
        "Posted, empty and River Street"
      ], right: 2,
      why: "Wrecked, mob and troublemakers are all words that push a feeling." },

    { q: "After reading two one-sided flyers, what is the best next step?", find: [48],
      hint: "Read Convinced.",
      choices: [
        "Agree with the flyer you read first",
        "Agree with the flyer with the bigger letters",
        "Believe neither one ever",
        "Look for facts you can check somewhere else, like the real cost and the real noise"
      ], right: 3,
      why: "A careful reader checks facts instead of trusting either side alone." }
  ],

  todo: { title: "What To Do Now", s: [
    "Before anything else, read the second flyer once more, and run the three checks on it, with who wrote it first, then what it leaves out, then which words push.",
    "Then work through the {c} word cards at the top of the page, {q} questions about the lesson, and {v} more questions about those words. {T} questions in all.",
    "When those are done, write four or five sentences on paper saying whether either flyer convinced you, and why, and use the words one-sided, loaded words and motive.",
    "If you get stuck on a question, tap Find It in the Story and read the line the page shows you."
  ] },
};
