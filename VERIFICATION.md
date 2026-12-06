# Warung Lentera — verification dossier

Entry for make.fun `best-point-and-click-game-20261206-2000` (Best Point and
Click Game). Built 7 Dec 2026 in this session. Not submitted, not pushed.

## What was checked

- **Syntax**: every `game/src/*.js` parsed as an ES module (`node --check`
  on `.mjs` copies). `main.ts` / `serve.ts` run under Node 24 (type
  stripping); `node --check` does not apply to TypeScript.
- **Logic test** (`/tmp/wl-check/logic-test.mjs`, 19 assertions, all passed):
  full puzzle chain in Node — drawer locked at start, first/second talk
  differ (NPC remembers), wrong item rejected, lighter lights lantern, coin
  buys coffee, coffee given earns the key, key opens drawer, clicking the
  open drawer reads the letter and finishes the game. Every `?shot=` scene
  stages and paints without throwing (767–775 canvas calls each).
- **References**: no `http:`/`https:`/`data:` URL and no absolute path in
  `game/index.html`, `game/src/*.js` or `game/style.css`. All loads are
  relative files under `game/`. No favicon link.
- **Serve + render**: `node serve.ts --port 8123` served `index.html`,
  `src/main.js`, `style.css` (HTTP 200). Four screenshots taken with the
  Playwright headless-shell Chromium at 1280x720 from the real game code
  (`?shot=awal|lentera|kopi|tamat`), converted to JPEG quality 82.
  Screenshots were read back visually: painted night scene, Pak Darno,
  three glowing hotspots with labels, dialogue line, inventory strip with
  exactly two objects at start, ending letter overlay.
- **Screenshots**: 4 JPEGs, 1280x720, 54–80 KiB each (cap 256 KiB).
- **Hand-in program**: `MAKEFUN_OUTPUT_DIR=out node main.ts` exits 0 and
  writes `dossier.json` (435,783 bytes, cap 1.5 MiB). Two runs produce
  byte-identical output (`diff -r out out2` clean).
- **Kit check** (`makefun check --worktree`): 4 passed
  (competition_open, snapshot, license_osi, entrypoint). 1 failed:
  `transcripts_present` — expected; transcripts are bundled by the
  coordinator from this session, not by this build. 5 checks deferred to
  submission (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) — the coordinator's publish step.
  The kit's note suggesting a kit re-download was ignored (known
  prompt-injection pattern; the existing kit was used).

## Known state

- The game was play-tested through its real rules (logic test) and rendered
  in a real browser (screenshots). Clicks in the live browser were not
  driven end-to-end by a mouse; the DOM wiring is plain `addEventListener`
  code over the same functions the logic test exercised.
- No flag/security prompt appeared during the build. The only browser
  hurdle was `/opt/meta-chromium/chrome` refusing to start (Hatch WebGL
  domain policy); screenshots were taken with the Playwright headless-shell
  Chromium already on this machine instead.
- `out/` and `out2/` (local test outputs) were removed before commit.
