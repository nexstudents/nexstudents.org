/* ─────────────────────────────────────────────────────────────────────────
   ENGLISH COURSE OUTLINES — the shelf structure, read off the real books.

   Same job as `leif-units.js` does for grade 7 history: the whole course
   exists here as DATA before any of it is built, so the shelf can show
   named slots for what is coming and the order never has to be guessed.

   🚨 THIS FILE IS TRANSCRIBED, NOT INVENTED.
   Every unit, chapter, title and page number below was read off the actual
   contents pages in the Internet Archive reader on 2026-09-03. Nothing here
   is a plausible-sounding grammar sequence. If an entry looks wrong, open
   the book at the page number and check it — do not "fix" it from memory.

   ⭐ ONE LESSON TEACHES ONE THING — Paul, 2026-09-03.
   Harcourt bundles three teaching pages plus practice into one chapter,
   because it assumes a teacher rationing them across a week. A lesson page
   has no teacher, so a chapter becomes SEVERAL lessons here: one per
   teaching page, then the chapter review. That is the split rule in
   BEHAVIOR.md, applied. The book's ORDER is untouched.

   ⚠️ `Extra Practice` is deliberately NOT a lesson. It is a worksheet, and
   worksheets live in `worksheets.js`. Ignoring it is the reason a chapter
   yields four entries and not five.

   ─────────────────────────────────────────────────────────────────────────
   SHAPE
     units[]      .n .name .grammar .writing .page
       chapters[] .n .name .page .kind
         lessons[] .title .page .slug? .review? .note?

   `kind` is "grammar" | "craft" | "workshop". Only grammar chapters split
   into several lessons; the craft and workshop chapters are one apiece.

   `slug` is set ONLY on a lesson that is actually built and live. Everything
   else renders as a named slot, exactly like `leif-units.js`. 🚨 A title here
   is NOT a lesson — see feedback_never_assign_an_unbuilt_lesson.
   ───────────────────────────────────────────────────────────────────────── */

const GRADE3 = {
  grade: 3,
  book: {
    title: "Harcourt Language",
    edition: "Orange",
    authors: "Farr, Strickland, Brown, Kutiper, Yopp",
    publisher: "Harcourt",
    year: 2002,
    isbn: "0153178337",
    archive: "harcourtlanguage00roge_0",
    pages: 599,
    /* 🚨 BORROW-ONLY (internetarchivebooks · inlibrary · printdisabled).
       ⚠️ The archive.org TITLE says only "Harcourt language" and its topic
       tags say "Children: Grades 4-6", which is a BISAC marketing category
       and is WRONG for this book. The item page states "Grade 3" outright
       in its notes, and the ISBN resolves at OpenLibrary to "Harcourt
       Language — Orange, Grade 3". Trust those two, not the topic tags. */
    access: "borrow-only",
  },

  units: [
    /* ═══════════════ UNIT 1 ═══════════════ */
    { n: 1, name: "Sentences", grammar: "Sentences",
      writing: "Expressive Writing", theme: "Arts/Creativity", page: 22,
      chapters: [
        { n: 1, name: "Sentences", page: 24, kind: "grammar", lessons: [
          { title: "Sentences", page: 24 },
          { title: "Four Types of Sentences", page: 26 },
          { title: "Punctuating Sentences", page: 28 },
          { title: "Chapter 1 Review", page: 32, review: true },
        ]},
        { n: 2, name: "Subjects and Nouns", page: 34, kind: "grammar", lessons: [
          { title: "Complete and Simple Subjects", page: 34 },
          { title: "Nouns in Subjects", page: 36 },
          { title: "Combining Sentences: Compound Subjects", page: 38 },
          { title: "Chapter 2 Review", page: 42, review: true },
        ]},
        { n: 3, name: "Writer's Craft: Personal Voice", page: 44, kind: "craft", lessons: [
          { title: "Writer's Craft: Personal Voice", page: 44 },
        ]},
        { n: 4, name: "Predicates and Verbs", page: 52, kind: "grammar", lessons: [
          { title: "Complete and Simple Predicates", page: 52 },
          { title: "Verbs in Predicates", page: 54 },
          { title: "Combining Sentences: Compound Predicates", page: 56 },
          { title: "Chapter 4 Review", page: 60, review: true },
        ]},
        { n: 5, name: "Simple and Compound Sentences", page: 62, kind: "grammar", lessons: [
          { title: "Simple and Compound Sentences", page: 62 },
          { title: "Conjunctions in Compound Sentences", page: 64 },
          { title: "Combining Sentences: Semicolons and Conjunctions", page: 66 },
          { title: "Chapter 5 Review", page: 70, review: true },
        ]},
        { n: 6, name: "Writing Workshop: Personal Narrative", page: 72, kind: "workshop", lessons: [
          { title: "Writing Workshop: Personal Narrative", page: 72 },
        ]},
      ],
      unitReview: { title: "Unit 1 Grammar Review", page: 86 },
    },

    /* ═══════════════ UNIT 2 — where the verbs lesson actually lives ═══════ */
    { n: 2, name: "More About Nouns and Verbs", grammar: "More About Nouns and Verbs",
      writing: "Informative Writing: Explanation", theme: "Social Studies", page: 92,
      chapters: [
        { n: 7, name: "More About Nouns", page: 94, kind: "grammar", lessons: [
          { title: "Common and Proper Nouns", page: 94 },
          { title: "Singular and Plural Nouns", page: 96 },
          { title: "Abbreviations", page: 98 },
          { title: "Chapter 7 Review", page: 102, review: true },
        ]},
        { n: 8, name: "Possessive Nouns", page: 104, kind: "grammar", lessons: [
          { title: "Singular Possessive Nouns", page: 104 },
          { title: "Plural Possessive Nouns", page: 106 },
          { title: "Apostrophes in Possessive Nouns", page: 108 },
          { title: "Chapter 8 Review", page: 112, review: true },
        ]},
        { n: 9, name: "Writer's Craft: Paragraphing", page: 114, kind: "craft", lessons: [
          { title: "Writer's Craft: Paragraphing", page: 114 },
        ]},

        /* 🚨 CHAPTER 10 IS THE ONE WE HAVE ALREADY BUILT, AND IT IS UNIT 2,
           NOT UNIT 1 LESSON 1. The live lesson is eyebrowed "Parts of Speech
           · Unit 1 · Lesson 1", which came from nothing but a guess made
           before there was a book. Paul, 2026-09-03: "we need it to be near
           the end if we're going to do that." The book puts it at page 122
           of 599 — a fifth of the way in, after sentences, subjects,
           predicates and nouns. That is the correct place and the eyebrow
           should say so.

           ⚠️ TERMINOLOGY SEAM. Harcourt says LINKING verbs. Our lesson says
           BEING verbs. They are not synonyms: every form of `be` is a
           linking verb, but `seem`, `look` and `feel` are linking verbs too
           and are NOT being verbs. Our lesson deliberately covers only the
           eight forms of `be` and threw out "Those instruments look
           expensive" for exactly that reason. So the built lesson maps to
           Harcourt's FIRST TWO teaching pages plus part of the third, and
           "Linking Verbs" proper is still owed as its own lesson. */
        { n: 10, name: "Action Verbs and Linking Verbs", page: 122, kind: "grammar", lessons: [
          { title: "Action Verbs", page: 122, slug: "verbs-action-and-being",
            note: "BUILT. Covers action verbs AND the eight forms of be. Harcourt splits " +
                  "those across pages 122 and 126; our lesson teaches them together because " +
                  "the two kinds only make sense against each other." },
          { title: "Linking Verbs", page: 124,
            note: "NOT YET BUILT, and NOT covered by the lesson above. This is linking verbs " +
                  "beyond be — seem, look, feel, become. The built lesson excludes them on purpose." },
          { title: "Using Forms of the Verb Be", page: 126,
            note: "Largely absorbed by the built lesson. Check the page before building; it may " +
                  "only need the agreement half, which is a later skill anyway." },
          { title: "Chapter 10 Review", page: 130, review: true },
        ]},

        { n: 11, name: "Main Verbs and Helping Verbs", page: 132, kind: "grammar", lessons: [
          { title: "Verb Phrases", page: 132 },
          { title: "Main Verbs and Helping Verbs", page: 134,
            note: "The built verbs lesson's teacher notes promise this one — it tells the " +
                  "parent that in 'The dog is running', is helps running and helping verbs " +
                  "come later. This is later. Do not leave it unbuilt indefinitely." },
          { title: "Contractions with Not", page: 136 },
          { title: "Chapter 11 Review", page: 140, review: true },
        ]},
        { n: 12, name: "Writing Workshop: How-to Essay", page: 142, kind: "workshop", lessons: [
          { title: "Writing Workshop: How-to Essay", page: 142 },
        ]},
      ],
      unitReview: { title: "Unit 2 Grammar Review", page: 154 },
      cumulative: { title: "Cumulative Review: Units 1-2", page: 160 },
    },

    /* ═══════════════ UNIT 3 ═══════════════ */
    { n: 3, name: "More About Verbs", grammar: "More About Verbs",
      writing: "Persuasive Writing", theme: "Science", page: 164,
      chapters: [
        { n: 13, name: "The Simple Tenses", page: 166, kind: "grammar", lessons: [
          { title: "Past, Present, and Future Tense", page: 166 },
          { title: "Present Tense", page: 168 },
          { title: "Subject-Verb Agreement", page: 170 },
          { title: "Chapter 13 Review", page: 174, review: true },
        ]},
        { n: 14, name: "More About Verb Tenses", page: 176, kind: "grammar", lessons: [
          { title: "Past Tense and Future Tense", page: 176 },
          { title: "Principal Parts of Verbs", page: 178 },
          { title: "Using Do and See Correctly", page: 180 },
          { title: "Chapter 14 Review", page: 184, review: true },
        ]},
        { n: 15, name: "Writer's Craft: Elaboration", page: 186, kind: "craft", lessons: [
          { title: "Writer's Craft: Elaboration", page: 186 },
        ]},
        { n: 16, name: "Irregular Verbs", page: 194, kind: "grammar", lessons: [
          { title: "Regular and Irregular Verbs", page: 194 },
          { title: "More Irregular Verbs", page: 196 },
          { title: "Commonly Misused Verbs", page: 198 },
          { title: "Chapter 16 Review", page: 202, review: true },
        ]},
        { n: 17, name: "The Perfect Tenses", page: 204, kind: "grammar", lessons: [
          { title: "Present Perfect and Past Perfect Tenses", page: 204 },
          { title: "Future Perfect Tense", page: 206 },
          { title: "Sequence of Tenses", page: 208 },
          { title: "Chapter 17 Review", page: 212, review: true },
        ]},
        { n: 18, name: "Writing Workshop: Persuasive Essay", page: 214, kind: "workshop", lessons: [
          { title: "Writing Workshop: Persuasive Essay", page: 214 },
        ]},
      ],
      unitReview: { title: "Unit 3 Grammar Review", page: 226 },
    },

    /* ═══════════════ UNIT 4 ═══════════════ */
    { n: 4, name: "Pronouns, Adjectives, and Adverbs", grammar: "Pronouns, Adjectives, and Adverbs",
      writing: "Informative Writing: Classification", theme: "Health", page: 232,
      chapters: [
        { n: 19, name: "Pronouns", page: 234, kind: "grammar", lessons: [
          { title: "Subject Pronouns", page: 234 },
          { title: "Object Pronouns", page: 236 },
          { title: "Pronoun-Antecedent Agreement", page: 238 },
          { title: "Chapter 19 Review", page: 242, review: true },
        ]},
        { n: 20, name: "More About Pronouns", page: 244, kind: "grammar", lessons: [
          { title: "Possessive Pronouns", page: 244 },
          { title: "Reflexive Pronouns", page: 246 },
          { title: "Contractions with Pronouns", page: 248 },
          { title: "Chapter 20 Review", page: 252, review: true },
        ]},
        { n: 21, name: "Writer's Craft: Effective Sentences", page: 254, kind: "craft", lessons: [
          { title: "Writer's Craft: Effective Sentences", page: 254 },
        ]},
        { n: 22, name: "Adjectives and Adverbs", page: 262, kind: "grammar", lessons: [
          { title: "Adjectives", page: 262 },
          { title: "Adverbs", page: 264 },
          { title: "Adjective or Adverb?", page: 266 },
          { title: "Chapter 22 Review", page: 270, review: true },
        ]},
        { n: 23, name: "More About Adjectives and Adverbs", page: 272, kind: "grammar", lessons: [
          { title: "Other Kinds of Adverbs", page: 272 },
          { title: "Comparing with Adjectives and Adverbs", page: 274 },
          { title: "Using Good and Well", page: 276 },
          { title: "Chapter 23 Review", page: 280, review: true },
        ]},
        { n: 24, name: "Writing Workshop: Comparison/Contrast Essay", page: 282, kind: "workshop", lessons: [
          { title: "Writing Workshop: Comparison/Contrast Essay", page: 282 },
        ]},
      ],
      unitReview: { title: "Unit 4 Grammar Review", page: 296 },
      cumulative: { title: "Cumulative Review: Units 1-4", page: 302 },
    },

    /* ═══════════════ UNIT 5 ═══════════════ */
    { n: 5, name: "Phrases and Clauses", grammar: "Phrases and Clauses",
      writing: "Research Report", theme: "Social Studies", page: 308,
      chapters: [
        { n: 25, name: "Prepositions", page: 310, kind: "grammar", lessons: [
          { title: "Prepositions", page: 310 },
          { title: "Object of the Preposition", page: 312 },
          { title: "Expanding Sentences with Prepositional Phrases", page: 314 },
          { title: "Chapter 25 Review", page: 318, review: true },
        ]},
        { n: 26, name: "Phrases and Clauses", page: 320, kind: "grammar", lessons: [
          { title: "Phrase or Clause?", page: 320 },
          { title: "Independent and Dependent Clauses", page: 322 },
          { title: "Combining Independent and Dependent Clauses", page: 324 },
          { title: "Chapter 26 Review", page: 328, review: true },
        ]},
        { n: 27, name: "Writer's Craft: Organizing Information", page: 330, kind: "craft", lessons: [
          { title: "Writer's Craft: Organizing Information", page: 330 },
        ]},
        { n: 28, name: "Complex Sentences", page: 338, kind: "grammar", lessons: [
          { title: "Compound and Complex Sentences", page: 338 },
          { title: "More About Complex Sentences", page: 340 },
          { title: "Sentence Variety", page: 342 },
          { title: "Chapter 28 Review", page: 346, review: true },
        ]},
        { n: 29, name: "More About Sentences", page: 348, kind: "grammar", lessons: [
          { title: "Sentence Fragments", page: 348 },
          { title: "Run-on Sentences and Comma Splices", page: 350 },
          { title: "Punctuating Compound and Complex Sentences", page: 352 },
          { title: "Chapter 29 Review", page: 356, review: true },
        ]},
        { n: 30, name: "Writing Workshop: Research Report", page: 358, kind: "workshop", lessons: [
          { title: "Writing Workshop: Research Report", page: 358 },
        ]},
      ],
      unitReview: { title: "Unit 5 Grammar Review", page: 372 },
    },

    /* ═══════════════ UNIT 6 ═══════════════ */
    { n: 6, name: "Usage and Mechanics", grammar: "Usage and Mechanics",
      writing: "Expressive Writing", theme: "Arts/Creativity", page: 378,
      chapters: [
        { n: 31, name: "Commas", page: 380, kind: "grammar", lessons: [
          { title: "Commas", page: 380 },
          { title: "More About Commas", page: 382 },
          { title: "Using Commas with Appositives", page: 384 },
          { title: "Chapter 31 Review", page: 388, review: true },
        ]},
        { n: 32, name: "Quotation Marks and Colons", page: 390, kind: "grammar", lessons: [
          { title: "Using Quotation Marks", page: 390 },
          { title: "More About Quotation Marks", page: 392 },
          { title: "Colons", page: 394 },
          { title: "Chapter 32 Review", page: 398, review: true },
        ]},
        { n: 33, name: "Writer's Craft: Word Choice", page: 400, kind: "craft", lessons: [
          { title: "Writer's Craft: Word Choice", page: 400 },
        ]},
        { n: 34, name: "More About Punctuation", page: 408, kind: "grammar", lessons: [
          { title: "Punctuating Titles", page: 408 },
          { title: "Capitalizing Words in Titles", page: 410 },
          { title: "Hyphens", page: 412 },
          { title: "Chapter 34 Review", page: 416, review: true },
        ]},
        { n: 35, name: "Usage Problems", page: 418, kind: "grammar", lessons: [
          { title: "Negatives and Double Negatives", page: 418 },
          { title: "Using I and Me", page: 420 },
          { title: "Commonly Confused Words", page: 422 },
          { title: "Chapter 35 Review", page: 426, review: true },
        ]},
        { n: 36, name: "Writing Workshop: Short Story", page: 428, kind: "workshop", lessons: [
          { title: "Writing Workshop: Short Story", page: 428 },
        ]},
      ],
      unitReview: { title: "Unit 6 Grammar Review", page: 440 },
      cumulative: { title: "Cumulative Review: Units 1-6", page: 446 },
    },
  ],
};

/* ─────────────────────────────────────────────────────────────────────────
   GRADE 4 — Houghton Mifflin English, Texas Edition, 2001.
   `houghtonmiffline0000unse_d6e1` · ISBN 0618054901 · 656 pages · BORROW-ONLY.

   ⛔ NOT TRANSCRIBED YET. The contents pages have not been opened, and
   inventing them would defeat the point of this file. Paul, 2026-09-03,
   chose both books; grade 3 was read first because that is where the one
   built lesson sits. Open the book, read the contents, fill this in.
   ───────────────────────────────────────────────────────────────────────── */
const GRADE4 = {
  grade: 4,
  book: {
    title: "Houghton Mifflin English",
    edition: "Texas Edition",
    publisher: "Houghton Mifflin",
    year: 2001,
    isbn: "0618054901",
    archive: "houghtonmiffline0000unse_d6e1",
    pages: 656,
    access: "borrow-only",
  },
  /* 🚨 THE SCAN IS THE TEACHER'S EDITION, not the student text. Its pages carry
     "Lesson Objective" and "Focus on Instruction" panels wrapped around the
     student page. That is a BONUS, not a problem — it is the teaching half the
     Spectrum workbooks are missing — but know what you are reading.

     ⚠️ HM GRADE 4 SAYS "BEING VERBS", HARCOURT GRADE 3 SAYS "LINKING VERBS".
     Confirmed from HM's own index: "Being verbs, 114-115, 121, 122, 133, 157".
     So the wording in our built lesson matches grade 4, not grade 3. Per the
     rule in ROADMAP.md the grade a lesson sits on wins, and that lesson sits on
     grade 3 — but this is the seam to watch when the two shelves meet.

     ⚠️ HM SPLITS WHAT HARCOURT JOINS. Action Verbs is Unit 3 Lesson 1 (p96) and
     The Special Verb be is Unit 3 Lesson 9 (p114) — thirteen pages and eight
     lessons apart. Harcourt teaches both inside one chapter. Our lesson teaches
     them together. Neither book is wrong; do not "correct" one to the other.

     ⛔ INCOMPLETE, AND DELIBERATELY SO. Three gaps below are marked `gap: true`.
     The scan skips pages and several front-matter leaves came back blank, so
     rather than invent plausible lesson titles the gaps are recorded as gaps.
     🚨 DO NOT FILL THESE FROM MEMORY OR FROM THE GRADE 3 BOOK. Open the pages. */
  part1: "Grammar",
  units: [
    { n: 1, name: "The Sentence", page: null, gap: true,
      note: "⛔ NOT READ. Its contents leaf did not scan — pages n6 and n40 came " +
            "back blank. Unit 2 starts at page 63, so Unit 1 occupies roughly " +
            "pages 1-62, but NO lesson title here is confirmed. Open the book." },

    { n: 2, name: "Nouns", page: 63, lessons: [
      { n: 1, title: "What Is a Noun?", page: 64 },
      { n: 2, title: "Common and Proper Nouns", page: 66 },
      { title: "Writing with Nouns", book: "Revising Strategies: Writing with Nouns", page: 68, craft: true },
      { n: 3, title: "Singular and Plural Nouns", page: 70 },
      { n: 4, title: "Nouns Ending with y", page: 72 },
      { n: 5, title: "More Plural Nouns", page: 74 },
      { n: 6, title: "Singular Possessive Nouns", page: 76 },
      { n: 7, title: "Plural Possessive Nouns", page: 78 },
      { title: "Using Exact Nouns", book: "Revising Strategies: Using Exact Nouns", page: 80, craft: true },
      { title: "Unit 2 Review: Nouns", book: "Unit 2 Checkup", page: 82, review: true },
    ]},

    /* ⭐ THE UNIT OUR BUILT LESSON WOULD LAND IN IF IT EVER MOVES TO GRADE 4.
       Action Verbs is Lesson 1 here, page 96 — much earlier in its unit than
       Harcourt's Chapter 10, because HM gives verbs a whole unit of their own. */
    { n: 3, name: "Verbs", page: 95, lessons: [
      { n: 1, title: "Action Verbs", page: 96 },
      { n: 2, title: "Main Verbs and Helping Verbs", page: 98 },
      { n: 3, title: "Present, Past, and Future", page: 100 },
      { title: "Writing with Verbs", book: "Revising Strategies: Writing with Verbs", page: 102, craft: true },
      { n: 4, title: "Subject-Verb Agreement", page: 104 },
      { n: 5, title: "Spelling the Present Tense", page: 106 },
      { n: 6, title: "Spelling the Past Tense", page: 108 },
      { n: 7, title: "The Past with Helping Verbs", page: 110 },
      { n: 8, title: "Irregular Verbs", page: 112 },
      { n: 9, title: "The Special Verb Be", page: 114 },
      { n: 10, title: "Contractions with Not", page: 116 },
      { title: "Using Exact Verbs", book: "Revising Strategies: Using Exact Verbs", page: 118, craft: true },
      { title: "Unit 3 Review: Verbs", book: "Unit 3 Checkup", page: 120, review: true },
    ]},

    { n: 4, name: "Adjectives", page: 135, partial: true,
      note: "⚠️ PARTIAL. Lessons 2 and 3 sit in a fold the scan lost. Everything " +
            "below is confirmed; the two missing numbers are NOT guessed.",
      lessons: [
        { n: 1, title: "What Is an Adjective?", page: 136 },
        { title: "Writing with Adjectives", book: "Revising Strategies: Writing with Adjectives", page: 138, craft: true },
        { n: 2, title: null, page: null, gap: true },
        { n: 3, title: null, page: null, gap: true },
        { n: 4, title: "Making Comparisons", page: 142 },
        { n: 5, title: "Comparing with More and Most", page: 144 },
        { n: 6, title: "Comparing with Good and Bad", page: 146 },
        { title: "Using Exact Adjectives", book: "Revising Strategies: Using Exact Adjectives", page: 148, craft: true },
      ]},

    { n: 5, name: "Capitalization and Punctuation", page: 165, lessons: [
      { n: 1, title: "Correct Sentences", page: 166 },
      { title: "Writing Good Sentences", book: "Revising Strategies: Writing Good Sentences", page: 168, craft: true },
      { n: 2, title: "Names of People and Pets", page: 170 },
      { n: 3, title: "Names of Places and Things", page: 172 },
      { n: 4, title: "Abbreviations", page: 174 },
      { n: 5, title: "Commas in a Series", page: 176 },
      { title: "Combining Sentences to Make a Series", book: "Revising Strategies: Combining Sentences to Make a Series", page: 178, craft: true },
      { n: 6, title: "More Uses for Commas", page: 180 },
      { n: 7, title: "Quotation Marks", page: 182 },
      { n: 8, title: "Quotations", page: 184 },
      { n: 9, title: "Titles", page: 186 },
      { title: "Unit 5 Review: Capitalization and Punctuation", book: "Unit 5 Checkup", page: 189, review: true },
    ]},

    { n: 6, name: "Pronouns", page: 203, partial: true,
      note: "⚠️ PARTIAL. Lessons after 3 are cut off by the fold. The unit's tail " +
            "is confirmed (Homophones 220, Checkup 222), the middle is not.",
      lessons: [
        { n: 1, title: "What Is a Pronoun?", page: 204 },
        { n: 2, title: "Subject Pronouns", page: 206 },
        { n: 3, title: "Object Pronouns", page: 208 },
        { title: "Writing with Pronouns", book: "Revising Strategies: Writing with Pronouns", page: 210, craft: true },
        { n: 4, title: null, page: null, gap: true },
        { title: "Homophones", book: "Revising Strategies: Homophones", page: 220, craft: true },
        { title: "Unit 6 Review: Pronouns", book: "Unit 6 Checkup", page: 222, review: true },
      ]},

    { n: 7, name: "Adverbs and Prepositions", page: 233, lessons: [
      { n: 1, title: "What Is an Adverb?", page: 234 },
      { title: "Writing with Adverbs", book: "Revising Strategies: Writing with Adverbs", page: 236, craft: true },
      { n: 2, title: "Comparing with Adverbs", page: 238 },
      { n: 3, title: "Using Good and Well", page: 240 },
      { n: 4, title: "Negatives", page: 242 },
      { n: 5, title: "What Is a Preposition?", page: 244 },
      { title: "Writing with Prepositions", book: "Revising Strategies: Writing with Prepositions", page: 246, craft: true },
      { title: "Changing Meaning with Adverbs", book: "Revising Strategies: Changing Meaning with Adverbs", page: 248, craft: true },
      { title: "Unit 7 Review: Prepositional Phrases", book: "Unit 7 Checkup", page: 250, review: true },
    ]},
  ],

  /* PART 2 is "Writing, Listening, Speaking, and Viewing" — Unit 8 Writing a
     Personal Narrative (p254), Unit 9 Writing a Story (p291), and more beyond.
     ⛔ NOT TRANSCRIBED. Grammar is what the site builds from today. */
  part2: { name: "Writing, Listening, Speaking, and Viewing", transcribed: false },
};

/* ─────────────────────────────────────────────────────────────────────────
   GRADE 7 — Houghton Mifflin English, 2001. Robert Rueda.
   `houghtonmiffline0000rued` · 775 leaves · BORROW-ONLY · Teacher's Edition.

   ⭐ THE SHELF KOLTEN IS ACTUALLY ON. Grades 3 and 4 exist so a skill can be
   taught at the grade it belongs to; this is the year he is in.

   Part 1, "Grammar, Usage, and Mechanics", is EIGHT units and starts at
   page 30 with "Why Learn Grammar?". Every unit banner below was read off
   the contents pages on 2026-09-03 — including the ones OCR could not see,
   because the banners are white-on-blue art rather than text.

   ⚠️ UNIT 4 IS CALLED "MODIFIERS", NOT "ADJECTIVES AND ADVERBS". Its lesson
   list opens with Adjectives and Adverbs, so the obvious guess is wrong and
   was very nearly written down. That is exactly why the banners get checked.

   ⚠️ SIXTEEN LESSONS IN UNIT 3. The split rule matters most here: Verbs runs
   from Kinds of Verbs to bring/take, let/leave, lend/loan. One lesson each.
   ───────────────────────────────────────────────────────────────────────── */
const GRADE7 = {
  grade: 7,
  book: {
    title: "Houghton Mifflin English",
    authors: "Robert Rueda",
    publisher: "Houghton Mifflin",
    year: 2001,
    archive: "houghtonmiffline0000rued",
    pages: 775,
    access: "borrow-only",
    edition: "Teacher's Edition",
  },
  part1: "Grammar, Usage, and Mechanics",
  units: [
    { n: 1, name: "The Sentence", page: 31, lessons: [
      /* 🚨 `slug` IS WHAT TURNS A SLOT INTO A LINK. unitPager() looks the lesson
         up by it; without one the card renders as "Not built yet" no matter how
         finished the page is. Built 2026-09-04 and the card stayed dead until
         this line was added - Paul: "I can't click on it on the website."
         ⚠️ Adding a lesson to lessons.js is only half the job. The outline has
         to point at it too. */
      { n: 1, title: "Kinds of Sentences", page: 32, slug: "english/kinds-of-sentences" },
      { title: "Writing Good Sentences", book: "Revising Strategies: Writing Good Sentences", page: 35, craft: true,
        slug: "english/writing-good-sentences" },
      { n: 2, title: "Complete Subjects and Complete Predicates", page: 37, slug: "english/complete-subjects-and-predicates" },
      { n: 3, title: "Simple Subjects and Simple Predicates", page: 40, slug: "english/simple-subjects-and-simple-predicates" },
      { title: "Forming Compound Subjects and Predicates", book: "Revising Strategies: Forming Compound Subjects and Predicates", page: 43, craft: true,
        slug: "english/forming-compound-subjects-and-predicates" },
      { n: 4, title: "Finding the Subject", page: 45, slug: "english/finding-the-subject" },
      { n: 5, title: "Conjunctions", page: 48, slug: "english/conjunctions" },
      { n: 6, title: "Fragments and Run-ons", page: 51, slug: "english/fragments-and-run-ons" },
      { title: "Forming Compound and Complex Sentences", book: "Revising Strategies: Forming Compound and Complex Sentences", page: 55, craft: true,
        slug: "english/forming-compound-and-complex-sentences" },
      { title: "Unit 1 Review: The Sentence", book: "Unit 1 Checkup", page: 58, review: true,
        slug: "english/unit-1-review" },
    ]},

    { n: 2, name: "Nouns", page: 69, lessons: [
      { n: 1, title: "Kinds of Nouns", page: 70, slug: "english/kinds-of-nouns" },
      { n: 2, title: "Collective and Compound Nouns", page: 73, slug: "english/collective-and-compound-nouns" },
      { n: 3, title: "Singular and Plural Nouns", page: 76 },
      { title: "Writing with Nouns", book: "Revising Strategies: Writing with Nouns", page: 79, craft: true },
      { n: 4, title: "Possessive Nouns", page: 81 },
      { title: "Writing with Possessive Nouns", book: "Revising Strategies: Writing with Possessive Nouns", page: 84, craft: true },
      { title: "Exact Nouns", book: "Revising Strategies: Exact Nouns", page: 86, craft: true },
      { title: "Unit 2 Review: Nouns", book: "Unit 2 Checkup", page: 88, review: true },
    ]},

    /* 🚨 SIXTEEN LESSONS. The biggest unit in any of the four books, and the
       one that carries the skill our only built lesson teaches — though at
       grade 7 the treatment is far past action-versus-being. */
    { n: 3, name: "Verbs", page: 99, lessons: [
      { n: 1, title: "Kinds of Verbs", page: 100 },
      { n: 2, title: "Verb Phrases", page: 104 },
      { n: 3, title: "Simple Verb Tenses", page: 107 },
      { n: 4, title: "Be, Have, and Do", page: 110 },
      { n: 5, title: "Perfect Tenses", page: 113 },
      { n: 6, title: "Irregular Verbs", page: 117 },
      { n: 7, title: "More Irregular Verbs", page: 120 },
      { n: 8, title: "Progressive Forms", page: 124 },
      { title: "Writing with Verbs", book: "Revising Strategies: Writing with Verbs", page: 127, craft: true },
      { n: 9, title: "Transitive and Intransitive Verbs", page: 129 },
      { n: 10, title: "Direct and Indirect Objects", page: 132 },
      { n: 11, title: "Predicate Nouns and Predicate Adjectives", page: 136 },
      { n: 12, title: "Active and Passive Voices", page: 139 },
      { title: "Writing with Verbs (Voice)", book: "Revising Strategies: Writing with Verbs (Voice)", page: 142, craft: true },
      { n: 13, title: "Subject-Verb Agreement", page: 144 },
      { n: 14, title: "Inverted and Interrupted Order", page: 147 },
      { n: 15, title: "Rise/Raise, Lie/Lay, Sit/Set", page: 150 },
      { n: 16, title: "Bring/Take, Let/Leave, Lend/Loan", page: 153 },
      { title: "Choosing Different Verbs", book: "Revising Strategies: Choosing Different Verbs", page: 156, craft: true },
      { title: "Unit 3 Review: Verbs", book: "Unit 3 Checkup", page: 158, review: true },
    ]},

    { n: 4, name: "Modifiers", page: 179, lessons: [
      { n: 1, title: "Adjectives", page: 180 },
      { title: "Writing with Adjectives", book: "Revising Strategies: Writing with Adjectives", page: 184, craft: true },
      { n: 2, title: "Comparing with Adjectives", page: 186 },
      { n: 3, title: "Adverbs", page: 190 },
      { title: "Writing with Adverbs", book: "Revising Strategies: Writing with Adverbs", page: 193, craft: true },
      { n: 4, title: "Comparing with Adverbs", page: 195 },
      { n: 5, title: "Negatives", page: 198 },
      { n: 6, title: "Adjective or Adverb?", page: 201 },
      { title: "Choosing Different Adjectives and Adverbs", book: "Revising Strategies: Choosing Different Adjectives and Adverbs", page: 204, craft: true },
      { title: "Unit 4 Review: Modifiers", book: "Unit 4 Checkup", page: 206, review: true },
    ]},

    { n: 5, name: "Capitalization and Punctuation", page: 221, lessons: [
      { n: 1, title: "Correct Sentences", page: 222 },
      { n: 2, title: "Proper Nouns and Proper Adjectives", page: 224 },
      { n: 3, title: "Interjections", page: 228 },
      { n: 4, title: "Uses for Commas", page: 230 },
      { title: "Writing Sentences with Commas", book: "Revising Strategies: Writing Sentences with Commas", page: 233, craft: true },
      { n: 5, title: "More Uses for Commas", page: 235 },
      { n: 6, title: "Dates, Addresses, and Letters", page: 238 },
      { n: 7, title: "Direct Quotations", page: 241 },
      { n: 8, title: "Titles", page: 244 },
      { n: 9, title: "Semicolons and Colons", page: 247 },
      { title: "Writing with Colons and Semicolons", book: "Revising Strategies: Writing with Colons and Semicolons", page: 250, craft: true },
      { n: 10, title: "Abbreviations", page: 252 },
      { n: 11, title: "Apostrophes", page: 255 },
      { n: 12, title: "Hyphens, Dashes, and Parentheses", page: 258 },
      { title: "Unit 5 Review: Capitalization and Punctuation", book: "Unit 5 Checkup", page: 262, review: true },
    ]},

    { n: 6, name: "Pronouns", page: 279, lessons: [
      { n: 1, title: "Pronouns and Antecedents", page: 280 },
      { title: "Writing Clearly with Pronouns", book: "Revising Strategies: Writing Clearly with Pronouns", page: 283, craft: true },
      { n: 2, title: "Personal Pronouns", page: 285 },
      { n: 3, title: "Subject and Object Pronouns", page: 288 },
      { n: 4, title: "Pronouns in Compound Subjects and Objects", page: 291 },
      { n: 5, title: "Possessive Pronouns", page: 293 },
      { n: 6, title: "Interrogative Pronouns", page: 296 },
      { n: 7, title: "Demonstrative Pronouns", page: 299 },
      { n: 8, title: "Indefinite Pronouns", page: 302 },
      { n: 9, title: "Reflexive and Intensive Pronouns", page: 306 },
      { title: "Homophones", book: "Revising Strategies: Homophones", page: 309, craft: true },
      { title: "Unit 6 Review: Pronouns", book: "Unit 6 Checkup", page: 311, review: true },
    ]},

    { n: 7, name: "Prepositional Phrases", page: 325, lessons: [
      { n: 1, title: "Prepositional Phrases", page: 326 },
      { n: 2, title: "Pronouns After Prepositions", page: 330 },
      { n: 3, title: "Adjective Phrases", page: 333 },
      { n: 4, title: "Adverb Phrases", page: 336 },
      { n: 5, title: "Placing Phrases Correctly", page: 340 },
      { title: "Writing with Prepositional Phrases", book: "Revising Strategies: Writing with Prepositional Phrases", page: 343, craft: true },
      { n: 6, title: "Choosing Correct Prepositions", page: 345 },
      { title: "Idioms", book: "Revising Strategies: Idioms", page: 348, craft: true },
      { title: "Unit 7 Review: Prepositional Phrases", book: "Unit 7 Checkup", page: 350, review: true },
    ]},

    { n: 8, name: "Complex Sentences", page: 361, lessons: [
      { n: 1, title: "Clauses", page: 362 },
      { n: 2, title: "Compound and Complex Sentences", page: 365 },
      { title: "Forming Complex and Compound-Complex Sentences", book: "Revising Strategies: Forming Complex and Compound-Complex Sentences", page: 368, craft: true },
      { title: "Unit 8 Review: Complex Sentences", book: "Unit 8 Checkup", page: 371, review: true },
    ]},
  ],

  /* PART 2 is "Writing, Listening, Speaking, and Viewing" — the writing half.
     ⛔ NOT TRANSCRIBED. Grammar is what the site builds from today, and Paul
     counted fourteen units in the whole book, so Part 2 holds the other six. */
  part2: { name: "Writing, Listening, Speaking, and Viewing", transcribed: false },
};

/* ─────────────────────────────────────────────────────────────────────────
   GRADE 8 — ⛔ NO BOOK CHOSEN YET. Paul, 2026-09-03: grades 7 and 8 next,
   5 and 6 skipped for now. The grade 7 volume above is the obvious sibling
   to look for, but the grade 8 student text has NOT been found on
   archive.org — the only grade 8 records turned up so far are "expanded set"
   supplements of 118 and 174 pages, which are the same workbook-not-textbook
   trap that ruled out Houghton Mifflin for grade 3.
   🚨 Find a real student text before writing anything here.
   ───────────────────────────────────────────────────────────────────────── */
const GRADE8 = {
  grade: 8,
  book: null,
  units: [],
};

/* ─────────────────────────────────────────────────────────────────────────
   HOLT 7 — Holt, Elements of Literature, First Course, 2000.
   `elementsoflitera0000unse_i0h7` · 920 leaves · BORROW-ONLY · Texas Annotated
   Teacher's Edition. Printed page N is leaf N + 75 in Collection One.

   ⭐ KOLTEN'S 7TH GRADE ENGLISH FROM WEEK 6 ON. Paul, 2026-10-05: the Houghton
   Mifflin course above is grammar only and covered 3 of Missouri's 40 grade 7
   ELA standards. Holt replaces it, numbered Unit 1 onward, "because I don't
   want to start Kolten in a lesson that is in the middle."

   🚨 THE STRUCTURE IS THE BOOK'S OWN, NOT MINE. Paul: "you should have read the
   index how each unit is structured." Every collection opens with a Collection
   Planning Guide, and its SKILLS FOCUS table lists one ROW per selection or
   feature, each carrying seven strands: reading skill, element of literature,
   language/grammar, vocabulary/spelling, writing, listening/speaking, viewing.
   Transcribed row by row off those tables on 2026-10-05 (leaves 72, 178, 270,
   352, 424, 510, 590, 690). So:
     · A LESSON IS BUILT FROM A ROW. The element is the objective, the reading
       skill is how he reads, and the row's grammar and vocabulary travel WITH
       it. Nothing is pulled out of its row into a lesson of its own.
       ⚠️ But not every row becomes a lesson: one lesson per row was 116 lessons,
       too many for a year. Which rows made the cut, and why, is the comment below.
     · `title` names the SKILL, `book` names the selection. Most selections are
       copyrighted, and a lesson named after its story is the wrong lesson
       (/teach-plan). The skill gets taught on a public-domain text instead.
     · `pd: true` only where the text is known to be public domain. Unmarked
       means CHECK before building, not "copyrighted".
     · Rikki-tikki-tavi is split in two (pp. 2-10, 11-21). It is the longest read.
     · Every unit ends in a Unit Review (BEHAVIOR: every unit ends with a review).
   ───────────────────────────────────────────────────────────────────────── */
/* ⭐ STANDARDS FIRST, BOOK SECOND. Paul, 2026-10-05: "look at the Missouri
   standards what the student needs to cover ... match what needs to be learned
   and fit it in our core lesson and unit structure ... don't give the student
   too much to handle." So this is NOT one lesson per Skills Focus row (that
   was 116 lessons, 46 weeks at our pace). It is the rows that teach Missouri's
   grade 7 ELA standards (tools/mls-grade-7.js), fitted to the year shape:
   5 English lessons per two weeks, 36 weeks, about 88 slots.

   THE FOUR FOLDING RULES - each one follows the book's own pairing:
     1. A one-page Reading Skills and Strategies or Elements of Literature
        feature joins the selection after it. The book teaches the term on the
        one page and practises it on the next selection.
     2. The Sentence Workshop becomes the REVISE half of that collection's
        Writer's Workshop. It sits on the page right after it in every unit.
     3. Every Writer's Workshop is TWO lessons: plan and draft, then revise.
        Missouri's writing standards (7.W.2) were all gaps.
     4. No Questions Asked, most Reading for Life and Learning for Life rows
        are dropped UNLESS they carry a gap standard (research, persuasion,
        speaking). Independent reading (7.RL.3.D) is every lesson already.

   `pages` is where to read when this lesson is BUILT. `std` is the Missouri
   code it is there to cover. `title` names the SKILL, `book` the selection.
   `pd: true` only where the text is known public domain; anything else gets
   its skill taught on a public-domain text. The full row-by-row Skills Focus
   transcription lives in Projects/kolten-homeschool/plans/holt-7-course-plan.md. */
const L = (title, book, pages, std, o) => Object.assign({ title, book, pages, page: +String(pages).split("-")[0], std }, o || {});
const REVIEW = (n, name) => ({ title: "Unit " + n + " Review: " + name, book: "Collection " + n + " review", review: true });

const HOLT7 = {
  grade: 7,
  book: {
    title: "Elements of Literature, First Course",
    publisher: "Holt, Rinehart and Winston",
    year: 2000,
    archive: "elementsoflitera0000unse_i0h7",
    leaves: 920,
    access: "borrow-only",
    edition: "Texas Annotated Teacher's Edition",
  },
  units: [
    { n: 1, name: "Out Here on My Own", focus: "The Short Story", page: 1, lessons: [
      L("What Conflict Is", "Rikki-tikki-tavi, part 1 (Kipling)", "2-10", ["7.RL.2.D", "7.RL.1.A"], { pd: true, slug: "english/what-conflict-is" }),
      L("Conflicts and the Hero", "Rikki-tikki-tavi, part 2; Language Link: Specific Verbs", "11-21", ["7.RL.2.D", "7.RL.2.C"], { pd: true, slug: "english/conflicts-and-the-hero" }),
      L("The Story Arc", "Elements of Literature: The Short Story", "22-23", ["7.RL.2.A", "7.RL.2.D"], { slug: "english/the-story-arc" }),
      L("What a Symbol Is", "The Runaway (Frost)", "24-27", ["7.RL.1.B"], { pd: true, slug: "english/what-a-symbol-is" }),
      L("Finding the Theme", "Song of the Trees (Mildred D. Taylor)", "28-44", ["7.RL.1.D"], { slug: "english/finding-the-theme" }),
      L("Thinking About Your Reading", "RSS: Metacognition + The Smallest Dragonboy (McCaffrey)", "45-63", ["7.RL.3.D", "7.RL.2.D"], { slug: "english/thinking-about-your-reading" }),
      L("Suspense and Foreshadowing", "Three Skeleton Key (Toudouze)", "64-79", ["7.RL.2.A", "7.RL.1.A"], { slug: "english/suspense-and-foreshadowing" }),
      L("Reading a Character", "A Day's Wait (Hemingway)", "80-87", ["7.RL.1.A", "7.RL.2.D"], { slug: "english/reading-a-character" }),
      L("Writing a Short Story: Plan and Draft", "Writer's Workshop: Story", "94-97", ["7.W.2.A.a"], { slug: "english/writing-a-short-story-plan-and-draft" }),
      L("Writing a Short Story: Revise", "Writer's Workshop + Sentence Workshop: Fragments", "98-99", ["7.W.3.A.a", "7.W.3.A.c"], { slug: "english/writing-a-short-story-revise" }),
      Object.assign(REVIEW(1, "The Short Story"), { slug: "english/unit-1-review-the-short-story" }),
    ]},
    { n: 2, name: "Who Am I?", focus: "Autobiography and Nonfiction", page: 102, lessons: [
      L("Fact and Opinion in Autobiography", "from Homesick (Jean Fritz)", "104-120", ["7.RI.2.B", "7.RI.1.A", "7.RI.3.D"], { slug: "english/fact-and-opinion-in-autobiography" }),
      L("Kinds of Nonfiction", "Elements of Literature: Nonfiction", "121-122", ["7.RI.2.B"], { slug: "english/kinds-of-nonfiction" }),
      L("Comparing and Contrasting", "RSS: Comparing and Contrasting + from Barrio Boy (Galarza)", "123-133", ["7.RI.3.B", "7.RL.1.B"], { slug: "english/comparing-and-contrasting" }),
      L("Description and Word Choice", "Fish Cheeks (Amy Tan)", "134-143", ["7.RI.2.C"], { slug: "english/description-and-word-choice" }),
      L("Main Idea, Stated or Implied", "Names/Nombres (Julia Alvarez)", "144-151", ["7.RI.1.D"], { slug: "english/main-idea-stated-or-implied" }),
      L("Setting and Sensory Details", "The Naming of Names (Ray Bradbury)", "152-167", ["7.RL.2.D"], { slug: "english/setting-and-sensory-details" }),
      L("Figures of Speech", "I'm Nobody! (Emily Dickinson)", "168-171", ["7.RL.1.B", "7.RL.2.C"], { pd: true, slug: "english/figures-of-speech" }),
      L("Holding a Group Discussion", "Speaking and Listening Workshop: Group Discussion", "180-181", ["7.SL.1.A", "7.SL.1.C"], { slug: "english/holding-a-group-discussion" }),
      L("Writing About Your Life: Plan and Draft", "Writer's Workshop: Autobiographical Incident", "182-185", ["7.W.2.A.a"], { slug: "english/writing-about-your-life-plan-and-draft" }),
      L("Writing About Your Life: Revise", "Writer's Workshop + Sentence Workshop: Subordinate Clauses", "186-187", ["7.W.3.A.b"], { slug: "english/writing-about-your-life-revise" }),
      Object.assign(REVIEW(2, "Autobiography and Nonfiction"), { slug: "english/unit-2-review-autobiography-and-nonfiction" }),
    ]},
    { n: 3, name: "Do the Right Thing", focus: "Point of View and Argument", page: 190, lessons: [
      L("Foreshadowing and Internal Conflict", "After Twenty Years (O. Henry)", "192-201", ["7.RL.2.A", "7.RL.1.A"], { pd: true, slug: "english/foreshadowing-and-internal-conflict" }),
      L("Point of View","Elements of Literature: Point of View", "202-203", ["7.RL.2.B"], { slug: "english/point-of-view" }),
      L("Predictions and Flashback", "RSS: Making Predictions + A Mason-Dixon Memory (Clifton Davis)", "204-215", ["7.RI.2.A", "7.RI.3.C"], { slug: "english/predictions-and-flashback" }),
      L("Third-Person Limited Point of View", "The No-Guitar Blues (Gary Soto)", "216-225", ["7.RL.2.B"], { slug: "english/third-person-limited-point-of-view" }),
      L("Tone", "Madam and the Rent Man (Langston Hughes)", "226-229", ["7.RL.2.C"], { slug: "english/tone" }),
      L("First-Person Narrator and History", "Bargain (A. B. Guthrie)", "230-243", ["7.RL.2.B", "7.RL.3.B", "7.RL.3.C"], { slug: "english/first-person-narrator-and-history" }),
      /* ⏭️ SKIPPED FOR KOLTEN (Paul, 2026-12-07: "drop it and jump ahead"). Conflict was already taught
         in U1-L1, U1-L2 and 3-1, and Kolten said the lessons repeat. The row STAYS so the public plan keeps
         the book's order and weeks he already finished do not re-pace (removing it moved weeks 10-12).
         Never build or assign it for him; his English goes 3-6 → 3-8. */
      L("External and Internal Conflict", "Amigo Brothers (Piri Thomas)", "244-256", ["7.RL.2.D"]),
      L("Judging a Persuasive Message", "Reading for Life: Evaluating a Persuasive Message", "266", ["7.RI.2.D", "7.SL.1.B"], { slug: "english/judging-a-persuasive-message" }),
      L("Supporting a Position: Plan and Draft", "Writer's Workshop: Supporting a Position", "260-263", ["7.W.2.A.c"], { slug: "english/supporting-a-position-plan-and-draft" }),
      L("Supporting a Position: Revise", "Writer's Workshop + Sentence Workshop: Run-on Sentences", "264-265", ["7.W.3.A.a", "7.W.3.A.c"]),
      REVIEW(3, "Point of View and Argument"),
    ]},
    { n: 4, name: "We Rookies Have to Stick Together", focus: "Drama", page: 268, lessons: [
      L("How a Play Works", "Elements of Literature: Drama", "270-271", ["7.RL.2.A"]),
      L("Reading a Script", "RSS: Previewing the Text + Brian's Song, first half (William Blinn)", "272-300", ["7.RL.2.A", "7.RL.3.A", "7.RL.1.C"]),
      L("Change and Conflict in a Drama", "Brian's Song, second half", "300-325", ["7.RL.2.D"]),
      L("Reading Aloud with Expression", "Speaking and Listening Workshop: Oral Interpretation", "326-327", ["7.SL.2.A", "7.SL.2.B"]),
      L("Writing a How-To Essay: Plan and Draft", "Writer's Workshop: How-To Essay", "328-331", ["7.W.2.A.b", "7.W.3.A.d"]),
      L("Writing a How-To Essay: Revise", "Writer's Workshop + Sentence Workshop: Combining with And, But, Or", "332-333", ["7.W.3.A.b"]),
      L("Reading a Manual", "Reading for Life: Reading a Manual", "334", ["7.RI.2.A", "7.RI.1.B", "7.RI.1.C"]),
      L("Interviewing to Answer a Question", "Learning for Life: Conducting an Interview to Research a Question", "335", ["7.W.1.A.a", "7.SL.1.B"]),
      REVIEW(4, "Drama"),
    ]},
    { n: 5, name: "Living in the Heart", focus: "Poetry", page: 336, lessons: [
      L("Sound and Rhythm in a Narrative Poem", "EoL: Poetry: Sound Effects + The Highwayman (Alfred Noyes)", "338-349", ["7.RL.2.A", "7.RL.2.C", "7.RL.1.C"], { pd: true }),
      L("Repetition", "Annabel Lee (Edgar Allan Poe)", "350-354", ["7.RL.2.A"], { pd: true }),
      L("Character, Cause, and Effect", "EoL: Poetry: Images + User Friendly (T. Ernesto Bethancourt)", "355-366", ["7.RL.2.D", "7.RL.1.A"]),
      L("Fact, Opinion, and a Valid Opinion", "RSS: Thinking Critically + Miss Awful (Arthur Cavanaugh)", "367-385", ["7.RI.2.D", "7.RL.1.A"]),
      L("Motivation and Exaggeration", "The Only Girl in the World for Me (Bill Cosby)", "386-392", ["7.RL.2.D"]),
      L("Mood and Personification", "Gold (Pat Mora)", "393-396", ["7.RL.2.C"]),
      L("Simile, Metaphor, and Free Verse", "EoL: Figures of Speech + My Father Is a Simple Man / Mama Is a Sunrise", "397-403", ["7.RL.1.B", "7.RL.2.A"]),
      L("Conducting an Interview", "Speaking and Listening Workshop: Interviewing", "408-409", ["7.SL.1.B", "7.SL.2.A"]),
      L("Writing a Biographical Sketch: Plan and Draft", "Writer's Workshop: Biographical Sketch", "410-413", ["7.W.2.A.b"]),
      L("Writing a Biographical Sketch: Revise", "Writer's Workshop + Sentence Workshop: Revising Wordy Sentences", "414-415", ["7.W.3.A.b"]),
      REVIEW(5, "Poetry"),
    ]},
    { n: 6, name: "This Old Earth", focus: "Nonfiction and the Natural World", page: 418, lessons: [
      L("Refrain and Call and Response", "The Creation (James Weldon Johnson)", "420-425", ["7.RL.2.A", "7.RL.3.C"], { pd: true }),
      L("Origin Myths and Order of Events", "Sky Woman (Joseph Bruchac)", "426-432", ["7.RL.3.C", "7.RL.1.D"]),
      L("Cause and Effect in Nonfiction", "RSS: Organizing Ideas + When the Earth Shakes (Patricia Lauber)", "433-442", ["7.RI.2.A", "7.RI.1.A", "7.RI.1.C"]),
      L("Main Idea in Nonfiction", "EoL: Nonfiction + from Earthquakes (Simon) / from Survive the Savage Sea (Robertson)", "443-459", ["7.RI.1.D", "7.RI.3.B", "7.RI.3.D"]),
      L("Rhyme, Style, and Personification", "maggie and milly and molly and may (Cummings) + I Am of the Earth / Early Song", "460-467", ["7.RL.2.C"]),
      L("The Author's Purpose", "Antaeus (Borden Deal)", "468-481", ["7.RI.2.B", "7.RL.2.C"]),
      L("Writing from Observation: Plan and Draft", "Writer's Workshop: Observational Writing", "486-489", ["7.W.2.A.b"]),
      L("Writing from Observation: Revise", "Writer's Workshop + Sentence Workshop: Variety of Sentence Structures", "490-491", ["7.W.3.A.b"]),
      L("Inductive and Deductive Reasoning", "Reading for Life: Inductive and Deductive Reasoning", "492", ["7.RI.2.D"]),
      L("Researching a Science Question", "Learning for Life: Saving Our Planet: Science Research", "493", ["7.W.1.A.a", "7.W.1.A.b"]),
      REVIEW(6, "Nonfiction and the Natural World"),
    ]},
    { n: 7, name: "Our Classic Heritage", focus: "Myths and Fables", page: 494, lessons: [
      L("The Myths of Greece and Rome", "Elements of Literature: The Myths of Greece and Rome", "496-499", ["7.RL.3.C"]),
      L("Causes and Conclusions in a Myth", "The Origin of the Seasons (Olivia Coolidge)", "500-511", ["7.RL.1.A"]),
      L("Summarizing a Myth", "Orpheus, the Great Musician (Olivia Coolidge)", "512-520", ["7.RL.1.D"]),
      L("Context Clues and Evidence", "RSS: Using Context Clues + Echo and Narcissus (Roger Lancelyn Green)", "521-529", ["7.RL.1.B", "7.RL.1.A"]),
      L("The Moral of a Story", "The Flight of Icarus (Sally Benson)", "530-539", ["7.RL.1.D"]),
      L("Irony", "King Midas and the Golden Touch (Pamela Oldfield)", "558-564", ["7.RL.2.C", "7.RL.2.D"]),
      L("Fables and a Text's Purpose", "EoL: Fables + Aesop's Fables", "565-577", ["7.RL.1.D", "7.RL.2.A"], { pd: true }),
      L("Writing an Evaluation: Plan and Draft", "Writer's Workshop: Evaluation", "582-585", ["7.W.2.A.c"]),
      L("Writing an Evaluation: Revise", "Writer's Workshop + Sentence Workshop: Varying Sentence Length", "586-587", ["7.W.3.A.b"]),
      L("Movies, Media, and Values", "Learning for Life: Investigating the Media and Values", "589", ["7.RL.3.A", "7.RI.3.A", "7.SL.1.B"]),
      REVIEW(7, "Myths and Fables"),
    ]},
    { n: 8, name: "900 Cinderellas", focus: "Folk Tales and Research", page: 590, lessons: [
      L("Motif and Main Idea", "Aschenputtel (Grimm, translated by Lucy Crane)", "592-606", ["7.RL.1.D", "7.RL.2.A"], { pd: true }),
      L("Comparing Two Versions of a Tale", "The Algonquin Cinderella (Cox) + Yeh-Shen (Louie)", "607-624", ["7.RL.3.B", "7.RL.3.C"]),
      L("Summarizing a Folk Tale", "EoL: Folk Tales + RSS: Summarizing", "625-627", ["7.RL.1.D"]),
      L("The Hero", "Oni and the Great Bird (Abayomi Fuja)", "628-637", ["7.RL.2.D", "7.RL.3.C"]),
      L("Metamorphosis and Predictions", "Master Frog (Lynette Dyer Vuong)", "638-648", ["7.RL.1.A"]),
      L("Searching the Internet", "Reading for Life: Searching the Internet", "678", ["7.W.1.A.b", "7.W.3.A.e"]),
      L("Writing a Report: Research and Notes", "Writer's Workshop: Informative Report", "672-674", ["7.W.1.A.a", "7.W.1.A.b"]),
      L("Writing a Report: Draft and Cite Sources", "Writer's Workshop: Informative Report", "674-676", ["7.W.2.A.b", "7.W.1.A.a"]),
      L("Writing a Report: Revise", "Writer's Workshop + Sentence Workshop: Parallel Structure", "676-677", ["7.W.3.A.a", "7.W.3.A.c"]),
      L("Presenting Your Report", "Speaking and Listening Workshop: Speaking to Inform", "670-671", ["7.SL.2.A", "7.SL.2.B", "7.SL.2.C"]),
      REVIEW(8, "Folk Tales and Research"),
    ]},
  ],
};


/* ── counts, so a miscount is caught rather than believed ───────────────── */
/* ⚠️ TWO SHAPES ON PURPOSE. Harcourt nests unit > chapter > lesson; Houghton
   Mifflin has no chapter layer, just unit > lesson. Flattening HM into a fake
   chapter would misrepresent the book, so `tally` handles both instead. */
function tally(course) {
  let chapters = 0, lessons = 0, built = 0, reviews = 0, gaps = 0;
  const count = (list) => {
    for (const l of list) {
      if (l.gap) { gaps++; continue; }
      lessons++;
      if (l.slug) built++;
      if (l.review) reviews++;
    }
  };
  for (const u of course.units) {
    if (u.gap) { gaps++; continue; }
    if (u.chapters) { for (const c of u.chapters) { chapters++; count(c.lessons); } }
    else if (u.lessons) count(u.lessons);
  }
  return { units: course.units.length, chapters, lessons, reviews, built, gaps };
}

module.exports = { GRADE3, GRADE4, GRADE7, GRADE8, HOLT7, tally };

if (require.main === module) {
  for (const [name, c] of [["GRADE 3", GRADE3], ["GRADE 4", GRADE4], ["GRADE 7", GRADE7], ["GRADE 8", GRADE8]]) {
    console.log(name, JSON.stringify(tally(c)));
  }
}
