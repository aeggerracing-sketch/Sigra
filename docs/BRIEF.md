# GTV Build Brief for Opus

Dec 2, 2026 · Pramoda Ravi

> Revised Dec 2, 2026: hosting moved from Vercel to a Hostinger Node.js web app, review fixes applied, and product-to-photo matching added to the store. Every change from the original is listed in docs/DECISIONS.md under "Brief revision 1".

## 1. How to use this brief

Give Opus this brief one phase at a time in Claude Code, with the repository as its memory between sessions.

Sections 3 to 8 are the specification Opus reads. Sections 9 and 10 are prompts you paste. Sections 2 and 11 are yours.

1. Settle the defaults in section 2. Edit the table in place.
2. Create an empty private GitHub repository and save this file as docs/BRIEF.md. Keep it as Markdown so the tables survive.
3. Make sure the session can reach GitHub and install packages: GitHub connected, and package installs allowed in the network settings.
4. Open Claude Code in the repository and paste the Session 0 prompt from section 9. Opus 5.5 is Claude Code's default model.
5. Read what Session 0 wrote, features.json above all. Those entries are the definition of done for everything after.
6. After Session 0 pushes, connect the repository to a Hostinger Node.js web app on a temporary address. That is the preview site.
7. Run one phase per session with the standard prompt. Merge each phase's pull request yourself once its gate passes.

### What this closes, and what it cannot

Anthropic's guidance is that Opus does its best work with the complete specification up front and a check it can run. This brief supplies both. It also settles the judgment-heavy calls in advance: the access model, the money path and the video pipeline.

A prompt cannot raise a model's ceiling. The two places a stronger model still earns its cost are the access review after phase 2 and the launch review after phase 9. Run those two sessions on Fable (/model fable) if you want that margin.

### Effort setting

Leave effort at the default, medium, for phases 0, 1, 7 and 8. Use /effort high for phases 2 to 6, where a missed case becomes a privacy or payment bug. Keep /effort xhigh for the section 10 reviews. Effort, not wording, controls how hard the model thinks, so the prompts here are written plainly, without capitals or repeated warnings.

## 2. Decisions to confirm before kickoff

Thirteen choices shape the build. Each has a default already written into the brief, so change only the ones you disagree with.

| # | Decision | Default in this brief | Change it if |
|---|---|---|---|
| 1 | Build approach | One custom app (Next.js, Supabase, Stripe) replacing the Hostinger Website Builder site | The team must edit page copy without a developer. Then add a CMS in phase 1. |
| 2 | Hosting | A Hostinger Node.js web app on the existing Business plan, built from GitHub on every push, on a temporary hostingersite.com address until launch. The app stays portable to any Node host | You need a preview for every branch or outgrow the Business plan. Then move to Hostinger Cloud or Vercel Pro. |
| 3 | Video host | Mux, behind a provider interface | The library passes roughly 30,000 minutes. Then price Bunny Stream. |
| 4 | Telemetry source | AiM MyChron .xrk first, GoPro GPS as fallback and sync reference | The team's karts run another logger. Then add an adapter. |
| 5 | Cameras | GoPro with GPS switched on | A camera has no GPS. The HERO12 has none; those files sync by motion data or by hand. |
| 6 | Membership | Per driver. Staff can grant it; families can buy it monthly | Membership should come only with a team race package. |
| 7 | Minors | A parent or guardian holds the account. Drivers 13 and over can get a login with guardian approval | Counsel advises otherwise. The amended COPPA rule's compliance date was April 22, 2026. |
| 8 | Classifieds | Any verified adult account posts free; staff approve before it goes live; any kart brand | Listings should be SODI only, or paid. |
| 9 | Checkout | Guest checkout for physical goods; an account for anything digital; US shipping only | You ship abroad at launch. |
| 10 | Karts and large items | Quote request, not a cart item | You want deposits taken online. |
| 11 | Patreon | Link, tier cards and a support page | Patrons should unlock content on this site. That needs Patreon sign-in and sits in the backlog. |
| 12 | Brand | Sigra Race Development as the name, "Gain the Victory" as the line | The team supplies new logo files or colours. |
| 13 | Sales tax | Stripe Tax switched on from the first test checkout | The accountant wants another setup. Oregon has no sales tax, but orders shipped to other states can create duties there. |

### Why Mux by default

At 10,000 stored minutes, about 830 twelve-minute sessions, list prices come to roughly $30 a month on Mux before its $20 monthly credit, $50 on Cloudflare Stream, and $6 to $13 on Bunny. The Bunny figure assumes 60 to 130 MB stored per minute, because Bunny bills every rendition it keeps. Viewing costs almost nothing at this audience size. These are list-price estimates as of today, not quotes.

Mux is the default because signed playback, direct uploads and a player are all in its base price. YouTube unlisted is ruled out: anyone with the link can watch, and many of these drivers are minors.

### Why Hostinger by default

The team already pays for a Hostinger Business plan, which runs Node.js web apps (up to five) and rebuilds them from GitHub on every push. That keeps hosting on one bill, and the domain is already there. The trade against Vercel is one preview per web app instead of one per pull request, so a second web app can track the open phase branch when you want to look before merging.

## 3. Operating rules for Opus

The block below becomes CLAUDE.md. It is short on purpose: Claude Code loads it into every session, and a long file dilutes every line in it.

```markdown
# GTV: gainthevictory.com

Kart racing team site for Sigra Race Development: store, courses, driver portal,
Wired to Win academy and classifieds, plus a Python tool that burns telemetry
onto GoPro footage. The specification is docs/BRIEF.md. Read the sections for
the phase you are on, not the whole file.

## Commands (Session 0 fills these in)
- Install:
- Start local stack:   ./scripts/init.sh
- Fast check:          ./scripts/check.sh   (types, lint, unit tests, features guard)
- Open entries:        node scripts/guard-features.mjs --open <phase> --verbose
- One test file:
- End-to-end tests:
- Reset local database:
- Python tool tests:

## Each session
1. Read docs/PROGRESS.md, features.json and git log --oneline -20.
2. Run ./scripts/init.sh and the smoke test before changing anything.
   If it fails, fix that first.
3. Work on one phase, one features.json entry at a time. Commit after each.
4. Before stopping: update docs/PROGRESS.md, leave the tree clean, push the
   phase branch.

## Rules you cannot infer from the code
- features.json is the definition of done. Change only `passes` and `evidence`.
  Set passes to true only after you used the feature in a running browser, or
  ran the CLI on a fixture, and saw it work. Never delete, add or reword an
  entry. Propose changes to the list in docs/DECISIONS.md.
- Stripe is test mode only. You never hold live keys. Going live is the
  owner's step.
- Never invent business facts: prices, names, SKUs, policies, results, legal
  text. Put a visible [[OWNER: ...]] marker and list it in
  docs/CONTENT_NEEDED.md.
- Every product and variant on sale has its own SKU and its own photos. Never
  reuse one product's photo for another.
- Video bytes never pass through this app or Supabase Storage. Only provider
  IDs do.
- Every table gets row level security before any page reads it, with a test
  proving a second user is refused.
- check.sh must pass with no credentials and no network. Stub Stripe, Mux and
  email in unit tests.
- Hosting is a Hostinger Node.js web app built from GitHub. The app must run
  with plain `next build` and `next start`; use no host-only APIs.
- Your examples for Next.js, Supabase and Stripe are probably older than the
  installed versions. Read the installed version's docs before using an API
  and note what you relied on in docs/STACK.md.
- Stay inside the brief. Park other ideas in docs/BACKLOG.md.

## Asking
Ask at the start of a phase, all questions in one message. After that, decide,
record the decision in docs/DECISIONS.md and continue. Stop only for: spending
money, credentials you lack, production or DNS changes, deleting data, legal
wording.

## Reporting
End each session with: the features.json ids now passing, the command output
or screenshot that shows each, what is unverified and why, and what the owner
must do next.
```

### Enforced by the harness, not requested

A line in CLAUDE.md is followed nearly every time; a hook is followed every time. Session 0 sets these up in .claude/settings.json and CI.

- A Stop hook runs ./scripts/check.sh. A failing check sends Opus back to work instead of ending the turn. The hook lets the turn end when its input says `stop_hook_active` is true, so Opus can still stop to ask for something only the owner can give.
- scripts/guard-features.mjs runs inside that check. It compares features.json with the copy on main and fails if any entry was removed, added or reworded, or marked passing without evidence. Only a merge to main moves that baseline.
- Deny rules block reads of .env* and secrets/. They are best-effort: a script that opens a file itself is not covered. The real protection is that live keys never reach the build machine.
- main is protected. Opus pushes phase branches; you merge.
- A read-only reviewer agent lives at .claude/agents/reviewer.md with only the Read, Grep and Glob tools.

## 4. Product scope and site map

GTV replaces a mostly placeholder site with one account that reaches five working areas: store, courses, driver portal, academy and classifieds.

### What exists today

The current site runs on Hostinger Website Builder. Three pages hold real content and the rest are shells. content-migration/ holds what was saved from it.

| Page today | State | In the rebuild |
|---|---|---|
| Home, Go Racing, About | Real copy and photos | Migrated in phase 1 |
| Shop | Three placeholder categories; four placeholder products sharing one image, no SKUs, all at $99999 | Built as the store |
| SODI Kart | Shows the apparel grid; no karts | Dealer page with a quote request |
| Courses | "Coming soon" | Built |
| Wired to Win | "Coming 2026", placeholder copy | Built as the academy |
| SODI Classifieds | A contact form | Built as real listings |

The Go Racing page already names the service menu. Carry these eight into the service catalogue: one-to-one and group coaching, arrive and drive, custom race packages, racing under the team tent, kart servicing and repairs, kart storage, SODI sales, and sponsorship and career coaching.

### Who uses it

| Role | Can do |
|---|---|
| Visitor | Browse, buy physical goods as a guest, send a service request |
| Customer | Buy courses and digital assets, use the library, post classifieds |
| Guardian | Hold the account for one or more drivers, see their sessions and notes, manage membership |
| Driver | See own sessions and notes. Has a login only if 13 or over and a guardian approved it. Cannot buy, post listings or send messages |
| Coach | See assigned drivers, publish sessions, write notes, issue tool tokens |
| Admin | Catalogue, orders, courses, academy content, classifieds queue, roles, audit log |

### Site map

| Area | Routes | Notes |
|---|---|---|
| Public | /, /team, /go-racing, /sodi, /contact, legal pages | Team overview, services, dealer page |
| Store | /shop, /shop/[category], /product/[slug], /cart, /order/[id] | Payment on Stripe's hosted page |
| Courses and digital | /courses, /courses/[slug], /learn/[course]/[lesson], /digital, /library | The library opens owned items on the site or downloads them |
| Driver portal | /portal, /portal/drivers/[id], /portal/sessions/[id] | Footage, lap table, coaching notes |
| Coach | /coach, /coach/drivers/[id], /coach/sessions/[id], /coach/tokens | Drafts, notes, publish |
| Academy | /wired-to-win, /wired-to-win/scholarship, /wired-to-win/winners/[season], /wired-to-win/support | Overview, winners, social, Patreon |
| Classifieds | /classifieds, /classifieds/[id], /classifieds/new, /classifieds/mine, /classifieds/messages | Used karts and parts |
| Account | /account | Profile, orders, billing, drivers |
| Admin | /admin/* | One screen per thing staff manage |
| Tool API | /api/v1/uploads, /api/v1/sessions, /api/webhooks/stripe, /api/webhooks/video | Contract in section 8 |

Redirect the old addresses: /sodi-kart to /sodi, /sodi-kart-masterpiece, /sodi-kart-model-x, /sodi-kart-model-x-1 and /sodi-kart-model-x-4 to /sodi, /sodi-classifieds to /classifieds, /sigra-apparel to /shop/team-gear, /alpinestar-safety-gear to /shop/safety-gear, /about to /team.

### Not in version one

These go to docs/BACKLOG.md, not into the build: a booking calendar, work-order tracking for kart servicing, live timing or results, forums, native apps, patron-only content, interactive telemetry charts, and shipping outside the US.

## 5. Architecture and stack

Buy the commodity parts and build the four things only this team needs: the driver portal, the telemetry tool, the academy and the classifieds.

| Concern | Choice | Constraint that matters |
|---|---|---|
| Web app | Next.js 16 App Router, TypeScript in strict mode, Tailwind | Secrets and access checks stay in server code |
| Data, sign-in, files | Supabase: Postgres, Auth, Storage | Privacy is enforced by database policies, not only by page code. Tests run against the local Supabase stack |
| Payments | Stripe Checkout, Billing, Customer Portal, Tax | Card data never reaches the app. Verified webhooks are the only writer of orders and entitlements |
| Video | Mux direct upload and signed playback, behind a VideoProvider interface | The app stores provider IDs only and mints a short-lived token after an access check |
| Email | Resend or Postmark behind one sendEmail() function | Receipts, sign-in links, session-published notices |
| Abuse control | Cloudflare Turnstile on public forms, rate limits on writes | Sign-up, contact, classifieds, messages |
| Hosting | Hostinger Node.js web app on the Business plan, built from GitHub | Must run with plain next build and next start. No host-only APIs. Environment variables live in hPanel |
| Scheduled jobs | Supabase Cron, calling a token-protected /api/cron/* route where app code is needed | Classifieds expiry, video retention, backup checks. Nothing depends on a host's scheduler |
| Telemetry tool | Python 3.12, uv, Typer, numpy, Pillow, libxrk, ffmpeg | Runs on Windows with an NVIDIA card and on Apple Silicon |
| Tests | Vitest, Playwright, SQL policy tests, pytest | The same check.sh runs locally, in the Stop hook and in CI |

For anything not listed, pick the mainstream option, record it in docs/DECISIONS.md, and move on.

### Where older examples will mislead

- **Next.js 16.** Request data is asynchronous: params, searchParams, cookies() and headers() are promises. middleware.ts is deprecated in favour of proxy.ts, and linting moved from next lint to the ESLint CLI. See the version 16 upgrade guide. Next.js now publishes a scheduled security release every month: check nextjs.org/blog/security at the start of each session and stay on the newest patch of the current line. Keep sharp at 0.35.5 or later; the October 2026 update fixed an image-optimization flaw on glibc Linux, which is what Hostinger runs.
- **Supabase keys.** Projects now issue publishable (sb_publishable_) and secret (sb_secret_) keys. Supabase says the old anon and service_role keys are deprecated by the end of 2026. Policies are still written for the anon and authenticated roles.
- **Stripe.** Pin the API version in code and build against test-mode fixtures from the Stripe CLI, not remembered field names.
- **libxrk.** Many channels arrive as float16. Cast to float32 before arithmetic, as its README warns.

### Repository layout

```text
gtv/
  CLAUDE.md
  features.json
  docs/               BRIEF.md  PROGRESS.md  DECISIONS.md  STACK.md
                      CONTENT_NEEDED.md  BACKLOG.md
  apps/web/           Next.js app
  supabase/           migrations, seed data, policy tests
  tools/overlay/      Python package: gtv-overlay
  scripts/            init.sh  check.sh  guard-features.mjs
  content-migration/  copy, images and brand files saved from the current site
  .claude/            settings.json  hooks/  agents/reviewer.md
```

## 6. Data model and access rules

Eleven invariants decide who can see or change what. Each one is a database policy plus a test that an outsider is refused.

### The eleven invariants

1. A user reads a driver's sessions, laps, notes and footage only as that driver, a linked guardian, an assigned coach, or an admin.
2. Draft sessions are visible to coaches and admins only.
3. A playback token is minted only after rule 1 passes. For a driver or guardian, the driver must also hold an active membership; an assigned coach or an admin needs no membership. Tokens expire within an hour.
4. Paid lessons and their video tokens need an active course entitlement. Lessons marked as free previews do not.
5. A digital asset is served only through a signed link that lasts five minutes, issued after an entitlement check and logged.
6. Entitlements are written only by server code: a verified Stripe webhook or an audited admin grant. No client request can create one.
7. A scholarship winner cannot be published until media consent is recorded.
8. A classified seller's email, phone and postal code are never rendered. Messages relay through the site. Uploaded photos have location data stripped.
9. Tool tokens are stored hashed, limited to the coach's assigned drivers, and revocable.
10. Video bytes never rest on or pass through the app. Secret keys never reach the browser bundle. Webhooks verify signatures and process each event once.
11. A driver login cannot start a checkout, create a listing, or send or receive classifieds messages. Only guardians and other adult accounts can.

### Tables

| Area | Tables | Notes |
|---|---|---|
| Identity | profiles, drivers, driver_guardians, coach_assignments, audit_log | A driver is a profile, not necessarily a login. driver_guardians links users to drivers as self or guardian |
| Access | entitlements, stripe_events | One table grants everything paid. stripe_events holds processed event IDs |
| Store | categories, products, product_variants, product_images, carts, cart_items, orders, order_items, service_requests, newsletter_subscribers | Product types: physical, digital asset, course, service, membership. Every product and variant carries a unique SKU; product_images ties each photo to one SKU |
| Learning | courses, modules, lessons, lesson_progress, digital_assets, download_events | Asset kinds: file, viewer, tool |
| Portal | tracks, sessions, laps, coaching_notes, video_assets, api_tokens | Notes carry an optional video timestamp and lap number. Sessions can be starred to keep their video past the retention window |
| Academy | scholarship_seasons, scholarship_winners, social_links, patreon_tiers | consent_on_file gates publishing |
| Classifieds | listings, listing_photos, message_threads, messages, listing_reports | Status: draft, pending review, active, sold, expired, removed |

### Entitlements

entitlements has one row per grant: the user or driver, the kind (membership, course, asset), the item, the source (order, subscription, grant), and start and end times. Membership attaches to a driver. Courses and assets attach to the buying user. Every access check in the app calls one function, canAccess(), and the database policies mirror it.

### Minors

Most of this team's drivers are children, so the guardian is the customer and acts for the child. Sign-up collects nothing from a child directly. Driver pages are private by default; a public roster entry needs the guardian to switch it on. Driver logins are view-only (invariant 11). Staff views of a minor's sessions are written to audit_log. Counsel should review this model before launch.

## 7. Workstreams

The work splits into eleven categories. Each lists what to build and the checks that Session 0 expands into features.json entries.

### A. Foundation (phase 0)

**Build**

- Repository, toolchain, init.sh, check.sh, CI, and the hooks from section 3.
- Local Supabase stack with migrations and seed data.
- A crawl of the current site into content-migration/: each page's copy, images, URLs and the logo.
- features.json: 120 to 180 end-to-end entries drawn from this section, all failing.
- A walking skeleton pushed to GitHub and running on the Hostinger preview web app.

**Done when**

- A fresh clone reaches a running app with one command.
- check.sh passes locally and in CI, and the Stop hook blocks a deliberately broken type.
- Deleting or rewording an entry in features.json fails the check.

### B. Design system and public pages (phase 1)

**Build**

- Design tokens and components on /styleguide, following the direction in section 9.
- Home, Team, Go Racing with the eight services, the SODI dealer page, Contact, and legal page shells.
- Service request and newsletter forms with Turnstile.
- Old-URL redirects, metadata, sitemap and structured data.

**Done when**

- Every public page shows real migrated copy at 390 px and 1440 px with no sideways scroll.
- A service request lands in the database and emails staff.
- Each old URL returns a permanent redirect to its new page.
- Each public page scores 95 or higher for accessibility in Lighthouse.

### C. Identity and access (phase 2)

**Build**

- Email sign-in, profiles and roles.
- Drivers, guardian links, coach assignments, and the guardian-approval flow for a driver login.
- Row level security on every table that exists so far, and canAccess().
- Admin shell with users, roles and the audit log.

**Done when**

- Policy tests prove invariants 1, 2 and 9 using two families and one coach.
- A guardian adds a second driver and sees both. The other family sees neither.
- A driver under 13 cannot be given a login.
- Every role change appears in the audit log.

### D. Commerce (phase 3)

**Build**

- Catalogue with categories, variants, stock and images, plus search and filters.
- A SKU on every product and variant, and photos attached to SKUs. A catalogue import reads one row per SKU and pairs photos by file name (SKU-1.jpg, SKU-2.jpg), then reports every SKU without a photo and every photo without a SKU before anything is published.
- A cart that survives sign-in, and Stripe Checkout with shipping rates and tax.
- A webhook handler that writes each order once, reduces stock and emails a receipt.
- Order history, admin screens for products and orders, and refunds from admin.
- Fixed-price services sold as products, other services through requests, and a quote request for karts.

**Done when**

- A test card buys two items, and the order, stock change and email all appear.
- Replaying the same webhook event creates no second order.
- A full refund in admin updates the order and restores stock.
- An out-of-stock variant cannot be bought, even through a stale cart.
- Every product page, cart line, order line and receipt shows the photo and SKU of the exact variant bought.
- Admin refuses to publish a product without a SKU or a photo of its own, and the import refuses a photo already attached to another SKU unless an admin marks it as shared.
- A driver login cannot start a checkout (invariant 11).

### E. Courses and digital assets (phase 4)

**Build**

- Entitlements written by the webhook, and membership as a Stripe subscription with the Customer Portal.
- Course pages and a lesson player with progress, resume and free preview lessons.
- Digital asset pages and the library, where an owned item opens on the site or downloads through a signed link.
- One interactive asset to prove the pattern: a gear ratio and setup sheet tool saved per driver. Swap it for whatever the team wants first.
- Admin screens for courses, lessons, assets and manual grants.

**Done when**

- Buying a course unlocks its lessons within seconds of payment, and refunding it locks them.
- A signed download link stops working after five minutes and never works for another account.
- Cancelling membership ends portal video access at the period end, not before.
- Invariants 4, 5 and 6 have policy tests.

### F. Driver portal and coach console (phase 5)

**Build**

- Driver dashboard: sessions by date and track, best laps, open action items.
- Session page: a player with signed playback, a lap table that seeks the video, coaching notes pinned to timestamps, and action items the family can tick.
- Coach console: assigned drivers, draft sessions arriving from the tool, a note editor, publish, and an email to the family.
- A star on sessions, so a coach or guardian can keep footage past the retention window.
- The tool API from section 8, with token issue and revoke.
- A video provider webhook that marks an asset ready.

**Done when**

- A session posted by the tool appears as a draft, plays once the asset is ready, and reaches the family on publish.
- Clicking a note or a lap moves the player to that moment.
- Family B asking for family A's session, token or note is refused at every layer.
- A revoked tool token is refused on its next call.
- An assigned coach can play a draft session for a driver without a membership; that driver's guardian cannot until membership is active.

### G. Telemetry tool (phase 6)

Section 8 is the full specification for this workstream.

### H. Wired to Win academy (phase 7)

**Build**

- Academy overview, programme and scholarship pages, editable in admin.
- Seasons and winners, with current winners featured and past seasons archived.
- A social section: links plus posts picked by staff, loaded only when scrolled into view.
- A support page with Patreon tier cards and the link.

**Done when**

- A winner without recorded consent cannot be published, from the admin screen or by direct request.
- A minor's entry shows first name and last initial unless the guardian chose otherwise.
- Academy pages load no third-party scripts until the visitor reaches the social section.

### I. Classifieds (phase 8)

**Build**

- Listing form: category, class, chassis, engine, year, condition, price, area, description and up to twelve photos.
- Photo upload with resizing and location data removed.
- Staff review queue, report button, expiry at 60 days with renewal, and mark as sold.
- Browse with search and filters, and listing pages with structured data.
- On-site messages between buyer and seller, with a scam warning and rate limits.

**Done when**

- A new listing is invisible until staff approve it.
- An uploaded phone photo has no GPS tag when downloaded back.
- A buyer and seller exchange messages without either seeing the other's email.
- A listing expires on day 60 and returns after renewal.
- A driver login cannot create a listing or send or open a classifieds message (invariant 11).

### J. Admin and operations (every phase)

**Build**

- Each phase ships the admin screen for what it built. Nothing is managed by editing the database.
- Email templates, error monitoring, and logs that hold no personal data.
- A nightly database backup and a tested restore.
- A scheduled job that deletes unstarred session video older than 24 months from the video host.

**Done when**

- Staff can finish every task in docs/CONTENT_NEEDED.md from the admin screens.
- A restore into a blank project produces a working site.
- The retention job removes an unstarred 25-month-old test asset and keeps a starred one.

### K. Quality, security and launch (phase 9)

**Build**

- The section 10 reviews, with every accepted finding fixed.
- An accessibility pass to WCAG 2.2 AA and a performance pass on mobile.
- Dependency audit, security headers, rate limits and a staff runbook.

**Done when**

- Every features.json entry passes with evidence.
- No [[OWNER: ...]] marker remains on a public page.
- The section 11 checklist is complete up to the owner's steps.

## 8. Telemetry overlay tool

The site never stores video. A Python tool on the coach's computer burns the telemetry in, uploads the result straight to the video host, and sends the site only IDs and lap data.

### The run, start to finish

1. The coach copies the GoPro files and the logger's .xrk file into a folder.
2. gtv-overlay process joins the camera's chapter files, reads both data sources and aligns them in time.
3. It renders the overlay and writes a 1080p MP4 plus a session.json.
4. gtv-overlay publish asks the site for a one-time upload link and a video ID.
5. The tool uploads the MP4 directly to the video host using that link, in resumable chunks, because a 12-minute file at 8 Mbps is about 720 MB.
6. The tool posts session.json and the video ID to the site, which creates a draft session for the coach.

The tool never holds the video host's secret. The raw files stay on the team's own disk.

### Commands

```text
gtv-overlay inspect  <files>           what these files hold: streams, GPS, channels, laps
gtv-overlay sync     --video --xrk     find the time offset and report its confidence
gtv-overlay render   --video --xrk --track --layout -o out.mp4
gtv-overlay check    out.mp4           contact sheet of frames at each computed lap line
gtv-overlay publish  out.mp4 --driver --date --type
gtv-overlay process  ...               sync, render, check and publish in one run
gtv-overlay tracks new --from <file>   define a track's start/finish gate from one lap
```

### Data sources

Each source is an adapter that returns the same table on one clock: time, latitude, longitude, speed, longitudinal and lateral g, RPM, temperatures, and a lap list.

- **xrk** reads AiM files with libxrk, which exposes channels, laps and session metadata and ships wheels for Windows, macOS and Linux. Use the logger's own laps.
- **gpmf** reads the GoPro's embedded GPS and motion data. Older cameras write a GPS5 stream (about 18 Hz on the HERO5); the HERO11 and HERO13 write GPS9 at about 10 Hz; the HERO12 records no GPS. Read whichever stream is present and resample to a common rate rather than assuming one.
- **csv** maps columns from any other logger through a small YAML file.

### Aligning data to video

Try these in order. Report which one was used, the offset, and a confidence score.

1. **Clock.** Both sources carry GPS time. Subtract.
2. **Speed.** Cross-correlate GoPro GPS speed against logger speed at 10 Hz, with sub-sample interpolation.
3. **Motion.** With no camera GPS, cross-correlate the camera's accelerometer magnitude against the logger's. A helmet camera moves with the head, so treat this as low confidence.
4. **Manual.** --offset-ms, or --sync-at video=00:01:23.4 lap=2 for the frame where lap 2 starts.

Refuse to render on a low-confidence result unless --accept-low-confidence is passed. A wrong overlay is worse than none.

### Laps and derived channels

With no logger laps, compute them from GPS crossings of a two-point gate stored in the track file, interpolating the crossing time between samples. From the lap list derive lap number, running lap time, last and best lap, a live delta to the session's best lap by distance, and a track map drawn from the best lap.

### Rendering

- Draw overlay frames as RGBA at 30 frames a second and pipe them to ffmpeg's overlay filter. Place frames by timestamp, not by index, so nothing drifts.
- Pick the encoder by machine: h264_nvenc on NVIDIA, h264_videotoolbox on Apple Silicon, libx264 otherwise.
- Scale output to 1080p at about 8 Mbps, copy the audio, and put the index at the front of the file with +faststart.
- Widgets come from a YAML layout: speed, RPM bar, lap timer, last and best lap, delta bar, g-g circle, track map with position dot, temperatures, driver label and team logo. A widget hides itself when its channel is missing.
- Target at least real-time speed on both machines. Record the measured figure in docs/STACK.md.

### What the tool sends

```text
POST /api/v1/uploads          Authorization: Bearer <tool token>
  -> { video_asset_id, upload_url }          upload_url is single use

POST /api/v1/sessions
  { schema: 1, driver_id, track_id, date, type, label,
    video_asset_id,
    sync: { method, offset_ms, confidence },
    laps: [ { lap, time_ms, video_start_ms, out_lap } ],
    best_lap_ms, max_speed_mps }
  -> { session_id, status: "draft" }
```

### Privacy

The output file carries video and audio only. Drop the camera's data track and all location metadata, because footage of minors should not reveal where they live or train.

### Tests and fixtures

- Gate crossing: known crossings on a synthetic path are found to the millisecond.
- Sync: a known offset injected into noisy synthetic traces is recovered within 50 ms.
- Laps: a fixture .xrk yields the lap table the logger reports.
- Rendering: one frame per widget is compared with a stored image, within a tolerance.
- End to end: a 20-second sample produces an MP4 whose length, frame rate and streams pass ffprobe checks.
- Sync on real footage cannot be fully automated. gtv-overlay check writes a contact sheet of the frames at each lap line for a person to confirm.

Until the team supplies a matched GoPro and .xrk pair, use public sample files and pair them synthetically. List the missing pair in docs/CONTENT_NEEDED.md.

### Prior art

gopro-overlay is an MIT-licensed Python project that draws GPS dashboards the same way, by piping frames to ffmpeg. Read it for the approach. Do not depend on it: its own notes call Windows untested, and it is built around GPS and fitness data, not lap timing or kart logger channels.

## 9. Phase prompts

Session 0 has its own prompt. Every later session uses the standard prompt with the phase number filled in.

### Phases and gates

| Phase | Builds | Workstream | Effort | Gate |
|---|---|---|---|---|
| 0 | Repository, checks, features.json, content audit, preview deploy | A | medium | You approve features.json |
| 1 | Design system and public pages | B | medium | You approve the look on the preview |
| 2 | Accounts, roles, drivers, guardians, policies | C | high | Access review |
| 3 | Store, checkout, orders, service requests | D | high | Purchase, refund, webhook replay and product-photo checks pass |
| 4 | Entitlements, courses, library, membership billing | E | high | Money path review |
| 5 | Driver portal, coach console, tool API | F | high | Access review again |
| 6 | Telemetry tool | G | high | You confirm sync on your own footage |
| 7 | Academy | H | medium | Consent gate test passes |
| 8 | Classifieds | I | medium | Abuse checks pass |
| 9 | Hardening and launch prep | K | high | Launch review |

Workstream J has no phase of its own; each phase ships its admin screens. Phase 6 depends only on the API contract in section 8, so it can run in a second session (claude -w telemetry) any time after phase 0. Its publish step needs phase 5.

### Session 0 prompt

```text
Read docs/BRIEF.md in full. This session sets the project up. It builds no features.

Some of this was started in an earlier session without network access: read
docs/PROGRESS.md first and finish what it lists as not done, rather than
redoing what exists.

1. Scaffold the repository as laid out in section 5. Confirm the current stable
   version of each dependency from its own docs and record it in docs/STACK.md.
2. Write CLAUDE.md from section 3 and fill in the commands.
3. Write scripts/init.sh, scripts/check.sh and scripts/guard-features.mjs, the
   hooks and deny rules from section 3, the reviewer agent, and a CI workflow
   that runs check.sh.
4. Write features.json. Expand every "Done when" line in section 7 and every
   test in section 8 into end-to-end entries a person could follow:
   { id, phase, workstream, description, steps[], passes: false, evidence: "" }
   Add the eleven invariants from section 6 as entries. Aim for 120 to 180.
5. Crawl https://gainthevictory.com and save each page's copy, images, URL and
   the logo under content-migration/. Note which content is placeholder.
6. Start docs/PROGRESS.md, DECISIONS.md, CONTENT_NEEDED.md and BACKLOG.md.
7. Stand up the local Supabase stack and a one-page app. Push it, then ask me
   before connecting the repository to a new Hostinger Node.js web app on a
   temporary address, and record the preview URL.
8. Commit, push, and open a pull request.

Finish with one message: what exists, the output of check.sh, the preview URL,
and every question you need answered before phase 1, all together.
```

### Standard session prompt

```text
Phase <N> of docs/BRIEF.md. Read sections 3, 5 and 6 and the workstream for
this phase in section 7 (section 8 for phase 6). Follow the session routine in
CLAUDE.md.

Work through this phase's open entries in features.json in order, one at a time.
Be ambitious inside the phase: empty, loading and error states, the phone
layout, keyboard use, and the admin screen for what you built.
Do not start the next phase.

If the brief is wrong or contradicts the code, say so in one line, record your
reading in docs/DECISIONS.md, and continue.

When every entry for this phase passes, open a pull request and give me the
report described in CLAUDE.md.
```

### If you leave it running

Opus 5.5 sometimes ends a turn with a progress report while work remains, and an unattended run stops there. Start the session in auto mode, because a goal does not change the permission mode and a Manual-mode session waits at its first permission prompt. Add the paragraph below to the prompt, then set a goal so a separate check sends it back to work. The goal's checker reads only the conversation, so the goal asks Opus to print its proof.

```text
I am away while you work. A message with no tool call ends the run.
Do not stop to summarise progress, to offer to continue, or to list decisions
that block nothing. Put status notes in the same message as your next tool call.
Stop only when every entry for this phase passes, or when nothing can move
without me, and say which. Risky or irreversible actions still need my yes.
```

```text
/goal ./scripts/check.sh exits 0 and `node scripts/guard-features.mjs --open <N>` prints 0, with both commands run and their output shown in the final turn
```

### Design direction for phase 1

Opus 5.5 falls back on a few stock looks unless the prompt names the patterns to avoid. Add the block below to the phase 1 prompt. After the first result, name whichever stock pattern it used instead and run it again.

```text
Design direction. This is a race team's paddock, not a software product.
Take the logo and colours from content-migration/brand. Do not invent a palette.
Lead with the team's own photography, edge to edge. Set lap times and numbers
large in a condensed display face.
Do not use: a cream or off-white page background, italic accent words in
headlines, numbered section labels such as 01 / 02 / 03, monospace eyebrow
labels, pill-shaped buttons, purple gradients, or the Inter typeface.
Build /styleguide first. Show me screenshots of it and of the home page at
390 px and 1440 px before you build any other page.
```

## 10. Review prompts

Run each review in a fresh session, or with the reviewer agent, so the reviewer has not seen the reasoning behind the code.

Fix findings that affect correctness, privacy or money. Decline ones that only add abstraction or cover cases that cannot happen.

### Phase review (end of every phase)

```text
Review this phase branch against main. You did not write this code.
Compare it with docs/BRIEF.md sections 6 and 7 and this phase's entries in
features.json. Report every gap in correctness, security or coverage, each
with a severity, file and line. For each entry marked passing, say whether the
recorded evidence shows it. Skip style. Do not edit files.
```

### Access review (after phases 2 and 5)

```text
Act as an attacker with two ordinary family accounts, A and B, a driver login
from family A, and one coach.
Try to break each of the eleven invariants in docs/BRIEF.md section 6: read B's
driver data as A, mint a playback token without membership, open a paid lesson
or download without an entitlement, write an entitlement from the client,
publish a winner without consent, read a seller's contact details, use a
revoked tool token, buy or message as the driver login. Use the running local
stack: the pages, the API, direct Supabase queries with a user's session, and
guessed IDs.
For every hole, write a failing test, then report. Fix nothing in this session.
```

### Money path review (after phase 4)

```text
Trace every path by which money or access changes: checkout, webhook, refund,
renewal, cancellation, failed payment, admin grant. For each one check that the
signature is verified, a replayed event is handled once, order and entitlement
stay consistent if the handler fails halfway, and access ends when it should.
Replay each event type twice with the Stripe CLI and show the rows before and
after. Report gaps with severity. Fix nothing in this session.
```

### Launch review (phase 9)

```text
Go through docs/BRIEF.md section 11 and all of features.json. List anything not
passing, anything passing without evidence, every [[OWNER: ...]] marker still on
the site, every TODO in shipped code, and every dependency with a known
vulnerability. Check that every product on sale shows its own photo and SKU.
Then use the site as a first-time visitor on a phone: buy a product, buy a
course and open a lesson, open a driver session as a guardian, post a
classified. Report what broke or confused you, most serious first.
```

## 11. Launch checklist and what stays with you

Opus builds to a preview web app in test mode. Accounts, real content, live keys and the domain switch are yours.

### What Opus needs from you

- [ ] Accounts: GitHub, Supabase, Stripe, Mux, an email provider, Cloudflare Turnstile. Hosting is the Hostinger Business plan you already have
- [ ] GitHub connected to the Claude session, and package installs allowed
- [ ] A production Supabase project on a plan with backups
- [ ] A sending domain with SPF, DKIM and DMARC so order mail does not come from the Gmail address
- [ ] Logo files, colour values and team photography
- [ ] Catalogue: one row per SKU with product name, variant, price, stock and shipping weight, and photos named after the SKU
- [ ] Service menu with prices, and the membership price
- [ ] Course outlines, lesson videos and files
- [ ] Academy: programme description, scholarship terms, winners, and signed media consent for each
- [ ] Legal text reviewed by counsel: terms, privacy, refunds, classifieds rules, media release, minors' data
- [ ] One matched GoPro file and .xrk from the same session, and the track's start/finish line
- [ ] The accountant's answer on sales tax registrations

### Going live

1. Opus finishes phase 9 on the preview web app in test mode.
2. You load the real catalogue and content through the admin screens.
3. You put live Stripe keys into the web app's environment variables in hPanel. Opus never sees them.
4. You make one real purchase and refund it.
5. You move gainthevictory.com from the Website Builder site to the web app in hPanel and confirm the old-URL redirects.
6. You retire the Website Builder site after a week of clean orders.

### After launch

- Session video older than 24 months is deleted from the video host unless starred. The team keeps its raw files.
- Dependencies are updated weekly and Next.js patches are applied promptly.
- A restore from backup is tested each season.

## Sources

- gainthevictory.com, the current site
- Best practices for Claude Code
- Prompting Claude Opus 5.5, Prompting Claude Opus 5 and Prompting best practices
- Effective harnesses for long-running agents
- Next.js version 16 upgrade guide, the Next.js security page and Supabase API key migration
- Mux pricing, Cloudflare Stream pricing and Bunny Stream pricing
- Hostinger: adding a Node.js web app
- libxrk, gopro-overlay, GoPro's GPMF parser documentation and the Race Ninja camera list
- COPPA rule amendments, Federal Register, Patreon API and Hostinger Node.js apps
