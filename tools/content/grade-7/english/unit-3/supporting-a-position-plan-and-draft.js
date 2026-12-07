/* english/supporting-a-position-plan-and-draft
   Grade 7 · English · Unit 3 (Do the Right Thing), lesson 9. Built by tools/lessons.js.
   Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written to the 2026-12-07 teach plan and Holt Elements
   of Literature, First Course (2000), Writer's Workshop "Persuasive Writing: Supporting a
   Position", pp260-264, via the gather packet (paraphrased notes). Paul has not read it.

   THE BOOK'S STEPS, in its order: (1) pick an issue people really disagree about, (2) cluster it
   (the issue as a question in the middle, the sides, the reasons, the evidence), (3) target the
   audience (who am I persuading, what do they know, what could they say against me), (4) lay
   out a framework (introduction with the issue, both sides and my side; three reason paragraphs,
   each with two supports, strongest last; a conclusion that restates and calls to action),
   (5) draft. The evaluation criteria (p264) are paraphrased into a six-point check for the
   student's own draft. Revising is the NEXT lesson (3-10 in the book, "Revise"), so this lesson
   drafts and does not revise.

   THE WORLD is ONE model essay WE WROTE, "Should kids get a later bedtime on weekends?", used
   from the first step to the last. The book's models (Perlman's essay, Nina's chores essay, the
   uniform and metal-detector examples) are NOT used. The essay is boxed with [story]. Every
   fact in it is general and checkable: the sleep line ("about nine or ten hours") is a common
   range for kids this age, not a quoted study.

   ⚠️ RECAP, ONE LINE: the last lesson's checks (one-sided, loaded words) and the idea of a
   paragraph with a topic sentence. Nothing else is re-taught.
   ⚠️ NO FREE-WRITE BOX EXISTS, so the student's own plan and draft happen on paper, the same
   way writing-about-your-life-plan-and-draft does it.

   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Proverbs 25:15, KJV word for word, the soft
   tongue that persuades. Choosing the scripture is his, so it goes in the review queue.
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
const SIDES = [
  ["Side", "Reason"],
  ["Yes", "Families get more time together"],
  ["Yes", "Kids learn to manage their own time"],
  ["Yes", "There is no school alarm, so sleep isn't lost"],
  ["No", "Kids get tired and cranky"],
  ["No", "A steady routine is healthier"],
];
const EVIDENCE = [
  ["Reason", "Evidence", "Kind"],
  ["Family time", "A movie ended after a little brother's bedtime", "example"],
  ["Family time", "Most movies run about two hours", "fact"],
  ["Manage time", "Choosing between a book and a game", "example"],
  ["Manage time", "A cousin's house with a later bedtime", "short story"],
  ["Enough sleep", "Kids this age need about nine or ten hours", "fact"],
  ["Enough sleep", "Sunday morning pancakes at the cousin's", "short story"],
];
const FRAME = [
  ["Paragraph", "Its job"],
  ["1", "The issue, both sides and my side"],
  ["2", "Reason 1 (the weakest) and two supports"],
  ["3", "Reason 2 and two supports"],
  ["4", "Reason 3 (the strongest) and two supports"],
  ["5", "Say my side again, and a call to action"],
];
module.exports = {
  id: "english/supporting-a-position-plan-and-draft",
  slug: "supporting-a-position-plan-and-draft",
  title: "Supporting a Position: Plan and Draft",
  unit: "Literature · U3-L9",
  seq: { unit: 3, unitTitle: "Do the Right Thing", n: 9 },

  plan: {
    objective: "Plan and draft a five-paragraph essay that states a position and backs it with three reasons, each with two pieces of support.",
    markers: [
      "HOLT Writer's Workshop pp260-263 (paraphrased): ASSIGNMENT, write an essay stating your position on an issue that matters to you and giving reasons for it. Audience: classmates, newspaper readers, or anyone the issue affects.",
      "HOLT steps (paraphrased): brainstorming and clustering, targeting your audience (what could they say against you), drafting a strong beginning, laying out the evidence (three reason paragraphs, each with two supports), order of importance, ending with a call to action, and the Framework for an Essay Supporting a Position. Evaluation Criteria, p264.",
    ],
    method: "THE BOOK'S STEPS IN ORDER, WALKED THROUGH ONE MODEL ESSAY WE WRITE: ISSUE, CLUSTER, AUDIENCE AND COUNTERARGUMENT, FRAMEWORK (INTRODUCTION, THREE REASONS WITH TWO SUPPORTS EACH, STRONGEST LAST, CONCLUSION WITH A CALL TO ACTION), THEN DRAFT. THEN THE STUDENT DOES HIS OWN.",
    exampleOnly: [
      "Perlman's essay, Nina's chores essay, the uniform and metal-detector examples are the book's and are not used. WORLD: one model essay we wrote, should kids get a later bedtime on weekends.",
    ],
    digitize: "Reading engine, a Watch It Worked for each step on the one model essay, the model essay [story]-boxed, find-in-text questions on its parts, and the student's own plan and first draft on paper, as in writing-about-your-life-plan-and-draft.",
    assumes: "RECAP the last lesson in one line (judging a message: one-sided, loaded words) and the paragraph and topic sentence idea. TEACH issue, reason, support, counterargument and call to action.",
    unclear: "",
  },
  natural: "2026-12-07",
  findsAt: 63,

  shelf: { grades: [7], subject: "English",
    blurb: "Should kids get a later bedtime on weekends? One model essay, built step by step, from a cluster to a five-paragraph draft. Then plan and write your own.",
    contains: [
      "One model essay, built from the first idea to the last paragraph",
      "A cluster, an audience check and a counterargument",
      "A five-paragraph plan with three reasons, two supports each, strongest last",
      "Four kinds of support, shown in the model",
      "Six word cards, each with a check question",
      "A plan and a first draft of your own, on paper",
    ] },
  eyebrow: ["English 7", "U3-L9", "Do the Right Thing"],
  dek: "Everybody has an opinion, but not everybody can back it up. Here is how to pick an issue, plan three reasons with proof for each, and write a first draft that is hard to argue with.",
  scripture: {
    ref: "Proverbs 25:15",
    text: "By long forbearing is a prince persuaded, and a soft tongue breaketh the bone.",
  },

  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Students will plan and draft a five-paragraph essay that states a position on an issue people really disagree about and backs it with three reasons, each with two pieces of support, the strongest saved for last, ending with a call to action."
      ]},
      { h: "Key Concepts", p: [
        "Position essays are built from a framework: an introduction that names the issue, both sides and the writer's side, three reason paragraphs with two supports each, and a conclusion that says the position again and calls the reader to act.",
        "Support comes in kinds: facts, examples, expert words and short stories. Using more than one kind is more convincing than using only one."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Choosing a topic nobody disagrees about, like war is bad, or one that is too big, like everyone should be happy. Ask whether two smart people could take opposite sides.",
        "Repeating the position louder instead of giving a new reason or proof. Support is not the same sentence said again.",
        "Stopping to fix sentences during the draft. Revising is the next lesson."
      ]},
      { h: "Teaching Suggestion", p: [
        "Have the student write the cluster and the audience notes before the framework, and the framework before any sentence of the draft. Write every other line, with a wide margin for comments.",
        "The model essay is ours, written for this lesson. The book's own models, by Itzhak Perlman and by a student named Nina, are not used. Advanced students can answer a second counterargument in the conclusion."
      ]},
      { h: "Book Pages", p: [
        "Holt Elements of Literature, First Course (2000), pages 260 to 264. Read free on archive.org: https://archive.org/details/elementsoflitera0000unse_i0h7"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "1DltMnjPr1k", title: "How to Write a Persuasive Essay", channel: "Amal Mansour",
          why: "A tutorial on writing a persuasive essay. It was not watched, so preview it first for ads and clarity." }
      ]},
      { h: "Key Vocabulary", vocab: true }
    ]
  },

  video: { id: "1DltMnjPr1k", title: "How to Write a Persuasive Essay", channel: "Amal Mansour",
    why: "A tutorial on writing a persuasive essay, from a position to a finished draft." },

  parts: [
    { title: "Your Turn to Persuade", s: [
      "In the last lesson you judged a persuasive message and learned to spot one-sided reasons and loaded words, and today you write one.",
      "Think of the oldest argument in your house, the one that gets said at dinner every few weeks, like how late you should stay up on a Friday night.",
      "An argument that goes in circles is different from an essay, because an essay gives its reasons in order and proves each one, so how do you build that?"
    ]},

    { title: "Step One: Pick an Issue", s: [
      "An {{issue}} is a topic that people really disagree about, and a good one has smart people on both sides.",
      "Your {{position}} is the side you take on the issue, and you'll need to state it clearly and then defend it.",
      "To test an issue, ask whether two smart people could take opposite sides, whether it is small enough to cover in five paragraphs, and whether it matters to you.",
      "",
      "[walk] Test one issue.",
      "[step] Our issue is whether kids should get a later bedtime on weekends, and families really do argue about it. || ISSUE: Should kids get a later bedtime on weekends?",
      "[step] War is bad has no other side, and everyone should be happy is too big, so neither one works. || TOO EASY: war is bad\nTOO BIG: everyone should be happy",
      "[step] The bedtime issue passes both tests, so it becomes the model for the rest of the lesson. || PASSES: two sides, small enough"
    ]},

    { title: "Step Two: Cluster the Ideas", s: [
      "Next, get your ideas out of your head and onto the page, with a cluster, which means writing the issue as a question in the middle of a sheet and circling it.",
      "Around it you write the sides people take, with a reason for each, and then you write the evidence for the reasons on your side.",
      "",
      "[walk] Cluster the bedtime issue.",
      "[step] Put the question in the middle. || CENTER: Should kids get a later bedtime on weekends?",
      "[step] Write the sides and the reasons people give for each. || " + table(SIDES),
      "[step] Under the reasons on your side, write the evidence you could use. || " + table(EVIDENCE)
    ]},

    { title: "Step Three: Who Am I Persuading?", s: [
      "Now ask who you are trying to persuade, because the audience decides which reasons will work.",
      "A {{counterargument}} is what someone on the other side could say against you, and a good writer thinks of it first and answers it.",
      "",
      "[walk] Check the audience.",
      "[step] The audience is parents, since they are the ones who set bedtimes. || AUDIENCE: parents",
      "[step] They already agree that sleep matters, and they know their kids have school on Monday. || THEY AGREE: sleep matters",
      "[step] Their counterargument is that kids who stay up late will be tired and cranky, and the answer is that the bedtime moves by only one hour and nobody has to wake early. || COUNTERARGUMENT: tired and cranky\nMY ANSWER: one hour, and no early alarm"
    ]},

    { title: "Step Four: The Framework", s: [
      "Now give the essay a frame before you write a single sentence, and the frame has five paragraphs.",
      "The first paragraph introduces the issue, the two sides and your side, and the next three each give one {{reason}} for your position, which is a statement of why it is right.",
      "Each reason needs two pieces of {{support}}, which is the proof behind the reason, and the proof can be a fact, an example, the words of an expert or a short story from your own life.",
      "Put your reasons in order of importance, with the strongest last, so the reader finishes on your best point.",
      "The last paragraph says your side again and ends with a {{call to action}}, which is a line that tells the reader what to do next.",
      "",
      "[walk] Build the frame, one paragraph at a time.",
      "[step] Paragraph one gives the issue, both sides and my side. || " + table(FRAME.slice(0, 2)),
      "[step] Paragraph two is the weakest reason, which is family time, with two supports. || " + table(FRAME.slice(0, 3)),
      "[step] Paragraph three is the next reason, which is learning to manage time, with two supports. || " + table(FRAME.slice(0, 4)),
      "[step] Paragraph four is the strongest reason, which is that kids still get enough sleep, and it also answers the counterargument. || " + table(FRAME.slice(0, 5)),
      "[step] Paragraph five says my side again and ends with a call to action. || " + table(FRAME)
    ]},

    { title: "Step Five: The Model Draft", s: [
      "Here is the model essay, written straight from that plan, so read it and look for the five paragraphs.",
      "",
      "[story] Who gets to decide when kids go to bed on a Friday night?",
      "In most houses a parent decides, and the bedtime stays the same seven nights a week.",
      "Some people say a steady routine keeps kids healthy, and others say weekends should be different, and I think kids should get a bedtime one hour later on Friday and Saturday.",
      "",
      "[story] First, weekend nights are the best time for a family to be together.",
      "Last Friday our family movie ended at 9:20, ten minutes after my little brother's bedtime, and he was sent to bed before the best part.",
      "Most movies run about two hours, so a movie that starts after dinner almost always runs past a school-night bedtime.",
      "",
      "[story] Second, a later bedtime teaches kids to manage their own time.",
      "When I'm allowed to stay up, I have to decide whether to finish my book or play a game, and nobody can decide for me.",
      "At my cousin's house the weekend bedtime is later, and he's the one who gets up first on Sunday to make the pancakes.",
      "",
      "[story] Third, and most important, kids can still get enough sleep, because nobody has to wake up early on Saturday or Sunday.",
      "Kids our age need about nine or ten hours of sleep, and a bedtime of 10:30 followed by a wake-up at 8:30 still gives us ten.",
      "Some parents worry that kids will be tired and cranky, but a kid who still gets ten hours of sleep isn't tired, and my cousin proves it every Sunday with his pancakes.",
      "",
      "[story] A later weekend bedtime gives families time together, teaches kids to plan, and still leaves plenty of sleep.",
      "Parents are right that sleep matters, and this plan protects it.",
      "So ask your parents to try it for one month, and then sit down together and talk about how it went."
    ]},

    { title: "Four Kinds of Support", s: [
      "Look back at the two supports under each reason, because they aren't all the same kind.",
      "A fact is something you can check, an example is one case that shows the point, an expert's words come from someone who knows the subject, and a short story is a small event, often from your own life.",
      "",
      "[walk] Name the support in the model.",
      "[step] Paragraph two uses an example, the movie that ended after bedtime, and a fact, that most movies run about two hours. || REASON 1: example + fact",
      "[step] Paragraph three uses an example, choosing between a book and a game, and a short story, the cousin's house. || REASON 2: example + short story",
      "[step] Paragraph four uses a fact, the hours of sleep kids need, and a short story, the pancakes. || REASON 3: fact + short story",
      "",
      "Notice that no paragraph uses only one kind, because if all your support is stories, a reader may wonder if you can find proof of any other kind."
    ]},

    { title: "Your Plan and Your Draft", s: [
      "Now it's your turn, and you'll go through the same five steps on an issue of your own.",
      "Pick one that matters to you and has two real sides, from your school, your town or the country, and don't use the bedtime one.",
      "Write the cluster, then who you are persuading and one counterargument with your answer to it, and then the five-paragraph frame with your strongest reason last.",
      "Then draft the whole essay straight through, writing on every other line and leaving a wide margin, and don't stop to polish a sentence, because revising is the next lesson.",
      "",
      "[verse] Proverbs 25:15 says, “By long forbearing is a prince persuaded, and a soft tongue breaketh the bone.”",
      "",
      "The verse says that patience and a gentle way of speaking can win over even a powerful person, and that goes for essays too, because proof said calmly is stronger than shouting.",
      "When your draft is done, check that it names the issue, shows both sides, states your side, gives strong reasons, sticks to the topic and links each paragraph to the next."
    ]}
  ],

  words: [
    ["Issue", "A topic that people really disagree about.", 4],
    ["Position", "The side you take on an issue.", 5],
    ["Counterargument", "What someone on the other side could say against you.", 17],
    ["Reason", "A statement of why your position is right.", 23],
    ["Support", "The proof behind a reason, like a fact, an example, an expert's words or a short story.", 24],
    ["Call to action", "A line at the end that tells the reader what to do next.", 26]
  ],

  vocabQuestions: [
    { q: "Which of these is an <i>issue</i>?",
      choices: ["Should kids get a later bedtime on weekends?", "The sky is blue.", "Two plus two is four.", "Water is wet."],
      right: 0, why: "An issue is a topic people really disagree about." },
    { q: "Your <i>position</i> on a bedtime issue is \"kids should stay up one hour later.\" What is a position?",
      choices: ["A page number", "The side you take on an issue", "A kind of paragraph", "The last word of an essay"],
      right: 1, why: "The position is the side you take." },
    { q: "Someone says, \"Late bedtimes make kids cranky.\" What is that, a <i>counterargument</i>?",
      choices: ["A spelling rule", "A kind of fact", "What someone on the other side could say against you", "A title"],
      right: 2, why: "A counterargument is the other side's best point." },
    { q: "\"Families get more time together.\" Is that a <i>reason</i> or a support?",
      choices: ["A statement of why the position is right, which is a reason", "A kind of proof only", "A title", "A call to action"],
      right: 0, why: "A reason says why the position is right, and the support proves it." },
    { q: "What is <i>support</i> for a reason?",
      choices: ["A louder way to say the position", "The proof behind the reason, like a fact, an example or a short story", "A kind of title", "The end of the essay"],
      right: 1, why: "Support is proof, not repeating yourself." },
    { q: "\"So ask your parents to try it for one month.\" What is that line at the end, a <i>call to action</i>?",
      choices: ["A title", "An example", "A line that tells the reader what to do next", "A fact"],
      right: 2, why: "A call to action tells the reader what to do." }
  ],

  questions: [
    { q: "What makes a good issue for a position essay?", find: [3],
      hint: "Read Step One.",
      choices: [
        "A topic that people really disagree about",
        "A fact everyone already knows",
        "A topic too big to cover",
        "A topic nobody cares about"
      ], right: 0,
      why: "A good issue has smart people on both sides." },

    { q: "Why does \"war is bad\" make a poor issue?", find: [8],
      hint: "Read Step One.",
      choices: [
        "It is too small.",
        "Nobody takes the other side.",
        "It has no reasons.",
        "It is too funny."
      ], right: 1,
      why: "An issue needs two real sides." },

    { q: "What goes in the middle of a cluster?", find: [13],
      hint: "Read Step Two.",
      choices: [
        "The conclusion",
        "Your name",
        "The issue, written as a question",
        "The title of the essay"
      ], right: 2,
      why: "The question goes in the middle and the sides go around it." },

    { q: "Who is the audience for the model essay, and why does that matter?", find: [19],
      hint: "Read Step Three.",
      choices: [
        "Teachers, because they grade it",
        "Cousins, because they like pancakes",
        "Friends, because they will agree",
        "Parents, because they set bedtimes and the reasons have to work on them"
      ], right: 3,
      why: "The audience decides which reasons will work." },

    { q: "What is the counterargument in the model, and how does the model answer it?", find: [21],
      hint: "Read Step Three.",
      choices: [
        "That kids will be tired and cranky, and the model answers that nobody has to wake early and the change is only one hour",
        "That bedtime is too early, and the model agrees",
        "That movies are too long, and the model skips it",
        "That pancakes are unhealthy, and the model ignores it"
      ], right: 0,
      why: "The writer thinks of the other side's best point and answers it." },

    { q: "How many reason paragraphs are there in the framework, and how many supports does each reason get?", find: [24],
      hint: "Read Step Four.",
      choices: [
        "Two reasons with three supports each",
        "Three reasons with two supports each",
        "Five reasons with one support each",
        "One reason with six supports"
      ], right: 1,
      why: "Three reasons, two supports each, makes the five-paragraph essay with an introduction and a conclusion." },

    { q: "Which reason goes last in the model, and why?", find: [31],
      hint: "Read Step Four.",
      choices: [
        "Family time, because it is the weakest",
        "Managing time, because it is short",
        "Enough sleep, because it is the strongest and it answers the counterargument",
        "The call to action, because it is a reason"
      ], right: 2,
      why: "Strongest last leaves the reader with your best point." },

    { q: "What does the last paragraph of the model do?", find: [48],
      hint: "Read the last paragraph of Step Five.",
      choices: [
        "It adds a fourth reason.",
        "It changes the position.",
        "It names a new issue.",
        "It says the side again and asks the reader to try it for one month"
      ], right: 3,
      why: "The conclusion restates the position and ends with a call to action." },

    { q: "In paragraph two of the model, the movie that ended after bedtime is which kind of support?", find: [52],
      hint: "Read Four Kinds of Support.",
      choices: [
        "An example",
        "An expert's words",
        "A call to action",
        "A counterargument"
      ], right: 0,
      why: "It is one case that shows the point." },

    { q: "Why does the model use more than one kind of support?", find: [55],
      hint: "Read Four Kinds of Support.",
      choices: [
        "To make the essay longer",
        "Because a reader may wonder whether you can find proof of any other kind if all your support is stories",
        "Because the book requires exactly four",
        "To hide the position"
      ], right: 1,
      why: "Mixed support is more convincing." },

    { q: "When should you stop and fix your sentences?", find: [59],
      hint: "Read Your Plan and Your Draft.",
      choices: [
        "After every line of the draft",
        "Before you pick an issue",
        "Not during the draft, because revising is the next lesson",
        "Never"
      ], right: 2,
      why: "The draft is for getting the ideas down." }
  ],

  todo: { title: "What To Do Now", s: [
    "Before you start your own, read the model essay once more, find its five paragraphs, and name the reason in each of the three middle ones.",
    "Then work through the {c} word cards at the top of the page, {q} questions about the lesson, and {v} more questions about those words. {T} questions in all.",
    "When those are done, pick an issue of your own that has two real sides, and on paper write the cluster, who you are persuading, one counterargument with your answer, and the five-paragraph frame with your strongest reason last.",
    "Then write your first draft straight through on every other line, without stopping to fix it, and when it is finished, check it against the checklist at the end of the lesson.",
    "If you get stuck on a question, tap Find It in the Story and read the line the page shows you."
  ] },
};
