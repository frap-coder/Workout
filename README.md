# Daily Reps — web and Android

Local-first workout app for web and Android, available in three languages. Five movements per training session, a 20-minute target with optional overtime, rolling Push/Pull/Lower or fixed weekdays. No accounts, analytics, advertising SDKs, paid features.

## Release 1.3.0

- Log the current set next to the load. Switching exercises or finishing the workout commits pending entries. A round requires one set in each of the five positions.
- Previous results show recorded loads separately. Personal bests compare confirmed sets at the same recorded load. History without set details remains available as totals.
- An empty session requires confirmation. When storage fails, keep the app open and retry. Finishing advances the plan only after a successful write.
- Exercise names stay in English. Localized search terms, exclusions, coaching and controls remain available. Technique diagrams show direction or equipment where the generic pose would be misleading.
- On Android, Back closes a dialog or expanded panel first, then pauses a running workout. Another Back can move the app to the background.

Run `node tests/release-candidate.cjs` to check saved sets, storage failures, comparisons, diagrams and language coverage. Before production, review the movements with a qualified trainer and run the physical-device checks in `RELEASE-1.3.0.md`.

## Run

Serve `dist/` over HTTPS (or localhost for development) and open `index.html`. No build or dependency installation is needed. Service workers do not work from `file://` URLs.

## Checks

```
node tests/release.cjs
node tests/offline-runtime.cjs
node tests/library.cjs
node tests/experience.cjs
node tests/overtime.cjs
node tests/instructions.cjs
node tests/order.cjs
node tests/kettlebells.cjs
node tests/public-app.cjs
node tests/ui-polish.cjs
```

These exercise the real app logic in a Node VM and the actual service-worker handlers with browser API doubles. They are not a substitute for physical-device acceptance tests.

## Files

- `data.js`: movement library, presets and movement-pattern metadata.
- `app.js`: session logic, counters, views, editor and profile controls.
- `storage.js`: schema validation, v3 migration, recovery snapshots, IndexedDB mirror and backup import/export.
- `platform.js`: wake lock, offline registration and runtime status.
- `sound.js`: original finish chime and cancellable Web Audio scheduling.
- `training.js`: one-movement training view and data/settings actions.
- `guides.js`: text-only form cues and muscle-group context.

During training, the active exercise shows a short execution cue and its counting rule. Open “How to do this exercise” for equipment, setup, steps, common mistakes, counting, weight progression and an easier option. Thirty-two instruction cards cover 50 exact exercise IDs, including matching dumbbell/kettlebell variants; other movements retain their existing specific descriptions. Custom coaching is preserved. Written guidance is included in the offline shell and all three app languages. Examples buttons open a Google Videos search for the canonical exercise name on request. Written exercise instructions work offline; video searches need internet. These instructions have not been independently reviewed by a trainer.
- `setup.js`: equipment/schedule setup, weekly goals and Echo.
- `calendar.js`: history calendar, legacy schedule correction and asynchronous startup.
- `sw.js`: versioned, same-origin offline application shell.

## Data guarantees and limits

The existing `daily-reps-engine-v2` storage key is retained; the payload has schema version 4. Valid legacy history and live circuits are preserved. Upcoming known compound movements are migrated to single movements. A downloaded backup contains all profiles, history, workout edits, preferences and any unfinished timer.

Import validates the file and previews its profile/session counts before replacement. Imported running timers are paused using their saved deadline; a timer whose target had already elapsed at export is restored as paused overtime, with no automatic completion. Restore uses the export timestamp so days since downloading the backup are not counted as training. Unknown future backup versions and malformed files are rejected before replacement.

LocalStorage is the immediate save; its previous valid value is retained as a safety copy. IndexedDB mirrors the latest snapshot in order. Startup checks the primary save, then the safety copy, then IndexedDB. These copies are on the same device and do not protect against clearing all browser storage. Export a downloaded JSON backup for that. Deletion clears the selected profile or all local training data, including safety copies, and updates the IndexedDB mirror.

## Counting and comparison

Default routines vary after each saved workout of the same type. The selector prefers least recently used exercises within the appropriate movement families, equipment and starting-level filters. Previews and refreshes remain stable until another workout is saved. Active sessions and saved custom routines retain their choices. Limited equipment or exclusions can require repeated exercises; variety never overrides eligibility. Both full and shortened saved sessions contribute to rotation, including exercises with zero logged reps. History and backups already contain the information needed for selection; no new storage schema is required.

Automatic variety means Echo may have no matching previous circuit. Save your preferred choices as a custom routine when repeatable comparisons are the priority.

One movement and one counting unit per preset card. Timed holds use seconds and never contribute to rep totals. Count both sides together for unilateral movements. Load is optional and means total external kilograms (both dumbbells combined, a single weight as-is, 0 for no external load, blank for unknown/bands). Entries are separated by actual movement, unit and load, including changes during a workout. The exercise card displays the total across loads; the saved breakdown retains the individual loads.

Echo matches the circuit plus recorded loads. Changing an exercise or a load mid-session disables comparison for that session. Unknown load is still unknown: Echo is a rep-logging pace comparison, never a strength score.

Swap choices can use any muscle group in the current workout. Up to three matching alternatives appear first, followed by the complete library, grouped by stable exercise-family IDs. Search and equipment filters narrow the list. Switching movement or muscle group is labelled separately from lighter/harder variants. Equipment filters, exclusions and duplicate avoidance apply to every choice. Halo remains a shoulder option, explicitly distinct from pressing.

## Timer, audio and offline

The timer uses a real deadline. At the target it enters overtime and keeps logging available. Finish & save records a completed session once and advances the rotation. The original 1.7-second chime is scheduled with Web Audio when sound is unlocked. Pause, reset, mute and profile switching cancel the scheduled sound. Resuming schedules the new deadline. A visible completion and saved result still work when audio is unavailable. A refreshed running session offers an Enable finish sound button because browsers require a user gesture.

Screen wake lock is enabled by default per profile and can be turned off. It is released on pause, finish, deletion and profile change, and reacquired for a visible running session where supported. Browsers/device policies can reject or release it.

After the first successful online load, the service worker caches the application shell, scripts, styles and icons. Offline readiness is only shown for a controlling worker. New workers wait; updates are activated through Settings only when no session is active. The cached HTML and versioned scripts stay together. Sign-in pages and unrelated navigation are not cached. Authentication or hosting policies can affect initial caching and must be checked on the live deployment.

A browser cannot promise an alarm when it is closed or suspended or the device is locked. Native scheduled notifications and a bundled finish sound belong to the later Android app. No notification permissions are requested by this web release.

## Curated exercise library — 3 November 2026

The library contains 338 distinct selectable exercises, grouped by primary training role:

| Group | Exercises |
| --- | ---: |
| Chest | 28 |
| Shoulders | 26 |
| Triceps | 24 |
| Back | 31 |
| Biceps & forearms | 33 |
| Core | 33 |
| Quads & legs | 44 |
| Hamstrings & posterior chain | 28 |
| Glutes | 25 |
| Hip abductors & adductors | 20 |
| Calves | 19 |
| Full body | 27 |

Groups describe primary training roles, not isolated muscles. Exercises often train secondary muscles. Hip control drills and shoulder control drills differ from loaded strength work; the pattern labels make those differences explicit.

Open “Form & choose exercise” on any workout card. Search by exercise name, equipment or movement pattern. Forward, reverse, walking, lateral and split-stance lunges are available in the quads/legs slot of Lower. The matching list shows exercises compatible with your enabled equipment and exclusions, excluding the current exercise and other occupied slots. The library has at least 19 active exercises per group; fewer may match your filters. Add equipment in Settings only when it is actually available. Some moves need an anchored band, cable attachment, stable support or rack as described in the form cues. No diagram figures or generated people are shown.

Choosing an exercise updates the current workout, including during a running session, without resetting the timer or losing recorded reps. During a session it disables Echo comparisons. Use “Save choices as my … routine” before starting or after finishing to retain those choices for future workouts. The picker filters by the muscle groups belonging to the selected workout. Full Body permits every training group, including the previously hidden integrated movements. Timed holds continue to use seconds rather than reps.

Run locally with `python -m http.server 8000 --directory dist` and open http://localhost:8000. Hosting should serve the contents of `dist/`; no build step is required. Changes to main run the release checks and publish dist/ automatically through GitHub Pages.

Automated checks cover library completeness, equipment/exclusion rules, lunges, search, saved routines, existing timer/storage behavior and service-worker cache consistency. Physical-device acceptance checks in RELEASE_CHECKLIST.md remain necessary, especially for audio, wake lock and background suspension.

## Compact experience — 31 October 2026

The home screen presents the five exercises, reference workout challenge and start action before secondary schedule details. Calendar and full weekly progress live in Progress. Selecting an exercise opens a native modal dialog with search, challenge comparison filters and form cues; the library no longer expands inside the workout page.

New profiles enter a five-step setup: frequency and schedule, actual equipment, excluded exercises/categories, experience, and plan preview. Only Bodyweight is selected initially. Recommend mode chooses Full Body for 1–3 weekly sessions and Push/Pull/Lower for higher frequencies; users may override this. Experience ranks suitable variants when generating a new plan. Existing profiles, history, overrides and active sessions retain their saved state and bypass first-run setup. Applying a new plan explicitly replaces upcoming custom circuits; its preview warns about this.

Exercise levels run from 1 to 5 and describe reference challenge within a primary muscle group. Kneeling push-ups are 1, standard push-ups 3, and barbell bench press 4 at a typical working load. Loaded exercises show an asterisk because actual effort depends on load, strength, technique and range. Custom unknown exercises are unrated. These editorial reference levels are not validated physiological measurements, calorie estimates or guaranteed rankings at every load. Different movement patterns remain labelled separately. Workout challenge summarizes the selected reference levels.

Last weights are retained per exercise. Repeat last set copies the last logged entry for that exercise and unit, restores its recorded load, and adds an undoable entry. Logging buttons remain +1/+5/+10 for quick adjustments. Reps and timed holds remain separate. Swaps retain earlier entries and the timer while invalidating Echo comparisons. Backup access is available in the footer, Settings, and a reminder after training when no recent export exists. Advertising is not included.

Run all six automated suites before publication. Full-device browser acceptance remains a separate check; the restricted development environment could not complete the Chromium run. Check compact layout at 360px/390px widths, first-use setup, dialog scrolling and keyboard focus, and real-device timer/audio/offline behavior.

## Overtime and workout guidance — 2 November 2026

At twenty minutes the target chime sounds once and the clock changes to +MM:SS overtime. Reps, holds, Undo, load changes, repeat-set and swaps remain available. Pause freezes overtime; resuming and reloading preserve it. Finish & save is the explicit final action: it records the session once, includes late entries and actual unpaused duration, releases the wake lock and advances the rotation. Closing the page keeps an unfinished workout available for resumption. A suspended/closed browser still cannot guarantee a timely audible alert.

History and the calendar show target duration plus overtime. Training-time totals include saved overtime. Echo compares entries logged during the first twenty minutes; overtime entries remain in session totals. Logging time is not necessarily the actual instant an exercise was performed. Existing version-3 backups migrate to schema 4 without changing completed history or discarding current overrides. Version-4 backups need this or a newer app; do not import them into an old release.

“How this workout works” is available before and during training. It explains the selected routine’s goal, one-set-per-exercise circuit, rest guidance, manageable loading, actual selected movements, per-side counting, hold seconds and overtime completion. Opening instructions does not pause the timer.

Automated release tests now include overtime, once-only chime, running/paused reload, snapshot-time backup restoration, manual save, durations and instructions. The GitHub-hosted Chromium flow exercises overtime in a real browser, alongside the existing mobile/desktop checks. See LAUNCH_PLAN.md for the product analysis and proposed launch gates; those recommendations do not add ads, trackers or external outreach.

## Instruction cross-check — 2 November 2026

All 284 previous selectable library entries were reviewed for understandable setup and movement, matching rep units and side counts, required equipment, reference-level consistency and fit within the circuit. A duplicate kickback is now a library alias, leaving 283 selectable entries. Benchmarks and a mandatory trainer sign-off are not launch requirements; LAUNCH_PLAN.md now contains a smaller practical plan.

Side-plank targets explicitly say seconds per side, and the logger recognizes them as seconds. Single-arm/leg targets, directional circles, step counts, suitcase marches and compound-movement cycles are clarified. The exercise card, form guide, picker and workout guide display counting hints. Barbell curls and a light lying triceps extension no longer require a squat rack. Band anchors and ankle straps are selectable accessories and filter exercises requiring them; loop/long-band type remains described in the execution text. The normal Pull accessory slot starts with controlled back work rather than a hip-powered high pull. Reference ratings that contradicted their own variants were corrected. Historical records and saved custom prescriptions are not rewritten.

See INSTRUCTION_REVIEW.md for concrete findings. The review is an editorial and consistency cross-check of a fitness app, not a claimed certification or measurement of personal effort.

## Reorder workouts

For a Push/Pull/Lower rotation, open Workout schedule → Change workout order. Use Up/Down arrows to reorder the three workouts, select Next workout, then Save order. Cancelling leaves the current sequence untouched. Existing custom circuits, per-exercise loads, history and daily exercise overrides follow the corresponding workout. Setup → Schedule also supports the arrows, including during first-time setup. Full Body has no three-part order to change. Order changes are blocked during an unfinished session, including overtime.

Changing only the rotation order through Setup preserves custom circuits and daily overrides; applying a broader plan change retains the existing rebuild behavior. On fixed weekdays, the setup order determines the sequence assigned to selected days when new assignments are generated.

## General kettlebells and more leg patterns

Equipment now says Kettlebells. Setup and Settings let users select one or 2+ available kettlebells; exercises requiring two are shown only for the latter. Fourteen double-kettlebell choices cover presses, rows, squats, lunges, hinges, step-ups, carries/marches, curls and calf work. One-kettlebell movements remain available. Total external load means both bells added together; one simultaneous bilateral movement is one rep. Old “1x Kettlebell” profiles and saved choices are accepted and normalized without changing historical results or saved weights. Existing users default to one until they choose 2+.

The quads/legs slot also offers step-ups, lateral step-ups, controlled step-downs, wall sits, seated band/cable leg extensions and short-range reverse Nordics. Step-ups require a suitable Step / Platform; band/cable extensions require their anchor/strap/seat. Wall sits log seconds. These patterns share a primary quad focus but differ in hip contribution and stimulus; the picker explains that distinction. Excluding “squat” or “lunge” no longer accidentally excludes all entries merely because their internal group ID is squat.

## Public-app defaults and compatibility

PUBLIC_APP_REVIEW.md documents the scan and corrections. Bodyweight is always available, with explicit quantities for kettlebells and dumbbells. Existing dumbbell profiles retain a two-dumbbell assumption until changed. Known paired exercises require two; single-dumbbell options still work with one. Exclusions are user choices, not preselected restrictions.

Settings supports kg/lb display and input. Stored weightKg values remain canonical; unchanged rounded displays do not change the original stored number. Decimal commas are accepted. Repeat-set uses canonical loads directly. Old schemas retain their saved schedules rather than being forced into a five-session Push/Pull/Lower plan. Fixed weekdays expose individual assignments and preserve unchanged custom circuits. Automatic preset generation respects each slot's movement role before matching the reference challenge, with easier default choices where possible; manual swaps still show the whole compatible group.

Weekly goals replace daily streak pressure in the main progress/result UI. A waiting offline update has an Install update action outside active sessions; active sessions keep it deferred. About & data explains browserlocal data, backups and hosting context. There are still no accounts, analytics SDKs, ads or automatic cross-device sync.

## Mobile UI polish

Workout results group each exact exercise name once, with separate load/unit rows and combined per-exercise rep/hold totals. Repeated entries for the same load and unit are combined for display; original logs and history stay unchanged. Unknown external load remains distinct from zero load. No set counts are invented from individual +1/+5/+10 logging actions.

The small-screen header reserves space for the profile name and select chevron, with a compact Setup control at narrow widths and a full-name tooltip. Equipment tiles use local minimal SVG icons rather than letter abbreviations. Mobile main content and sticky Setup actions reserve room above the bottom navigation, including safe-area insets. The large repeated backup reminder has been removed from Workout/Progress; the existing footer action and the full Settings backup section remain available.

## November 2026 audit follow-up

Added 38 curated movements covering the missing benchmark exercises and specific gym variants, including both seated and lying machine leg curls and a short-lever Copenhagen plank. Each has explicit equipment and quantity requirements, reference level, rep/hold target and original execution cues. Extra gym equipment is collapsed in Setup. Carries use seconds (combined across sides when applicable), not fabricated rep counts.

Retired 14 low-resistance or redundant options from new suggestions, presets and picker results; records remain in MOVES so old custom routines, sessions, backups and history remain readable. Essential beginner and no-equipment options remain. Full Body now exposes all muscle groups without changing the five-slot default circuit.

## Compact exercise picker

The default picker shows a compact current-exercise summary, search, and short result rows with exercise name, muscle group, target, reference level and Choose. Filters, execution cues, equipment, counting guidance and comparison explanations use native collapsed disclosures. A filter badge reports active filters. Form & load and routine saving remain available.

## App languages

English, Dutch and Spanish are available. Retired language preferences fall back to English without removing profiles or workout history. Fresh setup starts with a language choice; Settings can change it later, including during a session. The choice persists locally and in exported backups. Exercise IDs, stored names, equipment values, loads and workout logs remain canonical when presentation language changes. Search supports local exercise names and accent-free input; exclusions resolve back to canonical movements. Dates use the selected locale.

The build extracts English messages and compiles the checked-in dictionaries with the reviewed fitness/UI overrides in `scripts/locale-overrides.json`. Compilation makes no network translation requests and fails when a source message has no reviewed dictionary entry. Both translated packs are precached for offline use. Existing exercise instructions include previously generated translations with curated corrections; this is not a claim of native-speaker review of every sentence. Tests cover message completeness, all three language flows, mid-session switching, reloading, settings, equipment and repeated translation.

### Dutch fitness terminology

Dutch exercise and specialist-equipment labels use recognised gym terminology, with explicit editorial translations where clearer. The build extracts a protected terminology list from the actual catalog; new Dutch exercise names keep their international name until an editorial override is provided. Edited Dutch cues use consistent informal wording and rep targets say “per kant”, not “zijkant”. Regression checks cover the reported literal-translation errors.

### Spanish fitness wording

Spanish uses consistent material names, rep counts, movement instructions and informal interface copy. Specialist exercise names can retain established international names. New copy is added through the reviewed overrides; builds no longer translate it automatically.

## Exercise families and November 7 fixes

Variants are grouped under collapsible exercise families; search and filters expand matching families without losing any choices. Clean & jerk and snatch have explicit single/double kettlebell entries and distinct families from clean & press. Carries are core/grip options across Push/Pull/Lower, with DB and KB equipment/quantity gates. Exclusions use explicit exercise IDs, categories or muscle groups, preserve previous text filters, and replace blocked movements in upcoming custom routines without changing history. The edited locale labels and Dutch movement cues avoid literal translations such as “kalf verhogen” and “bedieningsknop”.

## Training selection and shorter sessions

Default circuits choose movements for each slot before considering the selected experience level. Simple loaded exercises remain available to beginners; working weight is chosen separately. Technical lifts are not beginner defaults. Main movements stay stable as experience increases. Saved custom choices and training history are retained. Without pulling equipment, the app explains the limitations of bodyweight back-control exercises.

The workout displays its actual muscle-group distribution and a range of exercise reference levels. Technical difficulty is separate; reference levels do not estimate effort from kilograms.

Stop & save confirms and stores a shorter workout with its actual active duration and logged sets. It advances the plan normally and is visibly marked as shortened in history. Shortened sessions do not become full-session Echo references. Pause time is excluded; backup/import preserves the shortened flag and duration.

Full-message translation keys with named variables handle per-side counts, distribution, result counts and the new finish flow. Arithmetic examples are included in extraction and tested explicitly across all three languages. International exercise names may remain English by design.

Exercise-family headings use standard English fitness terminology in all three UI languages. They are protected from automatic translation; muscle-group names, instructions, buttons and counts remain localized. The build also overrides old cached family translations, preventing headings such as Dutch “Kraakpanden”, “Goedemorgen” and “Kikkerpompen” from returning.

## Simplified equipment and core variety — November 2026

Preacher benches, landmine attachments, T-bar handles, trap bars, Nordic anchors and the five specialist leg/calf machines are archived with their ten dependent movements. They are absent from setup, settings and new exercise choices. History, backups and active sessions remain readable. Upcoming routines replace unavailable archived movements through their existing group filters. General equipment and required band/cable attachments remain available.

Lower and legacy Legs circuits end with direct core work. Hip and calf exercises alternate in the fourth slot. If all suitable direct core exercises are excluded, both leg accessories remain. Pull keeps core in the second slot. Outside Lower and Legs, default core slots rotate after saved workouts of the same type: regular core work, farmer carry, suitcase carry, then an available core march. Equipment quantity, exclusions, skill and saved custom routines retain priority. If a category is unavailable, regular core selection remains available. There is no new technical-exercise setting or automatic inclusion of snatches. Expanded instruction cards cover carries, loaded marches, swings, snatches, clean and press, clean and jerk, and thrusters.

## Arm variation and written guidance

Default biceps slots rotate through compatible regular curls, hammer curls, reverse curls and supported curls. Only families that match the available equipment, skill and exclusions enter the rotation. Saved custom routines keep their choices. Opening a biceps slot initially filters the picker to biceps/forearms and expands matching families; the muscle-group filter still allows the rest of the workout groups. Existing hammer, reverse, Zottman, concentration, band and cable variants remain in the catalog. No triceps work has been added to Pull by this change. External demonstration/example links have been removed from all instruction cards.

## Direct forearm exercises and Dutch timer status

Eight direct forearm choices are available in the biceps/forearms group on Pull: dumbbell and band wrist flexion/extension, dumbbell pronation/supination, and dumbbell/kettlebell grip holds. Forearms can rest on the thighs; specialist benches are not required. Search `onderarm` to find them. They are manual alternatives, preserving the existing automatic biceps-family rotation. Grip holds log seconds per side, while the other exercises log repetitions per side. Dutch timer statuses explicitly say `Extra tijd · timer loopt` and `Extra tijd · gepauzeerd`; running means the timer is active.

## Surprise selections, matching kettlebells and Examples — 22 November 2026

Surprise me replaces the current workout or an individual slot with random compatible choices. It preserves the slot muscle group, filters equipment/exclusions and enforces the selected technical experience cap. Within these constraints it prefers exercises without positive logged entries in history. It avoids duplicates and the currently selected movement where alternatives exist. A zero-count historical entry is not treated as a performed exercise. Preview overrides survive a same-day reload; saved routines remain intact. The previous selection can be restored before starting. Surprise actions are disabled during active sessions.

The existing `kettlebellCount` value remains backward compatible: 1 means no confirmed matching pair, 2 means a matching pair is available. The interface now asks explicitly whether two kettlebells have equal weight rather than how many are owned. Selecting No keeps all single-kettlebell movements available, even if the user owns several different weights. Doubles require selecting Yes.

Dumbbell Squeeze Floor Press is archived from active choices. Stored history and active sessions are retained, and upcoming choices use other compatible movements. Other meaningful variants remain available.

Examples appears beside compact workout entries, the active exercise, the current picker exercise and alternative choices. It opens Google Videos with the canonical English exercise name, in a new tab; no search is made before clicking and no weights, history or profile fields are appended. These are search results, not a curated demonstration library.

See [GOOGLE_PLAY_PLAN.md](GOOGLE_PLAY_PLAN.md) for the Android packaging recommendation, update strategy, data migration and current official Play Console requirements. The Android project is now implemented; see ANDROID_BUILD.md. No Play Console app has been created.

## Android package

The Capacitor 8.6.2 project in `android/` bundles `dist/` as Daily Reps (`nl.frapcoder.workout`), targeting Android API 36. Android skips service-worker updates, keeps the screen awake natively, uses app-specific data copy without web backup controls, reserves system-bar and keyboard insets natively, handles the Back button without clearing sessions and opens external video searches in the system browser. See [ANDROID_BUILD.md](ANDROID_BUILD.md) for signed AAB builds and Play Console upload. Signing material is kept outside the repository. The separate test APK uses `.debug` in its app ID.

Android 1.0.1 (2) removes website/source/backup controls from the native UI. Extra equipment stays expanded after choices; the Experienced description now describes technique and harder exercises. The browser retains backup/source controls.

Android 1.0.2 (3) paints the inset content container and window dark, with light status/navigation icons. Header, favicon and Android launcher use the dark circular 20 mark with the mint progress ring.


## 1.1.0 — reviewed coaching and explicit circuit rounds

A set is now confirmed with **Set complete** after logging reps or seconds. A circuit round is complete when each of the five slots has one confirmed set. Multiple +1/+5/+10 taps do not create multiple sets. Confirming again requires new entries; Undo completed set retains reps, while undoing a rep entry also invalidates a confirmation that used it. Viewing another exercise does not finish a set.

Rounds and completed sets persist through pause, reload and overtime. The saved-session dialog, history, calendar and round overview show recorded rounds. Previous history is **Rounds not recorded**, not an invented zero. Existing in-progress sessions begin partial round tracking from the update onward. Round IDs and references are validated on restore/import; repeated sets prefer the entire confirmed set rather than only the last increment.

The go-live review fixes include hard automatic expertise caps, consistent coaching for all 338 active exercises, canonical triceps guidance, explicit seated support requirements, more precise movement comparisons, keyboard focus restoration, a visible starting level and a Settings entry to change it. Video actions have a 48px minimum height and readable text. The SVG logo is included in offline precaching.

Language copy is reviewed in `scripts/locale-overrides.json`; targeted semantic fixtures protect against the found body-part/direction/counting errors. The initial page loads only search/exclusion terms for all languages and the chosen full local language pack. Both translated packs are precached for offline use. `dist/locales.js` remains the aggregate build/test artifact.

To regenerate locale output after editing sources: `npm ci`, `node scripts/extract-messages.cjs`, `python3 scripts/build-locales.py`. The latter also writes `dist/locale-terms.js` and `dist/locales/*.js`. No runtime translation service is used.

Native device acceptance, independent human language sign-off and physical coaching validation remain separate release gates; browser mocks and compilation do not replace them. The emulator installation in this workspace could not complete within available disk capacity; no emulator result is claimed.


## 1.1.1 — responsive training controls and round recovery

The compact view has fixed logging controls and Set complete, with the completed round count always available. The main round counter is above the timer. Timer actions use a fluid three-column grid at every width. The weight picker uses a separate input/label ID from the background. Saving with pending set entries explicitly offers review or saving the current round count; rounds are never inferred. Text is translated before painting. Larger text wraps rather than clipping. Focused weight inputs hide the dock to leave room for the keyboard. About shows the app version.

`tests/responsive-training-browser.cjs` checks three languages, 320–1920px widths, portrait/landscape and 100%/200% CSS text, plus modal label binding, recovery and overview/settings layouts. This simulates available keyboard height; it is not a native IME or physical-device test.

## 1.1.3 — automatic exercise saves

The logging dock stays visible while the weight field has focus, with a larger current rep/second total. Choosing another exercise or using Save & next exercise records the current pending set automatically. Selecting the same exercise or navigating without new entries does not add a set. Swapping the movement also records its existing entries first. Finishing the workout saves remaining open sets; cancelling the finish dialog does not complete them. Manual Set complete remains an optional shortcut. Rep-log IDs prevent double counting, and the five-slot round calculation, undo and existing history remain intact.

`tests/automatic-sets-browser.cjs` uses touch interactions to check weight entry followed immediately by rep entry, automatic saves, duplicate-free navigation, timed holds, cancellation, reload and saved rounds across all three languages. It includes a 390x400 available viewport as a keyboard-height simulation, not a physical Android IME test.

## 1.2.0 — simplified training entry

Active workouts always use the single-exercise view. Weight, the current rep/second total and logging buttons share one inline card; no floating dock or separate set-save action is shown. Switching exercises saves pending entries. A small round counter replaces the explanation panel, and timer controls are smaller. Instruction video links are localized. Warm-up guidance uses general dynamic movements; the circuit guidance favors continuing with minimal comfortable rest and reducing load/reps when technique deteriorates. Previous results now match each exercise independently and show dates, totals and recorded loads rather than silently requiring an identical full-circuit fingerprint. These are previous totals, not a time-matched pace or strength comparison.

## Approved option 1 exercise illustrations

Exercise examples use the user-approved contour design: white skin, mint tops, charcoal sports leggings or knee-length shorts, visible waistbands and seams. The exact approved comparison image is used for its push-up and squat examples. The former geometric pose renderer and earlier uncoloured-body artwork are no longer used. Local raster atlases are mapped explicitly to movement recipes, with named references for equipment variants. Unsupported custom movements retain their written instructions and video action rather than receiving an invented image. Gender selection is shared by the workout, settings preview and illustrations gallery. Lossless WebP conversion preserves every visible source pixel and its alpha channel while reducing offline payload size. The complete atlas manifest is precached with the app. Tests cover original approved-image identity, bitmap rendering, primary routine examples, image loading, gender switching and offline instruction panels. These illustrations remain schematic coaching references; existing written variant cues are retained.


## Reviewed row, pulldown and missing movement examples

The row now uses a bench-supported dumbbell reference with the weight clearly separate from the legs. Cable and band pulldowns have distinct artwork, with the attachment in front of the athlete. Exact illustrations were added for Dumbbell Suitcase Carry, Dumbbell Zottman Curl (three phases including the grip rotation), and overhand Pull-ups. Both illustration preferences are supported. These new two-row sheets use a common crop rectangle for every phase: scale, equipment anchors and vertical body travel remain consistent. The gallery uses the same viewport renderer as the instructions. All six sheets are precached and the regression suite covers the five reported movements and the band variant. Other catalogue illustrations and written coaching remain as documented above.


## Complete catalogue illustration coverage

All 338 active catalogue exercises now resolve to a local movement illustration for both figure preferences. The 204 formerly missing entries have explicit exercise-ID mappings in `dist/art-catalog.js`; reviewed replacements take precedence over their original atlas rows. Existing named family references are retained for earlier entries, and unknown custom movements receive no invented demonstration. The original approved option-1 artwork is unchanged.

The new assets use optimized WebP, with shared scale within movement pairs, a closer view for wrist exercises, the held end-position for static holds, and six numbered stages for the Turkish get-up. The overview keeps its five exercise numbers and difficulty stars. Illustrations remain inside opened instructions. The offline manifest includes every referenced bitmap and the catalogue registry. `tests/movement-art.cjs` now rejects incomplete coverage for either preference and checks all bitmap bounds; the browser suite decodes the complete asset set and exercises representative instructions at mobile widths.
