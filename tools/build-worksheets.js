#!/usr/bin/env node
/*
 * build-worksheets.js — render every printable worksheet from worksheets.js.
 *
 * One shell for all of them, same reason the inner pages have one: a fix
 * applied here reaches every sheet, and a sheet cannot quietly drift from its
 * siblings. Adding a worksheet means adding content to worksheets.js only.
 *
 *   node build-worksheets.js "<site root>"
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { SHEETS } = require("./worksheets.js");
/* The same nav the site pages use. A worksheet lives under Worksheets, so it
   passes "w" and that tab shows as current. */
const { navMarkup, navScript , modeBoot, faviconTags, socialTags, breadcrumbLd } = require("./nav.js");
const HW = require("./handwriting/build-handwriting.js");

const ROOT = process.argv[2];
if (!ROOT) { console.error("usage: node build-worksheets.js <site root>"); process.exit(1); }
if (!fs.existsSync(path.join(ROOT, "assets/ns.css"))) {
  console.error("FAIL: assets/ns.css missing - sheets would render unstyled");
  process.exit(1);
}

/* 🚨 THE FIRST LINE OF EVERY GENERATED SHEET: Name, then Date as __ / __ / ____.
   Paul, 2026-10-05: "name and date should be at the top of the page", from his
   own Weekly Spelling Test. One function so the three page shapes cannot drift.
   A function declaration, not a const, so it is callable from anywhere above. */
function namebar(extra) {
  return '<div class="namebar">\n    <span>Name <u></u></span>\n' +
    '    <span>Date <u class="d2"></u> / <u class="d2"></u> / <u class="d4"></u></span>' +
    (extra ? '\n    ' + extra : '') + '\n  </div>';
}

/* Cache buster, same scheme as build-pages.js.
   BOTH stylesheets go into the hash. It used to hash ns.css alone and stamp
   that same ?v= on the worksheet.css link too, so a change to worksheet.css
   shipped behind an unchanged version string and every returning visitor kept
   the old one out of cache. GitHub Pages caches hard, so that is invisible
   locally and wrong in production. */
const CSS_V = require("crypto")
  .createHash("sha1")
  .update(fs.readFileSync(path.join(ROOT, "assets/ns.css")))
  .update(fs.readFileSync(path.join(ROOT, "assets/worksheet.css")))
  .digest("hex").slice(0, 8);

/* 🚨 THE URL IS NOT THE LABEL. Every worksheet path used to be built with
   `subjSlug(s.subject)`, in nine places, so the DISPLAY NAME was also the
   FOLDER NAME. Renaming the subject label therefore moved
   /worksheets/maths/... to /worksheets/math/... and broke every link to it.
   Found the hard way on 2026-09-06 while renaming Math to Math.
   The slug is now looked up, so a label can be changed without moving a single
   file. ⚠️ Math stays mapped to "maths" until the directories are actually
   migrated with redirects -- the ELA to English recipe in build-pages.js. */
const SUBJ_SLUG = { English: "english", History: "history",
                    Math: "maths", Science: "science" };
const subjSlug = (name) => {
  const v = SUBJ_SLUG[name];
  if (!v) { console.error("FAIL: no URL slug for subject " + name); process.exit(1); }
  return v;
};

/* Print is the solid button and Download is the outlined one, in that order of
   weight: these are sheets whose whole purpose is to come out of a printer.
   Download is the second door, for saving the PDF once and printing it again
   later without coming back to the site. */
const ICON_PRINT ='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M6 3h8v3H6V3zm-3 5h14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2v-3H5v3H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm3 6h8v3H6v-3z"/></svg>';
const ICON_DL = '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M9 2h2v7h3l-4 5-4-5h3V2zM3 15h14v3H3v-3z"/></svg>';

const lines = (n) => '<span class="lines">' + '<i></i>'.repeat(n) + '</span>';

const isPaid = (s) => (s.price || "$0") !== "$0";
/* 🛡️ A paid sheet's pictures are guarded, and `protect: true` guards a free one too
   (Paul, 2026-10-18). Deterrent only, see .p-guard in worksheet.css. No backticks below:
   the script is written into a template literal. */
const guarded = (s) => isPaid(s) || !!s.protect;
function guardScript() {
  return `<script>(function(){
    var g = document.currentScript.previousElementSibling;
    while (g && !(g.classList && g.classList.contains("p-guard"))) g = g.previousElementSibling;
    if (!g) return;
    ["contextmenu", "dragstart", "selectstart"].forEach(function(t){
      g.addEventListener(t, function(e){ e.preventDefault(); });
    });
  })();</script>`;
}

/* The buy control. With a real Stripe Payment Link it is a button. Without
   one it says so plainly - never a placeholder URL, never a dead button. */
/* ─────────────────────────────────────────────────────────────────────────
   🚨 THE BACK LINK GOES TO THE GRADE SHELF, NOT THE SUBJECT-WIDE ONE.

   Paul, 2026-09-02, on opening the cursive sheet: "if I hit back from this
   worksheet the back button is English worksheets not what I wanted and I want
   it to go to 4th grade English worksheets. I don't know why you keep trying
   to combine all of the sheets together? this doesn't feel like a proper site."

   He is right, and it was the SAME bug the lesson template had on 2026-08-31,
   where every lesson said "History" because the back link was hardcoded. All
   six builders here carried an identical hardcoded /<subject>/worksheets/.

   The hierarchy the site is supposed to read as:
     4th Grade  ->  4th Grade English  ->  Worksheets  ->  this sheet
   so the way out of a sheet is the shelf you came in through.

   ⚠️ A sheet listed on SEVERAL grades (grades: [3, 7]) has no single shelf to
   return to, so it falls back to the subject page. That is the honest answer
   rather than picking one at random.
   ⚠️ FAILS THE BUILD if the target has no index.html - same discipline as
   build-lessons.js, because a back link to nowhere is worse than none. */
const gradeSlug = (g) => "grade-" + String(g).toLowerCase();
const gradeWord = (g) => (g === "K" || g === "k")
  ? "Kindergarten"
  : ({ 1: "1st", 2: "2nd", 3: "3rd" }[g] || g + "th") + " Grade";

/* EIGHT worksheet shapes each wrote their own <head>, so the canonical was
   pasted eight times and the share card would have been too. One helper. */
function sheetHead(s) {
  const url = "/worksheets/" + subjSlug(s.subject) + "/" + s.slug + "/";
  const back = backTarget(s);
  return [
    '<link rel="canonical" href="https://nexstudents.org' + url + '">',
    socialTags({ path: url, title: s.title + " | NexStudents", desc: s.blurb, type: "article",
                 image: s.thumb ? "https://nexstudents.org" + url + "thumb.jpg" : null }),
    breadcrumbLd([{ name: "Home", path: "/" }, { name: back.label, path: back.href }], s.title),
    /* 🔎 Google Images (ROADMAP 54): lets Google show the big picture, not a thumbnail. */
    '<meta name="robots" content="max-image-preview:large">',
  ].join("\n");
}

/* 🔎 PRODUCT DETAILS FOR GOOGLE (ROADMAP 54, 2026-10-19). Name, pictures and price,
   so a sheet can show in Google Images and Shopping with "Free" or "$2.00" on it.
   Only on the PRODUCT page, never print/. A paid sheet not on sale yet gets no
   price, because telling Google it is in stock would be a lie. */
function productLd(s) {
  const url = "https://nexstudents.org/worksheets/" + subjSlug(s.subject) + "/" + s.slug + "/";
  const images = [];
  if (s.thumb) images.push(url + "thumb.jpg");
  for (const f of previewFiles(s)) images.push(url + f);
  const ld = {
    "@context": "https://schema.org", "@type": "Product",
    name: s.title, description: s.blurb, url,
    brand: { "@type": "Brand", name: "NexStudents" },
    category: s.subject + " Worksheets",
  };
  if (images.length) ld.image = images;
  if (!isPaid(s) || s.buy) {
    ld.offers = {
      "@type": "Offer", url, priceCurrency: "USD",
      price: String(s.price || "$0").replace(/[^0-9.]/g, "") || "0",
      availability: "https://schema.org/InStock",
    };
  }
  /* "</" inside a script tag would end it early, so escape it. */
  return '<script type="application/ld+json">\n' +
    JSON.stringify(ld, null, 2).replace(/<\//g, "<\\/") + "\n</script>";
}

function backTarget(s) {
  const subjectSlug = subjSlug(s.subject);
  const grades = s.grades && s.grades.length ? s.grades : [s.grade];
  let href, label;
  if (grades.length === 1 && grades[0] != null) {
    href = "/" + gradeSlug(grades[0]) + "/" + subjectSlug + "/worksheets/";
    label = gradeWord(grades[0]) + " " + s.subject + " Worksheets";
  } else {
    href = "/" + subjectSlug + "/worksheets/";
    label = s.subject + " Worksheets";
  }
  const target = path.join(ROOT, href.replace(/^\/|\/$/g, ""), "index.html");
  if (!fs.existsSync(target)) {
    console.error("FAIL: " + s.slug + " back link points at " + href +
      " but " + target + " does not exist.");
    process.exit(1);
  }
  return { href, label };
}

function backLink(s) {
  const { href, label } = backTarget(s);
  return `<a class="back" href="${href}">&larr; ${label}</a>`;
}

const ICON_CART = '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none" ' +
  'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M2.5 3h1.8l1.7 9.2h8.3l1.7-6.7H5.3"/><circle cx="8" cy="16" r="1.2"/>' +
  '<circle cx="14.2" cy="16" r="1.2"/></svg>';

/* ── ADD TO CART, ON THE FREE SHEETS ───────────────────────────────────────
   Paul, 2026-09-06: "even if a free item is purchased it goes to the cart and
   they have to check it out either as guest or logged in." A free download
   stops being anonymous and becomes a known customer with an email.

   🚨 NOTHING ON THIS SITE COULD ADD TO THE CART BEFORE THIS. `cartAdd` existed
   in ns-account.js and was called by no page at all, so the cart shipped with
   no way for a reader to put anything in it.

   ⚠️ IT DOES NOT REPLACE PRINT OR DOWNLOAD. Those still work, unchanged, and
   removing them to force people through a checkout is not what was asked for.
   This is a third door, for someone who wants the sheet kept on their account.

   🚨 PAID ITEMS COME THROUGH HERE NOW TOO. Paul, 2026-09-09: "it should just
   have an add to the cart button where they purchase in the cart." That is
   what migration-004 always said - "even if a free item is purchased it goes
   to the cart" - and the paid path was the odd one out, not the rule.
   ⚠️ The old comment here said paid items get nothing because checkout_free()
   refuses a priced slug. Still true, and no longer the whole story: the CART
   decides which checkout to run, free or Stripe. See /cart/ in build-pages.js.

   `variant` is "ghost" for a free sheet, where Add to Cart sits beside Print
   and Download as a third door, and "" (the solid buy colour) for a paid one,
   where it is the ONLY door and must read as the primary action. */
function cartBtn(s, variant) {
  /* 🚨 A SHEET THAT COMES WITH A LESSON HAS NOTHING TO SELL ON ITS PRINT PAGE.
     Paul, 2026-09-17: "the download and print page for the lesson ... that one
     should not have a shopping cart icon ... that particular page should only be
     available for people who have access to the lessons or who have already paid
     to have that page available to them."
     A student who just finished the lesson and pressed Open Homework Page has
     already been given this sheet, so offering to sell it to him is wrong twice
     over: it asks for money he does not owe, and it makes a page that is his
     look like a shop.
     ⚠️ THIS HIDES THE BUTTON, IT DOES NOT ENFORCE ANYTHING. The page is still
     served to anyone who knows the address. Real gating needs the entitlement
     work Paul asked for next, and it is ROADMAP item 42.
     → the shelf card and the product page still carry Add to Cart, because that
       is where somebody who does NOT own the lesson meets the sheet. */
  /* ⚠️ ONLY ON THE PRINT PAGE. `variant` is undefined exactly when this is the
     bar above the sheet itself, which is the page the lesson button opens. The
     product page ("p-cart") and the shelf card still sell it, because that is
     where somebody who does NOT own the lesson meets the sheet - and two of
     these three are $2 on their own. */
  if (s.includedWith && variant === undefined) return "";
  /* 🚨 NO CART ON A PRINT PAGE AT ALL (Paul, 2026-10-18): "these dont need an
     add to cart if the user already purchased them they only need print or
     download because add to cart is the shopping build setup". The print page
     IS the sheet; whoever is on it already has it. Selling happens on the
     product page ("p-cart"), and nowhere else. */
  if (variant === undefined) return "";
  /* The thumbnail is a display hint only; the title and the price always come
     back from the products table. A sheet with no thumb passes nothing and the
     drawer draws a plain tile. */
  const thumb = s.thumb ? `/worksheets/${subjSlug(s.subject)}/${s.slug}/thumb.jpg` : "";
  /* ⚠️ THE CONFIRMATION CANNOT WORK THIS OUT ON ITS OWN. `products` holds slug,
     title and price and nothing about where a sheet lives, so the receipt after
     checkout would have nothing to link. The href rides along from here. */
  const href = `/worksheets/${subjSlug(s.subject)}/${s.slug}/`;
  const meta = `,{thumb:'${thumb}',href:'${href}'}`;
  const cls = variant === undefined ? "btn ghost" : ("btn " + variant).trim();
  /* 🎨 THE PRODUCT PAGE BUTTON IS WORDS ONLY. The Lizzie Peirce reference has no
     icon on it, and the phone rule below 470px hides `.lbl` to leave icons only,
     which would leave this one blank. So no icon and no `.lbl` wrapper. */
  const inner = variant === "p-cart" ? "Add To Cart" : `${ICON_CART}<span class="lbl">Add to Cart</span>`;
  return `<button class="${cls}" type="button" data-cart="${s.slug}"
      title="Save this sheet to your cart" aria-label="Add this sheet to your cart"
      onclick="window.NSAccount&&NSAccount.cartAdd('${s.slug}'${meta})">
      ${inner}
    </button>`;
}

/* 🚨 THE ON-PAGE CHECKOUT (buyBlock + checkoutScript) WAS DELETED 2026-09-10.
   A product page only ever says Add To Cart now; the card form lives on /cart/
   (build-pages.js). Its hard-won notes moved with it or into CLAUDE.md:
   wallets need the domain registered in LIVE mode too, embedded Apple Pay is
   Safari 17+ only, and no wallet shows on localhost or over http.
   ⚠️ The PayPal BUTTON went with it. The Worker's /paypal routes still exist
   and still answer 503 until PAYPAL_* is set; a PayPal choice in the cart is a
   later job, not a lost one. Git history has the old button code. */

/* ── THE PRODUCT BLOCK ─────────────────────────────────────────────────────
   ROADMAP 38. Paul picked the shape on 2026-09-09: lizziepeirce.com/free-stuff,
   any product. 🚨 MATCH IT, DO NOT REINTERPRET IT.
     left   one large image on a pale tile, nothing else
     right  title → price → description → caps headings → THEN the button
   The button sits at the BOTTOM, after all the reading, not beside the price.

   🚨 THE ONLY DOOR IS ADD TO CART (ROADMAP 37). Paul: "it should just have an
   add to the cart button where they purchase in the cart." A product page never
   takes a payment. buyBlock() and checkoutScript() used to mount Stripe here;
   if an inline form ever comes back, that is a regression.

   ⚠️ DO NOT COPY THEIR DOWNLOAD PROMISE. Theirs is "emailed to you, 24 hours".
   Ours appears on screen at checkout; email is only ever the receipt.
   🚨 KEEP IT SHORT ENOUGH THAT ADD TO CART IS ON THE FIRST SCREEN. Paul cut it
   twice on 2026-09-10. A longer list goes in `included`, three lines at most. */
function priceText(p) {
  /* "$2" -> "$2.00". The reference shows cents, and so does our cart. */
  const n = Number(String(p).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? "$" + n.toFixed(2) : p;
}
/* ── THE PRODUCT CAROUSEL ───────────────────────────────────────────────────
   Paul, 2026-09-10: "the first sheet the cover photo and the second the actual
   worksheet but we agreed not to show the answer key ... create a page for the
   third and say answer key hidden from preview."
     1  the cover (thumb.jpg)
     2  page 1, WATERMARKED and downscaled (preview-1.jpg, tools/make-preview.py)
     3  a tile saying the answer key is hidden.
   🔑 keyPreview: true (Paul, 2026-10-18, replacing the Sept 10 "tile, never a
      blurred image" rule for these): preview-1 IS the key page with every
      answer pixelated and blurred past reading, so the tile is skipped. Never
      a light blur: the digits must not come back. Answers that are plain
      numbers ("63") look like question labels; blur by label shape.
   A product with no previews keeps the single image, exactly as before.
   🆓 FREE SHEETS (2026-09-10): cover, then every preview-N.jpg found, PLAIN,
   and no hidden tile - an answer key is always free with its sheet, so there
   is nothing to hide. `tools/make-preview.py <pdf> <slug> <subj> --plain
   --pages 2` makes them. A free sheet with no cover starts on page 1.
   ⚠️ Scroll-snap does the work, so it still swipes with JavaScript off; the
   script only drives the arrows and the dots. */
/* 🔒 Every scope that covers a gated sheet, widest first. Owning ANY one opens
   it (worker /sheet, migration 024). The unit comes from the eyebrow's U<n>. */
function gatedScopes(s) {
  const subj = subjSlug(s.subject), g = String(s.grade);
  const unit = (String(s.eyebrow || "").match(/U(\d+)-L/) || [])[1];
  const out = ["grade:" + g, "grade:" + g + "." + subj];
  if (unit) out.push("unit:grade-" + g + "/" + subj + "/" + unit);
  if (s.includedWith) out.push("lesson:" + s.includedWith);
  out.push("sheet:" + s.slug);
  return out;
}
/* The public print/ page of a gated sheet: the real page's head (styles, title,
   the two account scripts) and a body that fetches the real page and writes it
   in. Signed out or not owned, it says so and points at the store page. */
function gatePage(s, full) {
  const head = (full.match(/<head>([\s\S]*?)<\/head>/) || [])[1];
  if (!head) { console.error("FAIL: no head to copy for gate " + s.slug); process.exit(1); }
  const scripts = (full.match(/<script src="\/assets\/(supabase-config|ns-account)\.js\?v=[a-z0-9]+"><\/script>/g) || []);
  if (scripts.length < 2) { console.error("FAIL: gate " + s.slug + " needs supabase-config and ns-account"); process.exit(1); }
  const store = `/worksheets/${subjSlug(s.subject)}/${s.slug}/`;
  const order = ["supabase-config", "ns-account"].map((n) => scripts.find((t) => t.includes("/" + n + ".js"))).join("\n");
  return `<!doctype html>
<html lang="en"><head>${head}</head>
<body>
<div class="wrap" id="gate" style="padding:48px 16px;max-width:560px;margin:0 auto">
  <h1 style="font-size:1.4rem">${s.title}</h1>
  <p id="gatemsg">Opening your sheet...</p>
</div>
${order}
<script>
(function(){
  var msg = document.getElementById("gatemsg");
  function say(t, link, label){
    msg.textContent = t + " ";
    if (link){ var a = document.createElement("a"); a.href = link; a.textContent = label; msg.appendChild(a); }
  }
  if (!window.NSAccount || !NSAccount.ownedSheet){ say("This sheet couldn't load. Try again in a moment."); return; }
  NSAccount.ownedSheet(${JSON.stringify(s.slug)}).then(function(r){
    if (r.html){ document.open(); document.write(r.html); document.close(); return; }
    if (r.why === "signin") say("Sign in to open this homework. It comes with its lesson.", "/account/", "Sign In");
    else say("This homework comes with its lesson, or you can get it on its own.", ${JSON.stringify(store)}, "See This Sheet");
  }).catch(function(){ say("This sheet couldn't load. Check your connection and try again."); });
})();
</script>
</body></html>`;
}
function previewFiles(s) {
  const dirAbs = path.join(ROOT, "worksheets", subjSlug(s.subject), s.slug);
  const files = [];
  for (let i = 1; i <= 6; i++) {
    if (fs.existsSync(path.join(dirAbs, `preview-${i}.jpg`))) files.push(`preview-${i}.jpg`);
    else break;
  }
  return files;
}
function carousel(s, dir, art) {
  const paid = isPaid(s);
  const slides = [];
  /* 🚨 800x1035, NOT 700x700. Every thumb.jpg on the shelf is a picture of an
     8.5x11 page and always has been - checked all 17 on 2026-09-21, not one is
     square. The declared size was square anyway, so the browser reserved a
     square box and the picture snapped to its real shape once it loaded. Wrong
     intrinsic size is layout shift, and it is invisible on a fast local disk.
     Declared sizes are a promise about the FILE; measure, do not assume. */
  if (s.thumb) slides.push(`<figure class="p-slide"><img src="${art}" alt="${s.title}, cover" width="800" height="1035"></figure>`);
  previewFiles(s).forEach((f, i) => slides.push(
    `<figure class="p-slide"><img src="${dir}${f}" alt="${s.title}, page ${i + 1}${paid ? " preview" : ""}" width="900" height="1165"${slides.length ? ' loading="lazy"' : ""}></figure>`));
  /* homework too, free or not: its previews stop before the key, and the tile says why
     (Paul, 2026-10-12: "they hide the answer key") */
  if ((paid || s.kind === "homework") && !s.keyPreview) slides.push(`<figure class="p-slide p-hidden"><div><span class="p-lock" aria-hidden="true">&#128274;</span>
        <b>Answer Key</b><span>Hidden From Preview</span></div></figure>`);
  const dots = slides.map((_, i) =>
    `<button type="button" aria-label="Image ${i + 1} of ${slides.length}"${i ? "" : ' class="on"'}></button>`).join("");
  return `<div class="p-img p-car${guarded(s) ? " p-guard" : ""}">
      <div class="p-track" tabindex="0" aria-label="Product images">${slides.join("")}</div>
      <button class="p-nav prev" type="button" aria-label="Previous image">&lsaquo;</button>
      <button class="p-nav next" type="button" aria-label="Next image">&rsaquo;</button>
      <div class="p-dots">${dots}</div>
    </div>
    <script>(function(){
      var car = document.currentScript.previousElementSibling;
      var track = car.querySelector(".p-track");
      var dots = [].slice.call(car.querySelectorAll(".p-dots button"));
      /* ⚠️ THE CURRENT SLIDE IS KEPT, NOT READ BACK FROM scrollLeft. Reading it
         mid-way through a smooth scroll rounds to the slide being LEFT, so a
         second quick click went nowhere. */
      var cur = 0;
      function paint(){
        dots.forEach(function(d, j){ d.classList.toggle("on", cur === j); });
        car.querySelector(".prev").hidden = cur === 0;
        car.querySelector(".next").hidden = cur === dots.length - 1;
      }
      function go(i){
        cur = Math.max(0, Math.min(dots.length - 1, i));
        track.scrollTo({ left: cur * track.clientWidth, behavior: "smooth" });
        paint();
      }
      car.querySelector(".prev").onclick = function(){ go(cur - 1); };
      car.querySelector(".next").onclick = function(){ go(cur + 1); };
      dots.forEach(function(d, i){ d.onclick = function(){ go(i); }; });
      /* A swipe moves the track without a click, so settle cur from where it
         comes to rest. (No backticks in here: this is a template literal.) */
      var t;
      track.addEventListener("scroll", function(){
        clearTimeout(t);
        t = setTimeout(function(){
          cur = Math.round(track.scrollLeft / track.clientWidth); paint();
        }, 120);
      }, { passive: true });
      paint();
    })();</script>`;
}

/* ── MORE DETAIL, COLLAPSED ────────────────────────────────────────────────
   Paul, 2026-09-10, after cutting the page twice to lift Add To Cart: "you
   could also just add an expansion section for more detail but make it simple
   to understand." So the long list lives here, CLOSED, and the short list
   above stays the thing people read.
   ⚠️ A native <details>: it opens with a keyboard and with JavaScript off, the
   same reason the mega menu uses one. `covers` is one plain sentence. */
function moreDetail(s) {
  return `<details class="p-more-detail">
        <summary>More Detail</summary>
        ${s.covers ? `<p>${s.covers}</p>` : ""}
        <ul class="p-list">
          ${s.contains.map((c) => "<li>" + c + "</li>").join("\n          ")}
        </ul>
      </details>`;
}

/* ── YOU MIGHT ALSO LIKE ───────────────────────────────────────────────────
   Paul, 2026-09-10: "you could add other products available but I don't want
   to overcrowd this." The reference ends its product page with the same row.
   🚨 THREE, NEVER MORE. Picked from worksheets.js, so it can never link a sheet
   that does not exist: same subject AND grade first, then same subject, then
   same grade, then anything with a picture.
   ⚠️ Prices read "$0.00", never "Free" - the same rule as the cart. */
function alsoLike(s) {
  const rank = (o) => (o.subject === s.subject ? 0 : 2) + (String(o.grade) === String(s.grade) ? 0 : 1);
  const picks = SHEETS
    .filter((o) => o.slug !== s.slug && o.thumb && o.title)
    .map((o, i) => ({ o, i }))
    .sort((a, b) => rank(a.o) - rank(b.o) || a.i - b.i)
    .slice(0, 3)
    .map(({ o }) => o);
  if (!picks.length) return "";
  return `<section class="p-also">
    <h2 class="p-h">You Might Also Like</h2>
    <div class="p-also-row">
      ${picks.map((o) => {
        const href = `/worksheets/${subjSlug(o.subject)}/${o.slug}/`;
        return `<a class="p-also-card" href="${href}">
        <span class="p-also-img"><img src="${href}thumb.jpg" alt="" width="800" height="1035" loading="lazy"></span>
        <b>${o.title}</b><span>${priceText(o.price)}</span></a>`;
      }).join("\n      ")}
    </div>
  </section>`;
}

function productBlock(s) {
  const dir = `/worksheets/${subjSlug(s.subject)}/${s.slug}/`;
  const art = `${dir}thumb.jpg`;
  /* 🚨 `preview: true` PROMISES A FILE. Fail the build rather than ship a slide
     that shows a broken image on the page that is meant to sell the sheet. */
  if (s.preview && !fs.existsSync(path.join(ROOT, dir, "preview-1.jpg"))) {
    console.error(`[${s.slug}] preview: true but ${dir}preview-1.jpg is missing. ` +
                  `Run: py tools/make-preview.py <source.pdf> ${s.slug} ${subjSlug(s.subject)}`);
    process.exit(1);
  }
  const paid = isPaid(s);
  /* A free sheet is always available. A paid one not yet on sale is plainly
     off: same place, same width, and never a live button that adds something
     the cart cannot check out. */
  const btn = (!paid || s.buy)
    ? cartBtn(s, "p-cart")
    : `<span class="btn p-cart is-off" aria-disabled="true">Coming Soon</span>`;
  /* 🆓 The short list: a sheet's own `included`, else the first three of its
     `contains` - its OWN words, never new copy. The rest goes in More Detail. */
  const short = s.included || s.contains.slice(0, 3);
  const more = s.included || s.contains.length > 3;
  const hasCarousel = previewFiles(s).length > 0;
  /* 🛡️ What the ADMIN bar needs (ns-account.js adminBar, 2026-09-10): the
     printable page and the file. A free sheet's file sits in its folder; a paid
     one comes from the Worker's /admin-file for the admin only, so no path. */
  const dirAbs = path.join(ROOT, "worksheets", subjSlug(s.subject), s.slug);
  const pdf = paid ? ""
    : fs.existsSync(path.join(dirAbs, s.slug + ".pdf")) ? `${dir}${s.slug}.pdf`
    : (s.file ? `${dir}${s.file}` : "");
  return `<section class="product" data-slug="${s.slug}" data-paid="${paid ? 1 : 0}" data-print="${dir}print/" data-pdf="${pdf}">
    ${hasCarousel ? carousel(s, dir, art)
      : `<div class="p-img${guarded(s) ? " p-guard" : ""}">${s.thumb ? `<img src="${art}" alt="${s.title}" width="700" height="700"${guarded(s) ? ' draggable="false"' : ""}>` : ""}</div>`}
    ${guarded(s) ? guardScript() : ""}
    <div class="p-info">
      <h1>${s.title}</h1>
      <p class="p-price">${priceText(s.price)}</p>
      <p class="p-desc">${s.dek}</p>
      <h2 class="p-h">What's Included?</h2>
      <ul class="p-list">
        ${short.map((c) => "<li>" + c + "</li>").join("\n        ")}
      </ul>
      ${more ? moreDetail(s) : ""}
      <h2 class="p-h">Where's My Download?</h2>
      <p>${paid
        ? "It appears on screen the moment checkout finishes, so there is nothing to wait for."
        : "It opens the moment checkout finishes, ready to print. There is nothing to pay."}</p>
      <h2 class="p-h">More Questions?</h2>
      <p>Ask us on the <a href="/contact/">contact page</a>.</p>
      ${btn}
    </div>
  </section>
  ${paid ? (s.buy ? ownedSwap(s.slug) : "") : ownedSwap(s.slug, `${dir}print/`)}
  ${alsoLike(s)}`;
}

/* ── ALREADY OWNED? THE BUTTON SAYS DOWNLOAD AGAIN ─────────────────────────
   Paul, 2026-09-10: "I would still like a way they can download it again."
   This device remembered it (thank-you page), or the signed-in account owns it
   (my_downloads, migration 008): Add To Cart becomes a Download Again link
   carrying that purchase's own token.
   ⚠️ Runs on DOMContentLoaded because NSAccount arrives with navScript at the
   END of the body, after this block. ⚠️ No backticks: template literal. */
/* 🆓 FREE: pass `openHref` (the sheet's /print/ page). Already taken, and the
   button reads Open the Sheet and goes straight to the printable. */
function ownedSwap(slug, openHref) {
  return `<script>(function(){
    var SLUG = "${slug}";
    var OPEN = ${openHref ? JSON.stringify(openHref) : "null"};
    var W = "https://nexstudents-media.nexedgetech.workers.dev";
    function swap(token){
      var b = document.querySelector('.p-cart[data-cart="' + SLUG + '"]');
      if (!b || !token) return;
      var a = document.createElement("a");
      a.className = "btn p-cart";
      a.href = OPEN || (W + "/download?t=" + encodeURIComponent(token));
      a.textContent = OPEN ? "Open the Sheet" : "Download Again";
      b.parentNode.replaceChild(a, b);
    }
    function mine(rows){ return (rows || []).filter(function(r){ return r.product === SLUG; })[0]; }
    document.addEventListener("DOMContentLoaded", function(){
      if (!window.NSAccount || !NSAccount.owned) return;
      var o = mine(NSAccount.owned());
      if (o) return swap(o.token);
      if (NSAccount.isSignedIn()) NSAccount.myDownloads().then(function(rows){
        var m = mine(rows); if (m) swap(m.token);
      });
    });
  })();</script>`;
}

/* kind "paid-sheet" — a PAID SINGLE SHEET whose product is a finished PDF.
   ⭐ THE KIND THAT `pdf` AND `bundle` COULD NOT COVER BETWEEN THEM.
   `pdf` requires the file to sit in the folder; the paid guard forbids exactly
   that. So a priced single sheet had no renderer at all until this one. Here
   the PDF is NEVER in the repo: it lives in R2 behind the redeem_download
   worker, and this page only advertises it.

   🚨 WHAT MAY GO ON THIS PAGE. The card art and nothing else pictorial. The
   art is a marketing mockup - too small and too styled to work from - so it
   sells the sheet without being the sheet. Never embed the printable itself,
   not even downscaled: a determined buyer would just print the preview.
   `sample` lists a handful of the parts, never all of them, because the full
   list IS half the worksheet. */
function paidSheetHtml(s) {
  /* 🚨 NO "WHAT'S ON THE SHEET?" SECTION. Paul, 2026-09-10, first moved it out
     of the column ("I have to scroll down just to see the checkout button"),
     then dropped it: "I don't think we need the what's on the sheet section
     underneath and it's kind of confusing." The product block is the page.
     ⚠️ `lockNote` and `sample` stay in worksheets.js as his wording, unused. */
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${productLd(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar wide">
  ${backLink(s)}
</div>

${productBlock(s)}

<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* PAID PAGE. Only the preview paragraphs are emitted. The remaining reading,
   every question and every answer key are simply not in this file. Hiding
   them with CSS would ship them to anyone who opens the page source. */
function bundleHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${productLd(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar wide">
  ${backLink(s)}
</div>

${productBlock(s)}

<!-- ⚠️ BELOW THE PRODUCT, where the reference puts its reviews. The units and
     the sample reading are what a $14 bundle has that a single sheet does not,
     and they are read after the decision block, not before it. -->
<div class="sheet p-more">

  <h2>The Five Units</h2>
  <ol class="units">
    ${s.units.map(([u, t]) => `<li><b>${u}</b><span>${t}</span></li>`).join("\n    ")}
  </ol>

  <h2>Sample &mdash; ${s.previewOf}</h2>
  <div class="passage preview">
    ${s.passage.map((x) => "<p>" + x + "</p>").join("\n    ")}
  </div>

  <div class="locked">
    <p class="lockhead">The rest is in the bundle</p>
    <p>This sample stops partway through one worksheet's reading. The full download continues it, and adds the vocabulary list, the five questions and the answer key for this sheet and fourteen others.</p>
    <ul>
      <li>The complete reading for all 15 worksheets</li>
      <li>90 vocabulary words with writing space</li>
      <li>75 questions, four of every five answerable from the text</li>
      <li>15 answer keys, each citing where the answer is found</li>
    </ul>
  </div>

</div>
<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* BLANK SHEET. A reusable sheet with nothing written on it: the parent supplies
   the words, the student fills the lines. It has no passage, no vocabulary and
   no answer key, so it takes the shell and the ruled lines and nothing else.

   The numbered lines run DOWN each column, not across the row, because a
   student reads 1-2-3-4-5 down the left before crossing to 6. The CSS grid
   fills across, so the markup is interleaved 1,6,2,7 to come out right. */
/* 🚨 THE SPLIT SHEET IS THE PAPER HALF OF A SPLIT LESSON, and its sentences are
   READ FROM THE LESSON, never retyped here. tools/split-sheet.js does that. */
function splitHtml(s) {
  const { splitSheetBody } = require("./split-sheet.js");
  return splitShell(s, splitSheetBody(s));
}

/* The homework sheet for an English lesson. Same page furniture as the split
   sheet - only the body differs - so the two can never drift apart on the nav,
   the back link, Print, Download or the footer. */
function homeworkHtml(s) {
  const { homeworkSheetBody } = require("./homework-sheet.js");
  return splitShell(s, homeworkSheetBody(s));
}

function splitShell(s, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print this sheet" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" href="${s.slug}.pdf" download title="Save the PDF so you can print it again without coming back" aria-label="Download the PDF">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet${s.kind === "split" || require("./homework-sheet.js").isGrammar(s) ? " gsheet" : ""}">

  ${namebar('')}

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; ${s.eyebrow}</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>
${body}
  <p class="signoff"><em>${s.signoff}</em>
    <small>Copyright &copy; NexEdge Studios</small></p>

</div>
<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

function blankHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  const half = Math.ceil(s.count / 2);
  const cells = [];
  for (let i = 0; i < half; i++) {
    cells.push(i + 1);
    if (i + half < s.count) cells.push(i + half + 1);
  }
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print this sheet" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" href="${s.slug}.pdf" download title="Save the PDF so you can print it again without coming back" aria-label="Download the PDF">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet">

  ${namebar('<span>Week # <u style="min-width:58px"></u></span>')}

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; ${s.eyebrow}</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>

  <h2 class="scored">${s.heading} <span class="pts"><u></u> / ${s.count}</span></h2>
  <ul class="words">
    ${cells.map((n) => `<li><b>${n}.</b><u></u></li>`).join("\n    ")}
  </ul>

  <div class="bonus">
    <div class="top">
      <h3>${s.bonus.label}</h3>
      <span class="pts"><u></u> / 1</span>
    </div>
    <p class="why">${s.bonus.why}</p>
    <div class="row"><b>${s.count + 1}.</b><u></u></div>
  </div>

  <div class="notes">
    <b>Notes</b>
    ${lines(s.notesLines)}
  </div>

  <p class="signoff"><em>${s.signoff}</em>
    <small>Copyright &copy; NexEdge Studios</small></p>

</div>
<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* FLASHCARDS. One page holding every week, showing one at a time.
   36 near-identical cards on the shelf would be 36 things to scroll past for
   one thing to print, so the week is a control on the page instead: pick it,
   press Print, get that sheet. The PDF is built with ?print=all so the
   download is the whole year while the button stays one page. */
function flashHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  const { WEEKS } = require("./" + s.source);

  const picker = WEEKS.map((w) =>
    `<button type="button" data-wk="${w.n}" aria-pressed="${w.n === 1}">${w.n}</button>`
  ).join("\n    ");

  const sheets = WEEKS.map((w) => {
    /* The label card first, then the ten, then the bonus: twelve on a page. */
    const cards = [
      `<div class="fc label"><b>Week ${w.n}</b><span>${w.focus}</span></div>`,
      ...w.words.map((x) => `<div class="fc"><span>${x}</span></div>`),
      `<div class="fc is-bonus"><em>Bonus</em><span>${w.bonus}</span></div>`,
    ].join("\n      ");
    return `<section class="wk" data-wk="${w.n}"${w.n === 1 ? "" : " hidden"}>
    <h2 class="wkhead">Week ${w.n} Flashcards</h2>
    <p class="wkfocus">${w.focus}</p>
    <p class="cutline">&#9986;&#65039; Cut on the dashed lines &mdash; 12 cards:
      ${w.words.length} spelling words, 1 bonus, 1 week label.</p>
    <div class="cards">
      ${cards}
    </div>
  </section>`;
  }).join("\n  ");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print the week you picked" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" id="dl" href="week-01.pdf" download title="Save the week you picked as a PDF" aria-label="Download this week">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet">

  <div class="head is-flash">
    <p class="eyebrow">${s.subject} &middot; ${s.eyebrow}</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>

  <div class="teach">
    <h3>Teaching note &mdash; marking words the McGuffey way</h3>
    <p>McGuffey&rsquo;s revised Readers printed marks so a student could <b>sound a word out</b>
      instead of memorising its shape. These cards are plain on purpose &mdash; mark them by hand,
      in front of your student, as you teach each word.</p>
    <p class="howto"><b>How to use them.</b> Hold up a card and have your student sound it out,
      then <b>write it three times in a row</b> while saying each sound. Work the stack through
      the week. On the last day, print the <b>Weekly Spelling Test</b> and read the words aloud
      to test what stuck.</p>
    <ul class="keys">
      <li><span class="eg">br<span class="mk long">a</span>ve</span>
        <span><b>Long vowel</b>says its own name</span></li>
      <li><span class="eg">l<span class="mk short">a</span>st</span>
        <span><b>Short vowel</b>the short sound</span></li>
      <li><span class="eg"><span class="sil">k</span>nife</span>
        <span><b>Silent letter</b>makes no sound</span></li>
    </ul>
  </div>
  <div class="weekpick" role="group" aria-label="Pick a week">
    ${picker}
  </div>

  <p class="allyear">Select your lesson, then print or download that week&rsquo;s sheet.
    <a href="${s.slug}.pdf" download>Or save all ${WEEKS.length} weeks as one file.</a></p>

  ${sheets}

</div>

<script>
/* Pick a week, print that week. Print takes whatever is on screen, so
   showing one week IS the print selection - no separate print setting to get
   out of step with what the parent is looking at.
   ?print=all is how the PDF build asks for every week at once. */
(function(){
  var qs = new URLSearchParams(location.search);
  var picks = document.querySelectorAll(".weekpick button");
  var weeks = document.querySelectorAll(".wk");
  var dl = document.getElementById("dl");

  /* ?print=all lays every week out at once. Only the PDF build asks for it. */
  if (qs.get("print") === "all") {
    document.body.classList.add("print-all");
    return;
  }

  function show(n){
    picks.forEach(function(x){ x.setAttribute("aria-pressed", x.dataset.wk === String(n)); });
    weeks.forEach(function(w){ w.hidden = w.dataset.wk !== String(n); });
    /* Download hands over the week on screen, not the whole year. A parent who
       picked week 4 and got 36 pages has been handed the wrong thing. */
    dl.setAttribute("href", "week-" + String(n).padStart(2, "0") + ".pdf");
  }

  picks.forEach(function(b){
    b.onclick = function(){ show(b.dataset.wk); scrollTo({ top: 0, behavior: "smooth" }); };
  });

  /* ?week=N picks a week from the address, which is how the per-week PDFs are
     built and how a link to one week can be shared. */
  var w = parseInt(qs.get("week"), 10);
  show(w >= 1 && w <= weeks.length ? w : 1);
})();
</script>
<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* 🔎 MAKE THE ANSWERS EASY TO FIND (Paul, 2026-10-18: "make things easy for a
   13 year old to discover"). Each vocabulary word is bolded where it first
   appears in the story, including a plural or -ed form (duty -> duties). */
function boldVocab(paras, vocab) {
  const out = paras.slice();
  for (const [term] of vocab) {
    const t = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const forms = /y$/i.test(term) ? t + "|" + t.slice(0, -1) + "ies" : t;
    const re = new RegExp("\\b(?:" + forms + ")(?:s|es|ed|d|ing)?\\b", "i");
    const i = out.findIndex((p) => re.test(p));
    if (i >= 0) out[i] = out[i].replace(re, (m) => "<b>" + m + "</b>");
  }
  return out;
}
const countWord = (n) => ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][n] || String(n);

function sheetHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="A printable grade ${s.grade} ${subjSlug(s.subject)} worksheet. ${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print this sheet" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" href="${s.slug}.pdf" download title="Save the PDF so you can print it again without coming back" aria-label="Download the PDF">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet rsheet${s.qflow ? " qflow" : ""}">
${s.banner ? `
  <figure class="banner"><img src="banner.jpg" alt=""></figure>
` : ""}
  ${namebar('<span>Score <u></u></span>')}

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; Grade ${s.grade} &middot; Worksheet</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>
${s.art ? `
  <figure class="art">
    <img src="art.jpg" alt="">
  </figure>
` : ""}
  <h2>A Brief History</h2>
  <p class="inst">Every question tells you which paragraph to look in, and the vocabulary words are in <b>bold</b> in the story.</p>
  <div class="passage hwpass">
    ${boldVocab(s.passage, s.vocab).map((p, i) => '<p><b class="pn">' + (i + 1) + "</b>" + p + "</p>").join("\n    ")}
  </div>

${s.scripture ? `
  <h2>Biblical Connection</h2>
  <blockquote class="verse">
    <p>&ldquo;${s.scripture.text}&rdquo;</p>
    <cite>${s.scripture.ref}</cite>
  </blockquote>
  <p class="verse-note">${s.scripture.connection}</p>
` : ""}
  <!-- 📄 THE QUESTIONS GET THEIR OWN PAGE (Paul, 2026-10-18: "all the questions
       need to fit one sheet its ok if the story has its own sheet"). -->
  <div class="qpage">
  <h2>Vocabulary &mdash; write what each word means</h2>
  <ul class="vocab">
    ${s.vocab.map(([t]) => `<li><b>${t}</b><u></u></li>`).join("\n    ")}
  </ul>

  <h2>${countWord(s.questions.length)} Questions &mdash; answer in your own words</h2>
  <p class="note">${s.note}</p>
  <ol class="qs">
    ${s.questions.map(([q, , src, n]) => `<li>${q}${/^Paragraph/.test(src) ? ` <b class="hwpara">(${src})</b>` : ""}${lines(n)}</li>`).join("\n    ")}
  </ol>
  </div>

  <div class="key">
    <h2>Answer Key</h2>

    <p class="kv"><b>Vocabulary.</b> ${s.vocab.map(([t, d]) => `<b>${t}</b> ${d}`).join(" &nbsp; ")}</p>

    <p class="kv" style="margin-top:14px"><b>${countWord(s.questions.length)} Questions.</b> Accept answers in the student's own words that carry the sense below. The place each answer comes from is noted, so you can check it was found rather than guessed.</p>
    <ol>
      ${s.questions.map(([, a, src]) => `<li>${a} <i>(${src})</i></li>`).join("\n      ")}
    </ol>
  </div>

</div>
<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* THE HANDWRITING SHEET. The letters come from tools/handwriting/, which is the
   single source for all 52 forms and for their stroke order - see the note at
   the top of that file. This function only supplies the page around them, so
   the sheet gets the same nav, the same canonical and the same print behaviour
   as every other printable. */
function handwritingHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
<style>${HW.LETTER_CSS}</style>
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print this sheet" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" href="${s.slug}.pdf" download title="Save the PDF so you can print it again without coming back" aria-label="Download the PDF">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet hwsheet">

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; Kindergarten &middot; Handwriting</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>

  <div class="note">
    <p><b>Tip:</b> say each stroke out loud together while they trace &mdash;
    &ldquo;down, around, down again&rdquo; &mdash; and follow the arrows in order.
    Hearing the moves helps as much as seeing them.</p>
  </div>

  ${HW.DEFS}
  <div class="hw">
    ${HW.wsRows()}
  </div>


  <h2 class="hwh">Put this one on the fridge</h2>
  <div class="hw"><div class="grid">
    ${HW.AZ.map(HW.chartCell).join("")}
  </div></div>

  <h2 class="hwh">Practice sheet</h2>
  <p class="dek">Ruled the same way as the letters above, so nothing changes under them
  when they stop tracing and start writing.</p>
  <div class="hw">
    ${HW.practiceRows()}
  </div>

  <p class="dek" style="margin-top:18px"><b>Tip:</b> alphabetical is not the easiest
  order. The straight-line letters &mdash; l, t, i, L, T, I, F, E, H &mdash; make the
  gentlest start, the round ones come next, and diagonals like v, w, x, K, M and N are
  worth saving for last.</p>

</div>

<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* ─────────────────────────────────────────────────────────────────────────
   kind "image" — the sheet is a PICTURE, not generated markup.

   🚨 EVERY OTHER SHEET ON THIS SITE IS BUILT FROM DATA and prints as real
   text at printer resolution. This one cannot: it arrives as a finished
   image, so its resolution is fixed at whatever it was made at. Paul,
   2026-09-02, made the cursive alphabet in ChatGPT because hand-plotted
   letterforms failed twice → [[feedback-never-hand-draw-letterforms]].

   ⚠️ CHECK THE PIXEL SIZE BEFORE ADDING ONE. Letter at 300 DPI is
   2550x3300. At 1103x1426 the cursive sheet is about 130 DPI, which is fine
   for tracing big letter shapes and soft on small print. Do not add an image
   sheet whose value depends on fine detail.

   ⭐ THE PAGE IS INSTRUCTIONS + THE SHEET, which is what Paul asked for:
   "when they open the worksheet file it has some instructions and the sheet
   for them to download or print." So the picture is NOT the whole page —
   the teaching wrapper around it is ours even when the sheet is not.

   `file` is the image beside index.html. `steps` is the instruction list. */
function imageHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  const gradeLabel = s.grade === "K" ? "Kindergarten" : "Grade " + s.grade;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
<style>
  /* The sheet is capped on screen so the page reads as a page, not a wall of
     paper. ⚠️ It is NOT the print source - printing uses the same image at
     its full pixel size, so shrinking it here costs nothing on paper. */
  /* 🚨 ALL THE READING SITS ABOVE THE SHEET. Paul, 2026-09-02: there was a
     block under the worksheet too and it was not wanted - "honestly maybe we
     don't need the content below the worksheet." One place to read, then the
     thing you came for. Do not reintroduce a section after the image. */
  /* WARNING: .note in worksheet.css has only 12px of top padding, which is
     fine while its first child brings its own margin. Zeroing every p inside
     it - which an earlier version of this block did - left the heading hard
     against the top border while the foot still had padding plus a divider.
     Paul, 2026-09-02: "the top of the instructions on this worksheet looks cut
     off." Set the padding here rather than fighting margins, and never
     blanket-zero margins inside a shared component.

     NO BACKTICKS IN THIS COMMENT. It lives inside a JS template literal, so a
     backtick closes the string and the build dies on the next word. That is
     already recorded in CLAUDE.md for progressScript and it caught me here
     too - and because the build was piped to /dev/null, the crash was silent
     and a "fix" was pushed that never built. Never hide build stderr. */
  .note { padding: 16px 16px 14px; }
  .note > p:first-child { margin: 0 0 4px; }
  .note ol { margin: 0; padding-left: 20px; }
  .note li { font-size: 13.5px; line-height: 1.5; margin: 2px 0; }
  .note .later { font-size: 12.5px; color: var(--dim); margin: 12px 0 0;
                 padding-top: 10px; border-top: 1px solid var(--line); }
  .imgwrap { margin: 30px 0 6px; text-align: center; }
  .imgwrap img { width: 100%; max-width: 620px; height: auto;
                 border: 1px solid var(--line); border-radius: 6px; background: #fff; }
  .imgcap { font-size: 12.5px; color: var(--dim); margin: 8px 0 0; }
  @media print {
    /* Everything except the sheet itself is screen furniture. */
    nav, .bar, .head, .note, .imgcap { display: none !important; }
    .sheet { border: 0; padding: 0; margin: 0; box-shadow: none; }
    .imgwrap { margin: 0; }
    .imgwrap img { max-width: 100%; width: 100%; border: 0; border-radius: 0; }
  }
</style>
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <button class="btn" type="button" onclick="window.print()" title="Print this sheet" aria-label="Print this sheet">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </button>
    <a class="btn ghost" href="${s.file}" download title="Save the sheet so you can print it again without coming back" aria-label="Download the sheet">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet">

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; ${gradeLabel} &middot; Handwriting</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>

  <div class="note">
    <p><b>Before you start</b></p>
    <ol>${s.steps.map((t) => "<li>" + t + "</li>").join("")}</ol>
    <p class="later">${s.after}</p>
  </div>

  <div class="imgwrap">
    <img src="${s.file}" alt="${s.title}" width="1103" height="1426">
    <p class="imgcap">Print at full size, portrait, with margins set to none so nothing is cut off.</p>
  </div>

</div>

<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

/* ─────────────────────────────────────────────────────────────────────────
   kind "pdf" — the sheet arrives as a finished PDF.

   ⭐ BETTER THAN kind "image", and the reason is resolution. A PDF made of
   real text prints at printer resolution, the same as our generated sheets.
   The cursive PNG is stuck at ~130 DPI forever. So when ChatGPT can produce a
   PDF instead of a picture, take the PDF.

   🚨 PRINT GOES TO THE FILE, NOT THE PAGE. window.print() here would print
   this wrapper - nav, instructions and a squashed embed. The Print button
   opens the PDF itself so the browser's own PDF viewer does the printing at
   full size. That is the "pull it from a different location to print" idea
   Paul asked about on 2026-09-02, applied properly.

   The preview is an <object>. It is a real embed, so it needs a fallback for
   phones that refuse to render PDFs inline - which is most of them. The
   fallback is the thumbnail plus the same two buttons, never a blank box. */
function pdfHtml(s) {
  const subjectSlug = subjSlug(s.subject);
  const gradeLabel = s.grade === "K" ? "Kindergarten" : "Grade " + s.grade;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sheetHead(s)}
${modeBoot()}
${faviconTags()}
<title>${s.title} | NexStudents</title>
<meta name="description" content="${s.blurb}">
<link rel="stylesheet" href="/assets/ns.css?v=${CSS_V}">
<link rel="stylesheet" href="/assets/worksheet.css?v=${CSS_V}">
<style>
  .note { padding: 16px 16px 14px; }
  .note > p:first-child { margin: 0 0 4px; }
  .note ol { margin: 0; padding-left: 20px; }
  .note li { font-size: 13.5px; line-height: 1.5; margin: 2px 0; }
  .note .later { font-size: 12.5px; color: var(--dim); margin: 12px 0 0;
                 padding-top: 10px; border-top: 1px solid var(--line); }
  .pdfwrap { margin: 30px 0 6px; }
  /* Tall enough to show the whole sheet without the reader scrolling inside a
     scroller, which is the worst thing an embedded PDF can do on a phone. */
  .pdfwrap object { display: block; width: 100%; height: 78vh; min-height: 520px;
                    border: 1px solid var(--line); border-radius: 6px; background: #fff; }
  .pdffall { text-align: center; padding: 18px; border: 1px solid var(--line);
             border-radius: 6px; background: var(--panel-2); }
  .pdffall img { width: 100%; max-width: 380px; height: auto; border-radius: 4px;
                 border: 1px solid var(--line); background: #fff; }
  .pdffall p { font-size: 13px; color: var(--dim); margin: 10px 0 0; }
  .imgcap { font-size: 12.5px; color: var(--dim); margin: 8px 0 0; text-align: center; }
</style>
</head>
<body>

${navMarkup("w")}

<div class="bar">
  ${backLink(s)}
  <div class="acts">
    <a class="btn" href="${s.file}" target="_blank" rel="noopener" title="Open the sheet to print it at full size" aria-label="Open the sheet to print">
      ${ICON_PRINT}<span class="lbl">Print</span>
    </a>
    <a class="btn ghost" href="${s.file}" download title="Save the sheet so you can print it again without coming back" aria-label="Download the sheet">
      ${ICON_DL}<span class="lbl">Download</span>
    </a>
    ${cartBtn(s)}
  </div>
</div>

<div class="sheet">

  <div class="head">
    <p class="eyebrow">${s.subject} &middot; ${gradeLabel} &middot; ${s.tagline || "Drill"}</p>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
  </div>

  <div class="note">
    <p><b>How to use this drill</b></p>
    <ol>${s.steps.map((t) => "<li>" + t + "</li>").join("")}</ol>
    <p class="later">${s.after}</p>
  </div>

  <div class="pdfwrap">
    <object data="${s.file}" type="application/pdf">
      <div class="pdffall">
        <img src="thumb.jpg" alt="${s.title}" width="700" height="700">
        <p>Your browser will not show the sheet here. Use Download or Print above.</p>
      </div>
    </object>
    <p class="imgcap">Print at full size, portrait, with margins set to none.</p>
  </div>

</div>

<div class="wrap"><p class="useline">Free to print and use with your own students. Please do not repost, resell, or republish these sheets. See our <a href="/terms/">terms of use</a>.</p></div>

${navScript()}
</body>
</html>
`;
}

const written = [];
for (const s of SHEETS) {
  const dir = path.join(ROOT, "worksheets", subjSlug(s.subject), s.slug);
  fs.mkdirSync(dir, { recursive: true });

  /* GUARD: a paid item must never have its PDF sitting in the repo. GitHub
     Pages serves any file it holds to anybody with the URL, so a paid PDF in
     git is a free PDF. Fail loudly rather than ship one by accident. */
  const stray = path.join(dir, s.slug + ".pdf");
  if (isPaid(s) && fs.existsSync(stray)) {
    console.error("FAIL: " + s.slug + " is priced " + s.price + " but " + s.slug +
                  ".pdf is in the repo. Delete it - Pages would serve it free.");
    process.exit(1);
  }

  /* GUARD: a paid single sheet sells a PDF that must not be in the repo at
     all - not under any name. The guard above only catches <slug>.pdf, which
     is the name the free build writes; a hand-copied "animal-cell-final.pdf"
     would sail past it and Pages would hand out the product for nothing. */
  if (s.kind === "paid-sheet") {
    if (!isPaid(s)) {
      console.error("FAIL: " + s.slug + " is kind:paid-sheet but priced " +
                    (s.price || "$0") + ". Use kind:pdf for a free sheet.");
      process.exit(1);
    }
    const pdfs = fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".pdf")) : [];
    if (pdfs.length) {
      console.error("FAIL: " + s.slug + " is paid but the repo holds " +
                    pdfs.join(", ") + ". Pages would serve the product free.");
      process.exit(1);
    }
    if (!fs.existsSync(path.join(dir, "thumb.jpg"))) {
      console.error("FAIL: " + s.slug + " is kind:paid-sheet but thumb.jpg is missing - " +
                    "it is the only picture the page has to sell with.");
      process.exit(1);
    }
  }

  /* GUARD: an image sheet is nothing without its image. The page would build
     clean and show a broken picture, which is the kind of failure nobody
     notices until a parent hits Print. */
  if (s.kind === "image" || s.kind === "pdf") {
    const asset = path.join(dir, s.file);
    if (!fs.existsSync(asset)) {
      console.error("FAIL: " + s.slug + " is kind:" + s.kind + " but " + s.file + " is missing from " + dir);
      process.exit(1);
    }
    /* The <object> fallback shows thumb.jpg, so a pdf sheet without one would
       leave phones staring at nothing when the embed is refused. */
    if (s.kind === "pdf" && !fs.existsSync(path.join(dir, "thumb.jpg"))) {
      console.error("FAIL: " + s.slug + " is kind:pdf but thumb.jpg is missing - it is the fallback when a browser will not embed the PDF.");
      process.exit(1);
    }
  }

  const html = s.kind === "handwriting" ? handwritingHtml(s)
             : s.kind === "image"      ? imageHtml(s)
             : s.kind === "paid-sheet" ? paidSheetHtml(s)
             : s.kind === "pdf"        ? pdfHtml(s)
             : s.kind === "blank"      ? blankHtml(s)
             : s.kind === "split"      ? splitHtml(s)
             : s.kind === "homework"   ? homeworkHtml(s)
             : s.kind === "flashcards" ? flashHtml(s)
             : isPaid(s)               ? bundleHtml(s)
             :                           sheetHtml(s);
  if (html.includes("undefined")) { console.error("FAIL: undefined in " + s.slug); process.exit(1); }

  /* 🆓 EVERY FREE SHEET GETS A PRODUCT PAGE (2026-09-10). Paul: "all of the
     worksheets need to be redone to an actual add to cart." Squarespace's own
     shape: the product page takes the sheet's address, the one every shelf,
     lesson and search result already points at, and the printable moves one
     step down to print/.
     🚨 <base> KEEPS THE PRINTABLE'S RELATIVE FILES WORKING. It links art.jpg,
     <slug>.pdf, the png and week-NN.pdf by bare name; from print/ those would
     all 404. The base puts them back in the sheet folder. The built sheets had
     no hash links for a base to break (checked the day this went in).
     ⚠️ The print page stays open to anyone with the link - it is free - so a
     lesson can still link straight to it. make-pdf.js and make-cover.js step
     out of print/ on their own when handed a print page.
     💲 A GATED SHEET CAN BE PRICED (Paul, 2026-11-30: $2 on its own, "I just still want
     Kolten to still have access for free"). Its print/ page is the owners-only gate,
     never the sheet, so a price does not publish anything: owners (grade:7, its lesson,
     or sheet:<slug> from a purchase) open it; a guest buyer gets R2 paid/<slug>.pdf. */
  if (s.gated && isPaid(s) && !s.buy) { console.error("FAIL: " + s.slug + " is gated and priced but buy is not true"); process.exit(1); }
  if (!isPaid(s) || s.gated) {
    const printDir = path.join(dir, "print");
    fs.mkdirSync(printDir, { recursive: true });
    const base = `<base href="/worksheets/${subjSlug(s.subject)}/${s.slug}/">`;
    if (!html.includes("<head>")) { console.error("FAIL: no <head> to put <base> in for " + s.slug); process.exit(1); }
    const full = html.replace("<head>", "<head>\n" + base);
    if (s.gated) {
      /* 🔒 GATED (ROADMAP 42, first slice 2026-10-12). The real page, answers and
         all, goes to .private/sheets/ (gitignored, never served by Pages) and is
         uploaded to R2 paid/sheets/<slug>.html by tools/upload-gated.js. The public
         print/ page is a gate: it asks the worker's /sheet with the parent's token
         and writes the real page in when this account owns it. */
      const priv = path.join(ROOT, ".private", "sheets");
      fs.mkdirSync(priv, { recursive: true });
      fs.writeFileSync(path.join(priv, s.slug + ".html"), full, "utf8");
      fs.writeFileSync(path.join(priv, s.slug + ".scopes"), gatedScopes(s).join(","), "utf8");
      fs.writeFileSync(path.join(printDir, "index.html"), gatePage(s, full), "utf8");
    } else {
      fs.writeFileSync(path.join(printDir, "index.html"), full, "utf8");
    }
    const product = paidSheetHtml(s);
    if (product.includes("undefined")) { console.error("FAIL: undefined in product page " + s.slug); process.exit(1); }
    fs.writeFileSync(path.join(dir, "index.html"), product, "utf8");
  } else {
    fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  }
  written.push(s.slug);
}
console.log(JSON.stringify({ written, cssV: CSS_V }, null, 1));
