# arefmozafari.com — design

Date: 2026-11-03. Status: approved in conversation, pending builder check.

## Intent

A personal site for Aref Mozafari, Senior Mobile Engineer (Flutter, iOS and Android),
whose one job is to make a recruiter or hiring manager want to book a call. The visitor
arrives from LinkedIn or the résumé, reads for under a minute, and leaves with contact
details and the feeling that everything they saw can be checked.

The explicit anti-goal is the AI-template look: gradient hero with a glowing blob, two pill
buttons, three-column icon features, a skills wall of logos, animated counters, dark mode by
default. None of that ships.

## Goals, non-goals, anti-goals

Goals

- Answer three things in five seconds: who, what shipped, available for remote roles.
- Every claim on the homepage links to where a stranger can verify it.
- Show craft with the site itself: the owner's open-source Flutter widget runs live on the page.
- Carry the owner's existing visual identity (gold on charcoal, outlined-glyph language) so
  LinkedIn and the site read as one person.
- Stay fast, static and cheap to maintain: posts are a folder, numbers are fetched at build.

Non-goals

- A blog that needs weekly feeding. Posts mirror what he already writes on LinkedIn.
- A Persian edition. Decided against for the first build; a single `/fa` page may follow later
  if analytics show Persian-speaking traffic.
- Testimonials, a skills wall, a "uses" page, a contact form (email link is the contact).

Anti-goals (failure even if it technically works)

- Any internal, unverifiable metric on the homepage ("+30% adoption", "700% faster").
- A block whose image is a stock-looking phone or a placeholder.
- Decorative motion: fade-in heroes, scroll reveals, parallax, counters.
- Reading as a template export. The footer says "Built by hand" and links to the source.

## Audience and tone

Recruiters and hiring managers for remote mobile roles worldwide. Tone: plain, specific,
first person, short sentences. No "Hi, I'm Aref 👋", no "passionate", no "crafting digital
experiences".

## Visual direction: "Case file" (direction C, iterated to v4)

Decided over two alternatives (A "Paper": editorial serif index; B "Charcoal": the LinkedIn
poster palette as a spec sheet). Chosen because it is unique among mobile-engineer sites and
carries the most personality; the risks (needs strong images, heavy type forgives nothing,
sticky column has no good mobile collapse) are addressed below.

### Tokens

Canvas `#EFE9DC` (warm cream). Ink `#15120C`. Muted ink `#5A5244`. Deep gold `#8A6F3C`
(links, the only accent on cream). Block charcoal `#1A160F` with halftone dots in gold
`rgba(224,185,92,.55)` or cream `rgba(245,241,232,.35)`, 9px grid. Block ink `#F5F1E8`,
block kicker gold `#E0B95C`. Success green `#3F8A4C` (the demo's rule ticks only, since the
status row dropped its dot). Hairline `rgba(21,18,12,.2)`,
strong rule `1.5px #15120C`. These come from the owner's LinkedIn brand system; the cream
canvas is the inversion of its charcoal canvas, chosen so the site is not another dark page.

**Dark scheme (added 2026-11-03, owner's request).** The site follows the system
(`prefers-color-scheme`), light first. Dark is an inversion of roles, not a darkening: canvas
`#15120C`, ink `#F5F1E8`, muted ink `#A89F8D`, accent gold brightens to `#E0B95C`; the blocks
flip to cream `#EFE9DC` with charcoal ink and gold labels cut deeper still, `#7A6232`, so the
12px kicker text clears 4.5:1 on cream (the link gold `#8A6F3C` reaches only 3.9:1; changed
2026-11-09 after an audit); halftone dots become deep gold on cream. Portrait duotone, post graphics,
the demo and the OG image are unchanged. Tokens are written once with `light-dark()`, and
`color-scheme` on the root decides which side applies. A three-state switch (system, light,
dark) sits under the sidebar contact links and in the phone menu; the choice is kept in
`localStorage` under `theme` and applied by an inline script before first paint, so there is
no flash. Nothing stored means "follow the system".

Every colour, size, radius and spacing lives in one token file. No raw values in components.

### Type

- Display and body: Bricolage Grotesque (Google Fonts, self-hosted at build), weights 400,
  500, 800. Name at 800, 72px desktop, letter-spacing −0.04em, line-height .9.
- Mono labels and ids: SF Mono / Menlo system stack. Uppercase mono with letter-spacing for
  section labels only; package ids in mono, normal case.
- Persian: used for one element, the Persian name under the Latin name, at weight 800, set
  in Vazirmatn ExtraBold (SIL Open Font Licence). Since 2026-11-04 the name ships as glyph
  outlines in `src/assets/name-fa.svg`, generated once from the font with opentype.js, so no
  Arabic font is downloaded for five characters; the text stays in the markup, visually
  hidden, for crawlers and screen readers. IranSansX ExtraBold was the first choice, but its
  licence (fontiran.com, read 2026-11-03) states that placing the font file on a server for a
  website requires a registered web licence on fontiran.com in addition to the purchase; the
  owner's copy covers personal installation. Regenerating the outlines from another font is
  the same one-off conversion.

### Layout

Desktop (≥ 1024px): two columns. Left column 320px, sticky to the viewport: Latin name,
Persian name (`lang="fa" dir="rtl"`, gold), portrait, role line, status row,
vertical nav (Work, Open source, Posts, Contact), contact links pinned to the bottom. Right
column scrolls. Active nav item follows the section in view. The two columns together stop
at 1680px and centre, with a hairline on each side (added 2026-11-09 for ultrawide screens,
where the blocks had stretched to 3000px bands); below 1920px nothing changes.

Phone (< 768px): the column collapses to a compact header (small square portrait, status
text, menu), then the name large, role, status row, and the same sections stacked. A fixed bottom
bar holds "Email me" and "Résumé". Tablet between the two: single column, no bottom bar.

Since 2026-12-31 (audit) the same two buttons sit under the status row on desktop and tablet,
because the desktop had the email only as small text at the foot of the column. The column has
to fit the window: below 940px of height the nav folds to two columns, below 872px the
photo moves beside the role line, and below 640px the column scrolls with the page. Those
limits are in em, so larger browser text folds it sooner.

### Homepage sections, in order

1. Lead: "Three apps and a package I shipped. Check every one.", with the gold underline sign
   on "Check every one". (Reworded on 2026-12-31: the first line promised that all four open
   right now, and the Foxhole listing is gone.) (A sub-line that stated the receipts rule was removed on 2026-11-03 at
   the owner's request: the links make the point without a disclaimer.)
2. Four case blocks. Each: a rounded 320px halftone block with the product name as the big word (the block's `h3`, named nowhere else in
   the block), one real artifact (a store card shown as a rounded poster, a phone or desktop
   screenshot, or the live demo), then a caption row: two-sentence description, four
   fact rows in the status row's style (What, Role, Years, Built with), and the receipts column
   of links. (The gold kicker strip and the 01 to 04 numbers were removed on 2026-12-31: the
   strip buried role and years and wrapped to five lines on phones, and the numbers carried no
   order. The kickers quoted below are the record of what the facts replaced.) Order:
   - 01 CorePass. Kicker "Blockchain identity & wallet · live on both stores". Poster: the
     App Store card as published. Receipts: App Store, Google Play, corepass.net.
   - 02 Ring. Kicker "Classifieds marketplace · Mobile Engineer, 2026 –". Poster: the Cafe
     Bazaar card as published. Receipts: Cafe Bazaar, Myket, ring.ir.
     (On 2026-11-03 the owner removed the corner tags into the kickers, then chose the branded
     store cards over cropped screens; the cards appear as themselves, never inside the site's
     own phone frame, so there is no phone inside a phone.)
   - 03 Foxhole Artillery. Kicker "Community tool · open source, 2019". Phone frame with one
     of the app's own Google Play screenshots (the listing itself is gone; the shots survive
     on Google's image host and in the repo README). Receipt: GitHub. Added 2026-11-03.
   - 04 Flutter Password Validator. Kicker "Open source · pub.dev". Big word "Password /
     Validator" on two lines. The phone frame holds the real widget compiled to web, with a
     focused input and no label on the block; the caption carries one bold sentence: "The
     phone is the real widget compiled to web. Type in it." Receipts: pub.dev, GitHub,
     password_rules.
3. "Also shipped" (label note "nothing public to open", was "earlier work" until 2026-12-31,
   when the dates showed two of the three are not earlier): a hairline index, plain text
   where there is nothing public to link (Ting & Heyo, Bfrest, Fediverse video app). No
   numbers, no filler word.
4. "Open source": a compact two-column grid of small cards, each the repo name, one line on
   what it is, and a link. No counts (owner's decision 2026-11-03: the numbers are not large
   enough to carry weight). A row that names an upstream pull request carries its live state
   ("in review", "merged", "closed") fetched at build; the dart-lang/ai row is held back until
   its pull request merges (owner's decision 2026-11-05).
5. "Posts": a hairline index (a two-column grid of full graphics until 2026-12-31, when it
   took more of the page than any work) of the posts that mattered, by reach or by concept: over a
   thousand impressions, or an own release (as of 2026-11-03: Ghost in the Droid, fpdart
   Either, the 700% hashing story, the pr-evidence release and its follow-up). Each row: a
   crop of the real graphic, shown whole on the post's page, the hook line, the month, and a link labelled
   "On LinkedIn ↗" to the original post (was "Original ↗" until the 2026-11-04 writing review). Source is a folder of markdown entries
   with the graphic beside each. Each post also gets its own URL on the site.
6. Contact: "Let's talk." then email, LinkedIn, GitHub, résumé PDF as large underlined links.
7. Footer: "Aref Mozafari · {year}" and "Built by hand · source on GitHub".

### Case-study pages

Same shell. Main column: back link, product title at 84px, one-line tagline, a four-cell
fact row (Role, Period, Stack, Stores), one hero block, then Problem / What I did / Result /
Check it. Result may carry team-measured numbers, phrased as such ("the team measured …").
Short: readable in a minute. Next-project link at the bottom. Ships for the three homepage
products; the builder may ship the homepage first with case-study links disabled in dev
builds only (never a dead link in production).

### Portrait

One photo, square or 4:5, in the sticky column under the name; small square in the phone
header. Treated as a charcoal-and-gold duotone with rounded corners; the halftone grid was
dropped from the portrait on 2026-11-03 because dots over a face read as a joke.
Never a circle, never the LinkedIn Open-To-Work frame. The owner supplies the source file;
the treatment is applied in the build (CSS `mix-blend-mode`/filter or a pre-processed asset,
builder's choice, output must look the same in Safari and Chrome).

### The roaming sign

Carried over from the LinkedIn playbook: exactly one small gold mark per section, in the
outlined-glyph language, a different form each time (underline on a phrase in the lead, a
gold dot before the Posts label). Small; content dominates. The corner spark on the first
block was removed on 2026-11-03 at the owner's request.

### Motion

Almost none. Allowed: the live widget's own feedback as the visitor types; the active nav
item colour change under 200ms; link underline colour on hover; a 250ms cross-fade of the
whole page when the visitor presses the scheme switch (added 2026-11-05, through the View
Transitions API, so browsers without it switch at once). Everything respects
`prefers-reduced-motion`. Nothing animates on load or on scroll.

Navigation between pages is in-page (Astro's ClientRouter, added 2026-11-04): the sidebar,
the compact header and the bottom bar persist across pages, so the portrait and name never
repaint when a post opens. The main column uses the router's default short cross-fade, which
reduced-motion turns off. The page scripts run on every page load event and are idempotent.

## Content rules

- Years of experience is computed, never typed: whole years served since 2018-12-01, rising
  on each anniversary and never before (changed from nearest-year rounding on 2026-11-05),
  computed at build with a one-line client correction so a stale build still shows the right
  number.
- Every number on the homepage is fetched or linked. If a source disappears, the row shows
  the link without the number rather than a stale number.
- Role line: "Senior Mobile Engineer. Flutter, iOS & Android. {N} years shipping production
  apps, SDKs, tools and plugins." (Generalised from a list of domains on 2026-11-03 at the
  owner's request; "tools" added on 2026-11-04.)
- Status row: a one-row file header under the role line, "STATUS · Open to remote roles" in
  section-label mono under a hairline, keys muted and values in ink. The green-dot badge was
  dropped on 2026-11-04: a chip reading "open to work" is the most copied element on
  portfolio sites, and a case file states its status as a field instead. More rows (based,
  notice) can join it when the owner wants them public. The owner cannot relocate; never
  "open to relocation".
- Links open the real thing: store listings, pub.dev, GitHub, LinkedIn post. No dead
  controls. Anything unbuilt is hidden in production builds.

## How it is made

- Astro, static output, zero client JavaScript except: the years correction, the active-nav
  observer, the scheme switch, the demo start button, the phone menu, and the embedded Flutter
  demo. Content collections for posts and case studies.
- Build-time data: an upstream pull request's state from the GitHub REST API, fetched once
  per build when a row names one; a failure leaves the plain note and must not fail the build. (Star and pub.dev
  counts were fetched too until 2026-11-03, when the owner dropped counts from the page.)
- Flutter demo: a small Flutter web app in `demo/` depending on `flutter_pw_validator`
  (published 2.0.0), built with `flutter build web --release` and copied to `public/demo/`
  in CI; the homepage embeds it in an `<iframe>` inside the phone frame, started on approach
  on desktop and by a button below desktop width (the bundle weighs several megabytes, so a
  phone never loads it by scrolling past; changed 2026-11-05), with a static screenshot painted
  under it until then and when JS is off.
- Fonts through Astro's fonts API (`astro.config.mjs`), one preloaded variable woff2.
- Hosting: Cloudflare Pages, connected to the GitHub repo `ArefMozafari/arefmozafari.com`,
  building on push to `main`, custom domain `arefmozafari.com` (nameservers are already on
  Cloudflare; mail stays on iCloud, do not touch MX). Preview deploys per branch.
- SEO: one `h1` per page, in the main column and never in the sidebar, which is kept across
  in-page navigations (on the homepage it is visually hidden), per-page title and description, Open Graph and Twitter card image (the
  generated 1200×630 site card on the home page, the post's own graphic with `og:type`
  article on posts), JSON-LD graph with a `Person` (portrait, Persian `alternateName`,
  sameAs to LinkedIn, GitHub and pub.dev), a `WebSite`, and a `BlogPosting` by that person on
  every post, sitemap with lastmod (post date from the slug, the last commit's date
  elsewhere, so the weekly rebuild claims no change), robots
  with `/demo/` disallowed, canonical URLs, the 404 and the `*.pages.dev` hosts noindexed,
  alt text on every graphic, each post its own URL. A post may carry `searchTitle` and
  `description` for the search snippet; the first paragraph stands in otherwise. Target
  query is the owner's name. (Expanded on 2026-11-04 after the SEO review.)
- Icon: a work block in miniature, charcoal tile with the card radius ratio, the initial "A"
  in the display face as outlines, and the gold dot that signs the page, with a faint cream rule
  so the tile keeps its edge on dark tab bars. Declared ico first (16, 32 and 48px frames),
  then the 32px PNG, then the SVG, plus the 180px touch icon: Google Search reads no SVG
  favicon and takes the first icon it can use, while browsers pick the SVG by its type whatever
  the order (order set 2026-11-09; the scaffold's framework logo was replaced on 2026-11-04).
- Accessibility: semantic landmarks, visible focus, 4.5:1 contrast on cream (muted ink
  `#5A5244` passes; deep gold `#8A6F3C` on cream is for links with underline and for marks,
  never for text on its own, the pressed scheme label included),
  reduced-motion honoured, reading sizes in rem, controls at least 44px high on phones, a
  focused link never under the fixed bar, Persian element marked `lang="fa" dir="rtl"`.
- Repository conventions follow the owner's global working agreement: feature branches
  from `main`, small bisectable commits, no AI attribution, tests first for logic (years
  computation, post loader, data fetch degradation), one combined verify command in
  `package.json` (`npm run verify`: typecheck, format check, test, build).

## Left to the builder

- Exact type scale and spacing tokens below the values given.
- Halftone implementation (CSS radial-gradient vs. SVG pattern) and the portrait duotone.
- Where the demo app's source lives (`demo/` in this repo is the default) and how CI gets
  Flutter (subosito/flutter-action or equivalent on Cloudflare's build, or prebuilt and
  committed under `public/demo/` if Cloudflare's build image cannot run Flutter).
- Open Graph image generation approach.
- Analytics: Cloudflare Web Analytics (no cookie) may be enabled; nothing else.

## Builder-check outcomes (2026-11-03)

Settled by the author after the builder review; marked where the call is the author's.

- **Units.** Unit 1 is the homepage, posts, open-source rows, contact, deploy pipeline and the
  live demo. Case-study pages are unit 2; in unit 1 the block titles are plain text, not
  links, so nothing is dead in production. (Author's call.)
- **Posts.** Only entries whose `post.txt` records a publish are shown; drafts and reskins
  are not. Each shipped post gets hand-written frontmatter (title = hook line, date, LinkedIn
  URL, graphic path, alt text); no parser for the free-form headers. (Author's call.) LinkedIn
  activity ids recovered from the saved profile export for the July 2026 posts:
  700% hashing `7486157038834782208`, Clean Architecture `7488049355980017664`, Ghost in the
  Droid `7488409354807754752`, CorePass shipped `7485338561869799426`, AI tool question
  `7479491437412409344`. URL form: `https://www.linkedin.com/feed/update/urn:li:activity:<id>`.
  September and October post URLs come from the owner.
- **Open-source rows.** flutter_pw_validator, password_rules, pr-evidence, review-findings,
  review-replies, post-merge-cleanup. The upstream contribution
  `https://github.com/dart-lang/ai/pull/731` ("[skills] Add a link command for local skill
  directories", open and awaiting review as of 2026-11-03) returns as a row once it merges;
  until then it is not shown. The earlier flutter/agent-plugins PR #258 was closed unmerged and is not shown. GitHub counts via the REST API,
  pub.dev counts via `https://pub.dev/api/packages/<name>/score` (grantedPoints, likeCount,
  downloadCount30Days; verified reachable 2026-11-03).
- **Receipts verified live 2026-11-03.** CorePass: `apps.apple.com/app/corepass-id/id1644928641`,
  `play.google.com/store/apps/details?id=net.corepass.app`, `corepass.net`. Ring:
  `cafebazaar.ir/app/com.ads.ring`, `myket.ir/app/com.ads.ring`, `ring.ir`. Foxhole:
  `github.com/ArefMozafari/FoxholeArtillery-mobile`. Ting, Heyo and Bfrest: no listing found by
  search; the owner supplies a URL or the row ships without a link.
- **Contact.** `me@arefmozafari.com`, `linkedin.com/in/aref-mozafari`, `github.com/arefmozafari`,
  résumé PDF supplied by the owner (the Google Doc is the source of truth; the Desktop export
  is a fallback).
- **Store screenshots.** Staged by the builder from the public store listings (same rule as
  the LinkedIn playbook: real artifacts only, captured from public pages).
- **Accounts and deploy.** Both GitHub and Cloudflare accounts are the owner's. The builder
  creates the GitHub repo with the owner's approval. The Flutter demo and the site are built
  in GitHub Actions; deploy uses `cloudflare/wrangler-action` with `pages deploy`, which
  needs two repository secrets the owner creates: `CLOUDFLARE_ACCOUNT_ID` and
  `CLOUDFLARE_API_TOKEN` (Pages Write). Custom-domain attach is a one-time step in the
  Cloudflare dashboard by the owner; documented in the README as a hand-off.
- **Years computation start date:** 2018-12-01, confirmed by the owner 2026-11-03.
- **Owner decisions 2026-11-03:** the Posts grid shows every post that is live on LinkedIn,
  including the July 2026 posts and the 700% hashing post (they link to their originals; the
  site itself makes no claim). Ting & Heyo and Bfrest ship as plain-text rows with no link.
  Execution: the author implements the plan in one session, with one independent review of the
  whole branch at the end.

## Decided against, and why

- Whole site in Flutter web: slow first paint, weak SEO and text selection, contradicts
  "built by hand" for the one visitor who reads the source.
- LinkedIn embed iframes for posts: slow, off-palette, break on phones.
- Internal metrics as hero numbers: unverifiable, discounted by sceptical readers.
- A "running live" label on the demo block: the focus ring and the caption sentence do the
  job without a badge.
- Bilingual site: a second design, not a translation; English posts inside a Persian shell
  look half-finished.
- GitHub Pages: no edge functions, no cookie-free analytics, no per-branch previews.
