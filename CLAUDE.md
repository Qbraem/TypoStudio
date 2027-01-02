# Studio Typo: notes for Claude

Quinten's app (Belgium). **Answer him in Dutch.** The app UI, App Store texts and code comments are in English.
From 2.1 the interface is also in Dutch: `public/i18n.js` (`NL` dictionary + `tr()`), chosen by the device / per-app language (`CFBundleLocalizations` en, nl). **Every new UI string needs a Dutch entry in `i18n.js`** (designs, template and font names stay English). Test with `?lang=nl`.
He tests on an iPhone Duo (folded and unfolded), an iPhone 17 Pro Max and an iPad.

## Hard rules
- **Push to `main` only when Quinten says "build".** A push to main starts a TestFlight build in Xcode Cloud and a Render deploy. Bundle changes, so there are fewer builds.
- **Server or data only** (for example `public/advent.json`): put `[ci skip]` in the commit message. Render deploys, Xcode Cloud skips it. Advent stickers can be changed this way without an app update.
- No paid Render plan and no paid APIs. Free services only: bigdatacloud (reverse geocode), open-meteo, Upstash (already set up).
- Never type passwords into UI fields; he signs in himself. Confirm irreversible actions first.
- App Store texts: never mention Instagram. No emoji in "What's New" (App Store Connect rejects them).
- Never call the stickers "hand-painted" / "handgeschilderd".
- Stats page: `https://studio-typo.onrender.com/stats?key=…`. The key is the Render env var `STATS_KEY`. Never put it in the repo or in anything public.
- UI: keep the current look (text sizes, button sizes, animations). He chose this over Apple's HIG minimums. Use Apple's design principles for new work, but ask before changing existing UI.
- No "made with" label on exports, with one exception (Quinten's choice, 2.1): free users may save moving templates as a video, and those videos carry a "Made with Studio Typo" badge (`madeWith()` in `story.js`); Pro removes it. Pro users can still add the badge with a checkbox in the Video / Photo sheet (`badgeWanted()`, localStorage `typoStudio.madeWith`, `ST.badge` during the recording). The same badge is also a free sticker (`madewith`, Urban pack). Moving templates keep a band free for it (`igFit` reserves 112 px at the bottom). Story Builder: "Build your own", 2 templates per collection (`FREE_TPL` in `story.js`) and "Today's sticker" (`xadvent`, today's advent design, only during advent) save for free; every other template, and any Pro typo design on the story, needs Pro to save. Without Pro, a Pro template can be opened and looked at, but adding your own photos (slots, backdrop, photo/cut-out stickers, replace) opens the paywall (`photoGate()` in `story.js`), so there is nothing worth screenshotting. "My templates" (save a story as a template, IndexedDB key `mytpl`, max 40) is Pro; the user's photos become photo slots in the saved template.
- Capacitor and all plugins are pinned to 8.x in `package.json`. Do not bump them: Capacitor 9 breaks the build because of RevenueCat and media.

## Layout
- `public/`: the whole app, in vanilla JS with no build step. Capacitor (`webDir: public`) bundles it into the iOS app, so web changes reach the app only through a new build.
  - `index.html`: the Typo Templates editor, the Library seeds (`D("id","Category","Name",[L(text,font,size,x,y,opts),…],C(main,accent))`), the advent engine, the paywall and the native bridge calls.
  - `story.js`: the Story Builder. The canvas is 1080×1920 (`SW`/`SH`). Templates use the helpers `K` (sticker), `P` (photo), `T(D(…))` (title), `L`/`PR` (text line/paragraph), `O` (ornament). The `grp` groups are val / xmas / ny / trip (Travel tips, 2.1: app-style bubble stickers in `stickers.js` TRIP, photo `clip:"arch"`/`"bino"`) / ski / fit / everyday; Valentine's shows 10 Jan to 15 Feb (`?valtpl` previews it), Christmas mid-Nov to 6 Jan (`?xmastpl`), New Year (`NY_Y` = the coming year) in December and January (`?nytpl`). Photo frame `heart` = photo clipped to a heart with a scalloped lace rim (`rim` = colour). New Year is a Pro preview in December; `NY_FREE` (2 templates) go free from 25 December (after Christmas) until 1 February; after Christmas the New Year group comes first in Templates (`nyePromo`, `?nyepromo`) with a one-time splash (`nyeNewsMaybe`).
  - `stickers.js`: stickers drawn on canvas (`STK_PACK`). A sticker with `overlay:true` lets taps pass through.
  - `story.css`, `sw.js` (service worker `VERSION`), `advent.json` (served by `/api/advent`).
- `server.js`: Node 18, no dependencies. It serves `public/` plus `/api/trending`, `/api/used`, `/api/ev`, `/api/advent` and `/stats`. The website sits behind `SITE_PASSWORD`; the public page is www.qbraem.be/StudioTypo.
- Native Liquid Glass bar (`GlassBarView`, iOS 26 = system `UITabBar`): Typo Templates tabs, and from 2.1 also the Story Builder tool bar on phones / Duo closed (`storyGlass()` in `index.html`, SF symbols in `STORY_SF`, edit mode = Done + visible `#toolNav` buttons). Duo open keeps the web bar (with the web pill + icon animations). `fx` per tab plays an SF Symbol effect (bounce / wiggle / bounce by layer) on the chosen tab.
- `ios/App/App/SceneDelegate.swift` (`MainViewController`): the native message handlers `glassBar`, `igStory`, `appReview`, `remind`, `cutout` (Apple Vision person mask, iOS 17+) and the photo picker. The JS callbacks are `window.__remindDone`, `window.__cutDone`, ….
- `ios/App/ci_scripts/ci_post_clone.sh`: what Xcode Cloud runs (npm install + `cap sync ios`).
- `appstore/`: metadata, review notes and screenshots.

## What's New (from 2.1)
- `WHATS_NEW` in `index.html` (`key`, `kicker`, `art` = 3 template ids with the big one last (or a function, e.g. a Valentine template while those show), `items` with `ic` play/pin/globe/glass, `t`, `d`, optional `show()`). Shown once per `key` to people who used the app before (`onbSeen`); new installs mark it seen when the onboarding closes (`wnSeen()`). After it closes the New Year's Eve splash may follow. Preview with `?whatsnew`.
- The title shows the real wordmark (`.wnMark`: "Studio" DM Sans Bold cream + "Typo" Yellowtail honey), never another font.
- **For every big update:** bump `key` and `kicker`, rewrite the items and art, and add the Dutch texts to `i18n.js`.

## IDs
- Render service `srv-dbtd9ejm8hqs73aj3lvg`, workspace `tea-dbqoj6ec6qcc73fvj85g`, URL studio-typo.onrender.com.
- Apple ID `6835602280`, bundle `be.qbraem.studiotypo.app`, contact qbraem@gmail.com.
- Meta App ID `1868664147498322` (in `Info.plist` as `FacebookAppID`, for sharing to Stories).
- RevenueCat: entitlement `pro`, offering `default`. In TestFlight betas Pro stays open; it only closes in the build for App Store submission.

## Branches and versions
- `main` is the next version (currently 2.1, `MARKETING_VERSION` in `ios/App/App.xcodeproj/project.pbxproj`).
- A fix for the live version goes on its own `release/x.y` branch, built on the live version (not on main). Xcode Cloud builds those branches too.

## After changing web files
1. Bump the cache-busters in `public/index.html` (`story.js?v=`, `stickers.js?v=`, `story.css?v=`) and `VERSION` in `public/sw.js`.
2. `node --check public/story.js && node --check public/stickers.js`
3. `python3 scripts/smoke.py`: renders every story template and every typo, opens every Story Builder panel, and exits 1 on any error. It needs Python Playwright and Chrome (`CHROME=` to point at another binary).

## Drops (new designs without an app update, from 2.1 / ENGINE 3)
- `public/drops.json` is served by `/api/drops` (no-cache, CORS). The app caches it in localStorage `typoStudio.drops`; the bundled copy is only the fallback. Edit it and commit with `[ci skip]`: Render deploys, apps pick it up on next launch.
- Shape: `{engine, updated, fonts:[], typos:[], templates:[]}`. Every item may have `engine` (skipped if > the app's `ENGINE`), `from`/`until` (YYYY-MM-DD).
- `typos`: a normal design object (`id`, `cat`, `name`, `layers`, `colors`) + `free:true` for free (default Pro). New `cat` values just appear as a category. Easiest: build it in the page with `D/L/C`, `JSON.stringify` it (see how the first drop was made: `dr-today`, `dr-coffeeclub`).
- `templates`: like a `storyTemplates()` entry (`id`, `name`, `grp`, `bg`, `fx`, `free`) with `layers` as specs: `["T",design,x,y,s]`, `["P",key,x,y,w,opts]`, `["K",stickerKind,x,y,w,opts]`. A template that uses an unknown sticker kind is skipped (new sticker kinds still need an update). Drop templates come first in their group with a "New" pill. Run `STORY.igExtents()` and put the template's value in `igfit`; `STORY.igAudit()` must be empty.
- Photos: put them in `public/drops/` and use key `"b:/drops/name.jpg"` (loaded from the server with CORS). Bundled backgrounds stay `"b:golden"` etc.
- Fonts: `{family, url:"/drops/x.woff", weight, style, g}` loads with FontFace and joins the font picker.
- Tokens `{year}` and `{dmy}` (16 DEC 2026) are new in ENGINE 3, next to the older live tokens.
- Prefix ids with `dr-`. Never reuse or rename an id: favourites and saved stories point to it.

## Promo visuals (iPhone Duo mockups)
- Real device mockups in `promo/mockups` (from Quinten): `duo-unfolded.webp` (inner screen, landscape, transparent hole, ratio 1.421 = the inner screenshot 2853 x 2007), `duo-folded.webp` (outer screen, portrait, ratio 0.687), `duo-open-back.webp` (4096 px, open from the back, white outer screen on the right, ratio 0.688).
- Always place screenshots with `python3 promo/mockup.py <mockup> <screenshot> <out.png> [scale]`: it finds the screen hole by flood fill, so the screenshot never sits next to the device. Use these mockups for Duo visuals instead of drawing a device.
- Capture at the screen's ratio: inner screen viewport 951 x 669 (dsf 3). `duo-folded` and `duo-open-back` both show the OUTER (small) screen: only put outer-screen captures on them, 459 x 628 (dsf 3) plus a 40 px (x3) dark status band on top, so the camera hole does not cover the Save button.

## Seasons and context (2.1)
- Advent (chip, splash, Story "Today's sticker") runs until 25 December (`adventLive()`); from 26 December to the end of January the Typo overview promotes **New Year** instead: a gold "New Year" chip next to Trending and New Year typos leading Trending (`nyTypoOn()`, preview `?nyepromo`).
- Deep links (2.1): URL scheme `studiotypo` (Info.plist). `studiotypo://templates/valentine` (also travel, newyear, christmas, wintersport, workout) opens Templates on that group: Swift `openDeepLink` / `pendingDeepLink` (cold start) → `window.__deepLink` → `deepLink()` in `index.html` → `STORY.showGrp(key)`. Group headers carry `data-g` (the grp key), so jumps work in every language. Test with `?dl=studiotypo%3A%2F%2Ftemplates%2Fvalentine`. The App Store in-app events need this deep link.
- TestFlight builds get `window.__TESTFLIGHT=true` from Swift (sandbox receipt, `capacitorDidLoad`): Valentine's templates and the Valentine What's New art always show there.
- Text tab: "Travel titles" etc. = the headline titles of the other templates in the story's group + the matching Library category (`ctxTitles()`, `CTX_CAT`). Titles from Pro templates count as Pro designs.
- Templates panel remembers its scroll (`ST.tplPos`) and brings the picked template into view when reopened (`tplRestore()`).
- Save while a moving template plays: the preview stops and Video / Photo is still offered.
- Layer tool bar (`#stMini`) holds Delete as its last button; the red corner × only shows while the bar is hidden. When the bar is too wide it drops labels (`tight`, `tight2`).

## Motion (2.1)
- A template with `motion:"reel"` (now `tview`, Photo reel) plays an animation: layers with `mg:1` (the `viewreel` disc + its 14 photo windows) spin in around the disc, then every different photo shows as a slide, then the story settles. Engine: `MOTION` in `story.js` (`render()` takes `o.lfx(L)` for per-layer motion and `o.over` for overlays).
- The canvas gets a play button (`#stPlay`) when the story moves. Save asks Video / Photo. Video = `encodeMotion()`: every frame is drawn, then encoded with WebCodecs `VideoEncoder` (H.264) at a fixed 30 fps and packed by our own `mp4Mux()`, so it is smooth however slow the phone is; a sheet with a progress bar shows meanwhile (`recSheet()`). Without WebCodecs it falls back to real-time `MediaRecorder` (which drops frames). Saved with `NP.Media.saveVideo`. WebCodecs needs a secure context: test at `https://app.local`. Test hooks: `STORY.motionFrame(t,w)`, `STORY.motionDur()`, `STORY.recordMotion()`.
- More moving templates: `tenvelope` (`MOTION.envelope`, flags eb/ef/ep/efr/et: the flap opens, photos slide out; **hidden for now**, Quinten isn't convinced yet: only shows with `?envtpl`) and `tfilmroll` (`MOTION.film`, flags fc/fs/ft: a big upright 35 mm cassette drops in, then a long 7-frame strip slowly slides out of its light trap to the right so every photo passes by and develops; no camera zoom, the last frames stay in view. The strip length sets the frame count: 21 + 38 n mm).
- `vopen` (Valentine's, "Open my heart", `MOTION.heart`, flags vh = the heart photo, vt = titles in order): a closed red heart box (drawn in `over`, not a layer) pops in and beats twice, its two halves open from the bottom tip and drift away, `HBURST` (56 hearts, seeded by index) flies out and then floats down like confetti, plus a soft rain of 46 small hearts; the titles appear; everything fades before the end (8.2 s). 1 photo. The final frame equals the static story.
- `vbooth` (Valentine's, "Photo booth", `MOTION.booth`, flag bs = the strip sticker + its 4 photos, photos grouped by `grpKey` pb1..pb4): a closed red curtain where a heart spotlight first searches around and then settles under a title card ("Our love story", drawn in `over` by `curtainDraw()`), the curtain opens slowly, then the strip slides out of the slot (clipped at the slit) and every photo develops, and the camera slowly zooms in on the strip (×1.5) for the last seconds. Stickers `boothsign`, `boothslot`, `boothstrip` (hidden `booth` pack). 4 photos, 17 s.
- Film roll and Photo reel take **4 to 14 photos** (`MDYN`, `motionApply()`): the film strip is built from 38 mm `filmframe` pieces (lead + one frame per photo + tongue, `filmSet()` / `filmFit()`), so it grows with the count and the video gets longer; the viewmaster fills its 14 windows in turn (`j % n`) and shows one slide per photo, and "N places to see" follows the count. The picked list lives in `S.mPhotos` (thumb i swaps photo i). Fewer than 4: toast "Choose at least 4 photos".
- Moving templates have a simple edit mode (`syncMotionEd()`, `html.motionEd`): the Stickers tool becomes **"Video"** (video icon, SF `video` in the native bar). While the template still has the sample photos, a chip "Add your photos" (`#stMAdd`, `syncPlay()`) sits on the story and opens the Video panel; on Duo open / iPad the Video panel opens right away; the panel shows 3 steps (choose photos · tap ▶ · save as video) (`motionPanel()`: "Choose photos" picks several at once, in order, and spreads them over the photo groups; tap a numbered thumb to swap one). Layers is hidden, stickers can't be added, titles stay editable. Native: `photoPicker` with `limit` > 1 → PHPicker `.ordered`, answer `window.__photosPicked(id,[dataURLs])`.
- Travel tips bubbles with `glass()` in `stickers.js` are drawn on frosted glass: `glassUnder()` blurs what is under them (needs `ctx.filter`; otherwise a downscale blur).

## Fonts
- Self-hosted in `public/fonts` (Latin subset, .woff) with `@font-face` rules in `fonts.css`, listed in `FONTS` in `index.html` (group `g` = picker tab). Bump `fonts.css?v=` in `index.html` and `sw.js` when it changes.
- New Google Fonts: `git clone --depth 1 --filter=blob:none --sparse https://github.com/google/fonts` + `git sparse-checkout set ofl/<name>` works here (plain curl doesn't). Make static instances with fontTools (`varLib.instancer`) and subset to woff.

## Testing tips
- Headless Chrome via Playwright, serving `public/` by route interception at `http://app.local` (see `scripts/smoke.py`). Skip the splashes with localStorage `typoStudio.onboarded`/`howto` = 1.
- Hooks in the page: `STORY.open()`, `STORY.tplIds`, `STORY.tplShot(i,w)`, `STORY.stkPreview(kind,w)`, `STORY.sheet(cat)`, `drawExport(design,scale)`, `ensureFonts(d)`.
- The app opens in Story Builder at launch (2.0). URL flags: `?typo` (start in Typo Templates, used by the smoke test), `?coach` (force the first-time Story Builder welcome sheet; skip it with localStorage `typoStudio.storyCoach` = 1), `?tplnews` and `?news` (force the splashes), `?nobuilder`, `?statsthumbs`.
- Stub the native side in an init script (`window.webkit.messageHandlers.<name>.postMessage`). Swift can't be compiled here, so the first real check of native code is a TestFlight build. Say so when native code changes.
- Geolocation doesn't work on `http://app.local`; override `window.getPosition` in tests.
- `npm start` runs the server locally (port 3000). `/api/*` needs the Upstash env vars.

## Lessons learned
- iOS colour picker: never remove an `<input type=color>` from the DOM while its system picker is open (a slider move re-rendered the quick bar / panel and the app crashed on iPhone). Renders that would replace it wait for `whenColorClosed(fn)`; `colorPickerIn(el)` tells if an open picker sits inside `el` (`index.html`, used by `placeQbar`, the Colours swatches and `renderPanel` in `story.js`).
- Instagram safe zones: Instagram covers the top 250px (profile bar) and bottom 340px (reply bar) of a story. `tplDoc` scales each template's design into that band using `IGFIT` (baked extents). After adding or moving template layers, re-run `STORY.igExtents()` and paste the result into `IGFIT`; `STORY.igAudit()` must return an empty list. Background layers (full-bleed/locked photos, overlays, edge textures, `igbg` pattern text) are exempt.
- Seeded randomness must never depend on pixel size, or stickers flicker while scaling. Seed from design units (form + x + y).
- Advent snow pattern: changing the background `x` by 1 gives a new snow layout without a visible shift.
- `offset.paper` shows cross seams on light, flat sticker backgrounds. Use `paper:false` there.
- Template photos get `slot:true`: drag and pinch work inside the frame, and "Move frame" moves the frame itself.
- Tapping: the selected layer always keeps the tap; the + of an empty photo slot wins over the template's own text and stickers (`tp:1`, set in `tplDoc`) but not over stickers or text you added on top of it (`hit()`).
- When the panel re-renders, keep the scroll position anchored (see the Templates panel).
- Compact layout (iPhone, Duo closed; the `@media not all and (min-aspect-ratio: 1/1){@media (max-width: 899px)}` blocks at the end of `story.css` and `index.html`): every top-bar control is 36 px (switch, undo, Pro, Save, icon-only), panel headers stay on one line (hint shortens), Templates shows the category in view next to its title (`.sHeadTpl`), nice-to-know tips (`.sHintX`) are hidden and instructions clamp to 2 lines. Duo open / iPad keep the roomier layout.
- The app is dark-only (Swift forces `.dark`, one dark app icon). Light mode was tried for 2.0 and dropped: it needs every overlay (paywall, How to, splashes, advent) checked, not just the editor. The colour tokens (`--ink`, `--glass`, `--hi`, `--edbg`) are still in place if it comes back.
