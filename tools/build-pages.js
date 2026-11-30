/* Builds every inner page for NexStudents from one shell, so the nav and the
   slide-out drawer are identical on every page and there is exactly one place
   to change them. Guarded: refuses to write if the shared stylesheet is gone. */
const fs = require("fs");
const path = require("path");

const ROOT = process.argv[2];
if (!ROOT) { console.error("usage: node build-pages.js <site root>"); process.exit(1); }
if (!fs.existsSync(path.join(ROOT, "assets/ns.css"))) {
  console.error("FAIL: assets/ns.css missing - pages would render unstyled");
  process.exit(1);
}

/* Cache buster: changes whenever the stylesheet changes, and only then. */
const CSS_V = require("crypto")
  .createHash("sha1")
  .update(fs.readFileSync(path.join(ROOT, "assets/ns.css")))
  .digest("hex")
  .slice(0, 8);

/* The nav moved to tools/nav.js so the WORKSHEET generator can use the same
   one. It lived here under a comment promising "ONE nav definition", which was
   only ever true of the pages this file builds - worksheet pages had no nav at
   all, and a parent landing on one from a search could not reach the site. */
const { NAV, SUBJECTS, LIVE_GRADES, ALL_GRADES, tabs, drawerLinks, navMarkup, navScript, modeBoot, faviconTags,
        footerMarkup, socialTags, breadcrumbLd, crumbTrail, assetV,
        gradeStatus, gradeStatusClass } = require("./nav.js");

/* The live origin. Canonicals and the sitemap are absolute URLs by spec. */
const SITE = "https://nexstudents.org";

function shell(o) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- DO NOT REMOVE: Google Search Console verification. Google re-checks
     periodically and the property silently drops if this disappears. -->
<meta name="google-site-verification" content="bsZnURtv4LFARU3XuxGED8inYJB45arSOPHbTJSqgIQ">
<link rel="canonical" href="${SITE}${o.canon || "/" + o.dir + "/"}">${o.noindex ? `
<!-- An empty shelf for a year with nothing in it. Reachable, but not offered
     to search until it holds something worth ranking. Drops off by itself the
     moment the grade goes live. -->
<meta name="robots" content="noindex,follow">` : `
<meta name="robots" content="max-image-preview:large">`}
<title>${o.title}</title>
<meta name="description" content="${o.desc}">
<meta name="theme-color" content="#0a0b0d">
${o.bare ? "" : socialTags({ path: o.canon || "/" + o.dir + "/", title: o.title, desc: o.desc }) + "\n" +
            breadcrumbLd(crumbTrail(o.crumb).trail, crumbTrail(o.crumb).current || o.h1)}
${faviconTags()}
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
${modeBoot()}${o.head || ""}
</head>
<body>

${navMarkup(o.active)}

<div class="wrap phead ${o.pclass || ""}">
  ${o.crumb ? '<p class="crumb">' + o.crumb + '</p>' : ""}
  <h1>${o.h1}</h1>
  ${/* ⚠️ OPTIONAL NOW. A working page like the cart has nothing to introduce -
       the table below it says what it is. Every content page still passes one,
       so this changes nothing anywhere else. */""}
  ${o.lead ? "<p>" + o.lead + "</p>" : ""}
  ${o.count ? '<p class="shelfcount">' + o.count + "</p>" : ""}
</div>

${o.body}

${footerMarkup()}

${navScript()}${o.script || ""}
</body>
</html>
`;
}

/* Comics: a SERIES SELECTOR, because there will be several strips. Adding one
   is a single entry in SERIES below - the picker and the episode panels both
   build from it. Only real series are listed; inventing titles for comics that
   do not exist would put fake products on the site. */
const { comicsPage, SERIES } = require('./pages/comics');

const { privacyBody } = require('./pages/privacy');

const { termsBody } = require('./pages/terms');

const { refundBody } = require('./pages/refund');

const contactBody = () => `<div class="band"><div class="wrap prose">

  <h2 class="mid">We&rsquo;d Love to Hear From You</h2>
  <p>Whether you found something that needs fixing, have a question, or just have an idea for NexStudents, feel free to reach out.</p>

  <ul class="gets asklist">
    <li><b>Found a mistake?</b> If you spot a wrong answer, confusing wording, or something that doesn&rsquo;t look right in a worksheet or lesson, please tell us. We want to fix it.</li>
    <li><b>Something not working?</b> Broken link, missing download, page not loading, or something not printing correctly? Let us know.</li>
    <li><b>Need permission?</b> If you would like to use our materials in a way that isn&rsquo;t covered by our <a href="/terms/">Terms of Use</a>, just ask. We&rsquo;re often happy to say yes.</li>
    <li><b>Have an idea?</b> Is there a lesson, worksheet, subject, activity, or feature you&rsquo;d like to see on NexStudents? We&rsquo;d love to hear your suggestion.</li>
    <li><b>Just want to say hello?</b> That&rsquo;s okay too. We enjoy hearing from the families and educators using NexStudents.</li>
  </ul>

  <div class="contactfoot">
    <h2>Contact Us</h2>
    <a class="btn" href="mailto:contact@nexedgestudios.com">contact@nexedgestudios.com</a>
  </div>

</div></div>`;

/* Honest empty state - better than fake cards implying content exists. */
const empty = (line) => `<div class="band"><div class="wrap">
  <div class="tile" style="min-height:230px;align-items:center;justify-content:center;text-align:center">
    <div>
      <h4 style="font-size:1.35rem">Nothing here yet</h4>
      <p style="max-width:46ch;margin-top:8px">${line}</p>
    </div>
  </div>
</div></div>`;

/* ── THE HOME RAIL ────────────────────────────────────────────────────────
   Free first, then paid, so the strongest thing the site has leads. Only ever
   what exists - see tools/add-home-rail.js for what this replaced. */
const SUBJ_TOKEN = { English: "english", History: "history", Math: "maths", Science: "science" };

const railCard = (x) => {
  const free = (x.price || "$0") === "$0";
  return '<a class="res" href="' + x.href + '" data-kind="' + (free ? "free" : "paid") +
    '" data-subject="' + (SUBJ_TOKEN[x.subject] || "") + '">' +
    '<div class="thumb">' +
    '<span class="badge ' + (free ? "free" : "paid") + '">' + (free ? "Free" : "Packet") + "</span>" +
    (x.thumb ? '<img src="' + x.thumb + '" alt="" loading="lazy" decoding="async">' : "<u>Preview</u>") +
    "</div>" +
    '<div class="body"><h4>' + x.title + "</h4>" +
    "<p>" + x.blurb + "</p>" +
    '<div class="meta"><span>' + x.meta + "</span><b>" +
    (free ? "Free" : x.price) + "</b></div></div></a>";
};

/* free first, then paid - the order IS the message */
const railCards = () => {
  const items = WORKSHEETS.slice().sort((a, b) => {
    const fa = (a.price || "$0") === "$0", fb = (b.price || "$0") === "$0";
    return fa === fb ? 0 : fa ? -1 : 1;
  });
  return items.map(railCard).join("\n    ");
};

/* 🚨 THE RAIL'S SUBJECT ORDER IS PAUL'S AND IS DELIBERATELY NOT `SUBJECTS`.
   Everywhere else the site runs English, History, Math, Science -- nav.js SUBJECTS,
   and CLAUDE.md calls that order fixed. Paul asked for English, Math, History,
   Science on THIS row, 2026-09-06. Do not "correct" it back to match the nav, and do
   not change the nav to match this. The label stays "Math": he typed "math", but the
   nav, the mega menu and every /maths/ URL say Math, and one row disagreeing with
   the site's own vocabulary is worse than a spelling he did not mean literally. */
const RAIL_SUBJECT_ORDER = ["English", "Math", "History", "Science"];

/* 🚨 TWO INDEPENDENT SELECTORS, COMBINED WITH AND. NOT ONE ROW OF SEVEN.
   Paul, 2026-09-06: "instead of everything and free its more like a selector so show
   all or show free then they can also select the type of course ... so basically its
   like they can select all english or all science", then "or all free of each too".
   The old row was SINGLE select across all seven buttons, so "Free" and "English"
   were mutually exclusive and free English was literally unreachable -- the one
   combination a parent is most likely to want. Each group now holds its own choice
   and a card must satisfy both. `data-g` is the group; the script keys off it. */
const railFilters = () => {
  const live = [...new Set(WORKSHEETS.map(w => w.subject))];

  /* Two guards, because both failures are SILENT. A renamed subject would drop out
     of the row with the rail still working, and a NEW subject added to worksheets.js
     would never get a button -- its sheets would only ever be reachable under All. */
  const unknown = RAIL_SUBJECT_ORDER.filter(n => !SUBJECTS.some(s => s.name === n));
  if (unknown.length) {
    console.error("FAIL: RAIL_SUBJECT_ORDER names not in SUBJECTS: " + unknown.join(", "));
    process.exit(1);
  }
  const unordered = live.filter(n => !RAIL_SUBJECT_ORDER.includes(n));
  if (unordered.length) {
    console.error("FAIL: worksheet subjects with no filter button: " + unordered.join(", ") +
      " - add them to RAIL_SUBJECT_ORDER in build-pages.js");
    process.exit(1);
  }

  const btn = (g, f, text, on) =>
    '<button data-g="' + g + '" data-f="' + f + '" aria-pressed="' + (on ? "true" : "false") +
    '">' + text + "</button>";
  const grp = (label, btns) =>
    '<div class="fgrp" role="group" aria-label="' + label + '">' +
    '<span class="flab">' + label + "</span>" + btns.join("") + "</div>";

  return [
    grp("Show", [btn("kind", "all", "All", true), btn("kind", "free", "Free"),
      btn("kind", "paid", "Packets")]),
    grp("Subject", [btn("subject", "all", "All", true)].concat(
      RAIL_SUBJECT_ORDER.filter(n => live.includes(n))
        .map(n => btn("subject", SUBJ_TOKEN[n], n))))
  ].join("\n    ");
};

/* The grade picker, as its own page. Each grade needs a real URL eventually -
   /grade-7/ is exactly the sort of page that can rank against nexstudent.org. */
/* Which grades are live, derived from the two registries rather than listed by
   hand. Used by /grades/ and by the home page picker, so the two can never
   disagree the way they did before 2026-08-26 (home said 7 only). */
/* ⚠️ Sorted against the real grade order, NOT numerically. "K" - 3 is NaN, and
   a comparator that returns NaN leaves the array in whatever order it happened
   to be in - which would then disagree with LIVE_GRADES and fail the build for
   no visible reason. */
const GRADE_ORDER = ["K", "1", "2", "3", "4", "5", "6", "7", "8"];
const liveGrades = () => [...new Set(
  LESSONS.flatMap(l => l.grades).concat(WORKSHEETS.flatMap(w => w.grades))
)].map(String).sort((a, b) => GRADE_ORDER.indexOf(a) - GRADE_ORDER.indexOf(b));


/* A grade's URL is its label lowercased: "K" lives at /grade-k/. Build a
   grade href ANY other way and Kindergarten 404s - see tools/fix-grade-slug.js. */
const gslug = (g) => String(g).toLowerCase();

/* Every grade tile is a link — home page, /grades/ and the nav all agree.
   Paul, 2026-08-29: "i want this the entire site."

   🚨 NO "SOON" BADGE, AND NO DIMMING. Paul, 2026-08-29: "remove the soon from
   the homepage grade icons and even perhaps the dropdown since they are
   connected." Once every tile opens a real page, a Soon label sitting under a
   half-faded tile reads as "this one is broken" — it argues with the tile's
   own behaviour. A year with depth still gets the accent fill and says Live;
   the rest are simply ordinary tiles. */
/* 🚨 EVERY GRADE READS LIVE. Paul, 2026-08-29: "1, 2, 4, 5 make it say live and
   make them white because i dont want to waste time changing them later. i know
   they dont have content but we will get to that over the weeks."

   His call, made knowing the years are still thin. The `live` argument is kept
   in the signature rather than deleted, because it is still what decides
   indexing elsewhere — this is a presentation decision, not a claim about
   content. */
const gradeCells = (live, cls) => ["K","1","2","3","4","5","6","7","8"].map(g =>
  '<a class="gr ' + gradeStatusClass(g) + '" href="/grade-' + gslug(g) + '/"><b>' + g +
  "</b><span>" + gradeStatus(g) + "</span></a>"
).join("\n    " + (cls || ""));

const gradeGrid = () => {
  const cells = gradeCells(liveGrades());
  return `<div class="band"><div class="wrap">
  <div class="grades">
    ${cells}
  </div>
  <p class="h2s" style="margin-top:28px">7th grade is up first because that is the year being
    taught in our own house right now. The grades either side follow, then outward. A grade goes
    live when it has enough in it to be worth your time, not before.</p>
</div></div>`;
};

/* A subject hub: Lessons on top, Worksheets under it. Both groups are real or
   honestly empty - never a fake card implying something is there.
   HISTORY_LESSONS is the list to add to as each lesson goes up. */
/* ONE registry. The subject hub and the grade page are both views of it, so a
   lesson is added in exactly one place and shows up on both. */

/* The lessons named on the booklet's contents page but not built yet. Order is
   the booklet's order, so the shelf reads as the unit does. */
const PLANNED = [
  /* 🚨 THE EIGHT UNIT 1 COVERS LANDED 2026-09-11, THE LESSONS DID NOT.
     Paul made all ten in one batch. Two belong to built lessons and ride on
     `shelf.thumb`; these eight are parked at /lessons/history/<slug>/thumb.jpg
     the same way the science Unit 1 Review cover was on 2026-09-01. A slot
     carries no <a>, so none of them can be clicked into a page that is not
     there → [[feedback-never-assign-an-unbuilt-lesson]].
     ⚠️ TITLES ARE OURS, off history-units.js, not Leif's wording - these lines
     used to carry the booklet's headings and so disagreed with the art painted
     on the covers. See the titles rule in BEHAVIOR.md.
     ⚠️ WHEN ONE IS BUILT: delete its line here, give the lesson file
     `thumb: true`, and keep the folder - the thumb.jpg is already in it. */
  { kind: "lesson", subject: "History", grade: 7, unit: "U1-L3",  title: "Roads, Bridges, and the Roman Army",
    thumb: "/lessons/history/roads-and-the-roman-army/thumb.jpg" },
  { kind: "lesson", subject: "History", grade: 7, unit: "U1-L4",  title: "Conquest, Provinces, and City Life",
    thumb: "/lessons/history/conquest-and-city-life/thumb.jpg" },
  { kind: "lesson", subject: "History", grade: 7, unit: "U1-L5",  title: "Class, Slavery, and Daily Life in Rome",
    thumb: "/lessons/history/class-and-daily-life/thumb.jpg" },
  /* ✅ The Science Unit 1 Review SHIPPED 2026-09-13, so its PLANNED slot is gone.
     Leaving it would show the card twice - once as a slot, once as the real lesson. */
];

/* Grade 8 US history: the Colonies to Reconstruction sequence, thirty sheets
   across ten units. Three are built; these are the rest, in teaching order. */
const PLANNED_8 = [
  ["Unit 1", "Two Worlds Meet",        ["Before Columbus", "Why Europe Sailed", "Jamestown and Plymouth"]],
  ["Unit 2", "The Thirteen Colonies",  ["Life in the Colonies", "Who Governed the Colonies"]],
  ["Unit 3", "Road to Revolution",     ["Taxes and Protest", "The Intolerable Acts"]],
  ["Unit 4", "War for Independence",   ["The Declaration", "Fighting the War", "Winning Independence"]],
  ["Unit 5", "Building a Government",  ["Articles to Constitution", "How the Government Works", "The Bill of Rights"]],
  ["Unit 6", "The New Republic",       ["Washington's Precedents", "The War of 1812"]],
  ["Unit 7", "Expansion and Reform",   ["Jackson and Removal", "Manifest Destiny", "The Reformers"]],
  ["Unit 8", "A Nation Dividing",      ["Two Economies", "The Compromises", "Secession"]],
  ["Unit 9", "The Civil War",          ["Two Sides, Two Plans", "Turning Points", "The War Ends"]],
  ["Unit 10", "Reconstruction",        ["Three Amendments", "Reconstruction and Its End", "Unit Review"]],
].flatMap(([u, name, sheets]) => sheets.map(t => ({
  kind: "worksheet", subject: "History", grade: 8,
  unit: u + " &middot; " + name, title: t
})));

const ALL_PLANNED = PLANNED.concat(PLANNED_8);
/* 🚨 `sameGrade`, NOT `===`. Found 2026-09-01 and it had been broken the whole
   time: LIVE_GRADES in nav.js are STRINGS ("7") and every PLANNED entry writes
   the grade as a NUMBER (7), so `7 === "7"` was false and this function
   returned NOTHING on every grade+subject page. No "Being Built" card had ever
   appeared on one.

   It stayed invisible because the only shelf with planned items was grade-7
   History, which uses the unit pager instead and never calls this. The bug
   surfaced only when a Science slot was added.

   ⚠️ This is the SAME number-vs-string grade bug already recorded in
   CLAUDE.md - the one where only Kindergarten built and the guard meant to
   catch it used the same broken helper. `sameGrade()` was written for exactly
   this and simply never applied here. Use it everywhere a grade is compared. */
const plannedFor = (subject, grade, kind) => ALL_PLANNED.filter(x =>
  (subject == null || x.subject === subject) &&
  (grade == null || sameGrade(x.grade, grade)) &&
  (kind == null || x.kind === kind));

/* ── ONE REGISTRY, DERIVED FROM THE LESSON DATA FILES ──────────────────────
   Paul, 2026-08-29: "build a lesson page and a worksheet page you can drop in
   for each grade then build each page for that so it is ready to work" and
   "foundation is key."

   A lesson used to be registered TWICE: once in its subject's data file, which
   is what actually renders the page, and again in a hand-written array here,
   which is what put a card on the shelf. Two sources for one fact, so they
   could disagree - and the shelf card is the half a parent sees.

   Worksheets never had this problem: their cards were always derived from
   worksheets.js. Lessons now work the same way. Add a lesson to its data file
   with a `shelf` block and it appears on its subject shelf, its grade shelf,
   its grade+subject shelf and the sitemap, with no change to this file.

   Adding a whole new SUBJECT still needs its data file required below - that
   is one line, and it is the only line. */
const LESSON_SOURCES = [
  { file: "./lessons.js",           key: "LESSONS"  },  /* history, story shape  */
  { file: "./math-lessons.js",      key: "MATH"     },  /* maths, show-your-work */
  { file: "./english-lessons.js",   key: "ENGLISH"  },  /* english, rule + test  */
  { file: "./integers-lessons.js",  key: "INTEGERS" },  /* maths, rule + drill   */
  { file: "./split-lessons.js",     key: "SPLIT"    },  /* english, split the sentence */
];

const LESSONS = LESSON_SOURCES.flatMap(({ file, key }) => {
  const rows = require(file)[key];
  if (!Array.isArray(rows)) {
    console.error("FAIL: " + file + " does not export " + key);
    process.exit(1);
  }
  return rows.map((L) => {
    /* A lesson with no shelf block would build a page nobody can reach. That
       is the same failure Paul hit from the other direction on 2026-08-29, so
       it fails the build rather than going quietly missing. */
    if (!L.shelf || !(L.shelf.grade || L.shelf.grades) || !L.shelf.subject) {
      console.error("FAIL: " + L.id + " in " + file + " has no shelf block " +
        "(needs at least { grade, subject }), so it would build a page with " +
        "no way in.");
      process.exit(1);
    }
    /* 🚨 A LESSON MAY SIT ON MORE THAN ONE GRADE, the way a worksheet already
       could. Paul, 2026-08-29: "you decide where you think it needs to go based
       on its actual level." A skill is usually TAUGHT in one grade and REVIEWED
       in the next, and forcing one number meant either overstating the level or
       hiding the lesson from the shelf that still needs it.
       ⚠️ `grade` stays supported and is just the one-item case. Nothing that
       reads `.grade` breaks, because the first entry is still written there. */
    const gradeList = L.shelf.grades || [L.shelf.grade];
    if (!Array.isArray(gradeList) || !gradeList.length) {
      console.error("FAIL: " + L.id + ": shelf.grades must be a non-empty array");
      process.exit(1);
    }
    if (!Array.isArray(L.shelf.contains) || !L.shelf.contains.length) {
      console.error("FAIL: " + L.id + " has no shelf.contains - the card would " +
        "not say what is in the lesson.");
      process.exit(1);
    }
    return {
      href: "/lessons/" + L.id + "/",
      id: L.id,
      contains: L.shelf.contains,
      subject: L.shelf.subject,
      grade: gradeList[0],   /* the grade it is TAUGHT in - kept for anything reading one grade */
      grades: gradeList,     /* every shelf it appears on */
      unit: L.unit,
      title: L.title,
      blurb: L.shelf.blurb || L.dek,
      meta: L.shelf.meta || "Interactive",
      /* 🚨 `kind` is what stops a lesson card printing a price. See gateTag above. */
      kind: "lesson",
      /* Set by ROADMAP 42/53 when units get prices. Nothing sets it today, so every
         lesson reads Unlocked - which is true, they are all free and public. */
      locked: L.shelf.locked === true,
      price: L.shelf.price || "$0",
      /* Same shape worksheets already use below: the lesson says it HAS art,
         the path is derived, so a card and its picture cannot disagree. A
         lesson with no art gets null and the card keeps the plain panel it
         has always had. The file sits beside the lesson's index.html. */
      thumb: L.shelf.thumb ? "/lessons/" + L.id + "/thumb.jpg" : null,
      seq: L.seq || null,
      helpFor: L.helpFor || null,
    };
  });
});

/* ══ THE MODULE ORDER ══
   Paul, 2026-08-31: "once finished with this lesson the next one unlocks and i
   would like to have a way inside to switch to the next one."

   A lesson's prerequisite is simply the lesson before it in the same subject
   and unit. Working it out HERE, once, means the shelf script does not have to
   understand units - it just reads `data-needs` off the card and asks whether
   that one lesson is finished.

   ⚠️ A lesson with no `seq` gets no prerequisite and never locks. That is on
   purpose: the history and maths lessons predate this and must keep behaving
   exactly as they did. Locking is opt-in, per lesson, by adding `seq`. */
LESSONS.forEach(l => {
  if (!l.seq) { l.needs = null; return; }
  /* Grade is part of the match - every grade now has a unit 4 (k8-plan.js). */
  const prev = LESSONS.find(o => o.seq && o.subject === l.subject && String(o.grade) === String(l.grade) &&
                                 o.seq.unit === l.seq.unit && o.seq.n === l.seq.n - 1);
  l.needs = prev ? prev.id : null;   /* n:1 has no prerequisite, so it is always open */
});


/* Printables. Empty on purpose - an honest empty state beats a fake card. */
/* Derived from worksheets.js, the same file build-worksheets.js renders the
   sheets from, so a sheet and its shelf card can never disagree. */
/* slug -> sheet page, for /account/'s download list. A FREE item has no file in
   R2, so its row opens the sheet's own page (Print and Download live there); a
   paid one downloads through the Worker. `products` knows neither address. */
/* 🆓 2026-09-10: a free sheet's address is now its PRODUCT page; the thing to
   open after taking it is the printable one step down, print/. */
const SHEET_HREF = Object.fromEntries(require("./worksheets.js").SHEETS
  .map(w => [w.slug, "/worksheets/" + SUBJ_TOKEN[w.subject] + "/" + w.slug + "/" +
                     (/[1-9]/.test(String(w.price || "")) ? "" : "print/")]));

const WORKSHEETS = require("./worksheets.js").SHEETS.map(w => ({
  href: "/worksheets/" + SUBJ_TOKEN[w.subject] + "/" + w.slug + "/",
  id: SUBJ_TOKEN[w.subject] + "/" + w.slug,
  subject: w.subject, grade: w.grade,
  /* A blank sheet serves more than one year. grades is every shelf it belongs
     on; grade stays the primary one, so nothing that reads it has to change. */
  grades: w.grades || [w.grade],
  /* A blank sheet has no answer key, so it says so rather than claiming one. */
  unit: w.unit || "Printable &middot; answer key included",
  title: w.title, blurb: w.blurb, contains: w.contains,
  thumb: w.thumb ? "/worksheets/" + SUBJ_TOKEN[w.subject] + "/" + w.slug + "/thumb.jpg" : null,
  /* A PAID card must not say "Print or Download" beside its price - that is a
     promise the page does not keep, because nothing downloads until it is
     bought. This hit the Semester 1 bundle too, from the day it went up. */
  meta: (w.price || "$0") === "$0" ? "Print or Download" : "Buy to Download",
  /* A sheet IS sold on its own, so it keeps its price. Explicit, so the lesson
     branch in oneCard can never catch a worksheet by accident. */
  kind: "sheet",
  /* worksheets.js marks a pack of many sheets kind "bundle"; the shop's
     Bundles tab reads this (2026-10-14). */
  bundle: w.kind === "bundle",
  price: w.price,
}));

/* 🛒 THE SHOP, 2026-10-14. Paul: "create a page to purchase worksheets or lessons
   similar to the lizzie pierce page", "show it as the only one available right
   now. so like a shopping page shows what is available", "they can browse lessons
   or worksheets", "we can also do extras for ours like the coding".
   Copied from lizziepeirce.com/shop for LAYOUT: a category row (All | Lessons |
   Worksheets | Extras), then a three-across grid of tall pale tiles, the title
   and the price under each, price always written $0.00 (never "Free").
   🚨 ONLY WHAT EXISTS. No Coming Soon cards (Paul decides what shows). The lesson
   product is 7th grade alone, because it is the only grade built (ROADMAP 64:
   $25 a grade, lifetime). A grade joins SHOP_LESSONS when it is built. */
/* Every grade gets a cover. Paul, 2026-10-14: "add one more each grade but right
   now make them say coming soon like over the grade and make it faded like not
   available". Prices are ROADMAP 64: K and 1st free, 2nd-8th $25. The one that
   is built leads; the rest follow in grade order, faded, not clickable. Moving a
   grade out of SHOP_SOON is all it takes to open it. */
/* 7 joined the list 2026-10-18 (Paul): the shop went live before the lock that
   keeps grade 7 lessons after Unit 1 for buyers, so it cannot be sold yet. */
const SHOP_SOON = new Set(["K", "1", "2", "3", "4", "5", "6", "7", "8"]);
const SHOP_LESSONS = ["7", "K", "1", "2", "3", "4", "5", "6", "8"].map(g => ({
  title: (g === "K" ? "Kindergarten" : ({ 1: "1st", 2: "2nd", 3: "3rd" }[g] || g + "th") + " Grade") + " Lessons",
  price: g === "K" || g === "1" ? "$0" : "$25",
  href: "/grade-" + g.toLowerCase() + "/lessons/", box: g, soon: SHOP_SOON.has(g),
}));
/* 📘 THE GRADE COVER, 2026-10-14. Paul: "make a better design for that 7th grade
   lesson thumbnail", then, on a 3D box mockup: "dont do that. make a real
   design for it." So it is a FLAT cover that fills the tile, the way every
   worksheet cover is a flat 8.5x11 page. No perspective, no drop shadow, no
   pretend packaging.
   Real text and simple drawn icons (SVG is for geometry; letters stay a font).
   The counts are COUNTED from the built lessons, so the cover can never promise
   more than exists. Fixed colours: it is the product's cover, not page chrome,
   so it reads the same in both themes. Sized in cqw off the tile, so it scales
   from a phone's one column to the desktop's three. */
const SUBJECT_ICON = {
  English: "M2.5 5.5C5.5 4.5 8.5 4.8 12 6.8v13c-3.5-2-6.5-2.3-9.5-1.3zM21.5 5.5c-3-1-6-.7-9.5 1.3v13c3.5-2 6.5-2.3 9.5-1.3z",
  History: "M3 21h18M5 21v-9M9.7 21v-9M14.3 21v-9M19 21v-9M2.5 9.5 12 4l9.5 5.5z",
  Math: "M6.5 3.5v6M3.5 6.5h6M14.5 6.5h6M4 15l5 5M9 15l-5 5M14.5 17.5h6M17.5 14.6v.01M17.5 20.4v.01",
  Science: "M9 3h6M10 3v6.2L4.6 18.6A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.4-2.4L14 9.2V3M7.2 15h9.6",
};
const shopBox = (g, soon) => {
  /* All four subjects on every cover: a coming-soon grade has no lessons yet,
     and its units show only where its outline exists. */
  const rows = ["English", "History", "Math", "Science"].map(s => [s]);
  const suf = g === "K" ? "" : ({ 1: "st", 2: "nd", 3: "rd" }[g] || "th");
  const title = g === "K" ? '<div class="gcov-title is-k"><span>Kindergarten</span></div>'
    : '<div class="gcov-title"><b>' + g + "</b><sup>" + suf + "</sup><span>Grade</span></div>";
  const icon = (s) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + SUBJECT_ICON[s] + '"/></svg>';
  return (soon ? '<span class="gcov-soon">Coming Soon</span>' : "") +
    '<div class="gcov" aria-hidden="true">' +
    /* Paul: "get rid of the nexstudents name on it and the logo, center the 7th
       grade and lessons change to Lesson Plan". The site around it already says
       NexStudents; the cover says what the product is. */
    '<div class="gcov-head">' + title +
    /* Paul: "dont add the current lesson just say 36 weeks". The live count
       changes every week; the year is 36 teaching weeks (year-plan.js). */
    '<div class="gcov-kind">Lesson Plan</div><div class="gcov-weeks">36 Weeks</div></div>' +
    /* Paul, next: "if you like you can say total units". Units come from the
       course OUTLINE (COURSE_SHELVES, the whole year, built or not), so this
       number is stable where a lesson count moved every week. */
    '<div class="gcov-grid">' + rows.map(([s]) => {
      const c = COURSE_SHELVES.find(x => x.subject === s && sameGrade(x.grade, g));
      const u = c ? c.units().length : 0;
      return '<div class="gcov-sub">' + icon(s) + "<strong>" + s + "</strong>" +
        (u ? "<em>" + u + " units</em>" : "") + "</div>";
    }).join("") +
    /* No nexstudents.org footer either (Paul: "dont add nexstudents.org at the
       bottom"). */
    "</div></div>";
};
const SHOP_EXTRAS = [
  { title: "Game Coding", price: "$0", href: "/extras/electives/game-coding/",
    tile: "Game Coding", sub: "Godot and C#, one semester", grades: ["7"] },
];
const money = (p) => {
  const n = Number(String(p || "$0").replace(/[^0-9.]/g, "")) || 0;
  return "$" + n.toFixed(2);
};
/* A coming-soon item is a <div>, not a link: nothing to open, nothing to buy.
   It stays out of Free, so an unbuilt grade never reads as free to take. */
const shopTile = (x, cat) =>
  "<" + (x.soon ? 'div aria-disabled="true"' : "a") + ' class="shopcard' + (x.soon ? " is-soon" : "") +
  '" data-cat="' + cat + '" data-bundle="' + (x.bundle ? 1 : 0) +
  /* Grade and subject for the filter rows above the tabs. A grade's lesson
     pack holds all four subjects, so it says "all"; a sheet lists every grade
     it is shelved under. */
  '" data-grade=" ' + (x.box ? [x.box] : (x.grades || [])).map(String).join(" ") + ' "' +
  ' data-subject="' + (x.box ? "all" : (x.subject || "")) +
  '" data-free="' + (!x.soon && money(x.price) === "$0.00" ? 1 : 0) + '"' +
  /* Paul: "it only shows in the lessons though the full ones not the all".
     A coming-soon card lives under the Lessons tab only, so All shows only
     what can be bought. Hidden from the start because All is the opening view. */
  (x.soon ? ' data-soon="1" hidden' : "") +
  (x.soon ? "" : ' href="' + x.href + '"') + ">" +
  '<div class="shoptile">' +
  (x.box ? shopBox(x.box, x.soon)
   : x.thumb ? '<img src="' + x.thumb + '" alt="" loading="lazy" decoding="async">'
           : '<span class="shopword"><b>' + (x.tile || x.title) + "</b>" + (x.sub ? "<i>" + x.sub + "</i>" : "") + "</span>") +
  "</div>" +
  "<h3>" + x.title + "</h3><p>" + money(x.price) + "</p></" + (x.soon ? "div" : "a") + ">";
const shopBody = () => {
  /* "Free" is Paul's, 2026-10-14: "you also see the free tab on her page". It
     cuts ACROSS the others: every $0.00 item, whatever kind it is. */
  /* "Bundles", Paul the same day: "oh bundles maybe too". Like Free, it cuts
     across: a bundle is still a worksheet product. Today that is the US History
     Semester 1 pack; the $100 All Lessons joins it once a second grade exists. */
  const cats = [["all", "All"], ["lessons", "Lessons"], ["worksheets", "Worksheets"], ["bundles", "Bundles"],
                ["extras", "Extras"], ["free", "Free"]];
  const cards = SHOP_LESSONS.map(x => shopTile(x, "lessons"))
    .concat(WORKSHEETS.map(x => shopTile(x, "worksheets")))
    .concat(SHOP_EXTRAS.map(x => shopTile(x, "extras")));
  /* On a phone Lizzie swaps the tab row for a "Categories" dropdown (seen in her
     page at 400px, 2026-10-14). Both are in the page; CSS shows one. */
  const select = '<label class="shopselect"><span>Categories</span><span class="shopselbox">' +
    '<select aria-label="Shop categories">' +
    cats.map(([k, label]) => '<option value="' + k + '">' + label + "</option>").join("") +
    '</select><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>' +
    "</span></label>";
  /* 🧭 GRADE + SUBJECT FILTERS, 2026-10-18. Paul: "above the all, lessons
     worksheets, etc i want the different grade selector boxes like we have on
     the homepage and in the side bar. then i want a selector for subjects
     after". The tiles are the home picker's .gr markup and status words
     (gradeStatus, one source), as buttons that filter in place. Tap a pressed
     tile again to see every grade. */
  const grades = '<div class="grades shopgrades" role="group" aria-label="Filter by grade">' +
    ALL_GRADES.map(g => '<button type="button" class="gr ' + gradeStatusClass(g) + '" data-grade="' + g +
      '" aria-pressed="false"><b>' + g + "</b><span>" + gradeStatus(g) + "</span></button>").join("") + "</div>";
  const subjects = '<nav class="shopsubs" aria-label="Filter by subject">' +
    [["", 'All<span class="subs-long"> Subjects</span>'], ["English", "English"], ["History", "History"], ["Math", "Math"], ["Science", "Science"]]
      .map(([k, label], i) => '<button type="button" data-subject="' + k + '" aria-pressed="' + (i === 0) + '">' +
        label + "</button>").join("") + "</nav>";
  return '<div class="wrap shop">' + grades + subjects + select +
    '<nav class="shopcats" aria-label="Shop categories">' +
    cats.map(([k, label], i) => '<button type="button" data-cat="' + k + '"' +
      (i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + label + "</button>").join("") +
    "</nav>" +
    '<div class="shopgrid">' + cards.join("") + "</div>" +
    /* Grades fill in a few sheets at a time, so a grade can be empty. */
    '<p class="shopempty" hidden>Nothing here yet for this choice.</p></div>';
};
/* One show(k) for both controls, and each keeps the other in step, so turning
   a phone sideways never shows a tab and a dropdown that disagree. */
const shopScript = () => "<script>(function(){" +
  "var bs=document.querySelectorAll('.shopcats button'),cs=document.querySelectorAll('.shopcard')," +
  "sel=document.querySelector('.shopselect select')," +
  "gs=document.querySelectorAll('.shopgrades button'),ss=document.querySelectorAll('.shopsubs button')," +
  "empty=document.querySelector('.shopempty'),cur='all',gr='',sub='';" +
  /* Grade, subject and category all apply at once; show() redraws from all three. */
  "function show(k){cur=k;" +
  "bs.forEach(function(o){o.setAttribute('aria-pressed',o.getAttribute('data-cat')===k?'true':'false');});" +
  "gs.forEach(function(o){o.setAttribute('aria-pressed',o.getAttribute('data-grade')===gr?'true':'false');});" +
  "ss.forEach(function(o){o.setAttribute('aria-pressed',o.getAttribute('data-subject')===sub?'true':'false');});" +
  "if(sel)sel.value=k;var n=0;" +
  "cs.forEach(function(c){var ok=(!gr||(c.getAttribute('data-grade')||'').indexOf(' '+gr+' ')>-1)&&" +
  "(!sub||c.getAttribute('data-subject')===sub||c.getAttribute('data-subject')==='all');" +
  "if(c.getAttribute('data-soon')){c.hidden=!(ok&&k==='lessons');}else{" +
  "c.hidden=!(ok&&(k==='all'||c.getAttribute('data-cat')===k||" +
  "(k==='free'&&c.getAttribute('data-free')==='1')||(k==='bundles'&&c.getAttribute('data-bundle')==='1')));}" +
  "if(!c.hidden)n++;});if(empty)empty.hidden=n>0;}" +
  "bs.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-cat'));});});" +
  "gs.forEach(function(b){b.addEventListener('click',function(){var g=b.getAttribute('data-grade');" +
  "gr=gr===g?'':g;show(cur);});});" +
  "ss.forEach(function(b){b.addEventListener('click',function(){sub=b.getAttribute('data-subject');show(cur);});});" +
  "if(sel)sel.addEventListener('change',function(){show(sel.value);});" +
  /* The menu links here as /shop/#lessons etc. (nav.js SHOP_CATS). Read it on
     arrival, and again when the menu is used while already on this page. */
  "function fromHash(){var k=(location.hash||'').slice(1);" +
  "if(['lessons','worksheets','bundles','extras','free'].indexOf(k)>-1)show(k);else if(!k)show('all');}" +
  "fromHash();window.addEventListener('hashchange',fromHash);" +
  "})();</script>";
/* No rules above or below the category row: Lizzie's has none, and a line with
   no job is out (feedback: no decorative lines). The page head's own rule and
   ns.css's nav border are both switched off here, on this page only. */
/* MEASURED from lizziepeirce.com/shop at 1680px, 2026-10-14: "Shop" 40px weight
   500; tabs 17px with about 55px between them; three columns about 33px apart,
   wider than our usual reading column; title 20px weight 500 about 25px under
   the picture; price 14px. Tiles stay 8.5x11 (ours are pictures of paper). */
const shopHead = () => `<style>
.phead{border-bottom:0}
.phead.termshead h1{font-size:40px;font-weight:500;letter-spacing:normal}
.shop{padding-bottom:64px;max-width:1520px}
/* position:static - ns.css makes a bare <nav> sticky (the site menu), and the
   tab row inherited it and slid over the menu on scroll. Hers scrolls away. */
.shopcats{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 0;margin:0 0 36px;border:0;
  position:static;background:none;backdrop-filter:none}
.shopcats button{background:none;border:0;color:var(--dim);font:inherit;font-size:17px;
  padding:4px 27px;cursor:pointer;border-left:1px solid var(--line)}
.shopcats button:first-child{border-left:0}
.shopcats button[aria-pressed="true"]{color:var(--fg);font-weight:700}
/* Grade tiles: ns.css .gr as-is (home picker). Buttons, so reset the button
   font and colour; the chosen tile gets a ring, never a new fill (only Live
   is filled). Subjects copy the category row's look. */
.shopgrades{max-width:980px;margin:0 auto 22px}
.shopgrades .gr{font:inherit;color:var(--fg);cursor:pointer;padding:0}
.shopgrades .gr.live{color:var(--orange-ink)}
.shopgrades .gr[aria-pressed="true"]{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--fg)}
.shopsubs{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 0;margin:0 0 22px;border:0;
  position:static;background:none;backdrop-filter:none}
.shopsubs button{background:none;border:0;color:var(--dim);font:inherit;font-size:17px;
  padding:4px 27px;cursor:pointer;border-left:1px solid var(--line)}
.shopsubs button:first-child{border-left:0}
.shopsubs button[aria-pressed="true"]{color:var(--fg);font-weight:700}
.shopempty{text-align:center;color:var(--dim);margin:24px 0}
.shopempty[hidden]{display:none}
@media (max-width:860px){.shopsubs button{padding:4px 15px}}
/* A phone: three rows of three, K-8, so the block sits centred (Paul,
   2026-10-18: "do them in 3s k-8 on mobile so its center"). */
@media (max-width:640px){
  .shopgrades{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  .shopsubs button{font-size:15px;padding:4px 10px}
  .subs-long{display:none}
}
.shopgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px 33px}
@media (max-width:860px){.shopgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 16px}
  .shopcats button{padding:4px 15px}}
.shopselect{display:none}
/* A phone, measured on her page at 400px: "Shop" 27px and LEFT, a Categories
   dropdown instead of tabs, ONE column. The box is darker than the page and
   the arrow is an SVG centred in it (feedback: fields, icons, mobile). */
@media (max-width:640px){
  .phead.termshead h1{font-size:27px;text-align:left;margin-inline:0}
  .shopcats{display:none}
  .shopselect{display:flex;align-items:center;gap:14px;margin:0 0 24px;font-size:15px;font-weight:600}
  .shopselbox{position:relative;flex:1}
  .shopselbox select{width:100%;appearance:none;-webkit-appearance:none;font:inherit;font-weight:400;
    color:var(--fg);background:var(--panel-2);border:1px solid var(--line);border-radius:0;
    padding:10px 40px 10px 12px}
  .shopselbox svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--fg)}
  .shopgrid{grid-template-columns:minmax(0,1fr);gap:36px}
}
.shopcard{display:block;color:inherit;text-decoration:none}
.shopcard[hidden]{display:none}
.shoptile{background:var(--panel-2);aspect-ratio:8.5/11;overflow:hidden;display:flex;
  align-items:center;justify-content:center}
.shoptile img{width:100%;height:100%;object-fit:contain;display:block}
/* Light mode: a white cover (and every white worksheet page) melted into the
   pale page. Paul: "that white blends into the background so fix that". A thin
   edge gives the tile its outline; box-shadow, so nothing shifts. */
:root[data-theme="light"] .shoptile{box-shadow:0 0 0 1px var(--line)}
.shopword{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px;text-align:center}
.shopword b{font-size:clamp(1.3rem,3vw,2rem);line-height:1.1}
.shopword i{font-style:normal;color:var(--dim);font-size:.92rem}
.shopcard h3{font-size:20px;font-weight:500;margin:25px 0 6px;line-height:1.25}
.shopcard p{margin:0;font-size:14px;color:var(--dim)}
@media (max-width:560px){.shopcard h3{font-size:16px;margin-top:14px}}
@media (hover:hover){a.shopcard:hover h3{text-decoration:underline;text-underline-offset:3px}}
/* The flat grade cover (shopBox). The tile is the size container; every size
   below is in cqw, a percent of the tile's width. */
.shoptile{container-type:inline-size}
/* TWO COVERS, ONE PER THEME (Paul: "make a white version and you right now have
   a darkmode version"). Dark is the default, as the site is; the white one
   follows the nav's light toggle. In white, orange TEXT and icons use the
   site's darker light-mode orange (--a-text #A8490A): the bright brand orange
   is 2.5:1 on white and fails. */
.gcov{--gc-bg:#14181d;--gc-fg:#f1f3f5;--gc-panel:#1f252c;--gc-acc:#FF751F;--gc-dim:#c9ced5;--gc-dim2:#a7afb8;
  width:100%;height:100%;box-sizing:border-box;background:var(--gc-bg);color:var(--gc-fg);
  padding:7cqw 7cqw 5cqw;display:flex;flex-direction:column}
:root[data-theme="light"] .gcov{--gc-bg:#ffffff;--gc-fg:#14181d;--gc-panel:#eceff3;--gc-edge:#cfd6de;--gc-acc:#A8490A;
  --gc-dim:#4c535c;--gc-dim2:#5d6874}
/* Centred head (Paul). Letter-spaced caps carry a trailing gap after the last
   letter, so LESSON PLAN gets the same amount as left padding to sit truly
   centred. */
.gcov-head{text-align:center;margin-top:3cqw}
.gcov-head .gcov-kind{padding-left:.32em}
.gcov-title{display:flex;align-items:baseline;justify-content:center;line-height:.85}
.gcov-title b{font-size:28cqw;font-weight:800;letter-spacing:-.05em}
.gcov-title sup{font-size:8cqw;font-weight:700;align-self:flex-start;margin:1cqw 3cqw 0 .6cqw;line-height:1}
.gcov-title span{font-size:11cqw;font-weight:800;letter-spacing:-.02em}
.gcov-title.is-k{padding:6cqw 0 3cqw}
.gcov-title.is-k span{font-size:12.5cqw}
/* Coming Soon (Paul: "say coming soon like over the grade and make it faded").
   The cover and its caption fade; the label sits over the grade at full
   strength so it reads first. */
.shoptile{position:relative}
.is-soon .gcov{opacity:.38;filter:grayscale(.6)}
.is-soon h3,.is-soon p{opacity:.55}
/* A diagonal band (Paul: "more like a diagonal across the card", "in a big
   text", then "make it faded and the bar see through and you see the bottom
   cut off").
   ⚠️ 35 degrees, NOT the corner-to-corner 52: at 52 its ends ran out through
   the top and bottom edges and were sliced off there, which read as the bottom
   being cut off. At 35 they leave through the left and right sides
   (tan 35 x half the width < half the height), cleanly and symmetrically.
   See-through: a translucent band over the faded cover, softer text. */
.gcov-soon{position:absolute;left:50%;top:50%;width:150%;z-index:1;text-align:center;white-space:nowrap;
  transform:translate(-50%,-50%) rotate(-35deg);
  background:color-mix(in srgb,var(--fg) 55%,transparent);color:color-mix(in srgb,var(--bg) 80%,transparent);
  font-weight:800;text-transform:uppercase;letter-spacing:.12em;
  font-size:10.5cqw;line-height:1;padding:3.4cqw 0}
.gcov-kind{font-size:5cqw;font-weight:800;letter-spacing:.32em;text-transform:uppercase;color:var(--gc-acc);margin-top:3cqw}
.gcov-grid{display:grid;grid-template-columns:1fr 1fr;gap:2.6cqw;margin-top:auto}
.gcov-sub{background:var(--gc-panel);border:1px solid var(--gc-edge,transparent);border-radius:2cqw;padding:3cqw 4cqw;display:flex;flex-direction:column;align-items:center;text-align:center;gap:.8cqw}
.gcov-sub svg{width:7cqw;height:7cqw;color:var(--gc-acc);margin-bottom:.6cqw}
.gcov-sub strong{font-size:5cqw;font-weight:700}
.gcov-weeks{font-size:5.4cqw;font-weight:600;color:var(--gc-dim);margin-top:3.4cqw}
.gcov-sub em{font-style:normal;font-size:3.7cqw;color:var(--gc-dim2)}

</style>`;

/* The core subjects, in the order they appear everywhere on the site.
   `live` gates whether the subject gets its own pages: a subject with nothing
   in it gets a Soon badge and no link, rather than three empty pages. */
/* Fixed order, alphabetical: English, History, Math, Science. Paul,
   2026-08-26. It used to sort live subjects to the top, which meant the list
   reshuffled itself every time something went live.

   Paul, 2026-08-26: "I really don't like the ELA name", then "change Ela to
   English across the board of the whole website." So the label, the data tag
   and the URL all say English, and every old /ela/ path is left behind as a
   redirect rather than a 404. */
/* SUBJECTS moved to tools/nav.js: the NAV needs it on every page, and one
   copy means the dropdown and the subject pages cannot disagree. */
const keyOf = (s) => s.key || s.name;

/* 🚨 A GRADE IS SOMETIMES A NUMBER AND SOMETIMES A STRING, SO NEVER USE ===.
   The registries write `grade: 7` as a number, but liveGrades() ends in
   .map(String) so it hands back "7". Comparing those with === silently finds
   nothing, and because "K" is a string either way, Kindergarten keeps working
   while every numbered grade quietly returns an empty list.

   That bit twice on 2026-08-29: the grade+subject pages generated for K alone,
   AND the guard meant to catch it used the same helper, so it agreed that
   nothing was missing. A guard that shares the bug it is guarding is worse
   than no guard, because it reads as proof. One comparison, used everywhere. */
const sameGrade = (a, b) => String(a) === String(b);

const bySubject = (s) => LESSONS.filter(l => l.subject === s);
/* ⚠️ `l.grades`, not `l.grade`. A lesson taught in 3 and reviewed in 4 belongs
   on both shelves, and filtering on the single grade would drop it from the
   second one silently - the shelf would simply look empty. */
const byGrade   = (g) => LESSONS.filter(l => l.grades.some(x => sameGrade(x, g)));
const sheetsByGrade   = (g) => WORKSHEETS.filter(w => w.grades.some(x => sameGrade(x, g)));
const sheetsBySubject = (s) => WORKSHEETS.filter(w => w.subject === s);

const group = (heading, note, cards) => `<h2 class="h2s" style="margin:0 0 4px">${heading}</h2>
  <p style="margin:0 0 20px;color:var(--dim);font-size:.9rem;max-width:56ch">${note}</p>
  ${cards}`;


/* Compact cards, several to a row. The short line always shows; "More Info"
   opens ONE centred window (see peekScript) with the cover shown large and the
   full contents listed.
   🚨 IT USED TO BE A NATIVE <details> AND THAT IS WHY IT CHANGED. Paul,
   2026-09-11: "if I expand the content on the cards it expands all the cards next
   to it ... I like what it does only it causes all the cards to move." A card is a
   grid item, so growing one stretches every card in its row. A window cannot.
   ⚠️ The <ul> STAYS IN THE CARD, hidden. It is the data the window reads, so
   the contents live in one place and cannot drift from the card they belong to.
   The card is a div rather than an anchor - a button cannot legally sit inside a link. */
/* 🚨 ONE constant, because this label appears on every unbuilt slot on the
   site. Paul, 2026-09-03: "one thing you can do on these templates is say
   coming soon." It was "Being Built", which claims work is underway on that
   specific item — untrue of 107 of the 108 grade 3 English slots, which are
   a transcribed table of contents. "Coming Soon" promises the same thing
   without the false claim. Title Case, per the UI-label rule. */
const SLOT_LABEL = "Coming Soon";

/* 🚨 A LESSON CARD SHOWS LOCKED OR UNLOCKED, NEVER A PRICE. Paul, 2026-09-11:
   "remove the price on them because they're not going to be individual per lesson.
   the whole unit or grade will have a price. what you can do is have a lock on them
   instead", then "the lesson is locked or unlocked."
   A $0 on every lesson card was making a claim about a thing that is not sold on
   its own, and it would have become WRONG the day a unit got a price - every
   lesson inside a paid unit would still have read $0.
   ⚠️ WORKSHEETS KEEP THEIR PRICES. A sheet IS sold on its own; that is the store.
   The branch is on `kind`, so the two cannot be confused.
   ⚠️ `locked` is the hook for ROADMAP 42/53, the owned-SCOPES access levels. Nothing
   sets it yet, so every lesson reads Unlocked today, which is true - they are all
   free and public. When a unit gets a price, that is what flips this.
   🚨 NOT THE SAME THING AS `.card.is-locked`. That is the module soft-lock, which is
   about ORDER - finish lesson 1 and lesson 2 opens - and lives in localStorage. This
   is about ACCESS. A lesson can be unlocked to buy and still be next in sequence.
   Keep the two names apart. */
const LOCK_SHUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>';
const LOCK_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7a4 4 0 0 1 7.9-.6"/></svg>';
/* 🚨 THE ICON IS THE WHOLE THING. NO WORD. Paul, 2026-09-11: "the word unlocked in
   green doesn't fit and I really just wanted you to replace the price with a lock or
   unlock item icon. we don't need a giant green text showing it."
   ⚠️ The word still exists for a screen reader and on hover — it is the LABEL, not
   the display. Dropping it entirely would leave a padlock that says nothing. */
const gateTag = (locked) => locked
  ? '<u class="gate is-shut" title="Locked" aria-label="Locked">' + LOCK_SHUT + '</u>'
  : '<u class="gate is-open" title="Unlocked" aria-label="Unlocked">' + LOCK_OPEN + '</u>';
/* One card. Shared by the flat shelves and the unit pager so they cannot
   drift apart. `eyebrow` is whatever label suits that shelf. */
const oneCard = (l, eyebrow) => `<div class="card${l.thumb ? " has-thumb" : ""}" data-lesson="${l.id}"${
      l.needs ? ` data-needs="${l.needs}"` : ""}${
      l.seq ? ` data-unit="${l.subject}|${l.grade}|${l.seq.unit}" data-n="${l.seq.n}"` : ""}>
      <span class="tick-done" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.3l4.6 4.6L19 7.4"/></svg></span>
      <a class="clink" href="${l.href}">
        <span class="cthumb${l.kind === "sheet" ? " is-page" : ""}">${l.thumb ? `<img src="${l.thumb}" alt="" loading="lazy" decoding="async">` : ""}</span>
        <span class="cbody">
          <em>${eyebrow}</em>
          <b class="ctitle">${l.title}</b>
          <span class="cblurb">${l.blurb}</span>
        </span>
      </a>
      ${(l.contains && l.contains.length) ? `<div class="cmore">
        <button class="cpeek" type="button">More Info</button>
        <ul hidden>${l.contains.map(c => "<li>" + c + "</li>").join("")}</ul>
      </div>` : ""}
      <div class="cmeta">
        <span>${l.meta}</span>
        ${l.kind === "lesson" ? gateTag(l.locked) :
          `<u class="${(l.price || "$0") === "$0" ? "free" : "paid"}">${l.price || "$0"}</u>`}
      </div>
      <span class="tick-score"></span>
    </div>`;

/* `thumb` is optional and most slots will never have one. It exists because a
   cover sometimes lands before the lesson does - Paul drew the Unit 1 Review
   cover on 2026-09-01, before the review itself was written.
   🚨 A slot card is STILL NOT A LINK, art or no art. `.is-slot` carries no
   <a>, so a cover here can never be clicked into a page that does not exist -
   which is the whole reason the review is a slot and not a real card
   → [[feedback-never-assign-an-unbuilt-lesson]]. */
const slotCard = (eyebrow, title, blurb, thumb) => `<div class="card is-slot" aria-hidden="true">
      <span class="cthumb">${thumb ? `<img src="${thumb}" alt="" loading="lazy" decoding="async">` : ""}</span>
      <span class="cbody">
        <em>${eyebrow}</em>
        <b class="ctitle">${title}</b>
        <span class="cblurb">${blurb}</span>
      </span>
    </div>`;

const lessonCards = (list, showSubject, slots) => {
  const blanks = Math.max(0, (slots == null ? 3 : slots));
  const real = list.map(l => oneCard(l, showSubject ? l.subject + " &middot; " + l.unit : l.unit)).join("\n    ");

  const named = Array.isArray(slots) ? slots : [];
  const generic = Array.isArray(slots) ? 0 : blanks;
  const empty =
    named.map(x => slotCard(x.unit, x.title, SLOT_LABEL, x.thumb)).join("\n    ") +
    (named.length && generic ? "\n    " : "") +
    Array.from({ length: generic }, () => slotCard(SLOT_LABEL, "Coming Soon", "Another one is on the way.")).join("\n    ");

  return `<div class="cardgrid">
    ${real}
    ${empty}
  </div>
  ${progressScript}
  ${peekScript}`;
};

/* ── the unit pager ──────────────────────────────────────────────────────
   🚨 THIS USED TO BE HARDCODED TO leif-units.js, so it could only ever page
   grade 7 history. When the English course outlines arrived (2026-09-03,
   108 slots for grade 3 alone) the shelf still showed one card, because
   nothing read the new file. Paul: "I don't see the lessons on the website."

   It takes NORMALISED units now — [{ n, name, items:[{label,title,slug}] }] —
   and each course supplies its own adapter below. Adding a course means
   writing an adapter, never touching the pager. */
const { UNITS, BUILT } = require("./leif-units.js");
const { GRADE3, GRADE4, GRADE7, HOLT7 } = require("./english-units.js");
const { COURSE2 } = require("./maths-units.js");
const { PREALG } = require("./prealgebra-units.js");
const { LIFE } = require("./science-units.js");
const { WORLD } = require("./history-units.js");
const YEAR = require("./year-plan.js");
/* The Game Coding elective (Godot + C#), its course and its one-semester plan
   → coding-units.js, coding-plan.js. Grade 7 only; it is not in SUBJECTS,
   because SUBJECTS would put an empty Coding shelf on every grade. */
const { GODOT7 } = require("./coding-units.js");
const CODING = require("./coding-plan.js");
/* K-8 plans from Missouri's standards. Required up here because the shelf rows
   below are generated from it at load time → k8-plan.js. */
const K8 = require("./k8-plan.js");
const escT = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const MLS7 = require("./mls-grade-7.js");
const { readingLogMarkup, readingLogScript } = require("./reading-log.js");

/* Leif world history: lessons are bare strings, BUILT maps "unit:n" to a slug.
   🚨 FILTERED BY GRADE, because this course spans two. Unit 1 is Rome, which
   both McDougal Littell volumes put in grade 6; Units 2-5 are medieval and
   early modern, which is grade 7. See the header of leif-units.js for the
   evidence. Calling this with no grade returns the whole course, which is
   right for the subject-wide /history/ shelf and wrong for a grade page. */
/* 🚨 UNITS ARE NUMBERED PER SHELF, NOT BY THE BOOK. Paul, 2026-09-03, three times:
   "on this page there is a page 2 and no page 1", "this one starts a two and ends at
   5", and "it still shows 2 right now" after being given an explanation instead of a
   fix. Leif Unit 1 is Rome, which is ancient and shelved on grade 6, so grade 7 was
   showing the book's units 2-5 and opening on a "2".
   ⚠️ THE RENUMBER HAS TO REACH EVERYTHING ON THE SHELF. Changing only the dots would
   leave the heading saying "Unit 5" and every card still labelled "UNIT 5 · LESSON 3",
   which is the same confusion wearing a different hat. `n` is the DISPLAY number and
   drives the dots, the heading and the card labels together.
   🚨 `bookN` IS THE REAL ONE AND THE BUILT LOOKUP USES IT. BUILT is keyed by the
   book's unit number, so keying it off the display number would silently unlink every
   built lesson on any shelf that does not start at unit 1 - the cards would all go
   back to "Not built yet". Keep the two apart. */
/* 🚨 ONE LABEL SHAPE FOR EVERY CARD ON THE SITE: U1-L1. Paul, 2026-09-11:
   "I want to see more like U1-L1, U1-L2 ... this will be the standard on the site."
   Before this the four pagers printed four different shapes on four shelves -
   history "1-3", maths and science "Lesson 1-3", English "Unit 1 &middot; Lesson 3" -
   and the lesson pages printed a fifth. The pair is the ONLY thing that varies,
   so it is built in one place and every pager calls it.
   ⚠️ A Glencoe CHAPTER is our unit. "Lesson 5-3" already means chapter 5,
   lesson 3, so it becomes U5-L3 and nothing is said twice - the objection that
   kept maths on its own shape ("Unit 5 &middot; Lesson 5-3 says five twice") does
   not apply to this form.
   ⚠️ Anything with no lesson number keeps its words - an English craft lesson
   is "U1 &middot; Revising Strategies", because inventing a number the book does
   not use is worse than a longer label. */
const uL = (unit, lesson) => "U" + unit + "-L" + lesson;
/* A course name in front of the pair, when the shelf has one. */
const named = (course, label) => (course ? course + " &middot; " + label : label);
/* "1-3" and "5-3" arrive already paired from the units files. */
const uLPair = (pair) => "U" + String(pair).replace("-", "-L");

const leifPager = (grade) => UNITS
  .filter((u) => grade == null || sameGrade(u.grade, grade))
  .map((u, idx) => ({
    n: idx + 1, bookN: u.n, name: u.name,
    items: u.lessons.map((title, i) => ({
      label: uL(idx + 1, i + 1),
      title, slug: BUILT[u.n + ":" + (i + 1)] || null,
    })),
  }));

/* English: Harcourt nests unit > chapter > lesson, Houghton Mifflin has no
   chapter layer. Both flatten to one list per unit, with the chapter name
   carried into the label so the nesting is not lost on the card.
   ⚠️ A `gap` entry is a page the SCAN lost, not a lesson. It is skipped
   entirely rather than shown as an empty slot, which would read as a lesson
   we chose not to name. */
/* 🚨 MATHS SHELVES THE NUMBERED LESSONS ONLY. maths-units.js records every row the
   contents page prints - labs, mid-chapter reviews, chapter tests, DECISION MAKING
   features - because dropping them would mean re-reading the book to get them back.
   But a shelf of "Chapter Test" slots is not a shelf of lessons, so only
   `kind === "lesson"` becomes a card. The rest stay in the data.
   ⚠️ THE 39 MATHEMATICS LABS ARE THE OPEN QUESTION, not an oversight. They are
   hands-on paper activities and may belong on the WORKSHEET shelf rather than here.
   Paul's call → ROADMAP item 36. Change the filter, not the data, when he decides.
   ⚠️ ALMOST EVERY CARD IS STILL A SLOT, on purpose. Lesson 1-1 is wired because the
   page we built IS that Glencoe row; the rest are not, because the mappings are not
   decided - the two integers lessons sit on grade 6 and long division has no Course 2
   row at all → BUILT_NOTES in maths-units.js. Claiming a lesson is built when it
   teaches something else is the worse error → [[feedback-never-assign-an-unbuilt-lesson]].
   🚨 A built lesson must be wired here as well as shipped. It was not, and 1-1 was
   live and reachable by URL while /grade-7/maths/lessons/ - the shelf a student
   actually opens - still showed it as Coming Soon. Paul: "I don't see it on
   NexStudents as available." */
const mathsPager = (course) => course.units
  .map((u) => ({
    n: u.n,
    name: u.title,
    /* ⚠️ "Lesson 5-3", not "Unit 5 · Lesson 5-3". Glencoe's numbering already carries
       the chapter, so the long form says five twice. This differs from the English and
       history pagers on purpose - their lessons are not numbered by the book. */
    /* 🚨 REVIEWS ARE SHELVED TOO. A unit review is a test the student sits, so it
       is a slot like any other. Paul, 2026-09-04: "I really want a review unit that
       identifies that the student knows the material after the unit ... basically like
       a test." Filtering to kind === "lesson" would hide every one of them. */
    items: u.items.filter((i) => i.kind === "lesson" || i.kind === "review").map((i) => ({
      label: uLPair(i.label),
      title: i.title, slug: i.slug || null,
    })),
  }))
  .filter((u) => u.items.length);

/* Science. Merrill numbers its sections 1-1, 1-2 the way Glencoe does, so the
   label follows the maths pattern rather than the history one — "Lesson 1-1"
   already carries the chapter, and "Unit 1 · Lesson 1-1" would say one twice.
   ⚠️ The pager's UNIT is the book's CHAPTER. See the header of science-units.js:
   a book unit runs up to 6 chapters and 26 sections, which is not a panel. */
const sciencePager = (course) => course.units
  .map((u) => ({
    n: u.n,
    name: u.title,
    /* 🚨 REVIEWS ARE SHELVED TOO. A unit review is a test the student sits, so it
       is a slot like any other. Paul, 2026-09-04: "I really want a review unit that
       identifies that the student knows the material after the unit ... basically like
       a test." Filtering to kind === "lesson" would hide every one of them. */
    items: u.items.filter((i) => i.kind === "lesson" || i.kind === "review").map((i) => ({
      label: uLPair(i.label),
      /* 🚨 `title` is OURS or it is nothing. The book's wording lives in `book`
         and is a build note, exactly like `page`. Paul, 2026-09-04: "we agree
         not use the titles because of copyright", and the names were ours by
         design anyway - the four built lessons are the creation-lens framing we
         settled on, not Merrill's section headings.
         An unnamed slot says Coming Soon under its real lesson number. That is
         honest: the number is the book's structure, which is fact, and the name
         is ours to write when the lesson is built. */
      title: i.title || "Coming Soon", slug: i.slug || null,
      /* 🚨 CARRY THE COVER THROUGH. `unitPager` already passes a slot's thumb to
         slotCard, but this adapter rebuilt each item from three fields and
         dropped it, so art on an unbuilt lesson rendered an empty .cthumb and
         looked like the file was missing. Paul drew all five Unit 2 covers on
         2026-09-14 and two of those lessons do not exist yet. */
      thumb: i.thumb || null,
    })),
  }))
  .filter((u) => u.items.length);

/* OUR world history plan, filtered to one grade. Unit 1 is Rome and sits on
   grade 6; units 2-10 are grade 7. Same rule leif-units.js already followed -
    on a unit is load-bearing, not a label.
   ⚠️ A unit REVIEW is shelved like a lesson. It is a real page a student does. */
const historyPager = (course, grade) => course.units
  .filter((u) => sameGrade(u.grade, grade))
  .map((u) => ({
    n: u.n,
    name: u.title,
    items: u.items.map((i) => ({
      label: uLPair(i.label),
      /* Ours or Coming Soon. Never Leif's wording, never McDougal's.
         Both live on the item as build notes and neither is rendered. */
      title: i.title || "Coming Soon", slug: i.slug || null,
      /* A parked cover for an item with no page yet. See `cover` in history-units.js. */
      thumb: i.cover || null,
    })),
  }))
  .filter((u) => u.items.length);

const englishPager = (course) => course.units
  .filter((u) => !u.gap)
  .map((u) => {
    const items = [];
    const push = (l, chapterN) => {
      if (l.gap || !l.title) return;
      /* 🚨 NO PAGE NUMBERS ON THE CARD. Paul, 2026-09-03: "was that for you to
         remember because we need you to remember these books but I don't want
         those pages on our lessons." `page` stays in english-units.js — it is
         how the right spread gets opened when a lesson is built — but it is a
         build-time note, not something a student should ever see. A page
         number on a card also implies the reader has the book, which they
         do not; these are borrow-only scans. */
      /* 🚨 THE CARD CARRIES THE LESSON NUMBER, NOT JUST THE UNIT. Paul,
         2026-09-09: "on the cards they dont say unit 1 lesson 1 or lesson 2.
         they only say unit 1." Every other pager prints one - Leif says
         "Unit 1 · Lesson 3", maths and science say "Lesson 1-1" - and English
         was the only shelf where every card in a unit read identically.
         ⚠️ A craft lesson has NO number in the book. Houghton Mifflin runs them
         between the numbered ones as "Revising Strategies", so that is what the
         card says rather than inventing a number the book does not use. */
      /* A chapter keeps its own letter rather than being dropped - Harcourt nests
         unit > chapter > lesson and the chapter is how the right spread is found. */
      var stem = "U" + u.n + (chapterN ? "-C" + chapterN : "");
      items.push({
        label: l.n ? stem + "-L" + l.n
             : l.craft ? stem + " &middot; Revising Strategies" : stem,
        title: l.title, slug: l.slug || null,
      });
    };
    if (u.chapters) for (const c of u.chapters) for (const l of c.lessons) push(l, c.n);
    else if (u.lessons) for (const l of u.lessons) push(l, null);
    return { n: u.n, name: u.name, items };
  })
  .filter((u) => u.items.length);

/* 🚨 `note` EXPLAINS A SHELF THAT DOES NOT START AT UNIT 1. Paul, 2026-09-03, on
   the grade 7 history shelf: "on this page there is a page 2 and no page 1" and
   "the buttons at the bottom to scroll the lessons this one starts a two and ends
   at 5". Nothing is missing - Leif Unit 1 is Rome, which is ancient history and
   sits on the GRADE 6 shelf, so grade 7 legitimately runs 2-5.
   ⚠️ THE DOTS KEEP THE BOOK'S UNIT NUMBERS. Renumbering them 1-4 would make the
   dots disagree with the "Unit 5" heading and tell a student they are on unit 4 of
   a book where it is unit 5. The numbers are right; what was missing was the
   sentence saying where unit 1 went. Fix the confusion, not the numbering. */
const unitPager = (shelfKey, units, note) => {
  units = units || leifPager();
  const panels = units.map((u) => {
    const cards = u.items.map((it) => {
      const L = it.slug ? LESSONS.find((x) => x.href.indexOf("/" + it.slug + "/") !== -1) : null;
      if (!L) return slotCard(it.label, it.title, "Not built yet.", it.thumb);
      /* 🆕 A Homework Help page (`helpFor`, 2026-11-30) rides right behind its own lesson.
         It is not a row in any unit file, so the year plan and the unit counts never see it. */
      const helps = LESSONS.filter((x) => x.helpFor && x.helpFor === L.id);
      return [oneCard(L, it.label)].concat(helps.map((h) => oneCard(h, it.label + " Help"))).join("\n        ");
    }).join("\n        ");
    const built = u.items.filter((it) => it.slug).length;
    return `<section class="unitpanel" data-unit="${u.n}" data-built="${built}" data-total="${u.items.length}" hidden>
      <div class="cardgrid">
        ${cards}
      </div>
    </section>`;
  }).join("\n    ");

  const dots = units.map((u) =>
    `<button type="button" class="unitdot" data-go="${u.n}" title="${u.name}">${u.n}</button>`).join("");

  return `<div class="unitpager" data-shelf="${shelfKey}">
    <div class="unithead">
      <button type="button" class="unitnav" data-step="-1" aria-label="Previous unit">&#8249;</button>
      <div class="unitmid">
        <p class="unittag" id="utag"></p>
        <h3 class="unitname" id="uname"></h3>
        <p class="unitcount" id="ucount"></p>
      </div>
      <button type="button" class="unitnav" data-step="1" aria-label="Next unit">&#8250;</button>
    </div>
    ${panels}
    <div class="unitdots">${dots}</div>
    ${note ? '<p class="unitnote">' + note + "</p>" : ""}
  </div>
  ${pagerScript(units)}
  ${progressScript}
  ${peekScript}`;
};

/* 🚨 STEPS BY INDEX, NOT BY UNIT NUMBER. It used to do
   parseInt(cur.dataset.unit) + step, which is only correct while unit numbers
   run 1..N with no holes. Leif does; the grade 4 English course does NOT --
   its Unit 1 contents leaf is missing from the scan, so its units start at 2.
   Stepping arithmetically off 2 lands on a unit with no panel and blanks the
   shelf. Index-stepping cannot do that. Keep it this way. */
const pagerScript = (units) => `<script>
(function(){
  var wrap = document.querySelector(".unitpager");
  if (!wrap) return;
  var key = "ns:unit:" + wrap.dataset.shelf;
  var panels = [].slice.call(wrap.querySelectorAll(".unitpanel"));
  var NAMES = ${JSON.stringify(Object.fromEntries(units.map(u => [u.n, u.name])))};
  var prev = wrap.querySelectorAll(".unitnav")[0];
  var next = wrap.querySelectorAll(".unitnav")[1];

  function idxOf(n){
    for (var i = 0; i < panels.length; i++){ if (panels[i].dataset.unit === String(n)) return i; }
    return 0;
  }

  function showIdx(i){
    if (i < 0) i = 0;
    if (i > panels.length - 1) i = panels.length - 1;
    var cur = panels[i];
    var n = cur.dataset.unit;
    panels.forEach(function(p){ p.hidden = (p !== cur); });
    [].forEach.call(wrap.querySelectorAll(".unitdot"), function(b){
      b.setAttribute("aria-current", b.dataset.go === n ? "true" : "false");
    });
    /* 🚨 "UNIT 5 OF 4". NO BACKTICKS IN THIS COMMENT - the pager script is inside a
       JS template literal and a backtick here closes the string, which is how this
       very fix failed its first build.
       The label mixed two different numbers: n is the unit's number IN THE BOOK, and
       panels.length is how
       many units THIS SHELF happens to show. Leif Unit 1 is Rome and sits on grade 6,
       so grade 7 shows units 2-5 - four panels - and unit 5 rendered as "Unit 5 of 4".
       Paul saw it on the 7th grade history shelf, 2026-09-03.
       The fraction cannot be made true without either renumbering the book to suit a
       shelf or counting units the shelf does not show, and both are worse than not
       claiming a total. The dots underneath already say where you are, so the number
       that matters is the book's. */
    wrap.querySelector("#utag").textContent = "Unit " + n;
    wrap.querySelector("#uname").textContent = NAMES[n] || "";
    wrap.querySelector("#ucount").textContent = cur.dataset.built + " of " + cur.dataset.total + " built";
    try { localStorage.setItem(key, n); } catch(e){}
    prev.disabled = (i <= 0);
    next.disabled = (i >= panels.length - 1);
  }

  /* 🚨 OPEN ON THE UNIT HE IS WORKING ON. Paul, 2026-10-11: Kolten's finished
     Unit 2 lesson was "not in the 7th grade lessons" because the shelf reopened
     on the last unit viewed, Unit 1. It now opens on the unit he is working
     on, every load (see currentIdx). The test used to read ns:done only,
     which maths and English never write, so every maths unit looked unfinished.
     Same four shapes as finished() in progressScript.
     ⚠️ NO BACKTICKS IN THIS COMMENT - this script is a template literal. */
  function rd(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
  function fin(id){
    var d = rd("ns:done:" + id), pr = rd("ns:prog:" + id);
    if (d && d.complete !== false) return true;
    if (!pr) return false;
    if (pr.complete === true) return true;
    return typeof pr.done === "number" && typeof pr.total === "number" && pr.total > 0 && pr.done >= pr.total;
  }
  /* ⚠️ FROM HIS FURTHEST FINISHED LESSON, NOT THE FIRST GAP. Kolten's live
     record has U1-L1..L10 empty (done before profiles) and U1-L11..U2-L6
     finished, so "first unfinished" landed on Unit 1 again. The shelf opens
     on the first unfinished built lesson AFTER the furthest finished one;
     nothing finished at all means the first unit. */
  /* ⚠️ AND BY DATE, NOT BY POSITION. His two Integers lessons are the book's
     Unit 7, done in August, so "furthest along the shelf" opened Unit 7. The
     anchor is the MOST RECENTLY finished lesson (its saved "at"); position
     only breaks a tie or stands in when nothing carries a date. */
  function when(id){
    var d = rd("ns:done:" + id), pr = rd("ns:prog:" + id);
    var t = Date.parse((d && d.at) || (pr && pr.at) || "");
    return isNaN(t) ? 0 : t;
  }
  function currentIdx(){
    var list = [];
    panels.forEach(function(p, i){
      [].forEach.call(p.querySelectorAll("[data-lesson]"), function(c){
        var f = fin(c.dataset.lesson);
        list.push({ i: i, f: f, t: f ? when(c.dataset.lesson) : 0 });
      });
    });
    var last = -1;
    for (var a = 0; a < list.length; a++) if (list[a].f && (last < 0 || list[a].t >= list[last].t)) last = a;
    if (last < 0) return 0;
    for (var b = last + 1; b < list.length; b++) if (!list[b].f) return list[b].i;
    return list[last].i;
  }
  var touched = false;
  showIdx(currentIdx());
  /* Called after a student's progress arrives from the account. Moves the shelf
     only if nobody has clicked an arrow yet, so it never yanks a parent away. */
  window.nsPagerToCurrent = function(){ if (!touched) showIdx(currentIdx()); };

  wrap.addEventListener("click", function(e){
    if (e.target.closest(".unitnav,.unitdot")) touched = true;
    var nav = e.target.closest(".unitnav");
    if (nav && !nav.disabled){
      var cur = panels.filter(function(x){ return !x.hidden; })[0];
      showIdx(panels.indexOf(cur) + parseInt(nav.dataset.step, 10));
      return;
    }
    var dot = e.target.closest(".unitdot");
    if (dot) showIdx(idxOf(parseInt(dot.dataset.go, 10)));
  });
})();
<\/script>`;

/* 🚨 THE CARD WINDOW. Paul, 2026-09-11, on the old <details>: "I'm wondering about
   a fix for this because I like what it does only it causes all the cards to move.
   I just thought of an idea maybe like a mobile popup window showing the details
   instead. on the PC it will be a similar window both centered on the screen ... it
   can even show the display art closer with everything it covers."
   ONE window, centred, the same on phone and desktop. It reads the card it was
   opened from, so there is no second copy of the contents to drift.
   ⚠️ BUILT IN JS, NOT EMITTED AS HTML. Both call sites below print this script,
   and two dialogs with one id on a page is a bug waiting to happen. The guard makes
   the second copy a no-op instead.
   ⚠️ <dialog>.showModal() is doing real work: Esc closes, focus is trapped, the
   rest of the page goes inert, and ::backdrop dims it. Hand-rolling that is how a
   modal ends up unreachable by keyboard. CSS + vanilla JS, no library.
   🚨 THE CLOSE IS A BARE ×, NO CIRCLE. Paul: "it also needs a x to escape icon in
   the top right but don't draw a circle around it. just the x itself the same size
   as the side menu." So it copies .drawer .x exactly - 26px, no background, no
   border. If the drawer's X ever changes size, change this with it. */
const peekScript = `<script>
(function(){
  if (window.__nsPeek) return;
  window.__nsPeek = 1;

  var dlg = document.createElement("dialog");
  dlg.className = "peek";
  dlg.innerHTML =
    '<button class="x" type="button" aria-label="Close" data-peekclose>&times;</button>' +
    '<div class="peekart"><img alt="" decoding="async"></div>' +
    '<div class="peekbody"><em></em><b class="peektitle"></b><p class="peekblurb"></p>' +
    '<ul class="peeklist"></ul><div class="peekfoot"></div></div>';
  document.body.appendChild(dlg);

  var art  = dlg.querySelector(".peekart"),   img  = dlg.querySelector("img"),
      eyeb = dlg.querySelector("em"),         ttl  = dlg.querySelector(".peektitle"),
      blrb = dlg.querySelector(".peekblurb"), list = dlg.querySelector(".peeklist"),
      foot = dlg.querySelector(".peekfoot");

  function text(card, sel){ var n = card.querySelector(sel); return n ? n.textContent : ""; }

  function open(card){
    var src = card.querySelector(".cthumb img");
    /* No art is a real case - most slots and the older lessons have none. Hide the
       panel rather than show an empty grey square. */
    if (src) { img.src = src.getAttribute("src"); art.hidden = false; }
    else { img.removeAttribute("src"); art.hidden = true; }
    /* ❌ The no-art class was dropped 2026-09-11. The close used to be white,
       sitting on the picture, and needed swapping when there was no picture. With
       headroom above the art it is over the panel either way and takes --dim, which
       reads on both themes - so there is nothing left to toggle. */

    eyeb.textContent = text(card, "em");
    ttl.textContent  = text(card, ".ctitle");
    blrb.textContent = text(card, ".cblurb");

    list.innerHTML = "";
    var items = card.querySelectorAll(".cmore li");
    for (var i = 0; i < items.length; i++){
      var li = document.createElement("li");
      li.textContent = items[i].textContent;
      list.appendChild(li);
    }

    /* The price, and the way in. A slot has no link, so it gets no button - the
       window must never become the click into a page that does not exist. */
    foot.innerHTML = "";
    var meta = card.querySelector(".cmeta");
    if (meta) foot.appendChild(meta.cloneNode(true));
    var link = card.querySelector(".clink");
    if (link) {
      var go = document.createElement("a");
      go.className = "btn peekgo";
      go.href = link.getAttribute("href");
      go.textContent = "Open";
      foot.appendChild(go);
    }

    lock();
    dlg.showModal();
    /* showModal can still nudge the scroll when it moves focus. Put it back.
       🚨 behavior:"instant" IS REQUIRED. ns.css sets scroll-behavior:smooth on
       <html>, so a plain scrollTo ANIMATES back over ~300ms - which is exactly the
       moving page Paul reported, only slower. Measured 659 -> 669 -> 687 across one
       open and close before this. */
    window.scrollTo({ top: keptY, left: 0, behavior: "instant" });
  }

  /* 🚨 THE PAGE JUMPED TO THE TOP WHEN THE WINDOW OPENED. Paul, 2026-09-11:
     "I opened it and it did move the page so make sure to fix that." The whole
     point of this window is that nothing behind it moves, so this was the same
     complaint the <details> caused, wearing a different hat.
     Two separate movements, and both need handling:
       1. showModal() scrolls, because it moves focus into a dialog that sits at
          the end of <body>. keptY is read BEFORE the call and restored after.
       2. Hiding the scrollbar reflows the page narrower, which slides the whole
          layout sideways under the backdrop. paddingRight replaces exactly the
          width the scrollbar was taking.
     ⚠️ overflow:hidden on <html> KEEPS scrollTop, which is why the page is not
     also pinned with position:fixed - that technique zeroes the scroll and needs
     restoring, and it breaks position:sticky on the nav. */
  var keptY = 0, keptPad = "";
  function lock(){
    keptY = window.scrollY;
    var bar = window.innerWidth - document.documentElement.clientWidth;
    keptPad = document.documentElement.style.paddingRight;
    document.documentElement.style.overflow = "hidden";
    if (bar > 0) document.documentElement.style.paddingRight = bar + "px";
  }
  function unlock(){
    document.documentElement.style.overflow = "";
    document.documentElement.style.paddingRight = keptPad;
    window.scrollTo({ top: keptY, left: 0, behavior: "instant" });
  }
  /* One place to unlock: the close EVENT fires for the x, the backdrop and Esc
     alike. Unlocking beside each close() would miss Esc, which is native. */
  dlg.addEventListener("close", unlock);

  document.addEventListener("click", function(e){
    var b = e.target.closest(".cpeek");
    if (b) { var c = b.closest(".card"); if (c) open(c); return; }
    if (e.target.closest("[data-peekclose]")) { dlg.close(); return; }
    /* A backdrop click lands on the dialog itself, never on one of its children. */
    if (e.target === dlg) dlg.close();
  });
})();
<\/script>`;

/* Reads the same localStorage the lesson page writes, so finishing a lesson
   ticks it off here. Same origin, so no server and nothing to sign in to. */
const progressScript = `<script>
(function(){
  var cards = [].slice.call(document.querySelectorAll("[data-lesson]"));

  /* 🚨 THE SCORE IS COLOURED BY THE GRADE. Paul, 2026-09-11: "the score should
     reflect the grade. like 70 is yellow and 50 is red and 80 is orange and 90 and
     above is green", and "if it's incomplete it should be yellow and if it's
     completed it should be green."
     ⚠️ HIS BANDS, NOT THE USUAL ONES. 80 is ORANGE and 70 is YELLOW here, which is
     the other way round from most grade palettes. He wrote it that way twice; do not
     "fix" it to the conventional order without asking him.
     ⚠️ An unfinished lesson is yellow whatever its running percentage, because a
     part-done score is not a grade yet and colouring it like one would tell a student
     they are failing when they have simply not finished. */
  function gradeClass(pct){
    if (pct >= 90) return "g-a";
    if (pct >= 80) return "g-b";
    if (pct >= 70) return "g-c";
    return "g-f";
  }

  function read(k, id){ try { return JSON.parse(localStorage.getItem(k + id)); } catch(e){ return null; } }

  /* 🚨 A LESSON IS FINISHED IN FOUR DIFFERENT SHAPES, AND THE CARD MUST KNOW ALL
     OF THEM. This only read "ns:done:", which ONLY the history/science template
     writes — so every finished maths, integers and English lesson showed as
     unfinished, forever. Worse, the "is-part" branch below returns early, so
     maths/long-division sat at "5 of 5 answered" with a half progress bar while
     its own record said complete:true. Found 2026-09-08 on Kolten's real progress.
       ns:done:<id>  {complete:true, score, total}   history, science
       ns:prog:<id>  {done, total, complete}          maths, integers, English
       ns:prog:<id>  {done, total, d1, d1t, ...}      history/science part-progress
     ⚠️ Never decide this from done > 0 alone — that is "started", not "finished".
     ⚠️ NO BACKTICKS IN THIS COMMENT. progressScript is a template literal and a
     backtick here closes it; the build then dies on the next word. It has now cost
     three builds: 2026-08-31, and again writing this very comment. */
  function finished(d, pr){
    if (d && d.complete !== false) return true;
    if (!pr) return false;
    if (pr.complete === true) return true;
    return typeof pr.done === "number" && typeof pr.total === "number" &&
           pr.total > 0 && pr.done >= pr.total;
  }
  function isDone(id){ return finished(read("ns:done:", id), read("ns:prog:", id)); }

  /* 🚨 REPAINT IN PLACE, NO RELOAD. Paul, 2026-10-11: his checks "didnt show even
     when i was on that side". A student's progress done on another computer
     arrives from the account a moment after load, and nav.js used to reload the
     whole page to show it - and skipped the reload entirely within 8 seconds of
     another one, so the checks could stay missing. nav.js now calls
     window.nsRepaintShelf, which wipes what was painted and paints again. */
  function paint(){
  cards.forEach(function(c){
    c.classList.remove("is-done", "is-part", "is-locked", "is-next");
    var s = c.querySelector(".tick-score");
    if (s){ s.textContent = ""; s.className = "tick-score"; }
  });

  /* PASS 1 - what each card is on its own. */
  cards.forEach(function(c){
    var id = c.dataset.lesson;
    var d = read("ns:done:", id), pr = read("ns:prog:", id);

    if (finished(d, pr)){
      c.classList.add("is-done");
      var s = c.querySelector(".tick-score");
      /* 🚨 THE TWO LESSON TYPES MEAN DIFFERENT THINGS BY A PERCENTAGE, and Paul
         copies this straight into HomeschoolGrades, so it must not flatter.
         History and science ask each question ONCE, so d.pct is a real mark.
         Maths, integers and English are retry-until-right by design (Paul's rule:
         no punishment for wrong), so there is no partial score to report —
         finishing them IS full marks, and saying "100%" without saying it was
         mastery would read as a test result it never was. */
      if (s){
        if (d && typeof d.pct === "number"){
          s.textContent = d.score + "/" + d.total + " Completed\\u00a0\\u00a0" + d.pct + "%";
          s.className = "tick-score " + gradeClass(d.pct);
        } else if (pr && pr.total > 0){
          /* Retry-until-right, so finishing IS full marks - green, and it says
             mastery rather than a bare 100% that would read as a test result. */
          s.textContent = pr.total + "/" + pr.total + " Completed\\u00a0\\u00a0100%";
          s.className = "tick-score g-a";
        } else {
          s.textContent = "Completed";
          s.className = "tick-score g-a";
        }
      }
      var t = c.querySelector(".tick-done");
      if (t) t.setAttribute("title", "Completed");
      return;
    }

    if (pr && pr.done > 0){
      c.classList.add("is-part");
      var ps = c.querySelector(".tick-score");
      /* 🚨 PAUL'S EXACT FORMAT, 2026-09-11: "like 15/16 Completed  95%". Count
         first, then the word, then the percentage — the same count-AND-percentage
         rule the quizzes follow → [[feedback-quiz-percentage]]. It read
         "1 of 5 answered" before, which gave him neither shape.
         ⚠️ Two non-breaking spaces, because HTML collapses ordinary ones and the
         gap he typed is the separator; there is no middot in what he wrote. */
      if (ps){
        ps.textContent = pr.done + "/" + pr.total + " Completed\\u00a0\\u00a0" +
          Math.round(pr.done / pr.total * 100) + "%";
        /* Yellow means UNFINISHED, not a poor mark. See gradeClass above. */
        ps.className = "tick-score g-part";
      }
      /* 🚨 NO GREEN BAR. Paul, same message: "you can get rid of the progress green
         bar on it too and just leave the how many out of how many questions are
         completed." The line above states the same fact exactly, and the bar was a
         second element drawn into .cbody that changed the card's height as soon as
         a lesson was started. */
      return;
    }

    /* 🚨 SOFT LOCK, ON PURPOSE. The card dims and says so; the link still
       works. Progress lives in localStorage, which is PER DEVICE - a cleared
       browser or a new phone would hard-lock Kolten out of a course he has
       already done. A lock that can strand the student is worse than no lock.
       Paul chose faded-60% for this state, 2026-08-31. */
    if (c.dataset.needs && !isDone(c.dataset.needs)) c.classList.add("is-locked");
  });

  /* PASS 2 - exactly ONE "up next" per unit: the lowest-numbered lesson that is
     neither finished nor locked. Grouped by data-unit so a mixed shelf marks one
     per course rather than one per page. A lesson with no seq has no data-unit,
     so history and maths are untouched by any of this.
     WARNING: this whole block is inside a JS template literal. A backtick in a
     comment here closes the string and the build dies on the next word. */
  /* 🚨 ONE RING PER COURSE, NOT PER UNIT. The comment above always said "per
     course"; the code grouped on the whole data-unit, which is subject AND unit
     number, so a shelf with built lessons in two units would ring one card in
     each. Paul, 2026-09-09: "the next one should be highlighted ... its suppose
     to be the next one in the series", singular.
     ⚠️ Ordering therefore has to compare UNIT FIRST, then the lesson number.
     Comparing n alone would let unit 2 lesson 1 beat unit 1 lesson 3. */
  var groups = {};
  cards.forEach(function(c){
    var g = c.dataset.unit;
    if (!g || c.classList.contains("is-done") || c.classList.contains("is-locked")) return;
    var parts = g.split("|");
    var subject = parts[0] + "|" + parts[1];   /* subject AND grade: one ring per course per grade */
    var unit = parseInt(parts[2], 10); if (isNaN(unit)) unit = 0;
    var n = parseInt(c.dataset.n, 10); if (isNaN(n)) n = 0;
    var cur = groups[subject];
    if (!cur || unit < cur.unit || (unit === cur.unit && n < cur.n))
      groups[subject] = { unit: unit, n: n, el: c };
  });
  Object.keys(groups).forEach(function(g){
    var c = groups[g].el;
    c.classList.add("is-next");
    if (!c.classList.contains("is-part")){
      var s = c.querySelector(".tick-score");
      /* No grade yet, so it takes the plain foreground rather than a band colour. */
      if (s){ s.textContent = "Start here"; s.className = "tick-score g-next"; }
    }
  });
  }
  paint();
  window.nsRepaintShelf = function(){ paint(); if (window.nsPagerToCurrent) window.nsPagerToCurrent(); };
})();
<\/script>`;

/* Subject landing: same two doors as a grade landing, so both paths through the
   site have the same shape. Lessons and worksheets are different jobs. */
const subjectLanding = (s, slugIn) => {
  const slug = slugIn || s.toLowerCase();
  const lessons = bySubject(s), sheets = sheetsBySubject(s);
  /* flatMap, so a lesson listed on two grades shows under both here too */
  const grades = [...new Set(lessons.flatMap(l => l.grades))].sort((a, b) => a - b);
  return `<div class="band"><div class="wrap">
  <div class="two">
    <a class="tile" href="/${slug}/lessons/" style="min-height:210px">
      <em>Worked through on screen</em>
      <h4 style="font-size:1.5rem">Lessons</h4>
      <p>The reading is built in and read aloud, then questions with the answers hidden in the text. Nothing to print.</p>
      <p style="margin-top:16px;font-size:.78rem;font-weight:800;color:var(--a)">${countLabel(lessons.length, "lesson", "lessons")} &rarr;</p>
    </a>
    <a class="tile" href="/${slug}/worksheets/" style="min-height:210px">
      <em>Printed and written on</em>
      <h4 style="font-size:1.5rem">Worksheets</h4>
      <p>Printables and term packets to work through on paper. Answer keys are always included free.</p>
      <p style="margin-top:16px;font-size:.78rem;font-weight:800;color:var(--a)">${countLabel(sheets.length, "sheet", "sheets")} &rarr;</p>
    </a>
  </div>
</div></div>

<div class="wrap" style="padding-top:56px;padding-bottom:56px">
  ${group("Or Jump to a Grade", "The years this subject has something built for so far.",
    grades.length
      ? `<div class="grades">
    ${grades.map(g => `<a class="gr ${gradeStatusClass(g)}" href="/grade-${gslug(g)}/"><b>${g}</b><span>${gradeStatus(g)}</span></a>`).join("\n    ")}
    </div>`
      : emptyTile("Grades appear here as lessons are added."))}
</div>`;
};

const subjectLessons = (s) => s === "History"
  ? `<div class="band"><div class="wrap">${unitPager("history-lessons")}</div></div>`
  : `<div class="band"><div class="wrap">
  ${bySubject(s).length ? lessonCards(bySubject(s), false, plannedFor(s, null, "lesson"))
    : emptyTile("The first lessons for this subject are being built.")}
</div></div>`;

const subjectSheets = (s) => `<div class="band"><div class="wrap">
  ${sheetsBySubject(s).length ? lessonCards(sheetsBySubject(s), false, plannedFor(s, null, "worksheet"))
    : emptyTile("The printables follow the lessons. They go up as each unit is finished.")}
</div></div>`;

const countLabel = (n, one, many) => n + " " + (n === 1 ? one : many);

/* A grade has two shelves and both counts belong on both of them. `here` is
   "l" or "w" - whichever page is being rendered - so the current shelf reads as
   a plain fact and the other as somewhere to go. */
const gradeSwitch = (g, here) => {
  const nl = byGrade(g).length, nw = sheetsByGrade(g).length;
  const les = countLabel(nl, "lesson", "lessons");
  const wks = countLabel(nw, "sheet", "sheets");
  const link = (label, href) => '<a href="' + href + '">' + label + "</a>";
  return (here === "l" ? "<b>" + les + "</b>" : link(les, "/grade-" + gslug(g) + "/lessons/"))
    + '<i aria-hidden="true">&middot;</i>'
    + (here === "w" ? "<b>" + wks + "</b>" : link(wks, "/grade-" + gslug(g) + "/worksheets/"));
};

const emptyTile = (line) => `<div class="tile" style="min-height:170px;align-items:center;justify-content:center;text-align:center">
      <div><h4 style="font-size:1.2rem">Nothing here yet</h4>
      <p style="max-width:44ch;margin-top:8px">${line}</p></div></div>`;

/* ── RESOURCES ─────────────────────────────────────────────────────────────
   Rendered from tools/resources.js, so a recommendation is added in one file
   and lands on both its category page and the Resources index.

   Every card carries WHY it earned a place, because a list with no reasoning
   on it is just a list — the same argument as Ground Control on a lesson. */
const { RESOURCES } = require("./resources.js");
const fail = (msg) => { console.error("FAIL: " + msg); process.exit(1); };

(function checkResources(){
  const cats = new Set(["books-and-readers", "tools-and-supplies",
                        "science-experiments", "reading-lists", "placement-tests",
                        "games-elsewhere"]);
  for (const r of RESOURCES) {
    /* 🚨 `affiliate` must be EXPLICIT. BEHAVIOR.md: any affiliate link is
       marked as one. Defaulting a missing value to false is how an unmarked
       affiliate link ships by accident, so it fails the build instead. */
    if (typeof r.affiliate !== "boolean")
      fail("resource " + r.slug + " must set affiliate: true or false, explicitly");
    if (!r.url || !/^https?:\/\//.test(r.url))
      fail("resource " + r.slug + " needs a real URL — no placeholder links");
    if (!r.why || r.why.length < 80)
      fail("resource " + r.slug + " needs a real `why`. A link with no reasoning is just a list");
    if (!cats.has(r.cat))
      fail("resource " + r.slug + ' has cat "' + r.cat + '", which is not a resources page');
  }
})();

/* `links` lets one card carry several editions or volumes. Six McGuffey
   readers under one explanation beats six cards repeating the same paragraph.
   Every link opens in a new tab, because leaving the site mid-lesson to look
   at a book is not the same as navigating away from it. */
const resourceCard = (r) => `<div class="tile res-card" style="display:block;padding:24px">
    <p class="kick">${r.cost}${r.affiliate ? " &middot; affiliate link" : ""}</p>
    <h4 style="margin:6px 0 10px"><a href="${r.url}" target="_blank" rel="noopener">${r.title}</a></h4>
    <p style="margin:0 0 12px;line-height:1.65"><b>${r.what}</b></p>
    <p style="margin:0 0 12px;line-height:1.7">${r.why}</p>
    <p style="margin:0 0 ${r.links ? "14px" : "0"};color:var(--dim);font-size:.9rem;line-height:1.6">${r.note}</p>${
    r.links ? `
    <ul style="margin:0;padding-left:18px;line-height:1.9;font-size:.94rem">
      ${r.links.map(([label, href]) =>
        '<li><a href="' + href + '" target="_blank" rel="noopener">' + label + "</a></li>").join("\n      ")}
    </ul>` : ""}
  </div>`;

const resourcesIn = (cat) => RESOURCES.filter((r) => r.cat === cat);

const resourceList = (cat, emptyLine) => {
  const list = resourcesIn(cat);
  return `<div class="band"><div class="wrap">
  ${list.length
    ? '<div class="tiles">' + list.map(resourceCard).join("\n    ") + "</div>"
    : emptyTile(emptyLine)}
</div></div>`;
};

/* The index shows everything, grouped by category, so a parent who does not
   know which sub-page they want still sees the lot. */
const resourcesIndex = () => {
  const groups = [
    ["books-and-readers", "Books and Readers",
     "Older books that teach better than most of what is sold new, and where to get them free."],
    ["tools-and-supplies", "Tools and Supplies",
     "What is actually in use here, including what we pay for."],
    ["science-experiments", "Science Experiments",
     "Experiments that run on what is already in the kitchen."],
    ["reading-lists", "Reading Lists",
     "By grade, honest about level rather than flattering about it."],
    ["placement-tests", "Placement Tests",
     "Free ways to find out where a student actually is, before you buy a year of the wrong thing."],
    ["games-elsewhere", "Games Elsewhere",
     "Good games that are not ours, on other sites. Each one says what is free and what is not."],
  ].filter(([cat]) => resourcesIn(cat).length);

  return `<div class="band"><div class="wrap">
  ${groups.map(([cat, name, note]) =>
    group(name, note, '<div class="tiles">' +
      resourcesIn(cat).map(resourceCard).join("\n    ") + "</div>") +
    '<p style="margin:14px 0 40px"><a href="/resources/' + cat + '/">All ' +
      name.toLowerCase() + " &rarr;</a></p>").join("\n  ")}
  <p class="h2s">Nothing is listed here because somebody paid for the slot. Anything that ever
    is an affiliate link will say so on the card.</p>
</div></div>`;
};

/* The grade landing: pick a grade, then pick lessons or worksheets.
   Two doors, because a lesson and a printable are different jobs -
   one is worked through on screen, the other gets printed. */
/* 🚨 THE YEAR PLAN LINK IS GRADE 7 ONLY, for now, because /grade-7/plan/ is the
   only plan page that exists. A link on every grade would be a link to nowhere on
   eight of them, and check-links.js would - correctly - fail the build.
   ⚠️ When grade 6 or 8 gets a plan, widen this test rather than copying the block. */
/* 2026-09-25: every grade K-8 now has a plan from Missouri's standards
   (k8-plan.js), so every grade gets the link. Grade 7 keeps its own block below. */
const planRow = (g) => !sameGrade(g, 7) ? (K8.GRADES.some((x) => sameGrade(x, g)) ? `
<div class="wrap" style="padding-top:56px">
  ${group("Start With the Year Plan",
    "The whole year, Week 1 to Week 36, Monday to Thursday. " +
    "Read this first if you are teaching it.",
    `<div class="subj-sub">
      <a class="minibox" href="/grade-${gslug(g)}/plan/">
        <b>${gradeLabel(g)} Lesson Year Plan</b><span>Week 1 to Week 36, Monday to Thursday</span>
        <u>${K8.build(g).lessons} lessons in order &rarr;</u>
      </a>
    </div>`)}
</div>` : "") : `
<div class="wrap" style="padding-top:56px">
  ${group("Start With the Year Plan",
    "The whole year, Week 1 to Week 36, Monday to Thursday. Read this first if you are teaching it.",
    /* 🚨 ONE PLAN, ONE BUTTON. Paul, 2026-10-05: "you only need one of these to
       follow ... I want only one page. this is the page you will follow and build
       out each unit." The Missouri Version (grade-7/plan/missouri) and What
       Missouri Expects (grade-7/standards) pages are GONE. Do not bring back a
       second grade 7 plan beside this one. */
    `<div class="subj-sub">
      <a class="minibox" href="/grade-7/plan/">
        <b>7th Grade Lesson Year Plan</b><span>Week 1 to Week 36, Monday to Thursday</span>
        <u>${Object.values(YEAR.build().totals).reduce((a, b) => a + b, 0)} lessons in order &rarr;</u>
      </a>
    </div>`)}
</div>`;

/* 🎮 The Game Coding shelf's one door: its semester plan. (The grade 7 page
   used to carry a lessons door too; electives left the grade pages 2026-10-13.)
   🚨 ELECTIVES LIVE UNDER EXTRAS, NEVER IN A GRADE'S SUBJECTS. Paul, 2026-10-13:
   "the electives will not sit in the 7th grade subjects but in the Extras ...
   under electives" and "its not specifically a 7th grade class." */
const codingDoors = () => {
  const plan = CODING.build();
  const n = plan.weeks.reduce((a, w) => a + w.days.reduce((b, d) => b + d.slots.length, 0), 0);
  return `<div class="subj-sub">
      <a class="minibox" href="/extras/electives/game-coding/plan/">
        <b>Lesson Semester Plan</b><span>Week 1 to Week ${CODING.WEEKS}, two lessons a week</span>
        <u>${n} lessons in order &rarr;</u>
      </a>
    </div>`;
};
const codingShelfIntro = () => `<div class="band"><div class="wrap">
  ${group("Start With the Semester Plan",
    "Every lesson in order, two a week. Lesson 1 sets up Godot and the .NET SDK, with links to both.",
    codingDoors())}
</div></div>`;

/* ── THE YEAR OUTLINE, a compact form of the plan ─────────────────────────
   Paul, 2026-09-04, asked for the outline to show on the lessons and worksheets
   pages too, not only on /grade-7/plan/. This is the unit view WITHOUT the
   lesson rows - subject, unit, week span - so it orients a parent in one screen
   instead of repeating 429 lines on three separate pages.
   🚨 GRADE 7 ONLY, the same reason planRow() is: it is the only grade with a
   plan, and linking to one that does not exist fails check-links.js.
   ⚠️ Derived from YEAR.build() every time, so it cannot drift from the plan. */
const yearOutline = (g) => {
  if (!sameGrade(g, 7)) return "";
  const plan = YEAR.build();
  const seen = {};
  for (const w of plan.weeks) {
    if (w.kind !== "week") continue;
    for (const d of w.days) for (const sl of d.slots) {
      /* course in the key: English changes books at week 6, and HM Unit 1 and
         Holt Unit 1 are different units that share a number. */
      const k = sl.subject + "|" + (sl.course || "") + "|" + sl.unit;
      const u = (seen[k] = seen[k] || { subject: sl.subject, n: sl.unit,
        title: sl.unitTitle, first: w.n, last: w.n, count: 0 });
      u.first = Math.min(u.first, w.n);
      u.last = Math.max(u.last, w.n);
      u.count++;
    }
  }
  const ORDER = ["English", "History", "Math", "Science"];
  const cols = ORDER.map((subject) => {
    const list = Object.values(seen)
      .filter((u) => u.subject === subject)
      .sort((a, b) => a.first - b.first);
    const rows = list.map((u) => {
      const span = u.first === u.last ? "Wk " + u.first : "Wks " + u.first + "-" + u.last;
      return '<li class="out-row"><span class="out-n">' + u.n + '</span>' +
        '<span class="out-t">' + u.title + '</span>' +
        '<span class="out-w">' + span + '</span></li>';
    }).join("\n        ");
    return '<div class="out-col"><h4 class="out-h">' +
      '<span class="plan-tag t-' + SUBJ_ABBR[subject] + '">' + SUBJ_ABBR[subject] + '</span>' +
      subject + ' <em>' + list.length + ' units</em></h4>' +
      '<ul class="out-list">' + rows + '</ul></div>';
  }).join("\n      ");

  return '<div class="wrap" style="padding-top:52px;padding-bottom:8px">' +
    group("The Year at a Glance",
      'Every unit in the 7th grade year and the weeks it runs. ' +
      '<a href="/grade-7/plan/">Open the full week-by-week plan</a> for the daily version.',
      '<div class="out-grid">' + cols + '</div>') +
    '</div>';
};

const gradeLanding = (g) => `<div class="band"><div class="wrap">
  ${group("Pick a Subject", "All four core subjects. Each one opens its lessons or its printables for this year.", subjectRows(g))}
</div></div>
${planRow(g)}

<div class="wrap" style="padding-top:56px;padding-bottom:56px">
  ${group("Or Take the Whole Year at Once", "Everything built for this grade, all subjects together.",
    `<div class="subj-sub">
      <a class="minibox" href="/grade-${gslug(g)}/lessons/">
        <b>All lessons</b><span>Worked through on screen</span>
        <u>${countLabel(byGrade(g).length, "lesson", "lessons")} &rarr;</u>
      </a>
      <a class="minibox" href="/grade-${gslug(g)}/worksheets/">
        <b>All worksheets</b><span>Printed and written on</span>
        <u>${countLabel(sheetsByGrade(g).length, "sheet", "sheets")} &rarr;</u>
      </a>
    </div>`)}
</div>`;

/* Grade -> Lessons */
const gradeLessons = (g) => {
  const list = byGrade(g);
  /* Grade 7 leads with the Leif unit pager, because fifty history lessons on
     one page is not a shelf. ⚠️ That pager only knows about History: it is
     driven by leif-units.js. So every OTHER subject in this grade is listed
     under it as ordinary cards — without this, an English or Science lesson
     builds, links from its subject page, and is invisible from its own grade.
     Found 2026-08-29, when the first grade-7 English lesson went up. */
  /* ⚠️ leifPager(g), not the whole course.
     🚨 GRADE 6 WAS REMOVED FROM THIS BRANCH 2026-09-08. It used to read
     `g === 7 || g === 6`, from when Rome was a grade 6 course. Rome moved to
     grade 7 on 2026-09-04 and this line did not move with it, so `/grade-6/
     lessons/` kept calling leifPager(6) and rendered the two Rome lessons a
     second time — they were live on the grade 6 AND grade 7 shelves, against
     the one-grade rule (Paul, 2026-08-30: "it only needs to be in one place").
     ⚠️ This is the SECOND call site the docs warn about: COURSE_SHELVES had its
     own stale grade 6 History entry too. Fixing one did nothing on its own. */
  if (g === 7) {
    const others = list.filter((l) => l.subject !== "History");
    const mine = leifPager(g);
    /* Same course, so the same name as the grade+subject shelf gives it. This
       branch does not go through COURSE_SHELVES, which is the long-standing
       split noted above - name it here until the two call sites are merged. */
    mine.forEach(u => u.items.forEach(i => { i.label = named("World History", i.label); }));
    return `<div class="band"><div class="wrap">${
      unitPager("g" + g + "-lessons", mine, pagerNote("History", mine))}</div></div>` +
      (others.length ? `<div class="band"><div class="wrap">
  <h2 class="section-head">The Other Subjects</h2>
  ${lessonCards(others, true, plannedFor(null, g, "lesson").filter(p => p.subject !== "History"))}
</div></div>` : "");
  }
  return `<div class="band"><div class="wrap">
  ${list.length ? lessonCards(list, true, plannedFor(null, g, "lesson"))
    : emptyTile("The first lessons for this year are being built.")}
</div></div>`;
};

/* Grade -> Worksheets */
const gradeSheets = (g) => `<div class="band"><div class="wrap">
  ${sheetsByGrade(g).length ? lessonCards(sheetsByGrade(g), true, plannedFor(null, g, "worksheet"))
    : emptyTile("The printables follow the lessons. They go up as each unit is finished.")}
</div></div>`;

/* ── Grade + Subject ───────────────────────────────────────────────────────
   🚨 A SUBJECT BOX ON A GRADE PAGE MUST LAND ON THAT SUBJECT.

   Paul, 2026-08-29: "i opened english in 7th grade and it still pulls to the
   lessons about history."

   All four subject boxes on /grade-7/ pointed at the same /grade-7/lessons/,
   which leads with the Leif history pager. So English said "1 lesson" and
   delivered a shelf of Rome. This is the SAME bug already commented in
   subjectRows — the Kindergarten worksheets one — where the count was scoped
   to the grade and the destination was not. It was fixed there for grade, and
   the subject half was left behind.

   So a grade+subject now has its own real page. That is also the SEO shape the
   roadmap wants: /grade-7/english/lessons/ is exactly the kind of URL that can
   rank against nexstudent.org, where a single shared shelf cannot. */
const gradeLabel = (g) => g === "K" || g === "k"
  ? "Kindergarten"
  : ({ 1: "1st", 2: "2nd", 3: "3rd" }[g] || g + "th") + " Grade";

const lessonsIn  = (g, sub) => byGrade(g).filter(l => l.subject === sub);
const sheetsIn   = (g, sub) => sheetsByGrade(g).filter(w => w.subject === sub);

/* 🚨 WHICH GRADE+SUBJECT SHELVES ARE DRIVEN BY A COURSE OUTLINE.
   A course here is a whole transcribed textbook, so it pages by unit instead
   of dumping every card on one shelf. Add a grade by adding a line, never by
   editing the pager. ⚠️ `sameGrade` — grades arrive as both strings and
   numbers, see the note further up this file. */
/* 🚨 `course` NAMES THE COURSE ON EVERY CARD: "World History · U1-L1". Paul,
   2026-09-11: "we can drop the grade and just name the lesson type." The grade is
   NOT in the label on purpose - his first idea was "7th World History U1-L1" and
   the grade is already the heading of the page you are reading. What the grade
   cannot do is tell two courses apart on /history/lessons/, where every grade sits
   on ONE shelf and grade 8 US History will collide with grade 7 World History at
   U1-L1 exactly. The course name is what separates them.
   ⚠️ IT IS OPTIONAL, AND TWO SHELVES DELIBERATELY HAVE NONE. English and maths
   have no settled course name - "Glencoe Course 2" is a publisher label, not a
   course - and Paul has not picked one. A shelf with no `course` prints the bare
   U1-L1 it printed before. Do not invent a name to fill the gap. */
/* Grade 7 English, Holt Elements of Literature. Paul, 2026-10-05: "fill that
   lesson plan in units and lessons for the new school year plan and the 7th
   grade cards." The cards follow english-units.js HOLT7, the same list the year
   plan deals from, so the shelf and the plan cannot disagree on what comes next.
   Labels are positions (U1-L1), titles are OURS (the skill), never the story. */
const holtPager = (course) => course.units.map((u) => ({
  n: u.n,
  name: u.focus ? u.name + ": " + u.focus : u.name,
  items: u.lessons.map((l, i) => ({
    label: uLPair(u.n + "-" + (i + 1)),
    title: l.title, slug: l.slug || null, thumb: l.thumb || null,
  })),
}));

const COURSE_SHELVES = [
  /* 🚨 GRADE 7 ENGLISH IS HOLT, NOT THE MISSOURI PLACEHOLDERS, from 2026-10-05.
     Listed here so the k8 loop below skips grade 7 English. The HM grammar
     lessons already built stay on their own K-5 grade shelves (k8-attach.js). */
  { grade: 7, subject: "English", course: "Literature 7",
    units: () => holtPager(HOLT7) },
  /* 🚨 HISTORY MOVED OFF leif-units.js ON 2026-09-04 and onto OUR plan.
     Paul: "we're kind of merging did you together ... into our own lesson plan",
     then "we can build our own entirely but it still needs to be a full year."
     `history-units.js` is 10 units, 74 lessons and 5 reviews - 37 weeks at two a
     week - with Leif as the printable spine and McDougal filling the four regions
     Leif never reaches. ⚠️ `leif-units.js` is STILL REQUIRED, by `LESSONS` and
     `BUILT`; only the shelving moved. Do not delete it. */
  /* ⚠️ There was a { grade: 6, subject: "History" } shelf here, marked "Rome".
     Rome moved to grade 7 on 2026-09-04 and this line was not removed with it, so
     the two Rome lessons sat on BOTH the grade 6 and grade 7 shelves for four days
     — against the one-grade rule (Paul, 2026-08-30: "it only needs to be in one
     place"). Removed 2026-09-08. Every history unit is grade 7; if a grade 6 shelf
     is ever wanted again, give its units grade 6 rather than re-adding a mapping. */
  { grade: 7, subject: "History", course: "World History",
    units: () => historyPager(WORLD, 7) },  /* medieval onward */
  /* 🚨 2026-09-25: EVERY OTHER GRADE+SUBJECT SHELF IS THE MISSOURI PLAN.
     Paul: "make cards for every grade and every subject ... placeholder cards
     with unit name and lesson name. they will follow the same yearly lesson
     plan you just made." Those rows are generated below from k8-plan.js.
     ⚠️ The grade 3 (Harcourt) and grade 4 and 7 (Houghton Mifflin) English
     outlines USED to drive these shelves. The grade 7 grammar course now lives
     inside the Missouri plan, filed by grade → k8-attach.js. english-units.js
     is kept: year-plan.js still reads GRADE7 for Kolten's current plan. */
  /* Grade 7 maths, Glencoe Course 2 - 14 chapters, structure only for now. Paul,
     2026-09-03: "for now i just want the strcuture". */
  /* 🚨 "Math 7", NOT "Pre-Algebra". Paul picked it on 2026-09-11 after asking what
     the book calls itself. Glencoe's own name is "Course 2", which means nothing to
     a parent — and it is NOT a pre-algebra book: one chapter of fourteen is An
     Introduction to Algebra, the rest is decimals, fractions, statistics, geometry,
     area, ratio and percent, probability and functions. Glencoe sold a SEPARATE
     Pre-Algebra title. Naming this one Pre-Algebra would promise the algebra track
     and not deliver it, to the exact person who picks a course by its name. */
  { grade: 7, subject: "Math",   course: "Math 7",
    /* 🆕 2026-11-07: Pre-Algebra Chapter 2 is the page after Glencoe's 14 chapters
       (prealgebra-units.js, pager number 15). Labels are the book's own "2.1", so a
       card reads "Math 7 · 2.1". A shelf of its own is still Paul's call. */
    units: () => mathsPager(COURSE2).concat(PREALG.units.map((u) => ({
      n: u.n, name: u.title,
      items: u.items.map((i) => ({ label: i.label, title: i.title, slug: i.slug || null })),
    }))) },
  /* Grade 7 science, Merrill Life Science 1994 — 28 chapters, 106 sections.
     Chapter 1 is the only complete one: all four of its sections are built, in
     Paul's own words. Added 2026-09-04, the day science stopped being the one
     subject whose lessons had no course behind them. */
  { grade: 7, subject: "Science", course: "Life Science",
    units: () => sciencePager(LIFE) },
  /* The Game Coding ELECTIVE, Godot + C#, 2026-10-13. Not one of the four
     subjects; its shelf and plan pages are pushed by hand under grade 7. */
  { grade: 7, subject: "Coding", course: "Game Coding",
    units: () => holtPager(GODOT7) },
];

/* The Missouri plan as shelf units: same order as the year plan, one card per
   slot. A built lesson becomes its real card (with its done tick); the rest are
   placeholder slots naming the unit and the lesson. */
const k8Pager = (g, sub) => {
  const units = [];
  for (const x of K8.queueFor(g, sub)) {
    let u = units[units.length - 1];
    if (!u || u.n !== x.unit) units.push((u = { n: x.unit, name: escT(x.unitTitle), items: [] }));
    u.items.push({
      label: "U" + x.unit + "-L" + x.label.split("-")[1],
      title: escT(x.title),
      slug: x.href ? x.slug : null,
    });
  }
  return units;
};
for (const g of K8.GRADES) for (const sub of K8.SUBJECTS) {
  if (COURSE_SHELVES.some((c) => sameGrade(c.grade, g) && c.subject === sub)) continue;
  COURSE_SHELVES.push({ grade: g === "K" ? "K" : Number(g), subject: sub, units: () => k8Pager(g, sub) });
}

const courseFor = (g, sub) =>
  COURSE_SHELVES.find((c) => sameGrade(c.grade, g) && c.subject === sub) || null;

/* 🚨 EXPLAINS A SHELF THAT DOES NOT START AT UNIT 1. Paul, 2026-09-03: "on this page
   there is a page 2 and no page 1" and "the buttons at the bottom to scroll the
   lessons this one starts a two and ends at 5". Nothing is missing - Leif Unit 1 is
   Rome, ancient rather than medieval, so it sits on the GRADE 6 shelf and grade 7
   correctly runs 2-5.
   ⚠️ It is DERIVED from where the earlier units actually live, not written per grade,
   so it cannot go stale if a unit is ever re-shelved. Returns "" when the shelf does
   start at unit 1, which is every other shelf on the site today.
   ⚠️ History only for now. English and the rest all start at unit 1; the day one does
   not, give it its own branch rather than bending this sentence. */
/* ⚠️ Takes the shelf's units and says what is NOT on it. Since units are renumbered
   per shelf the dots always start at 1, so this no longer explains a gap in the
   numbering - it points at the material that lives on the neighbouring grade, which
   is still worth a line. Empty when the shelf holds the whole course. */
const pagerNote = (sub, units) => {
  if (sub !== "History" || !units || !units.length) return "";
  const here = new Set(units.map((u) => Number(u.bookN)));
  const missing = UNITS.filter((u) => !here.has(Number(u.n)));
  if (!missing.length) return "";
  const home = missing[0];
  const many = missing.length > 1;
  return (many ? missing.map((u) => u.name).join("; ") : home.name) + " " +
    (many ? "are" : "is") + " on the " +
    '<a href="/grade-' + home.grade + '/history/lessons/">' + gradeLabel(home.grade) +
    " shelf</a>, because " + (many ? "they are" : "it is") + " ancient rather than " +
    "medieval history.";
};

const gradeSubjectLessons = (g, sub) => {
  const list = lessonsIn(g, sub);
  /* A course shelf keeps the unit pager it was built for rather than becoming
     a wall of cards — fifty history lessons, or a hundred and eight English
     ones, do not belong on one page. */
  const course = courseFor(g, sub);
  if (course) {
    /* 🚨 THE NOTE BELONGS HERE, NOT ONLY ON THE ALL-SUBJECTS SHELF. This is the page
       Paul was looking at - /grade-7/history/lessons/ - and the first attempt put the
       note on /grade-7/lessons/ instead, so it never appeared. Two call sites build a
       unit pager for a grade; a shelf-level explanation has to be on both. */
    const us = course.units();
    /* The course name is a property of the SHELF, not of the pager, so it is
       applied here rather than inside five separate pagers. */
    if (course.course) us.forEach(u => u.items.forEach(i => { i.label = named(course.course, i.label); }));
    const first = us.length ? Number(us[0].n) : 1;
    return `<div class="band"><div class="wrap">${
      unitPager("g" + g + "-" + gslug(sub) + "-lessons", us, pagerNote(sub, us))}</div></div>`;
  }
  return `<div class="band"><div class="wrap">
  ${list.length ? lessonCards(list, true, plannedFor(sub, g, "lesson"))
    : emptyTile("Nothing on screen for this subject this year yet.")}
</div></div>`;
};

const gradeSubjectSheets = (g, sub) => `<div class="band"><div class="wrap">
  ${sheetsIn(g, sub).length ? lessonCards(sheetsIn(g, sub), true, plannedFor(sub, g, "worksheet"))
    : emptyTile("No printables for this subject this year yet.")}
</div></div>`;

/* The subjects index: each subject as a row, with two smaller boxes under it
   for Lessons and Worksheets. Live subjects first, so what actually exists is
   at the top rather than buried under things that do not. */
/* One component, used by /subjects/ and by every grade page, so "pick a subject,
   then pick lessons or worksheets" looks the same wherever you meet it.
   grade = null means every grade; a number scopes the counts to that year. */
const subjectRows = (grade) => {
  const rows = SUBJECTS;          /* fixed order, never re-sorted by liveness */
  return `<div class="subj-list">
  ${rows.map((s, i) => {
    const nLes = bySubject(keyOf(s)).filter(l => grade == null || l.grades.some(x => sameGrade(x, grade))).length;
    const nWk  = sheetsBySubject(keyOf(s)).filter(w => grade == null || w.grades.some(x => sameGrade(x, grade))).length;
    const box = (label, note, n, one, many, href) => href
      ? `<a class="minibox" href="${href}">
          <b>${label}</b><span>${note}</span>
          <u>${countLabel(n, one, many)} &rarr;</u>
        </a>`
      : `<div class="minibox is-soon" aria-disabled="true">
          <b>${label}</b><span>${note}</span>
          <u>Not built yet</u>
        </div>`;
    return `<section id="subj-${s.slug}" class="subj-row${s.live ? "" : " is-soon"}">
      <div class="subj-head">
        <n>${String(i + 1).padStart(2, "0")}</n>
        <div>
          <h3>${s.name} <i>${grade == null ? (s.live ? "Live" : "Soon") : gradeStatus(grade)}</i></h3>
          <p>${s.blurb}</p>
        </div>
      </div>
      <div class="subj-sub">
        ${/* 🚨 ON A GRADE PAGE THE LINK MUST STAY INSIDE THE GRADE.
              Paul, 2026-08-27: "I tried going to kindergarten worksheets and for
              some reason I have the spelling test and spelling third grade words
              in the kindergarten."

              The counts here were already grade-filtered - Kindergarten English
              correctly said 1 sheet - but the href went to the whole-subject
              shelf, /english/worksheets/, which holds the 3rd grade spelling
              material. So the box promised one sheet and delivered a shelf of
              another year's work.

              With a grade in hand the box now points at that grade's own shelf.
              On /subjects/, where there is no grade, it still points at the
              subject shelf, which is correct there. */""}
        ${/* 🚨 AND IT MUST STAY INSIDE THE SUBJECT TOO. Paul, 2026-08-29:
              "i opened english in 7th grade and it still pulls to the lessons
              about history." Every subject box here used to point at the one
              shared /grade-N/lessons/ shelf, which grade 7 leads with the
              history unit pager. Now each grade+subject has its own page.

              A box with nothing behind it does NOT link. A live subject can
              still be empty in a particular year, and a link promising "1
              lesson" that opens an empty shelf is the same broken promise in
              a different costume. */""}
        ${/* On a GRADE page every subject box links, because every grade x
              subject shelf is built (see the generator below). Paul,
              2026-08-29: "build a lesson page and a worksheet page you can
              drop in for each grade then build each page for that so it is
              ready to work." An empty shelf says so plainly rather than
              pretending. On /subjects/, where there is no grade, a subject
              that is not live still has no page to point at. */""}
        ${box("Lessons", "Worked through on screen", nLes, "lesson", "lessons",
          grade != null ? "/grade-" + gslug(grade) + "/" + s.slug + "/lessons/"
            : s.live ? "/" + s.slug + "/lessons/" : null)}
        ${box("Worksheets", "Printed and written on", nWk, "sheet", "sheets",
          grade != null ? "/grade-" + gslug(grade) + "/" + s.slug + "/worksheets/"
            : s.live ? "/" + s.slug + "/worksheets/" : null)}
      </div>
    </section>`;
  }).join("\n  ")}
  </div>`;
};

/* The games shelf. One real entry so far; the rest say plainly that they are
   not built rather than pretending to be links. */
const GAMES = [
  { title: "Show Me The States", href: "/games/show-me-the-states/", subject: "History",
    blurb: "Drag all fifty states onto the map against the clock, then place the capitals. Warm and cold guides you, and the map colours in by region as you go.",
    note: "Three levels &middot; 50 states &middot; 50 capitals" },
  { title: "Speed Run Math", href: "/games/speed-run-math/", subject: "Math",
    blurb: "A timed multiplication drill. Pick the tables you want to work on, answer against the clock, and earn a rank from Recruit to Pilot.",
    note: "Choose your tables &middot; 2 to 10 minutes" },
  /* Names are Title Case, matching their own pages and the nav. Every one has
     a page explaining what the game is for — none of them is a dead label. */
  { title: "Remainder Race", href: "/games/remainder-race/", subject: "Math", soon: true,
    blurb: "Division where the leftover is the answer, not a mistake. Follows the Long Division lesson." },
  { title: "Fraction Match", href: "/games/fraction-match/", subject: "Math", soon: true,
    blurb: "Spot that 2/4, 3/6 and 1/2 are the same number wearing different clothes." },
  { title: "Spelling Ladder", href: "/games/spelling-ladder/", subject: "English",
    blurb: "Hear the word, type it twice, then spell it from memory. Words you miss come back until they stick.",
    note: "Pick your grade &middot; 36 weeks of words" },
  { title: "Comma Catcher", href: "/games/comma-catcher/", subject: "English", soon: true,
    blurb: "Fix the sentence that says the wrong thing, using one comma." },
  { title: "Sort the Mixture", href: "/games/sort-the-mixture/", subject: "Science", soon: true,
    blurb: "Filter, evaporate or magnet. Pick wrong and watch nothing separate." },
];

/* Every game is a tile you can open, built or not. An unbuilt one says so on
   its badge and opens a page explaining what the game is for — Paul,
   2026-08-29: "i want this the entire site." */
const gameTile = (g) => '<a class="tile' + (g.soon ? " is-soon" : "") + '" href="' + g.href + '">' +
  '<p class="kick">' + g.subject + "</p><h4>" + g.title + "</h4>" +
  "<p>" + (g.blurb || "") + "</p>" +
  "<u>" + (g.note || (g.soon ? "What it will be" : "Play")) + " &rarr;</u></a>";

const gamesPage = () =>
  '<div class="band"><div class="wrap"><div class="tiles">' +
  GAMES.map(gameTile).join("") +
  "</div></div></div>";

const subjectsPage = () => `<div class="band"><div class="wrap">
  ${subjectRows(null)}
  <p class="h2s" style="margin-top:30px">A subject goes live when it has enough in it to be worth
    your time, not before. History is first because it is the one being taught in our own house
    right now.</p>
</div></div>`;

/* The two placement exams, moved off the homepage onto their own page. */
const parents = () => `<div class="band"><div class="wrap">
  <div class="two">
    <div class="plan free">
      <span class="tag">Free</span>
      <h3>Short placement</h3>
      <div class="price">$0</div>
      <ul>
        <li>One subject, about twenty minutes</li>
        <li>A grade level and the skill that gave way</li>
        <li>Results on screen and by email</li>
        <li>No account needed</li>
      </ul>
      <a class="btn ghost" href="/placement-exam.html">Take the short exam</a>
    </div>
    <div class="plan pro pick">
      <span class="tag">Extensive</span>
      <h3>Full placement</h3>
      <div class="price">$9 <s>one student</s></div>
      <ul>
        <li>All four subjects</li>
        <li>Skill-by-skill breakdown for each</li>
        <li>A recommended grade and starting packet</li>
        <li>Printable report to keep on file</li>
      </ul>
      <a class="btn" href="/placement-exam.html">See the exams</a>
    </div>
  </div>
  <p class="h2s" style="margin-top:34px">The full exam is not built yet. The short reading
    placement is live now and is genuinely free &mdash; no card, no account.</p>
  <div class="subj-sub" style="margin-top:34px;max-width:560px">
    <a class="minibox" href="/state-standards/">
      <b>State Standards</b><span>What your state expects in each grade, word for word</span>
      <u>See the standards &rarr;</u>
    </a>
  </div>
</div></div>`;

/* ── THE EXTRAS SHELF ─────────────────────────────────────────────────────
   Paul, 2026-09-03: "inside extras you build the thumbnail like reading log
   just like lessons and worksheets they can click on. one will be for coding,
   and other things I mentioned."

   🚨 IT REUSES oneCard AND slotCard, it does not draw its own card. Every
   time this site has grown a second version of a shared component the two
   have drifted — the nav and the drawer, then the footer. Same shape here.

   ⚠️ A slot is NOT A LINK. Coding and the electives have no page yet, so they
   render through slotCard and say Coming Soon, exactly like an unbuilt lesson
   → feedback_never_assign_an_unbuilt_lesson. Give one an `href` only when its
   page is actually built, or the card sends a student nowhere. */
const EXTRAS = [
  { id: "extras/reading-log", href: "/extras/reading-log/",
    eyebrow: "Reading &middot; Any Book",
    title: "Reading Log",
    blurb: "Time your reading, write what you read, and keep every session to look back at.",
    meta: "Timer &middot; saved on this device",
    contains: [
      "A countdown timer that starts at 30 minutes and remembers a longer one",
      "Somewhere to write what happened and what you liked about it",
      "The pages you covered, so the next session starts where you stopped",
      "Every past session kept, and a note of whether you finished the book",
    ] },

  /* 🚨 The "Coding · Coming Soon" card (code in the browser, nothing to
     install) was REMOVED 2026-10-13: Game Coding is the coding course, and it is
     an elective, so it sits inside Electives. Two coding cards would be one too many. */
  { id: "extras/electives", href: "/extras/electives/",
    eyebrow: "Electives &middot; One Semester Each",
    title: "Electives",
    blurb: "Courses outside the core four, for a student who wants to go wider.",
    meta: "Game Coding first",
    contains: [
      "Game Coding: make a real game in Godot with C#",
      "A lesson semester plan for each elective, two lessons a week",
      "Web Coding (HTML + GitHub) and Robotics Coding (C++), coming later",
    ] },
];

/* The electives shelf: one card per elective. Game Coding is the first. */
const ELECTIVES = [
  { id: "extras/electives/game-coding", href: "/extras/electives/game-coding/",
    eyebrow: "Elective &middot; Godot with C#",
    title: "Game Coding",
    blurb: "Make a real game, from a number you click to a rolling-ball puzzle of your own.",
    meta: "36 lessons &middot; 18 weeks",
    contains: [
      "Set up Godot and C# on your own computer, with the links",
      "A clicker game in the first unit, built one step at a time",
      "Every line of code shown worked, then typed by you",
      "A rolling-ball puzzle game across Units 2 to 5",
    ] },
  /* 🤖 A FUTURE elective, a slot only (Paul, 2026-10-13: "Robotics Coding for
     C++ ... make one for a future elective"). No href until its lessons exist.
     C++ because that is what Arduino boards are programmed in. */
  /* 🌐 A FUTURE elective, a slot only (Paul, 2026-10-13: "both GitHub and HTML
     are together"). GitHub is a unit INSIDE it, the way the page goes online,
     not its own elective. CSS and JavaScript: Paul undecided, so the card names
     neither. */
  { eyebrow: "Elective &middot; Coming Soon", title: "Web Coding",
    blurb: "Build your own web page in HTML and put it online for anyone to visit with GitHub." },
  { eyebrow: "Elective &middot; Coming Soon", title: "Robotics Coding",
    blurb: "Program a real robot in C++: lights, motors and sensors, one wire at a time." },
];
const electivesShelf = () => `<div class="band"><div class="wrap">
  <div class="cardgrid">
    ${ELECTIVES.map((x) => x.href
      ? oneCard({ id: x.id, href: x.href, title: x.title, blurb: x.blurb,
                  meta: x.meta, price: "$0", contains: x.contains }, x.eyebrow)
      : slotCard(x.eyebrow, x.title, x.blurb)).join("\n    ")}
  </div>
</div></div>`;


/* ── THE YEAR PLAN PAGE ───────────────────────────────────────────────────
   🚨 GENERATED FROM year-plan.js, which is generated from the four course
   files. Nothing here is hand-maintained, so the day a course changes this
   page changes with it. That is the whole reason it lives in the generator
   rather than being written once and going stale like the home page did
   four separate times.

   Paul, 2026-09-04: "I want to keep it as a reference that this is our lesson
   plan structure."

   ⚠️ IT SHOWS THE PLAN, NOT THE BUILD. The dot on each row says whether the
   page exists: built, printable from Leif, or not written yet. A parent
   reading this must never be sent to a lesson that does not exist
   -> [[feedback-never-assign-an-unbuilt-lesson]]. */
const SUBJ_ABBR = { Math: "M", Science: "S", English: "E", History: "H", Coding: "C" };
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const prettyDate = (iso) => {
  const p = iso.split("-");
  return Number(p[2]) + " " + MONTHS[Number(p[1]) - 1];
};

/* A built lesson's title is a link, and its ::after stretches over the whole
   row so the tap target is the row, not just the words. A todo slot stays text.
   Paul, 2026-09-25: the plan must be clickable wherever a lesson exists. */
const planTitle = (sl) => sl.href
  ? '<a class="plan-a" href="' + sl.href + '">' + sl.title + '</a>'
  : sl.title;

/* 🚨 ONE RENDERER FOR EVERY GRADE'S PLAN. `plan` is year-plan.js (grade 7, the
   real courses) or k8-plan.js (K-8, straight from Missouri's standards); both
   hand back the same shape. `o.perDay` and `o.note` are the only differences. */
const yearPlanBody = () => planBody(YEAR.build());

/* The K-8 plans, one per grade, built from Missouri's standards → k8-plan.js.
   Titles are the standard's own words, so they are escaped here. */
const k8PlanBody = (g) => {
  const plan = K8.build(g);
  for (const w of plan.weeks) if (w.kind === "week") for (const d of w.days) for (const sl of d.slots) {
    sl.title = escT(sl.title);
    sl.unitTitle = escT(sl.unitTitle);
  }
  return planBody(plan, {
    perDay: plan.perDay.toFixed(1),
    note: "One lesson at a time, and every unit ends in a review. Until a textbook names them, " +
          "some titles are placeholders. Each row says what a student does;",
  });
};
const k8PlanPage = (g) => {
  const name = gradeLabel(g);
  const home = "/grade-" + gslug(g) + "/";
  const seven = sameGrade(g, 7);
  return {
    /* 🚨 NexStudents is a LESSON PLANNER, not a curriculum. Paul, 2026-10-05:
       "every grade will get a year lesson plan. we're just using Missouri
       standards to figure out what actually goes in each of these lessons and
       units ... it's only a lesson planner and that is what we will call it."
       So: "<Grade> Lesson Year Plan", weeks 1-36, and no state named. */
    dir: "grade-" + gslug(g) + "/plan",
    active: null, pclass: "termshead",
    title: name + " Lesson Year Plan | NexStudents",
    desc: "The " + name + " Lesson Year Plan: Week 1 to Week 36, Monday to Thursday, every lesson in order across English, History, Math and Science.",
    crumb: '<a href="' + home + '">' + name + '</a> &rsaquo; Lesson Year Plan',
    h1: name + " Lesson Year Plan.",
    lead: "Four subjects, Week 1 to Week 36, Monday to Thursday. Every lesson in the order it is taught.",
    body: k8PlanBody(g),
  };
};
const planBody = (plan, o = {}) => {
  /* ⚠️ NO "paper" KEY, 2026-09-13. Paul: "we are not building paper pages ...
     we are taking his examples and building lessons on top of them along with
     the history book." A Leif reference is a SOURCE, not a deliverable
     → year-plan.js. Leaving the key here would print "0 printable" forever. */
  const state = { built: 0, todo: 0 };
  for (const w of plan.weeks) {
    if (w.kind !== "week") continue;
    for (const d of w.days) for (const sl of d.slots) state[sl.state]++;
  }

  /* "Done", "3 of 13 done" or "Not started": Kolten's place, never a date. */
  const weekDone = (w) => {
    const all = w.days.flatMap((d) => d.slots);
    const n = all.filter((sl) => sl.done).length;
    return !all.length ? "" : n === all.length ? "Done" : n ? n + " of " + all.length + " done" : "Not started";
  };
  let doneCount = 0;
  for (const w of plan.weeks) if (w.kind === "week") for (const d of w.days) for (const sl of d.slots) if (sl.done) doneCount++;

  const weeks = plan.weeks.map((w) => {
    /* Weeks 1-36 only: a break is calendar, and the plan has no calendar. */
    if (w.kind === "break") return "";
    const days = w.days.map((d) => {
      /* 🚨 NO DATES ON THE PLAN, 2026-10-05. Kolten runs on a WEEK NUMBER, and a
         date beside it read as "this is due now" when he was weeks behind it.
         Paul: "let's get rid of what confuses you." */
      const head = '<p class="plan-dh"><span>' + d.day + '</span></p>';
      if (d.holiday) {
        return '<div class="plan-day">' + head +
               '<p class="plan-off">No school</p></div>';
      }
      const rows = d.slots.map((sl) =>
        '<div class="plan-slot">' +
          '<span class="plan-tag t-' + SUBJ_ABBR[sl.subject] + '">' + SUBJ_ABBR[sl.subject] + '</span>' +
          '<span class="plan-t">' + planTitle(sl) +
            '<span class="plan-m"><i class="plan-pip p-' + sl.state + '"></i>' +
              sl.subject + ' &middot; Unit ' + sl.unit + ' &middot; ' + sl.label +
            '</span>' +
            (sl.done ? '<span class="plan-done">Done</span>' : '') +
          '</span>' +
        '</div>').join("\n        ");
      return '<div class="plan-day">' + head + rows + '</div>';
    }).join("\n      ");
    return '<section class="plan-week" id="week-' + w.n + '">' +
      '<div class="plan-wh"><span class="plan-wn">Week ' + w.n + '</span>' +
      '<span class="plan-wd">' + weekDone(w) + '</span></div>' +
      '<div class="plan-days">' + days + '</div></section>';
  }).join("\n    ");

  /* ── BY UNIT ────────────────────────────────────────────────────────────
     The same plan, turned ninety degrees. Paul, 2026-09-04: "I want to know if
     you can do a unit view and a lesson view. so if they click on unit view they
     can see all the weeks of units."
     🚨 THE WEEK SPAN IS DERIVED, never stored. A unit's weeks are simply the
     first and last week its lessons were dealt into, so re-balancing the year
     moves the spans automatically and they cannot go stale. */
  const bySubject = {};
  for (const w of plan.weeks) {
    if (w.kind !== "week") continue;
    for (const d of w.days) for (const sl of d.slots) {
      const subj = (bySubject[sl.subject] = bySubject[sl.subject] || {});
      const key = sl.unit;
      const u = (subj[key] = subj[key] || {
        n: sl.unit, title: sl.unitTitle, first: w.n, last: w.n, items: [],
      });
      u.first = Math.min(u.first, w.n);
      u.last = Math.max(u.last, w.n);
      u.items.push(sl);
    }
  }

  const SUBJECT_ORDER = ["English", "History", "Math", "Science", "Coding"];
  const units = SUBJECT_ORDER.filter((s) => bySubject[s]).map((subject) => {
    const list = Object.values(bySubject[subject]).sort((a, b) => a.first - b.first);
    const blocks = list.map((u) => {
      const span = u.first === u.last ? "Week " + u.first : "Weeks " + u.first + " to " + u.last;
      const rows = u.items.map((sl) =>
        '<li class="plan-ul"><i class="plan-pip p-' + sl.state + '"></i>' +
        '<span class="plan-ull">' + sl.label + '</span>' +
        '<span>' + planTitle(sl) + '</span>' +
        (sl.done ? '<span class="plan-done">Done</span>' : '') + '</li>').join("\n          ");
      return '<article class="plan-unit">' +
        '<div class="plan-uh">' +
          '<span class="plan-tag t-' + SUBJ_ABBR[subject] + '">' + SUBJ_ABBR[subject] + '</span>' +
          '<h4>Unit ' + u.n + ' &middot; ' + u.title + '</h4>' +
          '<span class="plan-uspan">' + span + '</span>' +
        '</div>' +
        '<ul class="plan-ulist">' + rows + '</ul></article>';
    }).join("\n      ");
    return '<div class="plan-subject"><h3 class="plan-sh">' + subject +
      ' <em>' + list.length + ' units</em></h3>' + blocks + '</div>';
  }).join("\n    ");

  return `<div class="band"><div class="wrap">
    <div class="plan-figs">
      <div class="plan-fig"><b>${o.weeks || 36}</b><span>Teaching weeks</span></div>
      <div class="plan-fig"><b>${plan.schoolDays}</b><span>School days</span></div>
      <div class="plan-fig"><b>${state.built + state.todo}</b><span>Lessons</span></div>
      <div class="plan-fig"><b>${o.perDay || "3.0"}</b><span>Lessons a day</span></div>
    </div>
    <p class="plan-key">
      <span><i class="plan-pip p-built"></i>${state.built} built and ready</span>
      <span><i class="plan-pip p-todo"></i>${state.todo} still to write</span>${doneCount ? `
      <span><span class="plan-done">Done</span>${doneCount} finished by Kolten</span>` : ""}
    </p>
    <p class="plan-note">${o.note || "This is the plan, not the build. Each row says what a student does;"}
      the dot says whether that page exists yet. ${o.tail || "Monday to Thursday, four days a week, 36 weeks, counted by week number rather than by date."}</p>

    <div class="plan-views" role="group" aria-label="How to read the plan">
      <button type="button" class="plan-vb" data-view="weeks" aria-pressed="true">By week</button>
      <button type="button" class="plan-vb" data-view="units" aria-pressed="false">By unit</button>
    </div>

    <div id="plan-view-weeks">
    ${weeks}
    </div>

    <div id="plan-view-units" hidden>
    ${units}
    </div>
  </div></div>
${planViewScript}`;
};

/* ── THE STANDARDS PAGE, /grade-7/standards/ ──────────────────────────────
   Paul, 2026-09-21: "save this layout local server page to NexStudents website
   next to the yearly roadmap so I can reference later.. online how you put it
   all together. also add the links to the standards in the layout."

   🚨 IT SITS BESIDE /grade-7/plan/ AND ANSWERS THE OPPOSITE QUESTION. The plan
   says what a student does and when. This says what the STATE expects and
   whether the plan meets it. Same data source underneath - the four course
   files - read from two directions.

   🚨 THE JUDGEMENTS LIVE IN mls-grade-7.js, NOT HERE, and they are hand made.
   Read that file's header before changing a status. This function only draws.

   ⚠️ EVERY SUBJECT LINKS OUT TO ITS SOURCE PDF at DESE. That is the point of
   the page: a parent has to be able to check the claim rather than take it.
   The links are in the data file so one URL change is one edit. */
/* ── STATE STANDARDS, /state-standards/ ──────────────────────────────────
   A resource page: pick a state and a grade, read that state's standards
   exactly as published → tools/state-standards.js for the why and the dates.
   🚨 Not tied to our lessons on purpose. Paul: "we don't need to build our
   lessons to those state standards. this is just a page to get that information." */
const SS = require("./state-standards.js");
const ssHref = (st, g) => "/state-standards/" + st.slug + "/grade-" + gslug(g) + "/";
const longDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US",
  { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* 🚨 ONE PICKER, THE STATE. Grades are the tiles below it. The first version had
   a grade dropdown AND grade tiles on the same page, so the grade was picked
   twice; Paul: "you kind of messed up the layout". */
const ssPicker = (cur, g) => `<form class="ss-pick" id="ssPick" action="/state-standards/"${g != null ? ` data-grade="${gslug(g)}"` : ""}>
      <label><span>Your State</span><select name="state">
        ${cur ? "" : `<option value="" selected disabled>Choose your state</option>`}
        ${SS.STATES.map((s) => `<option value="${s.slug}"${s.live ? ' data-std="1"' : ""}${
          cur && cur.slug === s.slug ? " selected" : ""}>${s.name}</option>`).join("")}
      </select></label>
    </form>
    ${ssScript}`;

const ssDates = (st) => `<div class="ss-dates">
      <p><b>${st.title}</b>, published by the ${st.agency}.</p>
      <ul>
        <li>Adopted by the state: <b>${st.adopted}</b></li>
        ${st.revised.map((r) => `<li>${r.what} reviewed: <b>${r.when}</b> (${r.note})</li>`).join("")}
        <li>Last checked by NexStudents: <b>${longDate(st.checked)}</b></li>
      </ul>
      <p class="ss-fine">Copied from the state's own files, word for word. States revise their standards,
        so check <a href="${st.home}" rel="noopener">the state's page</a> for the current version.</p>
    </div>`;

/* Grade tiles, not a line of text links. Paul, 2026-09-25: "you kind of have a
   list of options and states and grades on the page with just text ... put all
   that in more of a better structure." */
const ssGradeLinks = (st, g) => `<div class="ss-gradegrid" role="navigation" aria-label="Grades">${SS.GRADES.map((x) => {
  const on = g != null && sameGrade(g, x);
  return `<a class="ss-gtile${on ? " on" : ""}" href="${ssHref(st, x)}" aria-label="${x === "K" ? "Kindergarten" : "Grade " + x}"${on ? ' aria-current="page"' : ""}>` +
    `<b>${x}</b></a>`;
}).join("")}</div>`;

/* ONE "More Information" dropdown holds everything that is not the subjects:
   the dates, the state's files, and the homeschool law. Paul: "NexStudents is
   designed so parents can know what subjects to teach ... put that info in a
   details section." */
const ssMore = (st, open) => `<details class="ss-more"${open ? " open" : ""}>
      <summary>More Information: ${st.name} Dates, Sources and Homeschool Law</summary>
      ${st.live ? ssDates(st) + `<ul class="std-srclist">${st.sources.map((x) =>
        `<li><a href="${x.href}" rel="noopener">${x.label}</a> (the state's file)</li>`).join("")}</ul>` : ""}
      ${lawPanel(st.slug)}
    </details>`;

/* One subject's outline: strand heading, then cluster rows, then standards.
   A lettered sub-standard sits under its parent's wording, shown once.
   Paul, 2026-09-25: "different buttons to pick ... English science math ...
   social studies. and then under English you could put reading and writing."
   So each subject is a tab, and English (and the 6-8 social studies courses)
   get a second row of buttons for their parts. Without JS everything shows. */
const SS_TAB = { English: "English", Math: "Math", Science: "Science", History: "Social Studies" };
const SS_ID  = { English: "english", Math: "math", Science: "science", History: "social-studies" };
const SS_PART = {
  "Reading": "Reading", "Reading Foundations": "Phonics",
  "Reading Literary Text": "Literature", "Reading Informational Text": "Informational Text",
  "Writing": "Writing", "Language": "Grammar and Spelling",
  "Speaking/Listening": "Speaking and Listening", "Speaking and Listening": "Speaking and Listening",
};
const ssPill = (attr, val, label, on) =>
  `<button type="button" class="plan-vb" ${attr}="${val}" aria-pressed="${on ? "true" : "false"}">${label}</button>`;

/* 🟢 WHICH STANDARDS WE ALREADY TEACH. Paul, 2026-09-25: "put little green dots
   ... if NexStudents has this lesson available compared to your state subject
   plan." Read from k8-attach.js (the same map the year plans use), and only a
   lesson whose page EXISTS counts - a planned title is not a lesson.
   ⚠️ Missouri codes only, because that map is Missouri's. A second state needs
   its own map before it can show a dot. */
const { ATTACH: SS_ATTACH } = require("./k8-attach.js");
const ssHave = (st, code) => st.slug !== "missouri" ? [] :
  (SS_ATTACH[code] || []).filter((a) => a.slug &&
    fs.existsSync(path.join(ROOT, "lessons", a.slug, "index.html")));

const ssRows = (st, subj, g) => {
  const band = Number(g) >= 6 && st.bands[subj.key];
  return st.data().filter((r) => r.subject === subj.key &&
    (band ? r.grade === "6-8" : r.grade === String(g)));
};

const ssSubject = (st, subj, g, first) => {
  const n = Number(g);
  const all = st.data();
  const band = n >= 6 && st.bands[subj.key];
  const rows = all.filter((r) => r.subject === subj.key &&
    (band ? r.grade === "6-8" : r.grade === String(g)));
  if (!rows.length) return "";
  const partOf = (r) => subj.key === "English" ? (SS_PART[r.strand] || r.strand)
    : r.course ? (st.courses[r.course] || r.courseName) : null;
  const groups = [];
  for (const r of rows) {
    const head = r.course ? (st.courses[r.course] || r.courseName) + ": " + r.strand : r.strand;
    let gp = groups[groups.length - 1];
    if (!gp || gp.head !== head) groups.push((gp = { head, part: partOf(r), items: [] }));
    gp.items.push(r);
  }
  const parts = [...new Set(groups.map((gp) => gp.part).filter(Boolean))];
  const body = groups.map((gp) => {
    let lastCl = null, lastStem = null;
    const lis = gp.items.map((r) => {
      let out = "";
      if (r.cluster && r.cluster !== lastCl) { out += `<li class="std-cl">${escT(r.cluster)}</li>`; lastCl = r.cluster; lastStem = null; }
      if (r.stem && r.stem !== r.text && r.stem !== lastStem) { out += `<li class="std-stem">${escT(r.stem)}</li>`; lastStem = r.stem; }
      const have = ssHave(st, r.code);
      const mapped = st.slug === "missouri";
      return out + `<li class="std-row std-row-plain${have.length ? " has-lesson" : ""}"><span class="std-code">` +
        (mapped ? `<i class="plan-pip ${have.length ? "p-built" : "p-todo"} ss-pip" title="${have.length ? "NexStudents lesson ready" : "No NexStudents lesson yet"}"></i>` : "") +
        `${escT(r.code)}</span>` +
        `<span class="std-body"><span class="std-text">${escT(r.text)}</span>` +
        (have.length ? `<span class="ss-ours">NexStudents lesson: ${have.map((a) =>
          `<a href="/lessons/${a.slug}/">${escT(a.title)}</a>`).join(", ")}</span>` : "") +
        `</span></li>`;
    }).join("\n        ");
    return `<div class="ss-grp"${gp.part ? ` data-part="${escT(gp.part)}"` : ""}>
      <h4 class="std-grp">${escT(gp.head)}</h4>
      <ul class="std-list">
        ${lis}
      </ul></div>`;
  }).join("\n      ");
  return `<section class="ss-subj" id="${SS_ID[subj.key]}" data-subj="${SS_ID[subj.key]}">
      <h3 class="plan-sh">${subj.name} <em>${rows.length} standards</em></h3>
      ${band ? `<p class="std-course">${band}</p>` : ""}
      ${parts.length > 1 ? `<div class="plan-views ss-parts" role="group" aria-label="${SS_TAB[subj.key]} parts">
        ${ssPill("data-part-go", "all", "All", true)}
        ${parts.map((p) => ssPill("data-part-go", escT(p),
          escT(p) + " <small>" + groups.filter((gp) => gp.part === p).reduce((n, gp) => n + gp.items.length, 0) + "</small>",
          false)).join("\n        ")}
      </div>` : ""}
      ${body}
    </section>`;
};

/* ONE SCRIPT for the picker and the tabs. Paul, 2026-09-25: "when you select
   like either the state or the grade the page will jump." A full page load
   starts at the top, so a new grade is FETCHED and swapped into #ssBody in
   place: same scroll, the address bar still changes (pushState) and Back works
   (popstate). The subject tab rides in the hash, so Math stays Math.
   ⚠️ initTabs re-runs after every swap - innerHTML never runs a script tag.
   ⚠️ Plain string, no backticks: it sits inside a template literal. */
const ssScript = `<script>(function(){
  function initTabs(){
    var tabs=document.querySelectorAll("[data-subj-go]"),secs=document.querySelectorAll(".ss-subj");
    if(!tabs.length||!secs.length)return;
    function show(id){var hit=false;
      secs.forEach(function(s){var on=s.getAttribute("data-subj")===id;s.hidden=!on;if(on)hit=true;});
      if(!hit){secs.forEach(function(s,i){s.hidden=i!==0;});id=secs[0].getAttribute("data-subj");}
      tabs.forEach(function(t){t.setAttribute("aria-pressed",t.getAttribute("data-subj-go")===id?"true":"false");});}
    tabs.forEach(function(t){t.addEventListener("click",function(){var id=t.getAttribute("data-subj-go");
      show(id);if(history.replaceState)history.replaceState(history.state,"",location.pathname+"#"+id);});});
    show((location.hash||"").slice(1));
    secs.forEach(function(sec){var pills=sec.querySelectorAll("[data-part-go]"),grps=sec.querySelectorAll(".ss-grp");
      pills.forEach(function(p){p.addEventListener("click",function(){var v=p.getAttribute("data-part-go");
        grps.forEach(function(g){g.hidden=!(v==="all"||g.getAttribute("data-part")===v);});
        pills.forEach(function(q){q.setAttribute("aria-pressed",q===p?"true":"false");});});});});
    /* SEARCH across every subject. While a word is typed, every subject opens
       and only matching standards show; clearing it puts the tabs back. */
    var box=document.getElementById("ssFind"),found=document.getElementById("ssFound");
    if(box){box.addEventListener("input",function(){
      var q=box.value.trim().toLowerCase(),rows=document.querySelectorAll("#ssBody .std-row");
      var heads=document.querySelectorAll("#ssBody .std-cl, #ssBody .std-stem");
      var grps=document.querySelectorAll("#ssBody .ss-grp");
      if(!q){rows.forEach(function(r){r.hidden=false;});heads.forEach(function(h){h.hidden=false;});
        grps.forEach(function(g){g.hidden=false;});
        document.querySelectorAll("#ssBody [data-part-go]").forEach(function(p){p.setAttribute("aria-pressed",p.getAttribute("data-part-go")==="all"?"true":"false");});
        found.textContent="";show((location.hash||"").slice(1));return;}
      var n=0;rows.forEach(function(r){var hit=r.textContent.toLowerCase().indexOf(q)>-1;r.hidden=!hit;if(hit)n++;});
      heads.forEach(function(h){h.hidden=true;});
      grps.forEach(function(g){g.hidden=!g.querySelector(".std-row:not([hidden])");});
      secs.forEach(function(s){s.hidden=!s.querySelector(".std-row:not([hidden])");});
      tabs.forEach(function(t){t.setAttribute("aria-pressed","false");});
      found.textContent=n+(n===1?" standard matches":" standards match");});}
  }
  function swap(url,push){
    fetch(url,{credentials:"same-origin",cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(h){
      var d=new DOMParser().parseFromString(h,"text/html"),nb=d.getElementById("ssBody"),ob=document.getElementById("ssBody");
      if(!nb||!ob){location.href=url;return;}
      ob.innerHTML=nb.innerHTML;document.title=d.title;
      if(push)history.pushState({ss:1},"",url+location.hash);
      try{if(/grade-/.test(url))localStorage.setItem("ns:ss-last",url);}catch(e){}
      initTabs();
    }).catch(function(){location.href=url;});
  }
  var f=document.getElementById("ssPick");
  /* Grades are the TILES only. Paul, 2026-09-25: "get rid of the drop down for grades selection". */
  function go(){var s=f.elements.state.value,g=f.getAttribute("data-grade"),o=f.elements.state.selectedOptions[0];
    if(!s)return;
    if(o&&o.getAttribute("data-std")&&g)swap("/state-standards/"+s+"/grade-"+g+"/",true);
    else swap("/state-standards/"+s+"/",true);}
  if(f){
    f.addEventListener("submit",function(e){e.preventDefault();go();});
    f.elements.state.addEventListener("change",go);
  }
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".ss-gradegrid a, .ss-stategrid a");
    if(!a)return;e.preventDefault();var u=a.getAttribute("href"),m=u.split("grade-")[1],sl=u.split("/")[2];
    if(f){if(m)f.setAttribute("data-grade",m.replace("/",""));if(sl)f.elements.state.value=sl;}
    swap(u,true);
    /* A state tile sits at the bottom of the page; its new content starts at the top. */
    if(a.closest(".ss-stategrid")&&f)f.scrollIntoView({behavior:"smooth",block:"start"});});
  window.addEventListener("popstate",function(){swap(location.pathname,false);});
  /* The script sits ABOVE #ssBody (it rides with the picker), so on first load
     the subjects do not exist yet. Wait for the DOM. */
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initTabs);else initTabs();
  /* On the main page, reopen the last state and grade picked in this browser. */
  try{var last=localStorage.getItem("ns:ss-last");
    if(location.pathname==="/state-standards/"&&last&&last!=="/state-standards/missouri/grade-k/"){
      var ps=last.split("/");if(f&&ps[2])f.elements.state.value=ps[2];
      if(f&&ps[3])f.setAttribute("data-grade",ps[3].replace("grade-",""));swap(last,false);}}catch(e){}
  try{if(/grade-/.test(location.pathname))localStorage.setItem("ns:ss-last",location.pathname);}catch(e){}
})();</script>`;

const ssGradeBody = (st, g) => `<div class="band"><div class="wrap">
    ${ssPicker(st, g)}
    <div id="ssBody">
    ${ssViewing(st, g)}
    ${ssGradeLinks(st, g)}
    <div class="plan-views ss-tabs" role="group" aria-label="Subject">
      ${st.subjects.map((s, i) => ssPill("data-subj-go", SS_ID[s.key],
        SS_TAB[s.key] + " <small>" + ssRows(st, s, g).length + "</small>", i === 0)).join("\n      ")}
    </div>
    ${(() => {
      if (st.slug !== "missouri") return `<p class="ss-key ss-center">We have not matched our lessons to ${st.name} yet, so these standards have no dots.</p>`;
      const all = st.subjects.reduce((t, sb) => t + ssRows(st, sb, g).length, 0);
      const n = st.subjects.reduce((t, sb) => t + ssRows(st, sb, g).filter((r) => ssHave(st, r.code).length).length, 0);
      return `<p class="ss-key ss-center"><span><i class="plan-pip p-built"></i> NexStudents lesson ready</span>
        <span><i class="plan-pip p-todo"></i> Not built yet</span>
        <span>${n} of ${all} ready in ${gradeLabel(g)}</span></p>`; })()}
    <div class="ss-find">
      <input type="search" id="ssFind" placeholder="Search these standards, like fractions or commas" aria-label="Search these standards" autocomplete="off">
      <span id="ssFound" aria-live="polite"></span>
    </div>
    ${st.subjects.map((s, i) => ssSubject(st, s, g, i === 0)).join("\n    ")}
    ${ssMore(st, false)}
    </div>
  </div></div>`;

const ssLandingBody = () => {
  const live = SS.STATES.filter((s) => s.live);
  return `<div class="band"><div class="wrap">
    ${ssPicker(null, null)}
    <div id="ssBody">
    <p class="plan-note">Every state publishes its own learning standards: what a student is expected to
      know by the end of each grade. Pick your state and grade to read them in full. Every state and
      DC also has a page on its homeschool law: the ages, the notice, the testing and the instruction time.
      We are adding each state's standards one at a time.</p>
    <h3 class="plan-sh ss-center">Every Subject, Every Grade</h3>
    <div class="ss-stategrid ss-live" role="navigation" aria-label="States with every subject">${live.map((x) =>
      `<a class="ss-stile" href="/state-standards/${x.slug}/"><b>${x.name}</b><span>English, Math, Science, Social Studies</span></a>`).join("")}</div>
    <h3 class="plan-sh ss-center" style="margin-top:34px">Every State</h3>
    <div class="ss-stategrid" role="navigation" aria-label="States">${SS.STATES.map((x) =>
      `<a class="ss-stile" href="/state-standards/${x.slug}/"><b>${x.name}</b><span>${x.live ? "Subjects and law" : "Homeschool law"}</span></a>`).join("")}</div>
    </div>
  </div></div>`;
};

/* ── HOMESCHOOL LAW, one panel per state → tools/state-law.json ──────────
   Paul, 2026-09-25: "build that law panel. you can write it from the HSLDA
   and cite your sources." Every state and DC. The yes/no facts are HSLDA's At
   a Glance; the instruction-time line is ours, written from HSLDA's how-to
   article, and says so plainly where HSLDA gives no figure.
   🚨 HomeschoolGrades' version was the IDEA only (their "minimum instruction"
   is the user's own target, not law) → reference_hg_state_law_data. */
const LAW = require("./state-law.json");
const lawRow = (k, v) => v ? `<div class="ss-law-row"><dt>${k}</dt><dd>${escT(v)}</dd></div>` : "";
const lawPanel = (slug) => {
  const L = LAW.states[slug];
  if (!L) return "";
  return `<section class="ss-law" id="law">
      <h3 class="plan-sh">Homeschool Law in ${escT(L.name)}</h3>
      <dl class="ss-law-grid">
        ${lawRow("School required for ages", L.ages)}
        ${lawRow("Ways to homeschool", L.options)}
        ${lawRow("Notice to the state", L.notice)}
        ${lawRow("Teacher qualifications", L.teacher)}
        ${lawRow("Required subjects", L.subjects)}
        ${lawRow("Testing or evaluation", L.assessment)}
        ${lawRow("Immunization records", L.immunization)}
        ${lawRow("Instruction time", L.time)}
        ${lawRow("The law", L.law)}
      </dl>
      <p class="ss-fine">Written from <a href="${L.hslda}" rel="noopener">HSLDA's summary of ${escT(L.name)} homeschool law</a>,
        read ${longDate(LAW.checked)}. Laws change and this is not legal advice. Read
        <a href="${L.comply}" rel="noopener">HSLDA's full step-by-step guide</a> before you file anything.</p>
    </section>`;
};

/* One page per state: its law, and its standards when we have them. */
const ssStateBody = (st) => `<div class="band"><div class="wrap">
    ${ssPicker(st, null)}
    <div id="ssBody">
    ${ssViewing(st, null)}
    ${st.live ? `<h3 class="plan-sh ss-center">Pick a Grade</h3>
    ${ssGradeLinks(st, null)}` : `<div class="ss-empty"><b>No subject information for ${st.name} yet.</b>
      <span>We are adding states one at a time.</span></div>`}
    ${ssMore(st, false)}
    </div>
  </div></div>`;

/* 🚨 ONE PAGE. Paul, 2026-09-25: "we don't need extra pages inside other pages.
   it needs to look like all the same page but the information changes based on
   your selection." Every state and grade view carries this SAME header; only
   #ssBody changes, and it says what is showing in one line. */
const SS_HEAD = {
  crumb: '<a href="/for-parents/">For Parents</a> &rsaquo; State Standards',
  h1: "State Standards.",
  lead: "What your state expects a student to know in each grade, in English, Math, Science and Social Studies. Pick a state and a grade.",
};
const ssViewing = (st, g) => `<p class="ss-viewing">Showing <b>${st.name}</b>${g != null ? ` &middot; <b>${gradeLabel(g)}</b>` : ""}</p>`;

const ssPages = () => [
  { dir: "state-standards", active: "p", pclass: "termshead",
    title: "State Standards | NexStudents",
    desc: "Read your state's learning standards for every grade, K to 8, word for word, with the date they were last updated.",
    crumb: SS_HEAD.crumb, h1: SS_HEAD.h1, lead: SS_HEAD.lead,
    /* 🚨 THE MAIN PAGE SHOWS STANDARDS STRAIGHT AWAY. Paul, 2026-09-25, on
       /state-standards/: "I don't see it on this main page." It opens on
       Missouri, Kindergarten - the same view a grade page shows - and the
       script reopens the last state and grade this browser picked. */
    body: ssGradeBody(SS.STATES.find((x) => x.slug === "missouri"), "K") },
  ...SS.STATES.map((st) => ({
    dir: "state-standards/" + st.slug, active: "p", pclass: "termshead",
    title: st.name + " Homeschool Law and Standards | NexStudents",
    desc: "What " + st.name + " requires of homeschoolers: ages, notice, testing, subjects and instruction time, with sources." +
          (st.live ? " Plus the state's learning standards for every grade, K to 8." : ""),
    crumb: SS_HEAD.crumb, h1: SS_HEAD.h1, lead: SS_HEAD.lead,
    body: ssStateBody(st),
  })),
  ...SS.STATES.filter((s) => s.live).flatMap((st) => SS.GRADES.map((g) => ({
    dir: "state-standards/" + st.slug + "/grade-" + gslug(g), active: "p", pclass: "termshead",
    title: st.name + " " + gradeLabel(g) + " Standards | NexStudents",
    desc: "The " + st.title + " for " + gradeLabel(g) + ", every subject, word for word from the state, with the date they were last updated.",
    crumb: SS_HEAD.crumb, h1: SS_HEAD.h1, lead: SS_HEAD.lead,
    body: ssGradeBody(st, g),
  }))),
];

const STD_LABEL = { covered: "Covered", partial: "Partial", gap: "Not covered" };

const stdRow = (r) =>
  '<li class="std-row">' +
    '<i class="plan-pip s-' + r.status + '" aria-hidden="true"></i>' +
    '<span class="std-code">' + r.code + '</span>' +
    '<span class="std-body">' +
      '<span class="std-text">' + r.text + '</span>' +
      '<span class="std-meta">' +
        '<span class="std-tag s-' + r.status + '">' + STD_LABEL[r.status] + '</span>' +
        (r.where ? '<span class="std-where">' + r.where + '</span>' : '') +
      '</span>' +
      (r.note ? '<span class="std-note">' + r.note + '</span>' : '') +
    '</span>' +
  '</li>';

const stdSubject = (s) => {
  const c = s.rows.filter((r) => r.status === "covered").length;
  const p = s.rows.filter((r) => r.status === "partial").length;
  const g = s.rows.filter((r) => r.status === "gap").length;
  const pct = (n) => (n * 100 / s.rows.length).toFixed(2);

  /* Grouped the way its own standards document groups them, so a parent
     holding the PDF finds the same headings in the same order. */
  const out = [];
  let group = null;
  let cluster = null;
  for (const r of s.rows) {
    if (r.group !== group) {
      if (group !== null) out.push('</ul>');
      group = r.group; cluster = null;
      out.push('<h4 class="std-grp">' + r.group + '</h4><ul class="std-list">');
    }
    if (r.cluster && r.cluster !== cluster) {
      cluster = r.cluster;
      out.push('<li class="std-cl">' + r.cluster + '</li>');
    }
    out.push(stdRow(r));
  }
  if (group !== null) out.push('</ul>');

  return '<section class="plan-subject" id="std-' + s.subject.toLowerCase() + '">' +
    '<h3 class="plan-sh">' +
      '<span class="plan-tag t-' + SUBJ_ABBR[s.subject] + '">' + SUBJ_ABBR[s.subject] + '</span> ' +
      s.title + ' <em>' + s.rows.length + ' standards</em>' +
    '</h3>' +
    '<p class="std-course">' + s.note + ' Taught from <b>' + s.course + '</b>.</p>' +
    '<div class="std-bar" role="img" aria-label="' + c + ' covered, ' + p +
      ' partial, ' + g + ' not covered">' +
      '<i class="s-covered" style="width:' + pct(c) + '%"></i>' +
      '<i class="s-partial" style="width:' + pct(p) + '%"></i>' +
      '<i class="s-gap" style="width:' + pct(g) + '%"></i>' +
    '</div>' +
    '<p class="std-barkey">' + c + ' covered &middot; ' + p + ' partial &middot; ' +
      g + ' not covered</p>' +
    '<p class="std-src">Source: <a href="' + s.source.url +
      '" rel="noopener noreferrer" target="_blank">' + s.source.label +
      '</a> &middot; Missouri DESE</p>' +
    out.join("\n      ") +
  '</section>';
};

const standardsBody = () => {
  const all = MLS7.SUBJECTS.reduce((a, s) => a.concat(s.rows), []);
  const c = all.filter((r) => r.status === "covered").length;
  const p = all.filter((r) => r.status === "partial").length;
  const g = all.filter((r) => r.status === "gap").length;

  const oob = MLS7.SCIENCE_OUT_OF_BAND.map((x) =>
    '<li class="std-row std-row-plain">' +
      '<span class="std-code">' + x.code + '</span>' +
      '<span class="std-body"><span class="std-text">' + x.text + '</span>' +
      '<span class="std-note">' + x.group + '</span></span>' +
    '</li>').join("\n      ");

  const sources = MLS7.SOURCES.map((s) =>
    '<li><a href="' + s.url + '" rel="noopener noreferrer" target="_blank">' +
    s.label + '</a></li>').join("\n      ");

  return `<div class="band"><div class="wrap">
    <div class="plan-figs">
      <div class="plan-fig"><b>${all.length}</b><span>Standards checked</span></div>
      <div class="plan-fig"><b>${c}</b><span>Covered</span></div>
      <div class="plan-fig"><b>${p}</b><span>Partial</span></div>
      <div class="plan-fig"><b>${g}</b><span>Not covered</span></div>
    </div>
    <p class="plan-key">
      <span><i class="plan-pip s-covered"></i>the year plan teaches it</span>
      <span><i class="plan-pip s-partial"></i>met, but not by name, or met in another subject</span>
      <span><i class="plan-pip s-gap"></i>nothing in the year plan touches it</span>
    </p>
    <p class="plan-note"><b>This is a gap-spotting tool, not a syllabus.</b> Missouri homeschool
      law is hours based, 1,000 a year with 600 in the core subjects, and there is no state test.
      DESE says it plainly too: the standards do not dictate curriculum. So a &ldquo;not
      covered&rdquo; row is a place this year and the public 7th grade differ. It is a difference,
      not a debt.</p>
    <p class="plan-note">Every standard below is quoted from Missouri&rsquo;s own 2016
      board-approved documents, and every subject links out to the document it came from. The
      coverage column is a judgement made by hand against
      <a href="/grade-7/plan/">the year plan</a>, once, in September 2026.</p>

    ${MLS7.SUBJECTS.map(stdSubject).join("\n    ")}

    <section class="plan-subject">
      <h3 class="plan-sh">The rest of the 6&ndash;8 science band <em>${MLS7.SCIENCE_OUT_OF_BAND.length} standards</em></h3>
      <p class="std-course">Missouri writes science as one band across three years rather than
        grade by grade. This year is the life science third, scored above. Physical science, earth
        and space science and engineering design are the other two thirds, so they are
        <b>not this year and not a gap</b>.</p>
      <ul class="std-list">
      ${oob}
      </ul>
    </section>

    <section class="plan-subject">
      <h3 class="plan-sh">The two social studies courses that are not this year</h3>
      <p class="std-course">Missouri writes middle school social studies per course, not per
        grade. <b>American History</b> has ${MLS7.OTHER_SS_COURSES.AH} standards and is the
        8th grade course. <b>Geography</b> has ${MLS7.OTHER_SS_COURSES.GEO} and is its own
        course, taken in neither of these two years.</p>
      <ul class="std-srclist">
      ${sources}
      </ul>
    </section>
  </div></div>`;
};

/* 🚨 NO BACKTICKS ANYWHERE INSIDE THIS STRING, comments included. It is returned
   into a template literal above, and a stray backtick closes it and kills the
   build on the next word - the same trap that cost a build on 2026-08-31. */
const planViewScript = '<script>\n' +
'(function(){\n' +
'  var btns = document.querySelectorAll(".plan-vb");\n' +
'  var views = {\n' +
'    weeks: document.getElementById("plan-view-weeks"),\n' +
'    units: document.getElementById("plan-view-units")\n' +
'  };\n' +
'  if (!btns.length || !views.weeks || !views.units) return;\n' +
'  btns.forEach(function(b){\n' +
'    b.addEventListener("click", function(){\n' +
'      var want = b.dataset.view;\n' +
'      btns.forEach(function(o){ o.setAttribute("aria-pressed", String(o === b)); });\n' +
'      views.weeks.hidden = (want !== "weeks");\n' +
'      views.units.hidden = (want !== "units");\n' +
'    });\n' +
'  });\n' +
'})();\n' +
'</scr' + 'ipt>';

const extrasShelf = () => `<div class="band"><div class="wrap">
  <div class="cardgrid">
    ${EXTRAS.map((x) => x.href
      ? oneCard({ id: x.id, href: x.href, title: x.title, blurb: x.blurb,
                  meta: x.meta, price: "$0", contains: x.contains }, x.eyebrow)
      : slotCard(x.eyebrow, x.title, x.blurb)).join("\n    ")}
  </div>
</div></div>`;


/* ── /thank-you/ — WHERE A PAID DOWNLOAD ACTUALLY HAPPENS ───────────────────
   Added 2026-09-09 with embedded checkout. Stripe sends the buyer here as the
   Checkout Session's return_url, with ?session_id=cs_live_...

   🚨 THIS PAGE DOES NOT DECIDE ANYTHING. It asks Postgres what that session
   bought, exactly the way /download asks about a token. A page cannot be
   trusted to know it was paid - it is running on the buyer's machine.

   ⚠️ IT MAY ARRIVE BEFORE THE WEBHOOK DOES. The redirect and the webhook race,
   and the redirect usually wins by a second or two. So a missing row is NOT an
   error here: it retries. Telling a customer who just paid that nothing was
   found is the worst thing this page could do. */
const thankYouMarkup = () => `
<div class="wrap"><div class="prose" style="max-width:640px">
  <div id="tyState">
    <p class="dim">Confirming your payment&hellip;</p>
  </div>
</div></div>
<script src="/assets/supabase-config.js"></script>`;

/* ⚠️ NO BACKTICKS IN HERE. Returned into a template literal. */
function thankYouScript() {
  return [
    '(function(){',
    '  var WORKER = "https://nexstudents-media.nexedgetech.workers.dev";',
    '  var box = document.getElementById("tyState");',
    '  var cfg = window.NS_SUPABASE || {};',
    '  var qs = new URLSearchParams(location.search);',
    '  var sid = qs.get("session_id") || "";',
    /* 🛒 HOW MANY ROWS TO WAIT FOR. The Worker puts n on the return_url because
       the webhook writes a cart's rows one at a time, and showing the first of
       two and stopping reads as "you only got one". Old links have no n: 1. */
    '  var want = Math.max(1, parseInt(qs.get("n"), 10) || 1);',
    '  if (!sid || !cfg.url) { return done(false); }',
    /* 🚨 STRIP THE SESSION ID OUT OF THE ADDRESS BAR. It is a bearer credential
       for this purchase - the same reasoning ns-account.js applies to the magic
       link fragment. It survives in screenshots and anything Paul pastes into a
       chat asking for help. */
    '  history.replaceState(null, "", location.pathname);',
    '  var tries = 0;',
    '  ask();',
    '  function ask(){',
    '    tries++;',
    '    fetch(cfg.url + "/rest/v1/rpc/purchase_by_session", {',
    '      method: "POST",',
    '      headers: {',
    '        "apikey": cfg.publishableKey,',
    '        "Authorization": "Bearer " + cfg.publishableKey,',
    '        "Content-Type": "application/json"',
    '      },',
    '      body: JSON.stringify({ p_session: sid })',
    '    }).then(function(r){ return r.json(); }).then(function(rows){',
    '      rows = Array.isArray(rows) ? rows : [];',
    '      if (rows.length >= want) return show(rows);',
    /* Six tries over about fifteen seconds, then an honest holding message.
       The purchase is real either way; only this page is early. If SOME rows
       arrived, show those rather than nothing - the rest are on the account. */
    '      if (tries < 6) return setTimeout(ask, 2500);',
    '      if (rows.length) return show(rows, true);',
    '      done(true);',
    '    }).catch(function(){',
    '      if (tries < 6) return setTimeout(ask, 2500);',
    '      done(true);',
    '    });',
    '  }',
    '  function esc(s){ var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }',
    /* 🛒 EVERY ROW, ONE DOWNLOAD EACH. This used to render rows[0] only. */
    '  function show(rows, partial){',
    '    var many = rows.length > 1;',
    /* 🎨 CENTRED, AND THE LINE SITS RIGHT ABOVE THE BUTTON. Paul, 2026-09-10:
       "put at the top just a simple thank you and then right above the button
       your download is ready", with the button in the middle. The page h1 is
       the simple Thank you; this block is centred by .ty in ns.css. */
    '    box.className = "ty";',
    '    box.innerHTML = rows.map(function(row, i){',
    '          return "<div class=\\"ty-item\\">"',
    '            + (i === 0 ? "<h2>Your " + (many ? "downloads are" : "download is") + " ready.</h2>" : "")',
    '            + "<p class=\\"ty-title\\">" + esc(row.title) + "</p>"',
    '            + "<a class=\\"btn\\" href=\\"" + WORKER + "/download?t=" + encodeURIComponent(row.token) + "\\">Download the PDF</a></div>";',
    '        }).join("")',
    '      + (partial ? "<p class=\\"dim\\">The rest of your order is still being prepared. It will be on your account in a few minutes.</p>" : "")',
    '      + "<p class=\\"dim\\">Keep " + (many ? "these links" : "this link") + ". You can also find " + (many ? "them" : "it") + " any time by signing in at "',
    '      + "<a href=\\"/account/\\">your account</a> with the email you paid with.</p>";',
    /* Bought, so out of the cart. Only what Postgres confirmed - never a blanket
       clear, which would also throw away anything added after checkout began. */
    '    if (window.NSAccount) rows.forEach(function(row){ NSAccount.cartRemove(row.product); });',
    /* Remembered on this device, so /account/ and the product page can offer
       Download Again without a sign-in. See rememberOwned() in ns-account.js. */
    '    if (window.NSAccount && NSAccount.rememberOwned) NSAccount.rememberOwned(rows);',
    '  }',
    /* 🚨 NEVER SAY "we could not find your purchase". Two very different things
       land here - a slow webhook and someone opening the page with no session
       id at all - and neither means the money went missing. Say what is true:
       payment is safe, the receipt is coming, here is how to reach a human. */
    /* Centred like show(). Paul, 2026-09-10: "there's a nothing to confirm
       title and it's not centered" - this branch never got the .ty class. */
    '  function done(paid){',
    '    box.className = "ty";',
    '    box.innerHTML = paid',
    '      ? "<h2 style=\\"margin-top:0\\">Payment received.</h2>"',
    '        + "<p>Your download is still being prepared. Sign in at <a href=\\"/account/\\">your account</a>"',
    '        + " with the email you paid with and it will be there.</p>"',
    '        + "<p class=\\"dim\\">If it is not there in a few minutes, email support@nexedgestudios.com and we will send it straight over.</p>"',
    '      : "<h2 style=\\"margin-top:0\\">Nothing to confirm here.</h2>"',
    '        + "<p>This page shows your download after a purchase. Browse the "',
    '        + "<a href=\\"/worksheets/\\">worksheets</a>.</p>";',
    '  }',
    '}());',
  /* 🚨 THE <script> TAGS ARE OURS TO WRITE. shell() inserts `script` RAW, the
     way readingLogScript() expects. This returned bare JavaScript from
     2026-09-09, so the browser PRINTED it under the footer and the page sat on
     "Confirming your payment" forever: the thank-you page never worked for
     anyone. Paul found it on his first sandbox purchase, 2026-09-10. The
     guard in the page-writing loop now refuses a bare script. */
  ].join("\n").replace(/^/, "<script>\n") + "\n<\/script>";
}


/* ── /order/?t=<token>,<token> — AN ORDER, OPENED FROM ANYWHERE ─────────────
   Paul, 2026-09-10: "is there a way we can get a page if they missed the thank
   you page ... a link forward back to the nexstudents.org site where it opens
   to redownload it?" Two doors lead here:
     · the FREE checkout, straight after (?new=1), so it is that order's
       thank-you page - "Thank you." instead of "Your Order."
     · the View Your Order button in EVERY receipt email, paid or free
   🚨 IT DECIDES NOTHING ITSELF. Each token is checked with redeem_download()
   (migration 005), the same call the Worker makes before handing out a file.
   Paid rows get Download (the Worker), free rows get Open (the sheet's page).
   ⚠️ Tokens are bearer links, so they leave the address bar at once, and the
   order is remembered on this device (NSAccount.rememberOwned) for /account/.
   ⚠️ NO BACKTICKS IN orderScript: it returns into a template literal. */
const orderMarkup = () => `
<div class="wrap"><div class="prose" style="max-width:640px">
  <div id="orState" class="ty"><p class="dim">Opening your order&hellip;</p></div>
</div></div>
<script src="/assets/supabase-config.js"></script>`;

function orderScript() {
  return "<script>\n" + [
    '(function(){',
    '  var WORKER = "https://nexstudents-media.nexedgetech.workers.dev";',
    '  var HREF = ' + JSON.stringify(SHEET_HREF) + ';',
    '  var cfg = window.NS_SUPABASE || {};',
    '  var box = document.getElementById("orState");',
    '  var qs = new URLSearchParams(location.search);',
    '  var fresh = qs.get("new") === "1";',
    '  var toks = (qs.get("t") || "").split(",").filter(function(t){ return /^[0-9a-f-]{36}$/i.test(t); }).slice(0, 20);',
    '  var h1 = document.querySelector("h1");',
    '  if (h1 && fresh) h1.textContent = "Thank you.";',
    '  if (!toks.length || !cfg.url) return none();',
    '  history.replaceState(null, "", location.pathname);',
    '  var H = { "apikey": cfg.publishableKey, "Authorization": "Bearer " + cfg.publishableKey, "Content-Type": "application/json" };',
    '  Promise.all(toks.map(function(t){',
    '    return fetch(cfg.url + "/rest/v1/rpc/redeem_download", { method: "POST", headers: H, body: JSON.stringify({ p_token: t }) })',
    '      .then(function(r){ return r.ok ? r.json() : []; })',
    '      .then(function(rows){ return rows && rows[0] ? { product: rows[0].product, title: rows[0].title, token: t } : null; })',
    '      .catch(function(){ return null; });',
    '  })).then(function(list){',
    '    list = list.filter(Boolean);',
    '    if (!list.length) return none();',
    /* Price decides Open or Download. Read from the catalogue, never assumed. */
    '    var q = cfg.url + "/rest/v1/products?select=slug,price_cents&slug=in.(" + list.map(function(x){ return encodeURIComponent(x.product); }).join(",") + ")";',
    '    return fetch(q, { headers: H }).then(function(r){ return r.ok ? r.json() : []; }).catch(function(){ return []; })',
    '      .then(function(prices){',
    '        var pc = {}; (prices || []).forEach(function(p){ pc[p.slug] = p.price_cents; });',
    '        list.forEach(function(x){ x.amount_cents = pc[x.product] == null ? null : pc[x.product]; });',
    '        show(list);',
    '        if (window.NSAccount && NSAccount.rememberOwned) NSAccount.rememberOwned(list);',
    '      });',
    '  });',
    '  function esc(s){ var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }',
    '  function show(list){',
    '    var many = list.length > 1;',
    '    box.innerHTML = list.map(function(x, i){',
    '      var free = x.amount_cents === 0;',
    '      var go = free',
    '        ? (HREF[x.product] ? "<a class=\\"btn\\" href=\\"" + HREF[x.product] + "\\">Open the Sheet</a>" : "")',
    '        : "<a class=\\"btn\\" href=\\"" + WORKER + "/download?t=" + encodeURIComponent(x.token) + "\\">Download the PDF</a>";',
    '      return "<div class=\\"ty-item\\">"',
    '        + (i === 0 ? "<h2>Your " + (many ? "items are" : "item is") + " ready.</h2>" : "")',
    '        + "<p class=\\"ty-title\\">" + esc(x.title) + "</p>" + go + "</div>";',
    '    }).join("")',
    '      + "<p class=\\"dim\\">This page is also linked from your receipt email, so you can come back any time. "',
    '      + "Or sign in at <a href=\\"/account/\\">your account</a> with the email you used.</p>";',
    '  }',
    '  function none(){',
    '    box.innerHTML = "<h2>We could not open that order.</h2>"',
    '      + "<p>Try the View Your Order button in your receipt email again, or sign in at "',
    '      + "<a href=\\"/account/\\">your account</a> with the email you used.</p>"',
    '      + "<p class=\\"dim\\">Still stuck? Email support@nexedgestudios.com and we will sort it out.</p>";',
    '  }',
    '}());',
  ].join("\n") + "\n<\/script>";
}

const pages = [
  /* /grades/ was DELETED on 2026-08-26. Paul: "get rid of the grades tab and
     replace it with the nav panel." The dropdown lists every grade and the
     home page still carries the picker at #grades, so the page had no job
     left. It redirects rather than 404s - see REDIRECTS below. */

  /* 🛒 The shop: see SHOP_LESSONS above. pclass termshead centres the title,
     the way Lizzie's "Shop" heading sits. */
  { dir: "shop", active: "s", pclass: "termshead",
    title: "Shop | NexStudents",
    desc: "Everything NexStudents sells: grade lessons, worksheets and extras.",
    h1: "Shop",
    head: shopHead(), script: shopScript(),
    body: shopBody() },

  { dir: "worksheets", active: "w",
    title: "Worksheets | NexStudents",
    desc: "Every free worksheet and term packet, all grades and subjects, in one place.",
    crumb: "Worksheets", h1: "Every Sheet, in One Place.",
    lead: "Free printables and term packets across English, History, Math and Science. Filter by grade, by subject, or by whether it costs anything. Answer keys are always included free.",
    body: empty("The shelf is being built. 7th grade goes up first, then the grades either side of it.") },

  /* ⭐ EXTRAS — Paul, 2026-09-03. The home for anything outside the four
     subjects: the reading log now, coding and electives later.
     🚨 IT IS A SHELF, NOT A PAGE OF CONTENT. Paul: "inside extras you build
     the thumbnail like reading log just like lessons and worksheets they can
     click on. one will be for coding, and other things I mentioned." So the
     reading log lives at its OWN url and this page is cards, exactly like
     /grade-3/english/lessons/. Unbuilt cards are slots and say Coming Soon.
     ⚠️ `pclass: "termshead"` is what centres the title. Paul: "that Extras
     title needs to be centered." It is the same centring the legal pages
     use — do not add a second rule for it. */
  /* The year plan. Linked from the grade 7 page; see yearPlanBody above. */
  { dir: "grade-7/plan", active: null, pclass: "termshead",
    title: "7th Grade Lesson Year Plan | NexStudents",
    desc: "The 7th Grade Lesson Year Plan: Week 1 to Week 36, Monday to Thursday, every lesson in order across English, History, Math and Science.",
    crumb: '<a href="/grade-7/">7th Grade</a> &rsaquo; Lesson Year Plan',
    /* Paul, 2026-10-05: "just call it something like 7th grade lesson year plan ...
       we don't need one specific for each state ... I'm just using it as a
       reference." Missouri informs WHAT is taught; no state is named on the page. */
    h1: "7th Grade Lesson Year Plan.",
    lead: "Four subjects, Week 1 to Week 36, Monday to Thursday. Every lesson in the order it is taught.",
    body: yearPlanBody() },

  /* 🎮 THE GAME CODING ELECTIVE, 2026-10-13. Paul: "this is an elective inside
     NexStudents" and "put a full semester just like the year long lesson
     planner." Same planBody, one semester, two lessons a week. */
  { dir: "extras/electives/game-coding/plan", active: "x", pclass: "termshead",
    title: "Game Coding Lesson Semester Plan | NexStudents",
    desc: "The Game Coding elective, one semester: Week 1 to Week 18, two lessons a week, building a game in Godot with C#.",
    crumb: '<a href="/extras/">Extras</a> &rsaquo; <a href="/extras/electives/">Electives</a> &rsaquo; <a href="/extras/electives/game-coding/">Game Coding</a> &rsaquo; Lesson Semester Plan',
    h1: "Game Coding Lesson Semester Plan.",
    lead: "One elective, Week 1 to Week 18, two lessons a week. A clicker first, then a rolling-ball puzzle game, built up one lesson at a time.",
    body: planBody(CODING.build(), {
      weeks: CODING.WEEKS, perDay: CODING.build().perDay.toFixed(1),
      note: "This is the plan, not the build. Each row is one lesson in Godot, worked in C#;",
      tail: "Two lessons a week, Monday and Wednesday, 18 weeks, counted by week number rather than by date.",
    }) },
  { dir: "extras/electives", active: "x", pclass: "termshead",
    title: "Electives | NexStudents",
    desc: "Electives: courses outside the four core subjects, taken one semester at a time.",
    crumb: '<a href="/extras/">Extras</a> &rsaquo; Electives', h1: "Electives.",
    lead: "Courses outside the four core subjects, each one a semester long. Pick one.",
    body: electivesShelf() },
  { dir: "extras/electives/game-coding", active: "x",
    title: "Game Coding Lessons | NexStudents",
    desc: "Game Coding, an elective: make a real game in Godot with C#, one short lesson at a time.",
    crumb: '<a href="/extras/">Extras</a> &rsaquo; <a href="/extras/electives/">Electives</a> &rsaquo; Game Coding',
    h1: "Game Coding Lessons.",
    lead: "An elective. Make a real game in Godot with C#, starting from a number you click and ending with a rolling-ball puzzle game you can share.",
    body: codingShelfIntro() + gradeSubjectLessons(7, "Coding") },

  /* The K-8 plans from Missouri's standards, one per grade. Grade 7's sits
     under its real plan until Paul decides which one Kolten follows. */
  ...K8.GRADES.filter((g) => !sameGrade(g, 7)).map(k8PlanPage),   /* grade 7 has ONE plan, /grade-7/plan/ */

  /* State Standards, the resource page → ssPages above. */
  ...ssPages(),

  /* /grade-7/standards/ was removed 2026-10-05: one grade 7 plan page only. */

  { dir: "extras", active: "x", pclass: "termshead",
    title: "Extras | NexStudents",
    desc: "A reading log with a built-in timer, plus coding and electives to come.",
    crumb: "Extras", h1: "Extras.",
    lead: "Things that are not one of the four subjects. Pick one.",
    body: extrasShelf() },

  /* The reading log itself. Its own page so the Extras shelf can hold cards. */
  { dir: "extras/reading-log", active: "x", pclass: "termshead",
    title: "Reading Log | NexStudents",
    desc: "Time your reading, write what you read, and keep every session.",
    /* ⚠️ A LINKED CRUMB, WHICH IS THE HOUSE PATTERN — 110 built pages already
       do this. Paul, 2026-09-03, first: "get rid of that extra back button";
       then, seeing the bare word: "if you really want to do it properly you
       can always do something like home/extras/reading_log ... you just need
       to do it properly so it looks good." I over-corrected to a single word
       the first time. The rule is the one /resources/books-and-readers/ and
       every grade shelf follow: PARENT LINKED, current page plain text, no
       arrow button anywhere → feedback_grade_path_not_subject_wide. */
    crumb: '<a href="/extras/">Extras</a> &rsaquo; Reading Log', h1: "Reading Log.",
    /* ⚠️ ONE LINE. Paul, 2026-09-03: "there is a bunch of text under the
       reading log ... make them into one and put it in a collapsible window
       ... that way they only see the log itself." The explanation moved into
       the How This Works disclosure inside the card; this is just the label. */
    lead: "Time your reading, then write down what you read.",
    body: readingLogMarkup(), script: readingLogScript() },

  /* Stripe's return_url lands here. `bare: true` skips social tags and the
     breadcrumb, the way the 404 does: this is a real page, but it describes one
     person's transaction and has no business in a search result or a share
     card. ⚠️ It carries no crumb for the same reason. */
  /* 🚨 noindex, AND IT IS NOT OPTIONAL. This URL describes one person's
     transaction. Indexed, it puts a "Thank you for your purchase" page in
     search results for a shop with almost nothing sold, and build-sitemap.js
     keys its skip off exactly this meta. */
  { dir: "thank-you", active: null, pclass: "termshead", bare: true, noindex: true,
    title: "Thank You | NexStudents",
    desc: "Your purchase and download.",
    crumb: "", h1: "Thank you.",
    lead: "",
    body: thankYouMarkup(), script: thankYouScript() },

  /* 🚨 noindex for the same reason as /thank-you/: it describes one person's
     order, and its links are that person's bearer tokens. */
  { dir: "order", active: null, pclass: "termshead", bare: true, noindex: true,
    title: "Your Order | NexStudents",
    desc: "Your order and its downloads.",
    crumb: "", h1: "Your Order.",
    lead: "",
    body: orderMarkup(), script: orderScript() },

  { dir: "games", active: "g",
    title: "Games | NexStudents",
    desc: "Browser games that practise the same skills as the worksheets.",
    crumb: "Games", h1: "Practice that does not feel like a worksheet.",
    lead: "Short browser games built around the same skills the worksheets cover. Nothing to install and nothing to sign up for, and getting one wrong never sends a student back to the start.",
    body: gamesPage() },

  { dir: "comics", active: "c",
    title: "Comics | NexStudents",
    desc: "The Adventures of Donut Boy: The Hole Wonder, and more to follow.",
    crumb: "Comics", h1: "Comics worth coming back for.",
    lead: "Short strips your student reads right here on the page. Pick a series and read straight through - no download, no account, and no reason to stop at one.",
    body: comicsPage() },

  { dir: "subjects", active: "w",
    title: "Subjects | NexStudents",
    desc: "Every subject on NexStudents, with its lessons and worksheets.",
    crumb: "Subjects", h1: "Subjects.",
    lead: "Four core subjects. Each one holds lessons that are worked through on screen and worksheets that get printed. What is built is at the top.",
    body: subjectsPage() },

  /* 🚨 Kindergarten. Paul, 2026-08-27: "everything preschool ... and
     kindergarten will be free. everything from first grade will have a few
     options free resources and more paid packs." So this shelf never carries a
     price, and the copy says so plainly rather than leaving a parent to guess.
     LIVE_GRADES in nav.js lists "K" first, so these three pages MUST exist -
     without them the grade picker links at nothing. */
  { dir: "grade-k", active: "gr",
    title: "Kindergarten | NexStudents",
    desc: "Free kindergarten printables. Handwriting, letters and early practice.",
    crumb: "Kindergarten", h1: "Kindergarten.",
    lead: "Everything on the kindergarten shelf is free, and stays free. This is where a child meets letters for the first time, and that should not sit behind a price.",
    body: gradeLanding("K") },

  { dir: "grade-k/lessons", active: "gr",
    title: "Kindergarten Lessons | NexStudents",
    desc: "Kindergarten lessons worked through on screen.",
    crumb: '<a href="/grade-k/">Kindergarten</a> &rsaquo; Lessons', h1: "Kindergarten Lessons.",
    lead: "Nothing on screen for this year yet. At this age the work belongs on paper with a pencil in hand, so the printables came first.",
    count: gradeSwitch("K", "l"), body: gradeLessons("K") },

  { dir: "grade-k/worksheets", active: "gr",
    title: "Kindergarten Worksheets | NexStudents",
    desc: "Free kindergarten printables, starting with handwriting.",
    crumb: '<a href="/grade-k/">Kindergarten</a> &rsaquo; Worksheets', h1: "Kindergarten Worksheets.",
    lead: "Print these at full size and work one letter at a time. All free.",
    count: gradeSwitch("K", "w"), body: gradeSheets("K") },

  /* Grade 3 exists for the spelling sheet. It is deliberately thin: the sheet
     is blank, so it serves any year, and a 3rd grade shelf is where a parent
     looking for spelling practice actually goes. */
  { dir: "grade-3", active: "gr",
    title: "3rd Grade | NexStudents",
    desc: "3rd grade worksheets and printables, organised by subject.",
    crumb: "3rd Grade", h1: "3rd Grade.",
    lead: "The 3rd grade shelf is just getting started. What is here now is spelling practice you can use with any word list, week after week.",
    body: gradeLanding(3) },

  { dir: "grade-3/lessons", active: "gr",
    title: "3rd Grade Lessons | NexStudents",
    desc: "Every 3rd grade lesson, worked through on screen.",
    crumb: '<a href="/grade-3/">3rd Grade</a> &rsaquo; Lessons', h1: "3rd Grade Lessons.",
    lead: "Nothing on screen for this year yet. The printables came first, because spelling is worked on paper.",
    count: gradeSwitch(3, "l"), body: gradeLessons(3) },

  { dir: "grade-3/worksheets", active: "gr",
    title: "3rd Grade Worksheets | NexStudents",
    desc: "Every 3rd grade printable worksheet.",
    crumb: '<a href="/grade-3/">3rd Grade</a> &rsaquo; Worksheets', h1: "3rd Grade Worksheets.",
    lead: "Printables for working on paper. A blank sheet is one you print once a week and fill with your own words.",
    count: gradeSwitch(3, "w"), body: gradeSheets(3) },

  { dir: "grade-6", active: "gr",
    title: "6th Grade | NexStudents",
    desc: "Every 6th grade lesson and worksheet on NexStudents.",
    crumb: "6th Grade", h1: "6th Grade.",
    lead: "The year before 7th, and the one worth going back to when something is still shaky. Lessons are worked through on screen; worksheets get printed. Pick whichever you need.",
    body: gradeLanding(6) },

  { dir: "grade-6/lessons", active: "gr",
    title: "6th Grade Lessons | NexStudents",
    desc: "Every 6th grade lesson, worked through on screen.",
    crumb: '<a href="/grade-6/">6th Grade</a> &rsaquo; Lessons', h1: "6th Grade Lessons.",
    lead: "Each one opens straight away. The reading is read aloud with the words highlighted, and the questions send your student back into the text to find the answer rather than guess it.",
    count: gradeSwitch(6, "l"), body: gradeLessons(6) },

  { dir: "grade-6/worksheets", active: "gr",
    title: "6th Grade Worksheets | NexStudents",
    desc: "Every 6th grade printable worksheet and term packet.",
    crumb: '<a href="/grade-6/">6th Grade</a> &rsaquo; Worksheets', h1: "6th Grade Worksheets.",
    lead: "Printables and term packets for working on paper. Answer keys are always included free.",
    count: gradeSwitch(6, "w"), body: gradeSheets(6) },

  { dir: "grade-7", active: "gr",
    title: "7th Grade | NexStudents",
    desc: "Every 7th grade lesson and worksheet on NexStudents.",
    crumb: "7th Grade", h1: "7th Grade.",
    lead: "The year being taught in our own house right now, which is why it went up first. Lessons are worked through on screen; worksheets get printed. Pick whichever you need.",
    body: gradeLanding(7) },

  { dir: "grade-7/lessons", active: "gr",
    title: "7th Grade Lessons | NexStudents",
    desc: "Every 7th grade lesson, worked through on screen.",
    crumb: '<a href="/grade-7/">7th Grade</a> &rsaquo; Lessons', h1: "7th Grade Lessons.",
    lead: "Each one opens straight away. The reading is read aloud with the words highlighted, and the questions send your student back into the text to find the answer rather than guess it.",
    count: gradeSwitch(7, "l"), body: gradeLessons(7) + yearOutline(7) },

  { dir: "grade-7/worksheets", active: "gr",
    title: "7th Grade Worksheets | NexStudents",
    desc: "Every 7th grade printable worksheet and term packet.",
    crumb: '<a href="/grade-7/">7th Grade</a> &rsaquo; Worksheets', h1: "7th Grade Worksheets.",
    lead: "Printables and term packets for working on paper. Answer keys are always included free.",
    count: gradeSwitch(7, "w"), body: gradeSheets(7) + yearOutline(7) },

  { dir: "grade-8", active: "gr",
    title: "8th Grade | NexStudents",
    desc: "Every 8th grade lesson and worksheet on NexStudents.",
    crumb: "8th Grade", h1: "8th Grade.",
    lead: "American history, the course usually taught the year before high school. Lessons are worked through on screen; worksheets get printed. Pick whichever you need.",
    body: gradeLanding(8) },

  { dir: "grade-8/lessons", active: "gr",
    title: "8th Grade Lessons | NexStudents",
    desc: "Every 8th grade lesson, worked through on screen.",
    crumb: '<a href="/grade-8/">8th Grade</a> &rsaquo; Lessons', h1: "8th Grade Lessons.",
    lead: "Each one opens straight away. The reading is read aloud with the words highlighted, and the questions send your student back into the text to find the answer rather than guess it.",
    count: gradeSwitch(8, "l"), body: gradeLessons(8) },

  { dir: "grade-8/worksheets", active: "gr",
    title: "8th Grade Worksheets | NexStudents",
    desc: "Every 8th grade printable worksheet and term packet.",
    crumb: '<a href="/grade-8/">8th Grade</a> &rsaquo; Worksheets', h1: "8th Grade Worksheets.",
    lead: "Printables and term packets for working on paper. Answer keys are always included free.",
    count: gradeSwitch(8, "w"), body: gradeSheets(8) },

  { dir: "english", active: "w",
    title: "English | NexStudents",
    desc: "Spelling, reading and writing worksheets you print and work on paper.",
    crumb: "English", h1: "English.",
    lead: "Spelling, book reports, comprehension and reading lists worth actually reading. The spelling test is blank on purpose, so it works with whatever list you are teaching from.",
    body: subjectLanding("English") },

  { dir: "english/lessons", active: "w",
    title: "English Lessons | NexStudents",
    desc: "English lessons worked through on screen.",
    crumb: '<a href="/english/">English</a> &rsaquo; Lessons', h1: "English Lessons.",
    /* ⚠️ THIS SAID "Nothing on screen for English yet" WHILE THE COUNT UNDERNEATH IT SAID
       "1 lesson available". The lead was hand-written when the shelf was empty and never
       revisited; the count is derived, so the page argued with itself. Found 2026-09-03
       while removing an overclaim on the history shelf.
       🚨 A LEAD THAT ASSERTS EMPTINESS GOES STALE THE DAY SOMETHING SHIPS. Say what the
       shelf is for, not how much is on it - the count is already right there and is
       generated. checkLeads() below fails the build if one of these disagrees again. */
    lead: "Grammar, verbs and sentence work, read on screen with the reading built in. The printables came first, because spelling and writing are worked on paper.",
    count: countLabel(bySubject("English").length, "lesson", "lessons") + " available", body: subjectLessons("English") },

  { dir: "english/worksheets", active: "w",
    title: "English Worksheets | NexStudents",
    desc: "Printable English worksheets, including a blank weekly spelling test.",
    crumb: '<a href="/english/">English</a> &rsaquo; Worksheets', h1: "English Worksheets.",
    lead: "Printables for working on paper. A blank sheet is one you print once a week and fill with your own words.",
    count: countLabel(sheetsBySubject("English").length, "sheet", "sheets") + " available", body: subjectSheets("English") },

  /* Science joined the shelf on 2026-08-30 with the first science worksheet.
     ⚠️ These three are HAND-LISTED, like every other subject in this block -
     flipping `live` in nav.js is not enough on its own, and the link checker
     is what catches the difference. */
  { dir: "science", active: "w",
    title: "Science | NexStudents",
    desc: "Science worksheets and lessons you can work through at home.",
    crumb: "Science", h1: "Science.",
    lead: "Forces, motion and how things actually work, written so a student can follow it without a lab full of equipment. Worksheets get printed; the answer key is always included.",
    body: subjectLanding("Science") },

  { dir: "science/lessons", active: "w",
    title: "Science Lessons | NexStudents",
    desc: "Science lessons worked through on screen.",
    crumb: '<a href="/science/">Science</a> &rsaquo; Lessons', h1: "Science Lessons.",
    /* ⚠️ Same fault as the English lead: this said "Nothing on screen for science yet" with
       "4 lessons available" printed directly beneath it - the whole of Life Science Unit 1,
       written by Paul himself. See the note on the English lead. */
    lead: "Life science, worked through on screen with the reading built in and the words explained inside the story. The printables came first.",
    count: countLabel(bySubject("Science").length, "lesson", "lessons") + " available", body: subjectLessons("Science") },

  { dir: "science/worksheets", active: "w",
    title: "Science Worksheets | NexStudents",
    desc: "Printable science worksheets with answer keys included.",
    crumb: '<a href="/science/">Science</a> &rsaquo; Worksheets', h1: "Science Worksheets.",
    lead: "Printables for working on paper. Read the passage, then answer &mdash; no equipment needed. Answer keys are always included free.",
    count: countLabel(sheetsBySubject("Science").length, "sheet", "sheets") + " available", body: subjectSheets("Science") },

  { dir: "history", active: "w",
    title: "History | NexStudents",
    desc: "History lessons and worksheets, worked through on screen.",
    crumb: "History", h1: "History.",
    /* 🚨 CLAIM REMOVED, Paul 2026-09-03: "it says American and Biblical history taught
       properly rather than skipped over. i would remove this because this is a bold claim."
       He is right, and it was WRONG as well as bold: the history LESSONS are Rome through
       the Reformation (Leif, McDougal Littell). The American material is worksheets, and
       there is no Biblical history strand built at all. It promised a stance and described
       a course that does not exist.
       ⚠️ Describe the shelf. A subject lead is read by a parent deciding whether to
       bother, so it has to survive them clicking through. */
    lead: "The ancient and medieval world in the lessons, from Rome to the Reformation, with American history on the worksheet shelf. Lessons are worked through on screen with the reading built in; worksheets get printed.",
    body: subjectLanding("History") },

  { dir: "history/lessons", active: "w",
    title: "History Lessons | NexStudents",
    desc: "Every history lesson on NexStudents, worked through on screen.",
    crumb: '<a href="/history/">History</a> &rsaquo; Lessons', h1: "History Lessons.",
    lead: "Each one opens straight away. The reading is read aloud with the words highlighted, and the questions send your student back into the text to find the answer rather than guess it.",
    count: countLabel(bySubject("History").length, "lesson", "lessons") + " available", body: subjectLessons("History") },

  { dir: "history/worksheets", active: "w",
    title: "History Worksheets | NexStudents",
    desc: "Printable history worksheets and term packets.",
    crumb: '<a href="/history/">History</a> &rsaquo; Worksheets', h1: "History Worksheets.",
    lead: "Printables and term packets for working on paper. Answer keys are always included free.",
    count: countLabel(sheetsBySubject("History").length, "sheet", "sheets") + " available", body: subjectSheets("History") },

  { dir: "maths", active: "w",
    title: "Math | NexStudents",
    desc: "Math lessons and worksheets, worked through on screen.",
    crumb: "Math", h1: "Math.",
    lead: "Practice that teaches, without punishing a student for getting things wrong. Lessons are worked through on screen with the explanation read aloud; worksheets get printed.",
    body: subjectLanding("Math", SUBJ_TOKEN["Math"]) },

  { dir: "maths/lessons", active: "w",
    title: "Math Lessons | NexStudents",
    desc: "Every maths lesson on NexStudents, worked through on screen.",
    crumb: '<a href="/maths/">Math</a> &rsaquo; Lessons', h1: "Math Lessons.",
    lead: "Each one opens straight away. The method is read aloud one step at a time, with a full worked example, and the questions send your student back into the steps rather than leaving them to guess.",
    count: countLabel(bySubject("Math").length, "lesson", "lessons") + " available", body: subjectLessons("Math") },

  { dir: "maths/worksheets", active: "w",
    title: "Math Worksheets | NexStudents",
    desc: "Printable maths worksheets and practice sets.",
    crumb: '<a href="/maths/">Math</a> &rsaquo; Worksheets', h1: "Math Worksheets.",
    lead: "Printables and practice sets for working on paper. Answer keys are always included free.",
    count: countLabel(sheetsBySubject("Math").length, "sheet", "sheets") + " available", body: subjectSheets("Math") },

  /* Three new top-level pages, 2026-08-26. Real pages from the start, even
     while two of them are empty, because a nav link to nowhere is worse than
     an honest empty page. */
  { dir: "resources", active: "r",
    title: "Resources | NexStudents",
    desc: "The books, tools and supplies we actually use for homeschooling.",
    crumb: "Resources", h1: "What We Actually Use.",
    lead: "Books, tools and supplies from our own shelf, not a list copied off somebody else's blog. Every entry says why it earned a place, because a list with no reasoning on it is just a list. Worksheets and lessons are not here; those live under each grade.",
    body: resourcesIndex() },

  { dir: "about", active: "a",
    title: "About | NexStudents",
    desc: "Who makes NexStudents, and why.",
    crumb: "About", h1: "About NexStudents.",
    lead: "A homeschool family building the resources it needed and could not find, then leaving them up for everyone else.",
    body: empty("This page is being written.") },

  { dir: "contact", active: "ct", pclass: "termshead",
    title: "Contact | NexStudents",
    desc: "How to reach NexStudents.",
    crumb: "", h1: "Get in Touch.",
    lead: "Questions about a worksheet, a broken link, or something you would like built. We read everything.",
    body: contactBody() },

  /* ── TERMS OF USE ──────────────────────────────────────────────────────
     Paul, 2026-09-02: "we might need to add a terms and service about these
     [worksheets] and lessons.. like they can use them personally but they
     can't copy them and distribute them as their own."

     🚨 THIS IS NOT LEGAL ADVICE AND THE PAGE DOES NOT PRETEND TO BE. It is
     the ordinary licence printable sites use, written plainly. If real money
     or a real dispute ever turns up, a lawyer reads it before it is relied on.

     ⚠️ WRITTEN TO BE TRUE OF THE SITE AS IT IS TODAY. It does not promise
     accounts, refunds, uptime or a purchase history, because none of those
     exist yet (ROADMAP 23-25). When paid downloads ship, this page needs a
     purchase and refund section - not before, or it makes a claim the site
     cannot keep. Same rule as the unsafe-claims list in BEHAVIOR.md. */
  { dir: "terms", active: "", noindex: false, pclass: "termshead",
    title: "Terms of Use | NexStudents",
    desc: "What you may and may not do with NexStudents worksheets and lessons. Free to use with your own students; not to redistribute or resell.",
    crumb: "", h1: "Terms of Use.",
    lead: "Welcome to NexStudents",
    body: termsBody() },

  /* Paired with /terms/. Same head treatment so the two read as a set. */
  { dir: "privacy", active: "", pclass: "termshead",
    title: "Privacy Policy | NexStudents",
    desc: "What NexStudents collects, why, and how to delete it. Accounts are optional, students never sign up themselves, and nothing is sold.",
    crumb: "", h1: "Privacy Policy.",
    lead: "NexStudents is built for families and educators, so we believe privacy should be simple and easy to understand.",
    body: privacyBody() },

  /* Third of the legal set. Same head treatment as /terms/ and /privacy/ so the
     three read as one group. ⚠️ Nothing is sold yet, so every section here
     except Affiliate Links describes a future checkout - see the note above
     refundBody(). Paul asked for it now rather than at launch: a policy written
     under pressure after the first refund request is a worse policy. */
  { dir: "refund", active: "", pclass: "termshead",
    title: "Refund Policy | NexStudents",
    desc: "How refunds work on NexStudents. Digital downloads only, a 30-day window, and what happens with donations and affiliate purchases.",
    crumb: "", h1: "Refund Policy.",
    lead: "We want you to feel comfortable purchasing from NexStudents.",
    body: refundBody() },

  { dir: "for-parents", active: "p",
    title: "For Parents | NexStudents",
    desc: "Placement exams and planning tools for the parent doing the teaching.",
    crumb: "For Parents", h1: "Not sure which grade to start at?",
    lead: "A placement exam, taken online, marked the moment your student finishes. Results appear on screen and land in your inbox. One short version that costs nothing, one fuller version that covers every subject.",
    body: parents() },
];

/* ── THE WHOLE GRID: every grade x every subject, lessons and worksheets ────
   Paul, 2026-08-29: "build a lesson page and a worksheet page you can drop in
   for each grade then build each page for that so it is ready to work."

   So all nine grades get all four subjects, both shelves, whether or not there
   is anything in them yet — 72 pages, most of them honestly empty for now. A
   new lesson needs no build change at all: add it to its subject's data file
   and its shelf is already standing, waiting for it.

   ⚠️ This deliberately goes wider than "depth over breadth" in BEHAVIOR.md.
   That rule is about what is ADVERTISED, and it still holds: LIVE_GRADES gates
   the grade picker and the nav, so an empty year is reachable but not sold.
   Paul's call, made with the trade-off in front of him.

   Grades 1, 2, 4 and 5 have no hand-written landing page, so one is generated
   for them here too — without it their subject shelves would have breadcrumbs
   pointing at a 404. */
const HAND_WRITTEN_GRADES = new Set(pages.map(p => p.dir).filter(d => /^grade-[^/]+$/.test(d)));
const LIVE_NOW = liveGrades();

for (const g of ALL_GRADES) {
  const gs = gslug(g);
  const live = LIVE_NOW.some(x => sameGrade(x, g));
  const from = pages.length;   /* everything pushed below belongs to this grade */

  if (!HAND_WRITTEN_GRADES.has("grade-" + gs)) {
    pages.push({
      dir: "grade-" + gs, active: "gr",
      title: gradeLabel(g) + " | NexStudents",
      desc: gradeLabel(g) + " lessons and printables, organised by subject.",
      crumb: gradeLabel(g), h1: gradeLabel(g) + ".",
      lead: "Nothing is built for this year yet. The shelves below are ready and fill up as each subject goes in — pick a subject to see where it stands.",
      body: gradeLanding(g) });

    /* The landing also offers "the whole year at once", which points at the
       all-subject shelves. The hand-written grades have those already; a
       generated grade needs them or its own landing page links at a 404.
       Caught by tools/check-links.js on the first run, which is the entire
       reason that checker exists. */
    pages.push({
      dir: "grade-" + gs + "/lessons", active: "gr",
      title: gradeLabel(g) + " Lessons | NexStudents",
      desc: gradeLabel(g) + " lessons, worked through on screen.",
      crumb: '<a href="/grade-' + gs + '/">' + gradeLabel(g) + "</a> &rsaquo; Lessons",
      h1: gradeLabel(g) + " Lessons.",
      lead: "Nothing on screen for this year yet. Pick a subject from the year's page to see where each one stands.",
      count: gradeSwitch(g, "l"), body: gradeLessons(g) + yearOutline(g) });

    pages.push({
      dir: "grade-" + gs + "/worksheets", active: "gr",
      title: gradeLabel(g) + " Worksheets | NexStudents",
      desc: gradeLabel(g) + " printables, with answer keys included free.",
      crumb: '<a href="/grade-' + gs + '/">' + gradeLabel(g) + "</a> &rsaquo; Worksheets",
      h1: gradeLabel(g) + " Worksheets.",
      lead: "No printables for this year yet. They go up as each unit is finished.",
      count: gradeSwitch(g, "w"), body: gradeSheets(g) + yearOutline(g) });
  }

  for (const s of SUBJECTS) {
    const sub = keyOf(s);
    const base = "grade-" + gs + "/" + s.slug;
    const crumb = '<a href="/grade-' + gs + '/">' + gradeLabel(g) + "</a> &rsaquo; " + s.name;

    pages.push({
      dir: base + "/lessons", active: "gr",
      title: gradeLabel(g) + " " + s.name + " Lessons | NexStudents",
      desc: gradeLabel(g) + " " + s.name.toLowerCase() + " lessons, worked through on screen.",
      crumb: crumb + " &rsaquo; Lessons",
      h1: gradeLabel(g) + " " + s.name + " Lessons.",
      lead: s.blurb,
      body: gradeSubjectLessons(g, sub) });

    pages.push({
      dir: base + "/worksheets", active: "gr",
      title: gradeLabel(g) + " " + s.name + " Worksheets | NexStudents",
      desc: gradeLabel(g) + " " + s.name.toLowerCase() + " printables, with answer keys included free.",
      crumb: crumb + " &rsaquo; Worksheets",
      h1: gradeLabel(g) + " " + s.name + " Worksheets.",
      lead: s.blurb,
      body: gradeSubjectSheets(g, sub) });
  }

  /* ⚠️ The noindex that used to go on an empty year is GONE. Once every grade
     reads Live on the picker (Paul, 2026-08-29), telling search engines to
     ignore half of them contradicts what the site says about itself. Paul,
     the same day: "i dont think this matters because i think we are barely
     getting traffic anyway right now. what we need is to keep building more
     resources." Fair. `live` and `from` stay in scope because the loop still
     reads them; nothing is gated on them now. */
  void live; void from;
}

/* ── EVERY REMAINING MENU ITEM GETS A REAL PAGE ────────────────────────────
   Paul, 2026-08-29: "i want this the entire site claude. even the resources,
   about, for parents, games, comics, blog" and "stop resisting."

   Nothing in the nav, the mega menu or the drawer is a dead label any more.
   Where the thing is not built, the page says what it will be and why it is
   worth waiting for, which is a real answer. BEHAVIOR.md already said it: "A
   nav link to nowhere is worse than an empty page."

   A game that is not built does NOT claim to be playable. It gets a page that
   explains the game and what it drills, so a parent can see whether it is the
   thing their student needs. */
const soonPage = (heading, what, why, when) => `<div class="band"><div class="wrap">
  ${group(heading, what, `<div class="tile" style="display:block;padding:26px">
    <p style="margin:0 0 14px;line-height:1.7;max-width:62ch">${why}</p>
    <p style="margin:0;color:var(--dim);font-size:.92rem;max-width:62ch">${when}</p>
  </div>`)}
</div></div>`;


const SOON_PAGES = [
  { dir: "games/remainder-race", active: "g",
    title: "Remainder Race | NexStudents",
    desc: "A division game where the remainder is the point, not the mistake.",
    crumb: '<a href="/games/">Games</a> &rsaquo; Remainder Race',
    h1: "Remainder Race.",
    lead: "Not built yet. Here is what it will be.",
    body: soonPage("What This Game Is For",
      "Division where the remainder is the answer, not an error.",
      "Long Division on this site deliberately has no remainders, because \"how many 3s fit into 2\" is its own idea and belongs in its own lesson. This game is that lesson made playable: divide under a clock and the leftover is what you are racing to name. A student who has only ever seen clean division freezes the first time one does not come out even.",
      "It follows the Long Division lesson. That lesson is live now.") },

  { dir: "games/fraction-match", active: "g",
    title: "Fraction Match | NexStudents",
    desc: "Match fractions that look different and are worth the same.",
    crumb: '<a href="/games/">Games</a> &rsaquo; Fraction Match',
    h1: "Fraction Match.",
    lead: "Not built yet. Here is what it will be.",
    body: soonPage("What This Game Is For",
      "Seeing that 2/4, 3/6 and 1/2 are the same number wearing different clothes.",
      "Equivalence is the single idea the rest of fractions rests on. Adding, subtracting and comparing all quietly assume a student can see that two different-looking fractions are the same size. Matching them by sight, again and again, builds that faster than a rule about multiplying top and bottom ever does.",
      "After the maths shelf covers fractions.") },

  { dir: "games/comma-catcher", active: "g",
    title: "Comma Catcher | NexStudents",
    desc: "Find the missing comma before the sentence changes meaning.",
    crumb: '<a href="/games/">Games</a> &rsaquo; Comma Catcher',
    h1: "Comma Catcher.",
    lead: "Not built yet. Here is what it will be.",
    body: soonPage("What This Game Is For",
      "Comma rules taught by consequence rather than by list.",
      "Nobody remembers a list of eight comma rules. What sticks is watching a sentence change meaning when the comma moves. So the game shows a sentence that says the wrong thing, and the job is to fix it with one mark — the rule is learned from what went wrong, which is how the good grammar books did it.",
      "After the parts of speech run, since it assumes clauses.") },

  { dir: "games/sort-the-mixture", active: "g",
    title: "Sort the Mixture | NexStudents",
    desc: "Separate a mixture the way you actually would on a bench.",
    crumb: '<a href="/games/">Games</a> &rsaquo; Sort the Mixture',
    h1: "Sort the Mixture.",
    lead: "Not built yet. Here is what it will be.",
    body: soonPage("What This Game Is For",
      "Choosing the right way to separate things, and seeing why the wrong one fails.",
      "Filtering, evaporating, using a magnet, letting something settle: which one works depends on what is actually different about the two substances. Picking wrong and watching nothing separate teaches the property that matters far better than a labelled diagram does.",
      "Waiting on the science shelf, which has nothing on it yet.") },

  { dir: "comics/more-strips", active: "c",
    title: "More Strips | NexStudents",
    desc: "What is coming after Donut Boy.",
    crumb: '<a href="/comics/">Comics</a> &rsaquo; More Strips',
    h1: "More Strips.",
    lead: "Donut Boy has eight episodes. Here is what comes next.",
    body: soonPage("What Is Being Drawn",
      "A second series, and more Donut Boy.",
      "Comics are on this site for a plain reason: they are a reason to come back, and a student who returns reads more. Donut Boy runs to eight episodes with Kolten as the hero, and it keeps going. A second series has not been drawn yet.",
      "New episodes go up as they are finished. Nothing to download, all read on the site.") },

  { dir: "resources/books-and-readers", active: "r",
    title: "Books and Readers | NexStudents",
    desc: "The books we actually read, and the older readers we teach from.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Books and Readers',
    h1: "Books and Readers.",
    lead: "What we actually read here, including the older books that teach better than most of what is sold new. Every one of these is free.",
    body: resourceList("books-and-readers",
      "The first books are being written up.") },

  { dir: "resources/tools-and-supplies", active: "r",
    title: "Tools and Supplies | NexStudents",
    desc: "The paper, pencils and gear we actually use.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Tools and Supplies',
    h1: "Tools and Supplies.",
    lead: "The unglamorous half of homeschooling: what is actually in use here, including what we pay for.",
    body: resourceList("tools-and-supplies",
      "The first tools are being written up.") },

  { dir: "resources/science-experiments", active: "r",
    title: "Science Experiments | NexStudents",
    desc: "Experiments you can run at home with what is in the kitchen.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Science Experiments',
    h1: "Science Experiments.",
    lead: "Experiments that run on what is already in the kitchen, with a record sheet for each.",
    body: soonPage("Being Written Up",
      "Run it, watch it, write down what happened.",
      "Science on a screen is not science. Each of these will be an experiment you can actually run at home, with a video walkthrough and a record sheet to write the observation on, because writing down what you saw is the part that turns a trick into a lesson.",
      "Several are already run here and not yet written up: static electricity, surface tension, centre of mass.") },

  { dir: "resources/games-elsewhere", active: "r",
    title: "Games Elsewhere | NexStudents",
    desc: "Learning games on other sites that we think are worth a child's time, and what each one costs.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Games Elsewhere',
    h1: "Games Elsewhere.",
    lead: "Good games that live on other sites. None of them is ours, and each one says plainly what is free.",
    body: resourceList("games-elsewhere",
      "The games are being written up.") },

  { dir: "resources/placement-tests", active: "r",
    title: "Free Placement Tests | NexStudents",
    desc: "Free placement tests for maths and reading, and how to read the results honestly.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Placement Tests',
    h1: "Placement Tests.",
    lead: "Find out where your student actually is before you buy a year of the wrong thing. All of these are free, and none of them is ours.",
    body: resourceList("placement-tests",
      "The placement tests are being written up.") },

  { dir: "resources/reading-lists", active: "r",
    title: "Reading Lists | NexStudents",
    desc: "Reading lists by grade, with a reason attached to every book.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Reading Lists',
    h1: "Reading Lists.",
    lead: "By grade, and honest about level rather than flattering about it.",
    body: soonPage("Being Written Up",
      "Lists by year, with the real reading level stated.",
      "A list that flatters a student's level is worse than no list, because it ends with a book abandoned at chapter two. These will say the actual level, and offer something at it as well as something to reach for.",
      "Being written up now.") },

  /* The two nav icons. Neither the accounts backend (ROADMAP 6) nor the cart
     (ROADMAP 7) exists, so these say where things stand instead of being
     buttons that ignore you. */
  { dir: "account", active: "p",
    title: "Your Account | NexStudents",
    desc: "Sign in with your email and password, or create a NexStudents account.",
    /* 🔑 "Login." not "Your Account." - Paul, 2026-09-12: "the your account title
       at the top just needs to say Login. if you click create an account the big
       text will say Sign Up." setMode() swaps it with the card underneath, so the
       big heading and the card can never disagree about which form is on screen.
       This static value is what ships in the HTML, so it must match mode "in". */
    crumb: "Account", h1: "Login.",
    lead: "",
    body: `<div class="band"><div class="wrap" style="max-width:560px">

  <!-- 🔑 EMAIL AND PASSWORD, 2026-09-10. Paul: "there is an email but no
       password to login. i dont like it." The email-link sign-in is gone. The
       card follows Lizzie Peirce's login (lizziepeirce.com/account/login): a
       plain welcome line, underlined fields, ONE dark button, and Forgot
       Password? beside Create Account underneath.
       FOUR MODES, ONE CARD: in (sign in) · up (create account, with first and
       last name) · forgot (send a reset link) · reset (arrived from that link,
       choose a new password). Only the fields and words change.
       ⚠️ The links under the button are BUTTONS: they switch the card, they do
       not navigate, and the build refuses empty-fragment links. -->
  <div class="card auth-card" id="signedOut">
    <h2 id="siHead">Welcome to NexStudents</h2>
    <p class="dim hidden" id="siLede" style="margin:0 0 6px"></p>
    <!-- ✅ THE RESULT BOX. Paul, 2026-09-11, on his phone: "it also doesnt give
         me a notification that the account was created on the page. it needs
         some kind of verification that it was successful." The old answer was
         one small grey line under the button, easy to miss. This sits at the
         TOP of the card, boxed, with a bold first line. -->
    <div class="auth-note hidden" id="siNote" role="status"></div>

    <form id="siForm" autocomplete="on" novalidate>
      <div class="auth-row hidden" id="siNames">
        <input class="auth-in" type="text" id="siFirst" autocomplete="given-name" placeholder="First Name" aria-label="First name">
        <input class="auth-in" type="text" id="siLast" autocomplete="family-name" placeholder="Last Name" aria-label="Last name">
      </div>
      <input class="auth-in" type="email" id="siEmail" autocomplete="email" placeholder="Email" aria-label="Email">
      <!-- 👁️ The eye: Paul, 2026-09-11, "it needs a show hidden password icon".
           Same markup as adPw() in nav.js, whose one click handler flips it. -->
      <span class="pw-wrap is-auth" id="siPassW"><input class="auth-in" type="password" id="siPass" autocomplete="current-password" placeholder="Password" aria-label="Password"><button class="pw-eye" type="button" aria-label="Show password" aria-pressed="false"><svg class="eye-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button></span>
      <span class="pw-wrap is-auth hidden" id="siPass2W"><input class="auth-in" type="password" id="siPass2" autocomplete="new-password" placeholder="Confirm password" aria-label="Confirm password"><button class="pw-eye" type="button" aria-label="Show password" aria-pressed="false"><svg class="eye-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button></span>
      <!-- ☑️ REMEMBER ME. Paul, 2026-09-12: "we should also have the option to
           remember password", then "link a checkmark box".
           ⚠️ IT DOES NOT STORE A PASSWORD, and must never say that it does. The
           browser's own password manager fills the field; this box decides how
           long the SIGN-IN lasts - kept on this device, or dropped when the tab
           closes. On a shared family machine that is the setting that matters.
           A real <input type=checkbox> inside its <label>, so the words are the
           hit target and a keyboard reaches it. -->
      <label class="auth-rem" id="siRemW">
        <input type="checkbox" id="siRem" checked>
        <span>Keep Me Signed In</span>
      </label>
      <button class="btn authgo" type="submit" id="siBtn">Sign In</button>
    </form>

    <!-- 🔑 SIGN IN WITH GOOGLE OR FACEBOOK. Paul, 2026-09-11: "i would like the
         option to maybe also login with google", and 2026-09-12 he picked B&H
         Photo as the reference: small bold "or use", then a centred row of
         SQUARES carrying only the provider logo.
         ⚠️ The logos are the providers' own and are never recoloured or
         restyled - that is a condition of using their sign-in at all, and it is
         why these two squares ignore the site accent.
         ⚠️ Icon-only, so the accessible name lives in aria-label. Without it
         this row is two unlabelled buttons to a screen reader. -->
    <div class="auth-or" id="siOr" aria-hidden="true">or use</div>
    <div class="auth-prov" id="siProv">
      <button class="prov-btn" type="button" data-prov="google" aria-label="Sign in with Google">
        <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/>
          <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"/>
          <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z"/>
          <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
        </svg>
      </button>
      <button class="prov-btn" type="button" data-prov="facebook" aria-label="Sign in with Facebook">
        <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path fill="#1877F2" d="M18 9a9 9 0 1 0-10.41 8.89v-6.29H5.31V9h2.28V7.02c0-2.25 1.34-3.5 3.4-3.5.98 0 2.01.18 2.01.18v2.21h-1.13c-1.12 0-1.47.7-1.47 1.41V9h2.5l-.4 2.6h-2.1v6.29A9 9 0 0 0 18 9z"/>
          <path fill="#fff" d="M12.5 11.6l.4-2.6h-2.5V7.32c0-.71.35-1.41 1.47-1.41h1.13V3.7s-1.03-.18-2.01-.18c-2.06 0-3.4 1.25-3.4 3.5V9H5.31v2.6h2.28v6.29a9.08 9.08 0 0 0 2.81 0V11.6h2.1z"/>
        </svg>
      </button>
    </div>

    <p class="dim" id="siMsg" style="font-size:.9rem;margin:14px 0 0"></p>
    <p class="authlinks" id="siLinks"></p>

    <p class="dim" id="siGuest" style="font-size:.85rem;margin:18px 0 0">
      Bought something as a guest? Create an account with the same email you used at
      checkout and it will be waiting here.</p>
  </div>

  <!-- ⚠️ NO "DOWNLOADS ON THIS DEVICE" BOX. Paul, 2026-09-10: "we are just going
       to do order history page instead like the lizzie one." Orders live in the
       signed-in Orders row; a guest reaches an order from its receipt email. -->

  <!-- 👤 SIGNED IN. Paul: "after you login it should show your name and
       profile. we should also be able to change your password and stuff."
       Shaped like Lizzie Peirce's account panel: "Hi, Paul" with a small Sign
       out, then ROWS - a title and one line under it - that open in place.
       Orders and Profile only: Stripe holds the cards and a download needs no
       address, so her Payment Methods and Address rows have nothing to hold.
       ⚠️ Native <details>: opens with a keyboard and with JavaScript off. -->
  <!-- 🚨 NO SIGNED-IN CARD HERE. Paul, 2026-09-10: "there is still this card
       in the middle and it doesnt need to be here since we have its own panel
       in the account in the top right." Signed in, this page sends you to
       /?panel=account and the side panel (nav.js) opens there. This page is
       sign in, create account, forgot and reset only. -->

</div></div>
<script src="/assets/supabase-config.js"></script>
<script src="/assets/ns-account.js${assetV("ns-account.js")}"></script>
<script>
(function(){
  var $ = function(id){ return document.getElementById(id); };
  /* ⚠️ The confirm and reset links land back here with the session in the URL
     fragment. ns-account.js captures it and strips it from the address bar
     before this runs, so by now isSignedIn() is already true. */
  /* 📜 Signed in, there is nothing to show here: Orders and Profile live in
     the account panel (nav.js). A sign-in, a confirm link or a new password
     all end up at /?panel=account, which opens it.
     The reset link is the one exception: it lands with a real session and
     must go to "choose a new password" first, or the reset never happens. */
  /* ↩️ ?next=/cart/ (2026-10-14): the cart sends a signed-out buyer of a lesson
     plan here, and they must land back in the cart, not the account panel. It
     is kept in sessionStorage because a Google sign-in leaves this page and
     comes back without the query. Same-site paths only ("/x", never "//x"). */
  /* ⚠️ NO REGEX AND NO BACKSLASH HERE: this script sits inside a template
     literal, which eats them (recurring mistake 19). 92 is the backslash. */
  var safeNext = function(p){
    return typeof p === "string" && p.charAt(0) === "/" && p.length > 1 &&
           p.charAt(1) !== "/" && p.charCodeAt(1) !== 92 ? p : "";
  };
  try {
    var nx = safeNext(new URLSearchParams(location.search).get("next"));
    if (nx) sessionStorage.setItem("ns:next", nx);
  } catch (e) {}
  function paint(){
    if(!window.NSAccount || !NSAccount.isSignedIn()) return;
    if (NSAccount.isRecovery && NSAccount.isRecovery()) { setMode("reset"); return; }
    var go = "";
    try { go = safeNext(sessionStorage.getItem("ns:next")); sessionStorage.removeItem("ns:next"); } catch (e) {}
    location.replace(go || "/?panel=account");
  }
  /* 🔑 Hands the browser to the provider. There is no .then() to write: this
     call LEAVES the page, and the session comes back in the fragment on
     /account/, where ns-account.js picks it up before anything here runs.
     ⚠️ EVERY square is disabled, not just the one tapped. The redirect is not
     instant on a phone, and two providers started at once is two half-finished
     sign-ins. The message line says which one is happening, since the buttons
     carry no text to change. */
  /* 🚨 BACK FROM THE PROVIDER LEAVES THE PAGE FROZEN MID-HANDOFF (2026-09-12).
     Paul: "if i hit the back button it grays out the google and the facebook and
     still says Taking you to Facebook..." The browser's back/forward cache
     restores this page EXACTLY as it was abandoned - both squares disabled, the
     message still promising a trip that is over - and no script re-runs, so
     nothing undoes it. The page is then permanently dead to a second attempt.
     ⚠️ Fires on a normal load too, which is why the message is only cleared when
     it is OUR handoff line. A provider error written by takeAuthError() must
     survive this, and a blanket clear would eat it. */
  addEventListener("pageshow", function(){
    [].forEach.call($("siProv").querySelectorAll(".prov-btn"), function(x){ x.disabled = false; });
    if ($("siMsg").textContent.indexOf("Taking you to ") === 0) $("siMsg").textContent = "";
  });

  $("siProv").addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest(".prov-btn") : null;
    if (!b || b.disabled) return;
    var p = b.getAttribute("data-prov");
    [].forEach.call($("siProv").querySelectorAll(".prov-btn"), function(x){ x.disabled = true; });
    $("siMsg").textContent = "Taking you to " + (p === "facebook" ? "Facebook" : "Google") + "…";
    NSAccount.signInWith(p, "/account/");
  });

  /* The box reflects what is stored, and saves the moment it is clicked - not
     on submit. Someone who ticks it, then signs in with Google instead, still
     gets the choice they made. */
  $("siRem").checked = NSAccount.remembering();
  $("siRem").onchange = function(){ NSAccount.setRemember($("siRem").checked); };

  /* 🔊 THE STARTUP SOUND, ON THE TAP THAT SIGNS IN.
     Paul asked for it "when the login screen appears", then agreed to hang it
     on the tap instead: "could we wire it for after a tap for login". That is
     not a compromise, it is the only version that works. A phone refuses audio
     that no gesture asked for, so a sound fired when a screen appears is
     silently dropped - the same rule that had NexVoice reading in the device
     voice from sentence two.
     ⚠️ It must start INSIDE this handler, before any await or fetch, or the
     gesture is spent and the play() is refused.
     ⚠️ Failure is ignored on purpose. A missing or blocked sound must never
     stop somebody signing in. */
  /* ⚠️ THE STARTUP SOUND IS NOT HERE ANY MORE. It lived on this form and
     missed Google sign-in completely, which leaves the page and returns
     through a redirect. It now fires where both paths meet - the "Who's
     learning?" screen in nav.js. Do not add a second copy here: two sign-in
     routes converging on one screen is the reason it works at all. */
  $("siForm").onsubmit = function(e){
    e.preventDefault();
    /* \u26a0\ufe0f By id, never querySelector("button"): the first button in the form
       is now the password eye, which then got disabled and relabelled. */
    var btn = $("siBtn");
    btn.disabled = true; $("siMsg").textContent = "Sending\u2026";
    var em = $("siEmail").value.trim(), pw = $("siPass").value, pw2 = $("siPass2").value;
    var msg = $("siMsg");
    function stop(t){ msg.textContent = t; btn.disabled = false; }
    /* Checked here first, so a mistyped password never costs a round trip. */
    if (mode !== "reset" && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)) return stop("Type your email address.");
    if ((mode === "in" || mode === "up" || mode === "reset") && !pw) return stop("Type your password.");
    if ((mode === "up" || mode === "reset") && pw.length < 8) return stop("Pick a password with at least 8 characters.");
    if ((mode === "up" || mode === "reset") && pw !== pw2) return stop("The two passwords do not match.");
    if (mode === "up" && !$("siFirst").value.trim()) return stop("Type your first name.");
    msg.textContent = { in: "Signing in", up: "Creating your account", forgot: "Sending the reset link",
                        reset: "Saving your new password" }[mode] + "...";

    /* ⚠️ DO NOT CALL nsWhoPicker() HERE. It looks like the right place and is
       the opposite: paint() ends in location.replace("/?panel=account"), so
       this page is already leaving. nsWhoPicker() spends the show-once flag the
       moment it is called and only THEN loads the profiles, so calling it here
       consumes the flag on a page that is about to be destroyed and the picker
       never appears anywhere. Tried 2026-09-15, reverted the same hour.
       The destination page runs it at load, which is the correct place. */
    var job = mode === "in"     ? NSAccount.logIn(em, pw).then(function(){
                                    msg.textContent = "";
                                    paint();
                                  })
            : mode === "up"     ? NSAccount.signUp(em, pw, $("siFirst").value, $("siLast").value).then(function(res){
                                    if (res === "in") { msg.textContent = ""; paint(); return; }
                                    setMode("in");
                                    $("siEmail").value = em;
                                    /* 🚨 "exists": the email already had an account, and
                                       Supabase kept the OLD password (or none, for an
                                       email-link-era account like Paul's). Say so, and
                                       point at Forgot Password, which sets one. */
                                    if (res === "exists") {
                                      note("That email already has an account.",
                                        "Sign in below. If you never set a password, or forgot it, press Forgot Password? to set one.");
                                      return;
                                    }
                                    /* The confirm email comes from NexStudents <accounts@nexstudents.org>. */
                                    note("Your account is created.",
                                      "We sent a link to " + em + ". Press it to confirm your email, then sign in here.", true);
                                  })
            : mode === "forgot" ? NSAccount.forgot(em).then(function(){
                                    /* Like the Lizzie Peirce reference: the button itself
                                       changes colour and reads Reset Link Sent, and Back to
                                       Sign In stays underneath. Paul: "the buttons feels odd". */
                                    msg.textContent = "";
                                    btn.textContent = "Reset Link Sent";
                                    btn.classList.add("is-sent");
                                  })
            :                     NSAccount.newPassword(pw).then(function(){
                                    msg.textContent = ""; setMode("in"); paint();
                                  });
    job.catch(function(err){
      var t = (err && err.message) || "That did not work. Try again in a moment.";
      stop(t);
      /* Not confirmed yet: offer the resend right there, like the reference. */
      if (mode === "in" && /confirm your email/i.test(t)) {
        msg.innerHTML = msg.textContent + ' <button type="button" class="acct-out" id="siResend">Resend Verification Email</button>';
        $("siResend").onclick = function(){
          msg.textContent = "Sending...";
          NSAccount.resendConfirm(em).then(function(){
            msg.innerHTML = "<b>Sent.</b> Check your email for the confirm link, then sign in here.";
          }).catch(function(e2){ msg.textContent = e2.message; });
        };
      }
    });
  };

  /* The boxed result at the top of the card. Built with textContent: the
     email in it is whatever was typed, so it never goes through innerHTML.
     resend adds Resend Verification Email, for a first email that never came. */
  function note(title, text, resend){
    var n = $("siNote"); n.textContent = "";
    var b = document.createElement("b"); b.textContent = title; n.appendChild(b);
    var p = document.createElement("p"); p.textContent = text; n.appendChild(p);
    if (resend) {
      var r = document.createElement("button");
      r.type = "button"; r.className = "acct-out"; r.textContent = "Resend Verification Email";
      r.onclick = function(){
        r.disabled = true; r.textContent = "Sending...";
        NSAccount.resendConfirm($("siEmail").value).then(function(){ r.textContent = "Sent. Check your email."; })
          .catch(function(e){ r.disabled = false; r.textContent = "Resend Verification Email"; $("siMsg").textContent = e.message; });
      };
      n.appendChild(r);
    }
    n.classList.remove("hidden");
    n.scrollIntoView({ block: "nearest" });
  }

  /* ── THE FOUR MODES OF THE CARD ── one form, the fields and words change.
     Wording follows the Lizzie Peirce reference, except that Paul asked for
     "Create An Account" on 2026-09-12 - the link, the card heading and the
     button all say it, so the control he clicks and the form he lands on cannot
     use two different names for the same thing.
     "Create Password", "Re-type Password", "Already have an account? Sign in". */
  var mode = "in";
  var MODES = {
    in:     { h1: "Login.", head: "Welcome to NexStudents", btn: "Sign In", names: false, pass: true,  pass2: false,
              ph: "Password", links: [["Forgot Password?", "forgot"], ["Create An Account", "up"]] },
    up:     { h1: "Sign Up.", head: "Create An Account", btn: "Create An Account", names: true, pass: true, pass2: true,
              ph: "Create Password", links: [["Already have an account? Sign In", "in"]] },
    forgot: { h1: "Reset Password.", head: "Reset Your Password", btn: "Send Reset Link", names: false, pass: false, pass2: false,
              lede: "Type your email and we will send you a link to choose a new password.",
              links: [["Back to Sign In", "in"]] },
    reset: { h1: "New Password.", head: "Choose a New Password", btn: "Save New Password", names: false, pass: true, pass2: true,
              ph: "New Password", email: false, links: [] }
  };
  function setMode(m){
    mode = m;
    var c = MODES[m];
    /* The BIG page heading tracks the mode too, not just the card. */
    var ph = document.querySelector(".phead h1");
    if (ph) ph.textContent = c.h1 || "Login.";
    $("siHead").textContent = c.head;
    $("siLede").textContent = c.lede || "";
    $("siLede").classList.toggle("hidden", !c.lede);
    $("siNames").classList.toggle("hidden", !c.names);
    $("siEmail").classList.toggle("hidden", c.email === false);
    /* The WRAPS hide, not the inputs, or the eye would stay on screen alone. */
    $("siPassW").classList.toggle("hidden", !c.pass);
    $("siPass2W").classList.toggle("hidden", !c.pass2);
    [].forEach.call(document.querySelectorAll("#siForm .pw-eye.is-on"), function(b){ b.click(); });
    $("siNote").classList.add("hidden");
    $("siPass").placeholder = c.ph || "Password";
    $("siPass").autocomplete = m === "in" ? "current-password" : "new-password";
    $("siPass2").placeholder = m === "reset" ? "Re-type New Password" : "Re-type Password";
    $("siBtn").textContent = c.btn;
    $("siBtn").disabled = false;
    $("siBtn").classList.remove("is-sent");
    $("siLinks").innerHTML = c.links.map(function(l){
      return '<button type="button" data-mode="' + l[1] + '">' + l[0] + '</button>';
    }).join("");
    [].forEach.call($("siLinks").querySelectorAll("button"), function(b){
      b.onclick = function(){ setMode(b.getAttribute("data-mode")); };
    });
    $("siMsg").textContent = "";
    $("siPass").value = ""; $("siPass2").value = "";
    /* The guest line only helps someone signing in or creating an account. */
    $("siGuest").classList.toggle("hidden", m !== "in" && m !== "up");
    /* 🔑 The provider row belongs on Sign In and Create Account only. On
       "forgot" there is nothing for it to do, and on "reset" the parent is
       ALREADY signed in by the link in their email - offering it there would
       sign them in again and drop the recovery session the new password needs. */
    var gOn = (m === "in" || m === "up");
    /* Keep Me Signed In belongs with a sign-in, not with a reset email. */
    $("siRemW").classList.toggle("hidden", !gOn);
    $("siOr").classList.toggle("hidden", !gOn);
    $("siProv").classList.toggle("hidden", !gOn);
    /* The squares carry no words, so the MODE rides in the accessible name:
       "Sign in with Google" on the sign-in card, "Sign up with Google" on the
       create card. Same trip either way - the provider decides new or returning,
       not us - but the label should not say "sign in" on a Create Account page. */
    [].forEach.call($("siProv").querySelectorAll(".prov-btn"), function(b){
      var p = b.getAttribute("data-prov");
      b.setAttribute("aria-label", (m === "up" ? "Sign up with " : "Sign in with ") +
                                   (p === "facebook" ? "Facebook" : "Google"));
      b.disabled = false;
    });
  }
  setMode("in");
  /* 🚨 AFTER setMode, NEVER BEFORE. setMode() blanks #siMsg as part of drawing a
     mode, so a message written above this line is wiped before it is ever seen.
     Cost one silent failure: the error was captured, the hash was cleared, the
     markers were dropped, and the card said nothing. */
  if (NSAccount.takeAuthError) {
    var authErr = NSAccount.takeAuthError();
    if (authErr) $("siMsg").textContent = authErr;
  }

  document.addEventListener("ns:auth", paint);
  paint();
})();
<\/script>` },


  { dir: "cart", active: "s",   /* the cart belongs to the Shop (2026-10-14); it said For Parents */
    title: "Cart | NexStudents",
    desc: "Your cart. Free sheets go through it too, so you have a record.",
    /* Compact header and NO lead: the table below says what this page is.
       See .phead.ptight in ns.css for why. */
    pclass: "ptight",
    crumb: '<a href="/">Home</a> &rsaquo; Your Cart', h1: "Your Cart",
    body: `<div class="band"><div class="wrap">

  <!-- 🛒 CONTINUE SHOPPING, 2026-10-14 (Paul: "yea we can build a continue
       shopping"). Empty, it is the one button on the page. With items, it is a
       quiet link under the table, so Check Out stays the main action. -->
  <div id="cartEmpty">
    <p class="dim">Your cart is empty. Everything on this site goes through the cart,
      including the free sheets, so you have a record of what you took.</p>
    <p class="ck-shopbtn"><a class="btn" href="/shop/">Continue Shopping</a></p>
  </div>

  <div id="cartFull" class="hidden">
    <div class="ck-grid">

      <div class="ck-table" id="ckTable">
        <div class="ck-head"><span>Product</span><span>Quantity</span><span>Total</span></div>
        <div id="cartItems"></div>
      </div>


      <!-- 🚨 GUEST OR SIGNED IN, NEVER A WALL. Forcing an account before
           checkout is where free downloads are lost. The email is what ties a
           guest to their purchase, and to an account if they make one later.
           It lives INSIDE the summary because our checkout finishes here -
           the reference hands off to a separate checkout page and we do not. -->
      <aside class="ck-sum">
        <!-- Small bits from the Lizzie Peirce checkout, 2026-09-10: Subtotal,
             Tax, a rule, Total; a Your Account line when signed in; and the
             secure checkout line under the button. Paul: "take small bits". -->
        <h2 class="ck-sum-h">Order Summary</h2>
        <div class="ck-sum-row"><span>Subtotal</span><span id="cartTotal">&mdash;</span></div>
        <div class="ck-sub"><span>Tax</span><span>$0.00</span></div>
        <hr>
        <div class="ck-sum-row ck-total"><span>Total</span><span id="cartGrand">&mdash;</span></div>
        <hr>
        <div class="ck-who hidden" id="coWho">
          <div class="ck-who-top"><b>Your Account</b>
            <button type="button" class="ck-out" id="coOut">Sign Out</button></div>
          <span class="ck-note" id="coWhoEmail" style="margin:4px 0 0"></span>
        </div>
        <form id="coForm">
          <label class="ck-note" for="coEmail" id="coLabel" style="margin:0">
            Where should we send it?</label>
          <input class="ck-mail" type="email" id="coEmail" required autocomplete="email"
                 placeholder="you@example.com" aria-label="Your email">
          <button class="btn" type="submit">
            <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none"
                 stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                 stroke-linejoin="round"><rect x="4" y="9" width="12" height="8" rx="1.6"/>
            <path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg><span>Check Out</span></button>
        </form>
        <p class="ck-note" id="coMsg"></p>
        <!-- Paul, 2026-09-07: the old line explained the mechanism ("Sign in
             first and this is filled in for you") instead of just offering the
             door. A link does not need its own instructions. -->
        <p class="ck-note ck-center" id="coSignIn">Already have an account?
          <a href="/account/">Sign in here</a></p>
        <p class="ck-secure"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"
          fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
          stroke-linejoin="round"><path d="M10 2.5 16 5v4.6c0 3.7-2.6 6.6-6 7.9-3.4-1.3-6-4.2-6-7.9V5z"/>
          <path d="m7.2 10 2 2 3.6-3.8"/></svg>Secure SSL Checkout</p>
      </aside>

    </div>
    <p class="ck-cont"><a href="/shop/"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 3.5 5.5 8l4.5 4.5"/></svg>Continue Shopping</a></p>
  </div>

  <!-- 🛒 THE PAYMENT WINDOW (ROADMAP 37). Paul, 2026-09-10: the embedded form
       "looks way off and to the left and seems cut off and I have to scroll.
       maybe we will add a different window for it." Squeezed into the product
       column it had ~620px and no height of its own. A centred overlay gives
       it the width Stripe designs for and a scroll of its own.
       ⚠️ Only the X closes it. A backdrop click could throw away a half-typed
       card, which is the one moment a buyer must not lose their place. -->
  <div class="ck-modal hidden" id="ckPay" role="dialog" aria-modal="true" aria-label="Payment">
    <div class="ck-modal-box">
      <button type="button" class="ck-x" id="ckBack" aria-label="Close payment">&times;</button>
      <div id="ckStripe"></div>
    </div>
  </div>

</div></div>
<script src="/assets/supabase-config.js"></script>
<script src="/assets/stripe-config.js"></script>
<script src="/assets/ns-account.js${assetV("ns-account.js")}"></script>
<!-- Stripe.js is only ever loaded on THIS page, the one that takes a card.
     Its own docs require it from js.stripe.com, never self-hosted. -->
<script async src="https://js.stripe.com/v3/"></script>
<script>
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var WORKER = "https://nexstudents-media.nexedgetech.workers.dev";
  /* 🚨 A REAL PRICE, NEVER THE WORD "Free". Paul, 2026-09-07: "subtotal should
     not say free but $0 having an actual price." A cart is a receipt, and $0.00
     in the money column reads as a figure that was calculated. "Free" reads as
     a label that skipped the calculation, which is the wrong impression when
     the next thing the reader does is hand over an email address.
     ⚠️ The FREE badge on shelf cards is a different thing and stays. */
  var money = function(c){ return "$" + ((c || 0)/100).toFixed(2); };

  function paint(){
    var items = NSAccount.cart();
    $("cartEmpty").classList.toggle("hidden", items.length > 0);
    $("cartFull").classList.toggle("hidden", items.length === 0);
    if(!items.length) return;

    /* 🚨 PRICES COME FROM THE DATABASE, NOT FROM THE CART. The cart holds slugs
       only. If it held prices, editing localStorage would be a discount code. */
    NSAccount.priceList(items).then(function(rows){
      if(!rows.length){
        /* Offline, or every slug has been withdrawn. Never an empty table that
           reads as "your cart lost everything". */
        $("cartItems").innerHTML = "<p class='dim' style='padding:20px 0'>" +
          "Could not load your cart just now. It is still saved &mdash; " +
          "try again in a moment.</p>";
        $("cartTotal").textContent = "&mdash;";
        return;
      }
      var total = 0;
      $("cartItems").innerHTML = rows.map(function(r){
        total += r.price_cents;
        var img = NSAccount.cartThumb(r.slug);
        return "<div class='ck-row'>" +
          "<div class='ck-prod'>" +
          (img ? "<img class='ck-thumb' src='" + img + "' alt='' width='74' height='74' loading='lazy'>"
               : "<span class='ck-thumb ck-nothumb' aria-hidden='true'></span>") +
          "<span class='ck-meta'><b>" + r.title + "</b>" +
          "<span class='dim'>" + money(r.price_cents) + "</span></span></div>" +
          /* 🚨 A BOX, NOT AN INPUT. A download is bought once; a stepper here
             would be a way to pay twice for the same PDF. */
          "<div class='ck-qty'><span class='ck-qbox'>1</span>" +
          "<button class='ck-rm' type='button' data-rm='" + r.slug + "'>Remove</button></div>" +
          "<div class='ck-line'>" + money(r.price_cents) + "</div></div>";
      }).join("");
      $("cartTotal").textContent = money(total);
      $("cartGrand").textContent = money(total);
      $("cartItems").querySelectorAll("[data-rm]").forEach(function(b){
        b.onclick = function(){ NSAccount.cartRemove(b.getAttribute("data-rm")); paint(); };
      });
    });
  }

  /* If they are already signed in, do not make them type the address again. */
  function prefill(){
    if(!NSAccount.isSignedIn()) return;
    NSAccount.getUser().then(function(u){
      if(!(u && u.email)) return;
      /* Signed in: a Your Account line like the reference, not an email box.
         The input stays in the form, filled and hidden, so submit is unchanged. */
      $("coEmail").value = u.email;
      $("coWhoEmail").textContent = u.email;
      $("coWho").classList.remove("hidden");
      ["coLabel", "coEmail", "coSignIn"].forEach(function(id){ $(id).classList.add("hidden"); });
    });
    $("coOut").onclick = function(){ NSAccount.signOut(); location.reload(); };
  }

  /* 🛒 ONE CHECKOUT BUTTON, TWO ROUTES (ROADMAP 37, 2026-09-10).
     All free  -> freeOnly(), the checkout_free() path exactly as before.
     Any paid  -> free items recorded first, then Stripe's embedded form opens
                  in the product column for the paid ones.
     🚨 PRICES DECIDE THE ROUTE, AND THEY COME FROM POSTGRES (priceList), never
     from the page. The Worker re-reads them again before charging anything. */
  $("coForm").onsubmit = function(e){
    e.preventDefault();
    var btn = e.target.querySelector("button");
    var email = $("coEmail").value;
    btn.disabled = true; $("coMsg").textContent = "Checking out\\u2026";
    NSAccount.priceList(NSAccount.cart()).then(function(rows){
      /* 🔑 LESSONS AND EXTRAS NEED AN ACCOUNT (BEHAVIOR, 2026-10-14). Stop here,
         before anything is recorded, and send them to sign in or create one,
         straight back to this cart. The Worker refuses it too; this is only so
         the buyer hears it before a card form opens. */
      if (!NSAccount.isSignedIn() && rows.some(function(r){ return r.needs_account; })) {
        $("coMsg").innerHTML = "Lessons unlock on your account, so please " +
          "<a href='/account/?next=/cart/'>sign in or create an account</a> to buy them. " +
          "Worksheets can still be bought without one.";
        btn.disabled = false;
        return;
      }
      var paid = rows.filter(function(r){ return r.price_cents > 0; })
                     .map(function(r){ return r.slug; });
      if (!paid.length) return freeOnly(btn);
      var free = rows.filter(function(r){ return !(r.price_cents > 0); })
                     .map(function(r){ return r.slug; });
      return (free.length ? NSAccount.checkoutFree(email, free) : Promise.resolve())
        .then(function(){ return pay(paid, email, btn); });
    }).catch(function(err){
      /* ⚠️ A network failure throws a TypeError whose message is the browser's
         own "Failed to fetch". Paul saw it on 2026-09-10 and it tells a
         customer nothing. Our own errors (a refused item, a closed shop) keep
         their message, because those were written for a person. */
      var net = err && err.name === "TypeError";
      $("coMsg").textContent = net
        ? "Checkout could not connect. Please check your connection and try again."
        : ((err && err.message) || "That did not go through.");
      btn.disabled = false;
    });
  };

  var checkout = null;
  function pay(paid, email, btn){
    /* Stripe.js loads async, so a very fast click can beat it. Say so plainly;
       the button comes back for a second try. */
    if (!window.Stripe || !(window.NS_STRIPE && NS_STRIPE.publishableKey)) {
      throw new Error("Card checkout is still loading. Please try again in a moment.");
    }
    /* Signed in, the token rides along: a grade purchase is charged to THAT
       account (the Worker reads the email from the token, never the form). */
    return NSAccount.freshToken().then(function(tok){
      var h = { "Content-Type": "application/json" };
      if (tok) h["Authorization"] = "Bearer " + tok;
      return fetch(WORKER + "/checkout", {
        method: "POST", headers: h,
        body: JSON.stringify({ slugs: paid, email: email })
      });
    }).then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.clientSecret) throw new Error((d && d.error) || "Checkout is unavailable right now.");
      return Stripe(NS_STRIPE.publishableKey).initEmbeddedCheckout({ clientSecret: d.clientSecret });
    }).then(function(c){
      checkout = c;
      $("ckPay").classList.remove("hidden");
      /* The page behind the window must not scroll with it. */
      document.documentElement.style.overflow = "hidden";
      /* mount() takes the ELEMENT, never a selector string. */
      c.mount($("ckStripe"));
      $("coMsg").textContent = "";
      btn.disabled = false;
    });
  }
  /* 🚨 A WAY BACK THAT WORKS. Stripe refuses a second initEmbeddedCheckout while
     one is mounted, so leaving must destroy() it, or Check Out does nothing the
     second time and the buyer is stuck. */
  function closePay(){
    if (checkout) { checkout.destroy(); checkout = null; }
    $("ckPay").classList.add("hidden");
    document.documentElement.style.overflow = "";
    paint();
  }
  $("ckBack").onclick = closePay;
  /* Escape closes it too, the way every dialog on the web does. */
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && checkout) closePay();
  });

  /* The all-free route. */
  function freeOnly(btn){
    btn.disabled = true; $("coMsg").textContent = "Checking out\u2026";
    var email = $("coEmail").value;

    NSAccount.checkoutFree(email).then(function(rows){
      rows = rows || [];
      /* 📧 THE FREE RECEIPT, and it must survive the redirect below.
         keepalive lets the request finish after the page leaves; text/plain
         keeps it a simple request with no preflight to be cut short. The
         Worker reads the body as JSON either way, and sends only what
         claim_free_receipt() (migrations 009, 010) confirms for these ids.
         ⚠️ Free-only carts. A mixed cart's receipt comes from the Stripe
         webhook, and two emails for one order would read as a mistake. */
      try {
        fetch(WORKER + "/free-receipt", {
          method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ email: email,
                                 ids: rows.map(function(r){ return r && r.id; }) })
        }).catch(function(){});
      } catch (e) {}
      /* 🚨 THE CONFIRMATION IS ITS OWN PAGE NOW. Paul, 2026-09-10, after a
         free Lewis and Clark checkout: "I didn't get a thank you page." It had
         been drawn INSIDE the cart, and checkoutFree() empties the cart, which
         fires ns:cart, which repaints the cart as empty - so the confirmation
         vanished the moment it appeared. /order/ is the same page the receipt
         email opens, so there is one confirmation, not two to keep in step.
         ⚠️ The sheet is still reachable on screen, never only in the email. */
      var toks = rows.map(function(r){ return r && r.access_token; }).filter(Boolean);
      location.href = "/order/?new=1&t=" + toks.map(encodeURIComponent).join(",");
    }).catch(function(err){
      /* ⚠️ A paid item can no longer reach this path - onsubmit routes it to
         pay() - but if one ever does, the database refuses it and this says so
         plainly rather than failing silently. */
      $("coMsg").textContent = err.message || "That did not go through.";
      btn.disabled = false;
    });
  };

  document.addEventListener("ns:cart", paint);
  paint(); prefill();
})();
<\/script>` },


  { dir: "blog", active: "r",
    title: "Blog | NexStudents",
    desc: "Notes on teaching this material, from someone doing it.",
    crumb: '<a href="/resources/">Resources</a> &rsaquo; Blog',
    h1: "Blog.",
    lead: "Notes from actually teaching this, not advice from someone who never has.",
    body: soonPage("Nothing Posted Yet",
      "Written while teaching, not after.",
      "The first pieces are already obvious: why the workbooks stopped explaining things and what to do about it, what a 1990s teacher's edition had on every page that a modern one does not, and what actually moved the needle on reading. Written from a house where this is happening, not from a content calendar.",
      "First post coming.") },
];
for (const p of SOON_PAGES) pages.push(p);

/* 🚨 THE GUARD THAT KEEPS THE PROMISE HONEST.
   Every subject box on a grade page states a count and a destination. This
   walks the generated pages and fails the build if a box links somewhere that
   was never generated. Without it, the exact bug Paul found on 2026-08-29 —
   English on the 7th grade shelf opening a page full of Rome — comes back the
   next time a subject or a grade is added. */
(function checkSubjectShelves(){
  const built = new Set(pages.map(p => "/" + p.dir + "/"));
  const missing = [];
  for (const g of liveGrades()) {
    for (const s of SUBJECTS) {
      if (!s.live) continue;
      const sub = keyOf(s);
      if (lessonsIn(g, sub).length) {
        const href = "/grade-" + gslug(g) + "/" + s.slug + "/lessons/";
        if (!built.has(href)) missing.push(href);
      }
      if (sheetsIn(g, sub).length) {
        const href = "/grade-" + gslug(g) + "/" + s.slug + "/worksheets/";
        if (!built.has(href)) missing.push(href);
      }
    }
  }
  if (missing.length) {
    console.error("FAIL: a grade page links at pages that were never built:\n  " + missing.join("\n  "));
    process.exit(1);
  }
})();

/* nav.js mirrors the live-grade list for the dropdown. If the registries move
   and that mirror is not updated, the nav would quietly point at a dead grade.
   Fail the build instead. */
(function checkLiveGrades(){
  const derived = liveGrades().join(",");
  if (derived !== LIVE_GRADES.join(",")) {
    console.error("FAIL: LIVE_GRADES in tools/nav.js says [" + LIVE_GRADES.join(",") +
      "] but the registries derive [" + derived + "]. Update nav.js.");
    process.exit(1);
  }
})();

const written = [];
for (const p of pages) {
  const dir = path.join(ROOT, p.dir);
  fs.mkdirSync(dir, { recursive: true });
  const html = shell(p);
  if (html.includes("undefined")) { console.error("FAIL: undefined in " + p.dir); process.exit(1); }
  if (/href="#"/.test(html)) { console.error("FAIL: dead link in " + p.dir); process.exit(1); }
  /* 🚨 A PAGE SCRIPT MUST BRING ITS OWN <script> TAG. shell() drops `script`
     in raw, so bare JavaScript renders as TEXT and never runs. That is how the
     thank-you page shipped dead for a day. */
  if (p.script && !/^\s*<script[\s>]/.test(p.script)) {
    console.error("FAIL: script for " + p.dir + " is not wrapped in <script>"); process.exit(1);
  }
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  written.push(p.dir);
}
/* The home page is hand-written except for its grade picker, which is spliced
   from liveGrades() so it matches /grades/. Paul, 2026-08-26: he could not
   navigate from home because the picker still showed 7 as the only live year. */
const homeFile = path.join(ROOT, "index.html");
const home = fs.readFileSync(homeFile, "utf8");
const OPEN = '<div class="grades rv d1">', CLOSE = "</div>";
/* 🚨 THE MARKER MUST APPEAR EXACTLY ONCE, and this guard exists because on
   2026-09-21 it appeared twice: once in a COMMENT documenting the splice, and
   once in the real markup. indexOf takes the first, so the splice rewrote the
   comment, left the picker alone, and still printed homePickerUpdated: true.
   Every grade tile on the home page went on saying Live while the build
   reported it had changed them.
   This is the same trap CLAUDE.md already records for lesson-footer.js. A
   silent wrong-place splice is worse than a failed build, so: count, then cut. */
const hits = home.split(OPEN).length - 1;
if (hits > 1) {
  console.error("FAIL: the home grade picker marker appears " + hits + " times in index.html. " +
    "It must appear ONCE, in the markup only - never in a comment or a string above it, " +
    "because the splice takes the first match and would rewrite that instead.");
  process.exit(1);
}
const a = home.indexOf(OPEN);
if (a < 0) { console.error("FAIL: home grade picker not found"); process.exit(1); }
const b = home.indexOf(CLOSE, a + OPEN.length);
if (b < 0) { console.error("FAIL: home grade picker not closed"); process.exit(1); }
const picker = OPEN + "\n    " + gradeCells(liveGrades()) + "\n  ";
let newHome = home.slice(0, a) + picker + home.slice(b);

/* ⚠️ THE HOME SUBJECT-TILE SPLICE WAS DELETED HERE, 2026-09-06, WITH ITS MARKUP.
   It generated `<div class="subs">` — four tiles, 01 English / 02 History /
   03 Math / 04 Science — from SUBJECTS. Paul removed the section: "since we have
   the worksheets we dont need that section", the worksheets shelf now carrying a
   Subject selector that does the same job with real cards.
   🚨 IT HAD TO GO IN THE SAME CHANGE. The splice began with a hard
   `FAIL: home subject tiles not found` + process.exit(1), so leaving it behind
   would have failed EVERY build the moment the markup went. Guard and markup are
   one unit; that is what makes the guard worth having.
   SUBJECTS is still imported and still used — the mega menu, the footer and the
   /subjects/ page all read it. Do not remove that import. */

/* The home page kept its OWN copy of the nav, hand-written, so it still had
   Worksheets in the tab bar and no Home, About or Contact. Paul, 2026-08-26:
   "so the homepage still is set up for the old layout not the new one."
   Spliced from nav.js now, like the grade picker and the subject tiles. */
/* 🚨 THE NAV BLOCK NO LONGER ENDS AT </nav>, AND THAT BROKE THIS SPLICE.
   navMarkup() gained the cart drawer on 2026-09-07, which it emits AFTER the
   closing nav tag. The end marker was still "</nav>", so every build replaced
   the nav and left the previous build's drawer sitting after it: the home page
   reached THREE #cdrawer and three #cscrim elements, one per build, growing
   without limit. Duplicate ids are invalid, and getElementById silently wires
   only the first, so nothing looked wrong on screen.

   Same species as the footer splice below: a partial replacement that appends
   instead of overwriting. The end boundary must cover everything navMarkup
   emits, not just the part it used to emit.

   ⚠️ The sweep loop is deliberate rather than a single match - it swallows
   EVERY stacked drawer, so a page that already accumulated several repairs
   itself on the next build instead of shedding one per run. */
const N_OPEN = '<div class="scrim" id="scrim"></div>';
const na = newHome.indexOf(N_OPEN);
if (na < 0) { console.error("FAIL: home nav not found"); process.exit(1); }
const navEnd = newHome.indexOf("</nav>", na);
if (navEnd < 0) { console.error("FAIL: home nav not closed"); process.exit(1); }
let nb = navEnd + "</nav>".length;
for (;;) {
  /* ⚠️ EVERY overlay navMarkup emits after </nav> must be listed here. The
     account panel (2026-09-10) was not, and the home page reached FIVE
     #adrawer in five builds - the exact bug this loop was written for. */
  const m = newHome.slice(nb).match(/^\s*<div class="(?:cscrim|ascrim)"[\s\S]*?<\/aside>/);
  if (!m) break;
  nb += m[0].length;
}
newHome = newHome.slice(0, na) + navMarkup("h") + newHome.slice(nb);

/* The guard that makes the fix above stick. One nav, one drawer, one scrim -
   counted on the real output rather than trusted. */
for (const [id, want] of [["cdrawer", 1], ["cscrim", 1], ["adrawer", 1], ["ascrim", 1], ["cartn", 1], ["nav", 1]]) {
  const n = (newHome.match(new RegExp('id="' + id + '"', "g")) || []).length;
  if (n !== want) {
    console.error("FAIL: home page has " + n + ' element(s) with id="' + id +
      '", expected ' + want + ".");
    console.error("      The nav splice is appending instead of replacing.");
    process.exit(1);
  }
}

/* ⚠️ THE OLD PARTIAL FOOTER SPLICE WAS DELETED HERE, 2026-09-02. It rewrote
   only the Resources and Subjects columns of the home footer and left the rest
   hand-written - which is why the legal pages never appeared there. The WHOLE
   footer is replaced further down from footerMarkup(); patching two of its
   columns from a second place would just be a new way to drift. It also still
   sent Science to /subjects/, which stopped being true when science went live
   on 2026-08-30. */
newHome = newHome
  .split('<li><a href="mailto:contact@nexedgestudios.com">Contact</a></li>')
  .join('<li><a href="/contact/">Contact</a></li>\n      <li><a href="/about/">About</a></li>');

/* Day and night on the hand-written home page. It needs two things the shell
   gets for free: the boot script in <head>, so a reader who chose light never
   sees the dark page flash first, and the toggle behaviour, since the home
   carries its own nav script rather than the shared one. */
/* 🚨 The home page's cache-buster was hand-written and had gone stale, so
   browsers kept serving the OLD ns.css. That is how day/night shipped working
   on every generated page and dead on the home page: the attribute flipped,
   the stylesheet that knew what to do with it was months out of date. The
   generator owns this now. */
newHome = newHome.replace(/(\/assets\/ns\.css\?v=)[a-f0-9]+/g, "$1" + CSS_V);

{
  const cssLink = newHome.match(/<link rel="stylesheet" href="\/assets\/ns\.css[^>]*>/);
  if (!cssLink) { console.error("FAIL: home has no ns.css link to anchor the mode boot"); process.exit(1); }
  /* 🚨 REPLACE THE BOOT EVERY BUILD, never "add it if missing". 2026-09-11:
     modeBoot() learned the profile accent (ns:accent), every generated page got
     it, and the home page kept the OLD boot forever because one was already
     there - so the accent vanished on the home page until the panel opened.
     The same stale-hand-kept-block trap as the cache-buster above. A function
     replacement, because modeBoot() contains "$" and a string replacement
     would read it as a pattern. */
  const BOOT_RE = /<script>\(function\(\)\{try\{var [^<]*?localStorage\.getItem\("ns:mode"\)[^<]*?<\/script>/g;
  const boots = newHome.match(BOOT_RE) || [];
  if (boots.length > 1) { console.error("FAIL: home carries " + boots.length + " mode boots"); process.exit(1); }
  if (boots.length) newHome = newHome.replace(BOOT_RE, () => modeBoot());
  else newHome = newHome.replace(cssLink[0], () => cssLink[0] + "\n" + modeBoot());
  if (!newHome.includes('localStorage.getItem("ns:accent")')) {
    console.error("FAIL: the home page's mode boot does not carry the profile accent"); process.exit(1);
  }
  /* The favicon too. The home page is hand-written, so every <head> addition
     has to be spliced in here as well as put in the shell - the mode boot was
     missed the same way once already. */
  if (!newHome.includes("apple-touch-icon")) {
    newHome = newHome.replace(cssLink[0], faviconTags() + "\n" + cssLink[0]);
  }

  /* 🚨 The announcement used to be dismissed with a bare .remove(), so it came
     straight back on the next page load - and clicking the logo IS a page load.
     Paul, 2026-08-27: "when you press the logo it shows 7th grade is live now
     ... that should take you home." The choice is remembered now. */
  newHome = newHome.replace(
    /<button aria-label="Dismiss"[^>]*>&times;<\/button>/,
    '<button aria-label="Dismiss" data-ann-close>&times;</button>'
  );
  /* THE RAIL. Sentinel-delimited and REPLACED, never appended - the nav script
     taught us that an append-if-missing splice leaves the broken copy in place
     and looks like the fix did not work. */
  const R_OPEN = "<!-- ns:rail -->", R_END = "<!-- /ns:rail -->";
  const railBlock = R_OPEN + "\n    " + railCards() + "\n  " + R_END;
  if (newHome.includes(R_OPEN)) {
    newHome = newHome.replace(new RegExp(R_OPEN + "[\\s\\S]*?" + R_END), railBlock);
  } else {
    newHome = newHome.replace(/(<div class="rail rv d1" id="rail">)[\s\S]*?(\n  <\/div>)/,
      "$1\n  " + railBlock + "$2");
  }

  /* 🚨 THE GAMES RAIL WAS HAND-WRITTEN AND HAD GONE STALE, like everything
     else on this page that was. It advertised six games, listed "Place the
     state" — a name that has not existed since the game was renamed Show Me
     The States — and did not mention EITHER of the two games that are actually
     playable. Every card linked at /games/ rather than at a game.

     Generated from the GAMES registry now, playable ones first, so the home
     page cannot promise something the site does not have. That is the fifth
     hand-kept block on this page found stale. */
  const G_OPEN = "<!-- ns:games -->", G_END = "<!-- /ns:games -->";
  /* Playable first, so the two real games are what a visitor meets. Every card
     links at its own game, never at the shelf. */
  /* 🚨 THE ART PATH IS DERIVED FROM THE GAME'S OWN SLUG, NOT HAND-LISTED.
     Paul, 2026-09-06, on the two playable games: "maybe you can get a thumbnail
     of them". They are made by `node tools/make-game-thumb.js . <slug>`, which
     screenshots the real page — so a game's card art cannot drift from the game.
     Derived because every hand-kept block on this page has gone stale at least
     once (grade picker, subject tiles, nav, cache-buster, the games list itself).
     Drop the file in assets/games/<slug>.jpg and it appears; no second edit.
     ⚠️ `soon` games are skipped even if a file exists. A picture of a game that
     cannot be played is a promise the site does not keep
     -> the same rule as a lesson slot never being a link. */
  const gameArt = (g) => {
    if (g.soon) return null;
    const slug = g.href.replace(/\/+$/, "").split("/").pop();
    const rel = "/assets/games/" + slug + ".jpg";
    return fs.existsSync(path.join(ROOT, rel.slice(1))) ? rel : null;
  };
  const gameCards = [...GAMES].sort((a, b) => (a.soon ? 1 : 0) - (b.soon ? 1 : 0))
    .map(g => {
      const art = gameArt(g);
      return '<a class="game" href="' + g.href + '">' +
        '<div class="gart">' + (art
          ? '<img src="' + art + '" alt="" loading="lazy" decoding="async">'
          : "<u>" + (g.soon ? "Soon" : "Play") + "</u>") + "</div>" +
        '<div class="gbody"><em>' + g.subject + "</em><h4>" + g.title + "</h4>" +
        "<p>" + (g.blurb || "") + "</p></div></a>";
    })
    .join("\n    ");
  if (newHome.includes(G_OPEN)) {
    newHome = newHome.replace(new RegExp(G_OPEN + "[\\s\\S]*?" + G_END),
      G_OPEN + "\n    " + gameCards + "\n    " + G_END);
  } else {
    console.error("FAIL: the home page lost its <!-- ns:games --> markers.");
    process.exit(1);
  }

  const F_OPEN = "<!-- ns:filters -->", F_END = "<!-- /ns:filters -->";
  const filterBlock = F_OPEN + "\n    " + railFilters() + "\n  " + F_END;
  if (newHome.includes(F_OPEN)) {
    newHome = newHome.replace(new RegExp(F_OPEN + "[\\s\\S]*?" + F_END), filterBlock);
  } else {
    newHome = newHome.replace(/(<div class="filters rv" id="filters">)[\s\S]*?(\n  <\/div>)/,
      "$1\n  " + filterBlock + "$2");
  }

  /* GUARD: the rail must hold only real, linked items. A card with no href is
     how the fictional shelf survived for months. */
  const cards = (newHome.match(/class="res"/g) || []).length;
  const linked = (newHome.match(/<a class="res" href="\//g) || []).length;
  if (!cards || cards !== linked) {
    console.error("FAIL: home rail has " + cards + " cards but " + linked + " links");
    process.exit(1);
  }

  if (!newHome.includes("ns:ann")) {
    newHome = newHome.replace(/<\/body>/,
      "<scr" + "ipt>(function(){var a=document.getElementById('ann');if(!a)return;" +
      "try{if(localStorage.getItem('ns:ann')==='off'){a.remove();return;}}catch(e){}" +
      "var b=a.querySelector('[data-ann-close]');if(b)b.addEventListener('click',function(){" +
      "try{localStorage.setItem('ns:ann','off');}catch(e){}a.remove();});})();</scr" + "ipt>\n</body>");
  }
  if (!newHome.includes("ns:ann")) {
    console.error("FAIL: the announcement dismissal script did not land");
    process.exit(1);
  }

  /* 🚨 The home page needs the WHOLE nav script, not a slice of it.
     It used to get only the day/night part lifted out, which is why the home
     page had the menu markup but none of its behaviour: the drawer chevrons
     did nothing and the mega panel never opened, while every generated page
     worked. Found 2026-08-26 by clicking Grades on the live home page and
     getting `nsOpenSub is not defined`.

     Appending it whole is safe: the home's own script assigns burger/scrim
     handlers with `onclick =`, so this simply replaces them with the same
     behaviour rather than double-binding. */
  /* 🚨 REPLACE, never "append if missing".
     The first version only appended when nsOpenSub was absent. Once a copy
     of the script was in index.html, every later build saw it as present and
     left it alone - so a STALE, broken copy sat there through several fixes
     while the generated pages were fine. The home page is hand-maintained, so
     anything injected into it has to be delimited and rewritten every time. */
  const S_OPEN = "<!-- ns:nav-script -->", S_END = "<!-- /ns:nav-script -->";
  const oldA = newHome.indexOf(S_OPEN);
  if (oldA >= 0) {
    const oldB = newHome.indexOf(S_END, oldA);
    if (oldB < 0) { console.error("FAIL: home nav script block not closed"); process.exit(1); }
    newHome = newHome.slice(0, oldA) + newHome.slice(oldB + S_END.length);
  }
  /* Sweep out any copy injected before the sentinels existed. Matched by the
     line the nav script always opens with, wrapped or not. */
  const stale = /<script>\s*(?:\(function\(\)\{)?\s*var burger=document[\s\S]*?<\/script>/g;
  newHome = newHome.replace(stale, "");

  /* 🚨 And the FIRST attempt, which spliced only the day/night part INTO the
     home page's own script. That copy survived every later sweep because it
     does not begin with `var burger`, so the page carried TWO toggle handlers.
     One click fired both - dark to light and straight back to dark - which
     looked exactly like a dead button. Paul, 2026-08-27: "night mode and light
     mode isnt working i press the button and its not changing."
     Removing it here means a rebuild always leaves exactly one. */
  newHome = newHome.replace(/\n?\/\* Day and night\. Default is dark[\s\S]*?(?=<\/script>)/, "\n");

  /* the removal above leaves the block's trailing newline behind, so every
     build used to add one blank line here (2026-10-12: hundreds had piled up) */
  newHome = newHome.replace(/\s*<\/body>/, "\n</body>");
  newHome = newHome.replace(/<\/body>/,
    S_OPEN + "\n" + navScript() + "\n" + S_END + "\n</body>");

  for (const must of ["nsPaintMode", "nsOpenSub", "megapanel", S_OPEN]) {
    if (!newHome.includes(must)) {
      console.error("FAIL: the home page is missing " + must);
      process.exit(1);
    }
  }
  if ((newHome.match(/nsOpenSub/g) || []).length > 4) {
    console.error("FAIL: the home page has more than one copy of the nav script");
    process.exit(1);
  }
}

/* "Resources" now means the recommendations page, so the shelf CTA that still
   pointed at the worksheet shelf had to stop calling itself that. */
newHome = newHome.split('<a class="btn rv d2" href="/worksheets/">Browse all resources</a>')
  .join('<a class="btn rv d2" href="/worksheets/">Browse all worksheets</a>');

/* The verification tag on the home page itself. Google checks the URL the
   property was created with, so the home page is the one that must carry it. */
{
  const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">';
  const GSC = '<!-- DO NOT REMOVE: Google Search Console verification. Google re-checks\n' +
              '     periodically and the property silently drops if this disappears. -->\n' +
              '<meta name="google-site-verification" content="bsZnURtv4LFARU3XuxGED8inYJB45arSOPHbTJSqgIQ">';
  if (!newHome.includes("google-site-verification")) {
    newHome = newHome.replace(VIEWPORT, VIEWPORT + "\n" + GSC);
  }
  if (!newHome.includes("google-site-verification")) {
    console.error("FAIL: could not place the Search Console tag on the home page");
    process.exit(1);
  }
}

/* 🚨 THE HOME FOOTER WAS THE LAST HAND-KEPT COPY, and it had gone stale the way
   every hand-kept copy on this page eventually does: it listed Contact and
   About but none of the three legal pages, so Terms, Privacy and Refund were
   reachable only from the drawer. Paul went looking in the footer, which is
   where a person looks for a policy, and found nothing. It is generated from
   footerMarkup() now, the same one every built page uses, so the two cannot
   disagree again.

   ⚠️ FAILS THE BUILD if the home has no footer to replace, rather than
   appending a second one. An append-if-missing splice leaves the broken copy
   in place and shows two footers - the exact mistake the nav splice above
   already made once. */
const F_OPEN = "<footer>", F_CLOSE = "</footer>";
const fa = newHome.indexOf(F_OPEN);
const fb = newHome.indexOf(F_CLOSE, fa + F_OPEN.length);
if (fa < 0 || fb < 0) { console.error("FAIL: home footer not found"); process.exit(1); }
if (newHome.indexOf(F_OPEN, fa + F_OPEN.length) >= 0) {
  console.error("FAIL: home has more than one footer"); process.exit(1);
}
newHome = newHome.slice(0, fa) + footerMarkup() + newHome.slice(fb + F_CLOSE.length);

/* Everything else on the hand-written home that still said ELA. */
newHome = newHome
  .split('data-f="ela">ELA<').join('data-f="ela">English<')
  .split("<em>ELA</em>").join("<em>English</em>")
  .split('<li><a href="/worksheets/">ELA</a></li>').join('<li><a href="/english/">English</a></li>')
  .split("across ELA, History, Science and Math").join("across English, History, Math and Science");
if (newHome !== home) fs.writeFileSync(homeFile, newHome, "utf8");

/* ELA became English on 2026-08-26. Anything already pointing at /ela/ - a
   bookmark, a search result, a printed worksheet footer - is redirected rather
   than 404'd. GitHub Pages has no redirect rules, so these are real pages. */
const REDIRECTS = [
  ["grades", "/#grades"],
  ["ela", "/english/"],
  ["ela/lessons", "/english/lessons/"],
  ["ela/worksheets", "/english/worksheets/"],
  ["worksheets/ela/weekly-spelling-test", "/worksheets/english/weekly-spelling-test/"],
  ["worksheets/ela/spelling-flashcards", "/worksheets/english/spelling-flashcards/"],
];
/* GitHub Pages serves /404.html for any path it does not have. Without one it
   shows its own generic page, which has no nav, so a bad link is a dead end.
   Built from the same shell, so it carries the drawer like everything else.
   noindex on purpose: a 404 must never be in the index. */
{
  const page = {
    dir: "", active: null,
    title: "Page not found | NexStudents",
    desc: "That page does not exist.",
    crumb: "Not found", h1: "That page is not here.",
    /* No share card and no breadcrumb on a 404: both describe a real page. */
    bare: true,
    lead: "The link may be old, or something moved. Everything on the site is reachable from the menu, or start with a grade.",
    body: empty('Try <a href="/#grades">picking a grade</a>, or <a href="/">go back to the home page</a>.'),
  };
  let h = shell(page)
    .replace('<link rel="canonical" href="' + SITE + '//">',
             '<meta name="robots" content="noindex">');
  if (h.includes("canonical")) { console.error("FAIL: 404 kept a canonical"); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, "404.html"), h, "utf8");
}

/* ── THE READING PLACEMENT EXAM ────────────────────────────────────────────
   🚨 THIS WAS THE LAST PAGE ON THE OLD CREAM STYLESHEET, and it was linked
   from 162 pages - the drawer, the For Parents sheet and, since 2026-09-02,
   the footer of every page on the site. So the most prominent outbound link
   we have went to the one page that looked like a different website. Paul,
   2026-09-02: "can you rebuild and replace the placement test exam".
   It is built from the same shell as everything else now: same nav, same
   drawer, same footer, same day/night switch, `ns.css` only.

   ⚠️ THE URL DOES NOT CHANGE. It stays /placement-exam.html rather than
   becoming /placement-exam/, because 162 pages point at it and a rename buys
   nothing. That is why this writes a ROOT FILE and fixes its own canonical,
   the same way the 404 above does.

   🚨 THE EXAM'S CSS, MARKUP AND JS LIVE IN tools/exam/ AND ARE READ FROM
   DISK, NOT PASTED INTO THIS FILE. exam.js contains SIXTEEN BACKTICKS - it
   builds its rows with template literals - and pasting it into a template
   literal here would close the string and kill the build on the next word.
   That trap has already cost this project two builds (progressScript, and
   build-worksheets.js on 2026-09-02). Reading the file sidesteps it entirely.

   ⚠️ THE EXAM LOGIC IS UNTOUCHED. The encoded item bank, the 3/3/3/3 answer
   spread, the scoring, the skill breakdown and the localStorage key are byte
   for byte what they were. Only the shell and the colour mapping changed -
   this is a re-skin, not a rewrite of a working assessment. */
{
  const dir = path.join(__dirname, "exam");
  const css = fs.readFileSync(path.join(dir, "exam.css"), "utf8");
  const screens = fs.readFileSync(path.join(dir, "screens.html"), "utf8");
  const js = fs.readFileSync(path.join(dir, "exam.js"), "utf8");

  /* Guards. Each one is a thing that would ship silently broken. */
  if (!/\.exam /.test(css)) {
    console.error("FAIL: exam.css is not scoped under .exam"); process.exit(1);
  }
  if (/var\(--(bg-2|bg-3|muted|accent|accent-2|max|gutter|good|warn|bad)\)/.test(css + js)) {
    console.error("FAIL: exam still references an old site.css token"); process.exit(1);
  }
  for (const id of ["s-intro", "s-test", "s-done", "qtext", "opts", "progbar", "skills", "misses"]) {
    if (!screens.includes('id="' + id + '"')) {
      console.error("FAIL: exam screens lost #" + id); process.exit(1);
    }
  }
  if (!/nexstudents\.placement\.readingB/.test(js)) {
    console.error("FAIL: exam lost its storage key"); process.exit(1);
  }

  const page = {
    dir: "", canon: "/placement-exam.html", active: "p", pclass: "examhead",
    title: "Reading Comprehension: A Short Exam | NexStudents",
    desc: "A free short reading comprehension exam, written at a grade 6 reading level. Marked instantly, with a breakdown by skill.",
    crumb: '<a href="/for-parents/">For Parents</a> &rsaquo; Reading Exam',
    h1: "Reading Comprehension: A Short Exam",
    lead: "One passage, 12 questions, about 20 minutes. Written at a grade 6 reading level, and marked the moment you finish.",
    head: "\n<style>\n" + css + "</style>",
    body: '<div class="wrap examwrap"><div class="exam">\n' + screens + "</div></div>",
    script: "\n<script>\n" + js + "</scr" + "ipt>",
  };
  let h = shell(page).replace('<link rel="canonical" href="' + SITE + '//">',
                              '<link rel="canonical" href="' + SITE + '/placement-exam.html">');
  if (h.includes(SITE + "//")) { console.error("FAIL: exam canonical not fixed"); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, "placement-exam.html"), h, "utf8");
}

const redirects = [];
for (const [from, to] of REDIRECTS) {
  const dir = path.join(ROOT, from);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"),
`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to.split("#")[0]}">
<meta http-equiv="refresh" content="0;url=${to}">
<title>Moved to ${to}</title>
</head>
<body>
<p>This page is now at <a href="${to}">${to}</a>.</p>
<script>location.replace(${JSON.stringify(to)});</script>
</body>
</html>
`, "utf8");
  redirects.push(from + " -> " + to);
}

/* 📈 THE COURSE MAP THE ACCOUNT PANEL'S PROGRESS VIEW READS (2026-09-11).
   Paul: the parent sees "course progress and overall score and what unit they
   are on next". The panel script (nav.js) cannot require this file, so the
   same course outlines the shelves page through - COURSE_SHELVES, every unit,
   every slot, built or not - are written here as /assets/courses.json.
   Built slots carry the LESSON ID the progress table stores; unbuilt ones
   carry null, so "next" can say a lesson is still being built. Lessons that
   sit on no course (grade 3/4 skills) go in "other", so a finished one is
   never invisible to the parent.
   ⚠️ Derived, never hand-kept: it is rewritten on every build. */
{
  const lessonIdFor = (slug) => {
    const L = slug ? LESSONS.find((x) => x.href.indexOf("/" + slug + "/") !== -1) : null;
    return L ? L.id : null;
  };
  const ord = (g) => g === "K" ? "Kindergarten" : g + (g == 1 ? "st" : g == 2 ? "nd" : g == 3 ? "rd" : "th") + " Grade";
  const courses = COURSE_SHELVES.map((c) => ({
    name: c.course || (ord(String(c.grade)) + " " + c.subject),
    grade: String(c.grade), subject: c.subject,
    units: c.units().map((u) => ({ n: u.n, name: u.name,
      items: u.items.map((it) => ({ label: it.label, title: it.title, id: lessonIdFor(it.slug) })) }))
  }));
  const inCourse = new Set();
  courses.forEach((c) => c.units.forEach((u) => u.items.forEach((i) => { if (i.id) inCourse.add(i.id); })));
  const other = LESSONS.filter((L) => !inCourse.has(L.id))
    .map((L) => ({ id: L.id, title: L.title || L.id, grade: String(L.grade), subject: L.subject }));
  fs.writeFileSync(path.join(ROOT, "assets", "courses.json"), JSON.stringify({ courses, other }), "utf8");
  written.push("assets/courses.json (" + courses.length + " courses, " + inCourse.size + " built lessons, " + other.length + " other)");
}

console.log(JSON.stringify({ written, redirects, navEntries: NAV.length,
  liveGrades: liveGrades(), homePickerUpdated: newHome !== home }, null, 1));
