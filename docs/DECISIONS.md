# Decisions

Newest first. Each entry says what was decided, why, and who decided.

## 2026-12-02 · Session 0, part 1 (no network)

### Hosting moves to a Hostinger Node.js web app (owner)

The owner chose to host on the existing Hostinger Business plan instead of Vercel. The plan runs Node.js web apps (up to five) and rebuilds them from GitHub on every push. One preview web app tracks main on a temporary hostingersite.com address; a second can track the open phase branch. gainthevictory.com stays on the Website Builder site until launch. The Business plan's current term ends 2027-03-12; the domain renews automatically on 2027-03-18.

Consequences: no per-pull-request previews; environment variables live in hPanel; scheduled work runs from Supabase Cron, not a host scheduler; the app must keep running with plain `next build` and `next start`.

### Brief revision 1 (Claude, after review; owner to confirm)

Changes from the original Dec 2 brief, all in docs/BRIEF.md:

1. Hosting: decision 2, section 5 table and notes, section 7A, Session 0 step 7 and section 11 now describe a Hostinger web app. Added "Why Hostinger by default" under section 2.
2. Section 1: added the steps to connect GitHub and allow package installs before Session 0, and to connect the repo to a Hostinger web app after it.
3. Stop hook: lets the turn end when `stop_hook_active` is true, so Opus can stop to ask for things only the owner can give. check.sh must pass with no credentials or network (also a new CLAUDE.md rule).
4. Features guard: compares with main's copy, refuses additions as well as removals and rewording, and refuses `passes: true` without evidence. Added `--open <phase>` for the goal condition.
5. Unattended runs: start in auto mode; the `/goal` condition asks Opus to print the proof, because the goal checker reads only the conversation.
6. Invariant 3: assigned coaches and admins can play footage without the driver holding a membership; membership gates guardians and drivers only.
7. New invariant 11: a driver login cannot start a checkout, create a listing or use classifieds messages. Roles table, Minors, workstreams D and I, Session 0 prompt and the access review updated; "ten invariants" became "eleven".
8. Decision 8: classifieds posting needs a verified adult account (follows from invariant 11).
9. Next.js note: replaced the past August 26 release with the monthly security release rule and sharp 0.35.5 or later.
10. GoPro GPS: older cameras write GPS5 (about 18 Hz on the HERO5), HERO11 and HERO13 write GPS9 at about 10 Hz; the adapter reads either and resamples.
11. Telemetry upload: resumable chunks, since a 12-minute file is about 720 MB.
12. Video retention: added a session star (workstream F) and a retention job (workstream J) so the after-launch rule has something behind it.
13. Products (owner request): every product and variant carries a SKU and its own photos; a catalogue import pairs photos by SKU file name and reports mismatches before publishing; admin refuses products without them. Added to decision tables, workstream D, the phase 3 gate, the launch review, CLAUDE.md and the section 11 catalogue line.
14. Redirects: added the four old product addresses (/sodi-kart-masterpiece, /sodi-kart-model-x, -1, -4) to /sodi.
15. "What exists today" now describes the store as it was found (four placeholder products sharing one image).
16. Deny rules described as best-effort, with the real protection being no live keys on the build machine.

### Package manager: npm (Claude)

npm is the mainstream choice and what Hostinger's Node.js builds expect by default. Revisit only if the build needs workspaces that npm handles badly.

### features.json written before the app exists (Claude)

156 entries: every "Done when" line in section 7, every section 8 test, the eleven invariants (invariant 10 split into webhooks, secrets and video; invariant 11 into store and classifieds), and the build items that a person can check. Ids are the workstream letter and a number (D04), or INV-nn for invariants. Two operations entries sit in the phase that builds their feature: D22 (order email) and F15 (retention job).

### Content capture without image files (Claude)

The current site's copy was captured by browsing it. Image addresses could not be exported in this session, so the next session downloads them; content-migration/README.md says how.

### Earlier Hostinger sites left alone (Claude)

The account also holds a WordPress site (gainthevictory-com-772756.hostingersite.com) and an AI Builder app (grey-lobster-411639.hostingersite.com, "Athletic Performance Management" sign-in). Neither holds products or content the rebuild needs; nothing was changed. The owner can retire them.
