/* history/kings-law-and-magna-carta
   Grade 7 · history · unit 3. Its home is this folder.
   Built by tools/build-lessons.js. Edit the lesson here, not in the registry.

   ⚠️ DRAFT PROSE, CLAUDE'S, 2026-12-07. Written to the 2026-12-07 teach plan (U3-L9: Kings,
   Law, and Magna Carta) and McDougal Littell World History: Medieval and Early Modern Times
   (2006), Chapter 10, Lesson 4, pp340-345, via the gather packet (paraphrased notes).
   Paul has not read it.

   THE BOOK, in order: Henry II sends royal judges to every part of England, which brings
   consistency (common law). Royal judges were meant to be independent of local politics but
   not of the royal government. King John, Henry's youngest son, takes the throne in 1199, loses
   wars, and the barons force him to sign Magna Carta in 1215 (protection of the law, trial by
   jury, no money from the nobles without approval). Ordinary people did not benefit right away.
   1264: nobles replace Henry III with representatives, later called a parliament. 1265: Edward I
   keeps it because he needs its support. 1295: the Model Parliament. Two houses, Commons and
   Lords. Parliament would eventually control taxes. Habeas corpus, independent judiciaries and
   representative government have roots in medieval England.

   🚨 CARE, from the plan. (1) Magna Carta mainly protected NOBLES at first, and the lesson says
   so. (2) "Judgment of his equals or the law of the land" is the SEED of fair trials and due
   process. The book says it "guaranteed trial by jury"; the lesson says the jury as we know it
   grew slowly, and does not say Magna Carta invented it. (3) The three clauses are PARAPHRASED in
   our own words, because the book's translation (Claire Breay) is copyrighted.
   ⚠️ NOT IN THE BOOK, so NOT in the lesson: Runnymede, and the pope cancelling the charter.
   ⚠️ ADDED FROM THE RECORD, small: Magna Carta means "Great Charter" in Latin, and Henry III was
   John's son. Both are standard. The baron is "a baron", not a named person, and is a picture
   for teaching, not a real man.

   🚨 THE VERSE IS A WORKING CHOICE, NOT PAUL'S. Deuteronomy 17:19-20, KJV word for word, a king
   under God's law who must not lift himself above his brothers. Choosing the scripture is his, so
   it goes in the review queue.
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
const LIMITS = [
  ["Year", "What limited the king"],
  ["1150s to 1180s", "Henry II sends judges, so the law is the same everywhere"],
  ["1215", "The barons make John sign Magna Carta"],
  ["1264", "Nobles replace a king with a parliament"],
  ["1295", "The Model Parliament, with people from every county and town"],
];
module.exports = {
  id: "history/kings-law-and-magna-carta",
  slug: "kings-law-and-magna-carta",
  title: "Kings, Law, and Magna Carta",
  unit: "World History &middot; U3-L9",
  seq: { unit: 3, unitTitle: "Life Under Feudalism", n: 9 },
  natural: "2026-12-07",
  eyebrow: "World History",
  dek: "A king who made the rules could break them too. Here is how English judges, angry barons and a parliament slowly taught kings that the law came first, and which of those ideas we still use.",
  plan: {
    objective: "Explain how common law, Magna Carta and Parliament put limits on an English king, and name ideas from them we still use.",
    markers: [
      "McDougal Chapter 10, Lesson 4, pp340-345, ESSENTIAL QUESTIONS (paraphrased): What were some of the new ideas about government in England? How did new ideas in politics change the government of England? What modern legal or political ideas have roots in medieval England?",
      "Reading Skill: Making Generalizations. Terms and Names: King John, Magna Carta, parliament, habeas corpus.",
    ],
    method: "CAUSE, THEN LIMIT, THEN TODAY. Henry II's traveling judges (the same law everywhere), then the barons force John to sign in 1215, then a parliament (1264, the Model Parliament in 1295, two houses, money needs its yes), then what lasted (habeas corpus, independent courts, no tax without consent).",
    exampleOnly: [
      "The coat of arms and the photograph of Queen Elizabeth are pictures, not content. WORLD: the story of England, told from one baron's side.",
    ],
    digitize: "The reading engine on the-norman-conquest.js's shape: story parts, a timeline Watch It Worked, six word cards and find-in-text questions. Magna Carta's clauses are paraphrased in our own words.",
    assumes: "RECAP vassals, barons and the two-way feudal promise (3-1, 3-2) and William and the Normans (3-8). TEACH tax and jury plainly.",
    unclear: "",
  },


  shelf: { grades: [7], subject: "History",
    blurb: "A baron tired of a king who changes the rules. Henry II's traveling judges, Magna Carta in 1215 and the first parliaments, and the ideas from them that your own courts still use.",
    contains: [
      "A reading told from one baron's side of the story",
      "Common law and the judges who traveled the country",
      "What Magna Carta said, in plain words, and who it protected first",
      "A timeline of how English kings were slowly limited",
      "Habeas corpus, independent courts and fair trials today",
      "Six word cards, each with a check question",
    ] },
  scripture: {
    ref: "Deuteronomy 17:19-20",
    text: "And it shall be with him, and he shall read therein all the days of his life: that he may learn to fear the LORD his God, to keep all the words of this law and these statutes, to do them: That his heart be not lifted up above his brethren, and that he turn not aside from the commandment, to the right hand, or to the left:",
  },
  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Students will explain how common law, Magna Carta and Parliament put limits on an English king, and name modern ideas that grew from them, like fair trials, habeas corpus and independent courts."
      ]},
      { h: "Where Students Get Stuck", p: [
        "Thinking Magna Carta gave rights to everyone. It protected the nobles first, and ordinary people did not gain much right away. It mattered later because it set an example.",
        "Thinking Magna Carta invented the jury. The book says it guaranteed trial by jury, but its words are about a judgment by a man's equals and the law of the land. The jury as we know it grew up slowly.",
        "Mixing up the words. Common law is the same law for the whole country, Parliament is the group of representatives, and habeas corpus is the right not to be locked up without a lawful reason."
      ]},
      { h: "Added From the Record", p: [
        "The three clauses of Magna Carta are paraphrased in our own words, because the book's modern translation is copyrighted. That Magna Carta means Great Charter in Latin, and that Henry III was King John's son, are standard facts added from the record. The baron in the story is a picture for teaching, not a named person.",
        "The book does not mention Runnymede or the pope cancelling the charter, so the lesson leaves them out."
      ]},
      { h: "Book Pages", p: [
        "McDougal Littell World History: Medieval and Early Modern Times (2006), pages 340 to 345, Chapter 10, Lesson 4. Read free on archive.org: https://archive.org/details/worldhistorymedi00houg"
      ]},
      { h: "Suggested Videos", videos: [
        { id: "4qj2vpp9Wf4", title: "Magna Carta and the emergence of Parliament", channel: "UK Parliament",
          why: "A short look at why Magna Carta led to Parliament. It was not watched, so preview it first." }
      ]},
      { h: "Key Vocabulary", vocab: true },
      { h: "Where This Goes Next", p: [
        "The next lesson is the Unit 3 review, which pulls the whole unit into one story."
      ]}
    ]
  },

  video: { id: "4qj2vpp9Wf4", title: "Magna Carta and the emergence of Parliament", channel: "UK Parliament",
    why: "A short look at why Magna Carta mattered and how Parliament began." },

  parts: [
    { title: "A Baron With a Problem", s: [
      "Picture a {{baron}} in the year 1214, a nobleman who holds a large piece of land from the king and has promised to fight for him, just like the vassals you met at the start of this unit.",
      "About a century and a half earlier William the Conqueror had taken England, and his family still wore the crown.",
      "This baron has a worry, because the king keeps asking for more money and more men, and no rule says the king has to stop.",
      "How do you hold a king to a promise when the king is the one who makes the rules?"
    ]},

    { title: "One Law for the Whole Country", s: [
      "Before Henry II became king in 1154, a court in one part of England might settle a case by the local custom, so the same crime could bring one punishment in one town and a different one in the next.",
      "Henry II fixed that by sending royal judges to travel through the country and hear cases in his name.",
      "Their decisions were meant to apply to all of England, so over time the same kind of case was treated the same way everywhere, and that growing set of rulings is called {{common law}}.",
      "The United States still uses common law today, which means a lot of our law came from judges' decisions piling up, not just from lists written down in advance.",
      "The royal judges still worked for the king, so these were not yet courts like ours, but the idea that judges should stay out of local quarrels and decide fairly had been planted."
    ]},

    { title: "King John and the Barons", s: [
      "Henry's youngest son John became king in 1199, and he fought war after war and lost many of them, which left England short of money.",
      "The barons grew tired of his rule, and remember that in the feudal promise a lord was supposed to protect his vassals and treat them fairly, so they felt John had broken his half.",
      "So they wrote their rights into a list, and in 1215 the barons forced King John to sign it, and that list is called {{Magna Carta}}, which means Great Charter.",
      "Here are three of its promises in plain words, and they are our own wording, not the old text.",
      "",
      "[ex] A fine has to fit the offense, so a small wrong gets a small fine, and even a serious one cannot take away a man's way of earning a living.",
      "",
      "[ex] The king cannot arrest a free man, take his land or send him away, unless people of his own rank have judged him fairly or the law of the land allows it.",
      "",
      "[ex] The king cannot sell justice, refuse it or make a person wait for it, and he cannot demand money from his barons unless they agree.",
      "",
      "The second promise is the one to remember, because it is the seed of what we now call a fair trial, where the government has to follow fair rules before it punishes anyone."
    ]},

    { title: "Who Was Protected", s: [
      "Be careful here, because the people Magna Carta protected at first were mostly the nobles, and a serf like Wat on the manor did not suddenly become free.",
      "Some books say it promised a jury, which is a group of ordinary people who decide a case, but its own words only say a man must be judged by his equals, and juries like ours grew slowly after that.",
      "So Magna Carta did not fix England in a day, and what made it matter was the example it set, that even a king could be made to follow written rules.",
      "Later leaders kept pointing back to it, and centuries later English lawmakers argued that it meant the king could not collect a tax, which is money people must pay to the government, unless Parliament agreed."
    ]},

    { title: "A Parliament Is Born", s: [
      "In 1264 the nobles took power from King Henry III, John's son, after he broke an agreement with them, and a group of representatives ruled in his place.",
      "A {{Parliament}} is a group of representatives who meet to advise a ruler and make laws, and the word comes from the French parler, which means to talk.",
      "The next year Henry's son Edward I won back the throne, but he kept Parliament because he needed its support.",
      "In 1295 Edward called the Model Parliament, with representatives from every county, city and town, and from then on Parliament was a big part of how England was run.",
      "Parliament met in two houses, the House of Lords and the House of Commons, and over hundreds of years it won the power to make laws and to say yes or no to taxes.",
      "",
      "[walk] Watch the limits on the king pile up.",
      "[step] The judges of Henry II make the law the same in every part of the country. || " + table(LIMITS.slice(0, 2)),
      "[step] In 1215 the barons make King John sign Magna Carta. || " + table(LIMITS.slice(0, 3)),
      "[step] In 1264 nobles replace a king with a parliament. || " + table(LIMITS.slice(0, 4)),
      "[step] In 1295 the Model Parliament has people from every county and town. || " + table(LIMITS)
    ]},

    { title: "Ideas We Still Use", s: [
      "None of this happened fast, because the courts, the rights and the governments we know today took centuries to grow, but the medieval pieces became a guide.",
      "{{Habeas corpus}} is the right not to be locked up unlawfully, so if the government holds a person, it has to show a judge a good legal reason.",
      "Many countries today also have {{independent courts}}, which are courts free of control by the other parts of government, and they can stop laws that break citizens' rights.",
      "A government chosen by the people to speak for them is called a representative government, and it has roots here too, even though for hundreds of years only a few people got to vote.",
      "So the baron's question has an answer that took hundreds of years, which is that you hold a king to a promise with written law, honest judges and a parliament that has a say.",
      "",
      "[verse] Deuteronomy 17:19-20 says of a king, “And it shall be with him, and he shall read therein all the days of his life: that he may learn to fear the LORD his God, to keep all the words of this law and these statutes, to do them: That his heart be not lifted up above his brethren, and that he turn not aside from the commandment, to the right hand, or to the left:”",
      "",
      "The verse says a king is under God's law like everyone else, which is the same idea the barons pushed for, that nobody rules above the law.",
      "The next lesson reviews the whole unit, from the first feudal promise to a king limited by law."
    ]}
  ],

  words: [
    ["Baron", "A nobleman who held land from the king and promised to serve him.", 0],
    ["Common law", "The same law for the whole country, built up from judges' decisions.", 6],
    ["Magna Carta", "The Great Charter of 1215, a list of rights the barons forced King John to accept.", 11],
    ["Parliament", "A group of representatives who meet to advise a ruler and make laws.", 22],
    ["Habeas corpus", "The right not to be locked up unlawfully.", 32],
    ["Independent courts", "Courts that are free of control by the other parts of government.", 33]
  ],

  findsAt: 39,
  questions: [
    { tag: "Common Law", q: "What did Henry II do to make the law the same across England?", find: [5],
      hint: "Read One Law for the Whole Country.",
      choices: [
        "He sent royal judges to travel through the country and hear cases.",
        "He closed all the courts.",
        "He let every baron make his own law.",
        "He copied the laws of Normandy word for word."
      ], right: 0 },

    { tag: "Common Law", q: "What is common law?", find: [6],
      hint: "Read One Law for the Whole Country.",
      choices: [
        "A law only for nobles",
        "The same law for the whole country, built up from judges' decisions",
        "A list of taxes",
        "A law written by the pope"
      ], right: 1 },

    { tag: "Magna Carta", q: "Why were the barons angry with King John?", find: [10],
      hint: "Read King John and the Barons.",
      choices: [
        "He gave them too much land.",
        "He ruled England from Normandy.",
        "He lost wars and wanted more money, and they felt he had broken his half of the promise.",
        "He wanted to start a parliament."
      ], right: 2 },

    { tag: "Magna Carta", q: "What happened in 1215?", find: [11],
      hint: "Read King John and the Barons.",
      choices: [
        "William won the Battle of Hastings.",
        "The Model Parliament met.",
        "Henry II sent out his first judges.",
        "The barons forced King John to sign Magna Carta."
      ], right: 3 },

    { tag: "Magna Carta", q: "Which promise is the seed of a fair trial?", find: [14],
      hint: "Read King John and the Barons, the second promise.",
      choices: [
        "The king cannot punish a free man unless people of his own rank have judged him fairly or the law of the land allows it.",
        "A small wrong gets a small fine.",
        "The king can raise any tax he likes.",
        "Every peasant becomes free."
      ], right: 0 },

    { tag: "Who Was Protected", q: "Who did Magna Carta protect at first?", find: [17],
      hint: "Read Who Was Protected.",
      choices: [
        "Every serf in England",
        "Mostly the nobles",
        "Only the king's family",
        "Merchants in other countries"
      ], right: 1 },

    { tag: "Who Was Protected", q: "Why did Magna Carta still matter, even though it helped few people at first?", find: [19],
      hint: "Read Who Was Protected.",
      choices: [
        "It ended all wars.",
        "It made the king richer.",
        "It set an example that even a king could be made to follow written rules.",
        "It created the Domesday Book."
      ], right: 2 },

    { tag: "Parliament", q: "What is a parliament?", find: [22],
      hint: "Read A Parliament Is Born.",
      choices: [
        "A castle for the king",
        "A tax on land",
        "A kind of court for serfs",
        "A group of representatives who meet to advise a ruler and make laws"
      ], right: 3 },

    { tag: "Parliament", q: "Why did Edward I keep Parliament going?", find: [23],
      hint: "Read A Parliament Is Born.",
      choices: [
        "He needed its political support.",
        "He wanted to give up his crown.",
        "The pope ordered it.",
        "The Vikings demanded it."
      ], right: 0 },

    { tag: "Parliament", q: "Which two houses did Parliament meet in?", find: [25],
      hint: "Read A Parliament Is Born.",
      choices: [
        "The House of Wisdom and the House of Kings",
        "The House of Lords and the House of Commons",
        "The House of Barons and the House of Serfs",
        "The House of York and the House of Norman"
      ], right: 1 },

    { tag: "Ideas We Still Use", q: "What does habeas corpus protect?", find: [32],
      hint: "Read Ideas We Still Use.",
      choices: [
        "The right to own a castle",
        "The right to ride a horse",
        "The right not to be locked up unlawfully",
        "The right to collect taxes"
      ], right: 2 },

    { tag: "Ideas We Still Use", q: "What is the job of independent courts today?", find: [33],
      hint: "Read Ideas We Still Use.",
      choices: [
        "To obey every order from the other parts of government",
        "To collect taxes for the king",
        "To write the laws",
        "To decide cases without being controlled by the other parts of government, and to stop laws that break citizens' rights"
      ], right: 3 }
  ],

  vocabQuestions: [
    { q: "What is a <i>baron</i>?",
      choices: ["A nobleman who held land from the king and promised to serve him", "A kind of castle", "A monk", "A tax collector"], right: 0 },
    { q: "What is <i>common law</i>?",
      choices: ["A law for barons only", "The same law for the whole country, built up from judges' decisions", "A list of kings", "A rule about farming"], right: 1 },
    { q: "What was <i>Magna Carta</i>?",
      choices: ["A famous castle", "A battle in 1066", "The Great Charter of 1215, a list of rights the barons forced the king to accept", "A book of prayers"], right: 2 },
    { q: "What is a <i>parliament</i>?",
      choices: ["A king's crown", "A tax", "A kind of court for serfs", "A group of representatives who meet to advise a ruler and make laws"], right: 3 },
    { q: "What is <i>habeas corpus</i>?",
      choices: ["The right not to be locked up unlawfully", "A kind of tax", "A Latin prayer", "A castle gate"], right: 0 },
    { q: "What are <i>independent courts</i>?",
      choices: ["Courts that only judge nobles", "Courts free of control by the other parts of government", "Courts that never meet", "Courts run by the king alone"], right: 1 }
  ],

  todo: { title: "What To Do Now", s: [
      "A baron who could not hold a king to his promise is where this lesson starts, and the questions ask how judges, Magna Carta and Parliament slowly put the law above the king.",
      "{C} word cards sit at the top of the page, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "Read for the order, which is the judges first, then Magna Carta, then Parliament, then the ideas we still use, and remember that Magna Carta protected the nobles first.",
      "If the order gets tangled, read the timeline in A Parliament Is Born again and say each step out loud, from the judges of Henry II to the Model Parliament."
  ] }
};
