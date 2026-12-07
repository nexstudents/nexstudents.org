/* history/unit-3-review
   Grade 7 · history · unit 3. Its home is this folder.
   Built by tools/build-lessons.js. Edit the lesson here, not in the registry.

   🚨 A REVIEW IS A DIAGNOSTIC, NOT A TEST. Every hint names the lesson to go back to.

   🚨 THE PROSE IS A DRAFT, NOT PAUL'S VOICE. Written 2026-12-07 on Sonnet from the nine Unit 3
   lessons (3-1 to 3-9), through the gather packet's section 11 and the Leif outline (U3 L10:
   Review of Feudal Europe). Paul has not read it.

   ⚠️ THE THROUGH-LINE (from the packet): who held power and who owed whom. The feudal promise
   (3-1, 3-2), the manor (3-3), the castle (3-4), the Church (3-5), the town (3-6), the Vikings
   and the Normans (3-7, 3-8), and a king limited by law (3-9). The unit opens on a frightened
   village with no king close enough to help, and closes on a king who has to follow the law.

   ⚠️ NOTHING NEW IS TAUGHT HERE. Every fact comes from a Unit 3 lesson, and the review stays
   on facts those lessons carry (dates 793, 1066, 1086, 1215, 1295; the page, squire and
   knight steps; the three-field system; the guild ladder). No verse, since a review adds no new
   teaching.

   Copied from history/unit-2/unit-2-review.js: the file shape, the tag-per-question style and
   the hints that name the lesson. */
'use strict';
module.exports = {
  id: "history/unit-3-review",
  slug: "unit-3-review",
  title: "Unit 3 Review: Life Under Feudalism",
  unit: "World History &middot; U3-L10",
  seq: { unit: 3, unitTitle: "Life Under Feudalism", n: 10 },
  natural: "2026-12-07",
  eyebrow: "World History",
  dek: "This unit started with a frightened village and ends with a king who has to obey the law. Everything in between was one question: who holds the power, and who owes whom?",
  plan: {
    objective: "Trace who held power and who owed whom across Unit 3, from the feudal promise to a king limited by law.",
    markers: [
      "Leif U3 L10: Review of Feudal Europe.",
      "The unit's own mirror: 3-1 opens on smoke on the river and a village with no king close enough to help; 3-9 ends on barons making a king follow written law.",
    ],
    method: "A recap that runs from the feudal pyramid to the king under the law, one paragraph per stretch of the unit (pyramid, manor, castle, Church, town, Vikings and Normans, Magna Carta), with every hint naming the lesson to reopen.",
    exampleOnly: [
      "Wat on the manor, the page who became a knight, the guild apprentice, Rollo, William and the barons. WORLD: the unit's own examples, so recognizing them is the recall.",
    ],
    digitize: "The existing reading engine, no new mechanic.",
    unclear: "",
  },

  shelf: { grades: [7], subject: "History",
    blurb: "A village with no king close enough to help, a lord and his vassal, a manor, a castle, a church, a town, a conquest and a charter. Nine lessons in one pass.",
    contains: [
      "A story-form reading, read aloud with the words highlighted",
      "The feudal promise, the manor and the castle",
      "The Church, the towns and the guilds",
      "The Vikings, the Normans and Magna Carta",
      "Four word cards, each with a check question",
    ] },
  ground: {
    sections: [
      { h: "Lesson Goal", p: [
        "Bring the nine Unit 3 lessons together, check which ones hold, and send the student back to any that don't. Every hint names the lesson to reopen."
      ]},
      { h: "Key Vocabulary", vocab: true },
      { h: "Where This Goes Next", p: [
        "Unit 4 moves on from the high Middle Ages to plague, war and the end of the era."
      ]}
    ]
  },

  /* oEmbed-checked 2026-12-07, not watched yet: preview first. */
  video: { id: "Y0z_YaQZ1Rs", title: "Feudalism explained through MINECRAFT", channel: "Gragbuilds",
    why: "The whole feudal pyramid built block by block, a quick way to see the unit again before the questions." },

  parts: [
    { title: "Who Owes Whom", s: [
      "This unit began with a village where smoke rose over the river, raiders were coming and no king was close enough to help.",
      "It ends with barons forcing a king to sign a promise, because the king himself was now the one who had to follow the rules.",
      "Everything in between was one question, which was who holds the power and who owes whom."
    ]},

    { title: "The Pyramid and the Oath", s: [
      "With no strong king, land became the way to pay for loyalty, so a lord gave a fief to a vassal, and the vassal knelt, swore an oath of fealty and promised to fight for him.",
      "That made a pyramid, with the king at the top, then nobles, then knights, and at the bottom the serfs, who were tied to the land and not free to leave.",
      "The promise ran both ways, since the lord owed protection and the vassal owed service, and that two-way promise is the thread that comes back at the end."
    ]},

    { title: "The Manor and the Castle", s: [
      "Most people lived on a manor, a small world of fields, a village and a lord's house that grew almost everything it needed, which is why it was called self-sufficient.",
      "A serf like Wat owed the lord work and a share of the crop, and in return he got land to farm and protection, while the heavy plow and the three-field system, which let one field rest each year, helped the farms feed more people.",
      "The lords lived in castles with thick walls and a moat to hold out a siege, and a boy spent about fourteen years going from page to squire to knight, learning chivalry along the way."
    ]},

    { title: "The Church and the Towns", s: [
      "The Church was powerful because it was organized, rich and tied to kings, and its monks and friars and its new universities kept learning alive.",
      "That power led to a fight between Pope Gregory VII and Emperor Henry IV, over who had the right to choose bishops and who answered to whom.",
      "After about the year 1000 towns grew again, and their workers joined guilds, where a boy started as an apprentice, became a journeyman and could work his way up to master of his own shop."
    ]},

    { title: "Raiders Who Became Rulers", s: [
      "In 793 Vikings raided a monastery, and for years they raided, traded and settled, until a king gave their leader Rollo the land that became Normandy.",
      "Rollo's people turned into the Normans, and in 1066 his descendant William won the Battle of Hastings and became king of England.",
      "He handed out land to Norman lords who swore him oaths, so the feudal system was set up from the top, and in 1086 he had the Domesday Book made, a record of who owned what."
    ]},

    { title: "A King Under the Law", s: [
      "Henry II sent royal judges around England so that the law would be the same everywhere, which grew into common law.",
      "Then in 1215 the barons, who were the king's own vassals, made King John sign Magna Carta, a list of rights that mostly protected the nobles at first.",
      "By 1295 England had a Model Parliament with a House of Lords and a House of Commons, and ideas like habeas corpus and independent courts still trace back to these years.",
      "So the unit comes full circle, because a vassal's promise to his lord became a baron's demand that his king keep his own.",
      "Think back over the whole unit, and at each step ask the same two things: who held the power, and who did they owe?",
      "The next unit starts a new age, with plague, war and the end of the Middle Ages."
    ]}
  ],

  words: [
    ["Vassal", "A noble who served a lord in return for a fief, a piece of land.", 3],
    ["Manor", "A lord's estate, a small self-sufficient world of fields, a village and a house.", 6],
    ["Guild", "A group of craftsmen in a town who set the rules for their trade.", 11],
    ["Magna Carta", "The Great Charter of 1215, a list of rights the barons forced King John to accept.", 16]
  ],

  findsAt: 21,
  questions: [
    { tag: "The Pyramid", q: "What did a vassal receive from his lord in return for his service?", find: [3],
      hint: "Go back to What Feudalism Actually Was.",
      choices: [
        "A fief, a piece of land",
        "A crown",
        "A ship",
        "A book of laws"
      ], right: 0 },

    { tag: "The Pyramid", q: "What did a vassal do at the ceremony that made him a lord's man?", find: [3],
      hint: "Go back to Lords, Vassals, and the Oath.",
      choices: [
        "He paid a tax in silver.",
        "He knelt and swore an oath of loyalty, called fealty.",
        "He built a castle.",
        "He joined a guild."
      ], right: 1 },

    { tag: "The Pyramid", q: "Who were at the very bottom of the feudal pyramid?", find: [4],
      hint: "Go back to What Feudalism Actually Was.",
      choices: [
        "Kings",
        "Knights",
        "Serfs, tied to the land and not free to leave",
        "Popes"
      ], right: 2 },

    { tag: "The Manor", q: "What did the three-field system do?", find: [7],
      hint: "Go back to The Manor, the Peasant, and the Plough.",
      choices: [
        "It put three families in each house.",
        "It gave each serf three fields.",
        "It taxed three crops.",
        "It let one field rest each year, so the farms fed more people."
      ], right: 3 },

    { tag: "The Castle", q: "In what order did a boy become a knight?", find: [8],
      hint: "Go back to Castles, Knights, and How Wars Were Fought.",
      choices: [
        "Page, then squire, then knight",
        "Knight, then squire, then page",
        "Squire, then knight, then page",
        "Page, then knight, then squire"
      ], right: 0 },

    { tag: "The Church", q: "What was the fight between Pope Gregory VII and Emperor Henry IV about?", find: [10],
      hint: "Go back to The Power of the Medieval Church.",
      choices: [
        "Who had the right to choose bishops and who answered to whom",
        "How to build a castle",
        "Who owned the Domesday Book",
        "Which town had the best fair"
      ], right: 0 },

    { tag: "The Towns", q: "What was the order of a worker's path in a guild?", find: [11],
      hint: "Go back to Towns, Guilds, and the Roads Between Them.",
      choices: [
        "Master, then journeyman, then apprentice",
        "Apprentice, then journeyman, then master",
        "Journeyman, then master, then apprentice",
        "Apprentice, then master, then journeyman"
      ], right: 1 },

    { tag: "Vikings and Normans", q: "What did Rollo's people become, after they settled in Normandy?", find: [13],
      hint: "Go back to The Vikings, and the Kingdoms They Made.",
      choices: [
        "The Franks",
        "The Saxons",
        "The Normans",
        "The Danes"
      ], right: 2 },

    { tag: "Vikings and Normans", q: "What was the Domesday Book?", find: [14],
      hint: "Go back to The Norman Conquest.",
      choices: [
        "A prayer book for monks",
        "A map of the roads",
        "A list of the barons who signed Magna Carta",
        "A record of who owned land in England and what it was worth"
      ], right: 3 },

    { tag: "Law and Parliament", q: "What did King John have to do in 1215?", find: [16],
      hint: "Go back to Kings, Law, and Magna Carta.",
      choices: [
        "Sign Magna Carta, a list of rights, because the barons forced him to",
        "Win the Battle of Hastings",
        "Give the crown to the pope",
        "Move the court to Normandy"
      ], right: 0 },

    { tag: "Law and Parliament", q: "Who did Magna Carta mostly protect at first?", find: [16],
      hint: "Go back to Kings, Law, and Magna Carta.",
      choices: [
        "Every peasant in England",
        "The nobles",
        "Foreign merchants",
        "The Vikings"
      ], right: 1 }
  ],

  vocabQuestions: [
    { q: "What is a <i>vassal</i>?",
      choices: ["A noble who served a lord in return for a fief", "A kind of ship", "A peasant farmer", "A town charter"], right: 0 },
    { q: "What is a <i>manor</i>?",
      choices: ["A castle gate", "A lord's estate, a small self-sufficient world of fields and a village", "A church school", "A kind of tax"], right: 1 },
    { q: "What is a <i>guild</i>?",
      choices: ["A king's court", "A siege tower", "A group of craftsmen in a town who set the rules for their trade", "A knight's oath"], right: 2 },
    { q: "What was <i>Magna Carta</i>?",
      choices: ["A famous battle", "A castle", "A prayer", "The Great Charter of 1215, a list of rights the barons forced the king to accept"], right: 3 }
  ],

  todo: { title: "What To Do Now", s: [
      "A village with no king and a king who has to obey the law are the two ends of this review, so keep both in mind as you go.",
      "{C} word cards sit at the top of the page, then {Q} questions, then {v} more questions about those words, {T} questions in all.",
      "Every hint names the lesson to go back to, so when you miss one, reopen that lesson instead of guessing again.",
      "If it all runs together, say the line out loud, from pyramid to manor to castle to Church to town to Vikings to Normans to Magna Carta, and ask each time who held the power."
  ] }
};
