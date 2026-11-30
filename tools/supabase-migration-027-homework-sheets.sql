-- ============================================================================
-- 027 · Twelve homework sheets at $2, free through their lesson (2026-11-30, Paul)
--
-- Paul: "those worksheets will also be for sale for $2 each" and "I just still
-- want Kolten to still have access for free". The sheets are gated (024): Kolten's
-- account already owns grade:7, so nothing changes for him.
--
-- A purchase GRANTS sheet:<slug> (025's trigger), so a buyer with an account opens
-- the online sheet. A guest buyer gets the PDF at R2 paid/<slug>.pdf.
-- 025's check on products.grants left out sheet: scopes, so it is widened here
-- to match the entitlements check.
-- ============================================================================

alter table public.products drop constraint if exists products_grants_check;
alter table public.products add constraint products_grants_check
  check (grants is null or grants ~ '^(all|grade:[0-9k]+(\.[a-z]+)?|unit:[a-z0-9/-]{1,80}|lesson:[a-z0-9/-]{1,120}|sheet:[a-z0-9-]{1,120})$');

insert into public.products (slug, title, price_cents, active, grants, needs_account) values
  ('tone-homework',                                              'Tone: Homework',                                                   200, true, 'sheet:tone-homework', false),
  ('third-person-limited-point-of-view-homework',                'Third-Person Limited Point of View: Homework',                     200, true, 'sheet:third-person-limited-point-of-view-homework', false),
  ('first-person-narrator-and-history-homework',                 'First-Person Narrator and History: Homework',                      200, true, 'sheet:first-person-narrator-and-history-homework', false),
  ('the-vikings-and-the-kingdoms-they-made-homework',            'The Vikings, and the Kingdoms They Made: Homework',                200, true, 'sheet:the-vikings-and-the-kingdoms-they-made-homework', false),
  ('the-norman-conquest-homework',                               'The Norman Conquest: Homework',                                    200, true, 'sheet:the-norman-conquest-homework', false),
  ('towns-guilds-and-the-roads-between-them-homework',           'Towns, Guilds, and the Roads Between Them: Homework',              200, true, 'sheet:towns-guilds-and-the-roads-between-them-homework', false),
  ('solving-equations-using-multiplication-or-division-homework','Solving Equations Using Multiplication or Division: Homework',     200, true, 'sheet:solving-equations-using-multiplication-or-division-homework', false),
  ('solving-two-step-equations-homework',                        'Solving Two-Step Equations: Homework',                             200, true, 'sheet:solving-two-step-equations-homework', false),
  ('solving-equations-with-like-terms-and-parentheses-homework', 'Solving Equations with Like Terms and Parentheses: Homework',      200, true, 'sheet:solving-equations-with-like-terms-and-parentheses-homework', false),
  ('solving-equations-with-variables-on-both-sides-homework',    'Solving Equations with Variables on Both Sides: Homework',         200, true, 'sheet:solving-equations-with-variables-on-both-sides-homework', false),
  ('fungi-and-what-they-break-down-homework',                    'Fungi, and What They Break Down: Homework',                        200, true, 'sheet:fungi-and-what-they-break-down-homework', false),
  ('why-we-could-not-live-without-fungi-homework',               'Why We Could Not Live Without Fungi: Homework',                    200, true, 'sheet:why-we-could-not-live-without-fungi-homework', false)
on conflict (slug) do update
  set title = excluded.title, price_cents = excluded.price_cents, active = excluded.active,
      grants = excluded.grants, needs_account = excluded.needs_account;

-- Shows it took: twelve rows at 200, each granting its own sheet.
select slug, price_cents, grants from public.products where slug like '%-homework' order by slug;
