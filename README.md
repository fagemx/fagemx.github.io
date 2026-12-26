# Kai Chen · Portfolio

Static HTML for GitHub Pages. Open `index.html` directly or serve the repository root with `python -m http.server 8090`.

| Route | Positioning | Priority Showcase |
| --- | --- | --- |
| `/` | AI Application Engineer | Department tools (AdFactory, 片場工作檯, AD Growth), then independent projects and open source |
| `/fde/` | Enterprise AI & FDE | AD Growth (featured), 補貨複核台, knoome, ZeroField |
| `/rd/` | AI Engineering, Eval & RAG | Character memory and LoRA, SentinelOps, knoome, inference workbench, Arch Skill |
| `/fullstack/` | Backend & Full-Stack | Department tools (AD Growth, 片場工作檯 and AdFactory), personal Studio Hub prototype, knoome and Okou |
| `/creative/` | Creative Technologist | Channel Studio (two London openings), AdFactory, 片場工作檯 (direction and shot reuse), Short-drama editing |
| `/game-dev/` | 遊戲開發與技術美術 | 風之隘口 (折返線), 這棟樓不對勁, 借潮 · 早餐後的第一班潮 (Topple), 光網, knoome 溜搭 |
| /en/ | English selection | Replenishment review (English interface), AdFactory, AD Growth, studio-hub, SentinelOps, Character Runtime, LoRA validation, Arch Skill and Okou contributions |

The game portfolio uses a pinned game index and five deep links (`#wind`, `#building`, `#topple`, `#lightnet`, `#knoome`). Four are development builds. The playable links go through knoome or straight to 一吋里. The creative route focuses on directing, editing and video production.

Navigation is grouped by audience. 企業工程 includes AI 應用, FDE, AI 研發 and 全端. 創意技術 includes 廣告與影片製作 (/creative/) and 遊戲開發與技術美術 (/game-dev/). Home, research and storyboard pages have direct links to AI 應用 and AI 研發, with more routes under 其他方向. The remaining Chinese role pages use a grouped switch. A separate section before contact links to the other group and a specific chapter. Case footers have one link to the other group. Share the relevant route directly. Keep game showcases out of enterprise landing pages.

Shared projects keep a single case URL. Use the via query parameter on incoming links to preserve the selected menu and return path, with a deterministic fallback based on the linked case or knoome chapter. A previous tab visit never chooses the return path. The storyboard case has links to #workflow, #architecture, #guard, #race and #retake, among others. The knoome introduction follows the selected group and all six chapters remain accessible.

Project case pages

Most cases use `.case-top` in `assets/products.css`. The home, research and storyboard pages share `assets/edition.css` and `assets/edition.js` for navigation and screenshot inspection. Preserve existing section IDs when editing. Résumés and other routes link to individual sections. Only state what the page or a cited run supports.
- `cases/replenishment/` — Buyer review and handoff. The interactive timeline illustrates two demand scenarios for a delayed shipment in a local prototype. The page opens on the current worksheet, then the facts, then the earlier synthetic story. Use #desk for the earlier buyer screens, #handoff for the supervisor example and #field for the planned user study. The earlier story and its screenshots use synthetic records. Neither a live purchase nor a user trial took place.
- `cases/replenishment/try/` — Bilingual browser trial of the same desk with 300 products. Built from the private `commerce_public` tool, so do not edit the hashed files by hand. Only `lang`, `via` and `sku` are read from the address. Unit sales come from Daqing Chen (2015), [Online Retail](https://doi.org/10.24432/C5BW33), UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), filtered to UK customers, aggregated by product and day, and sampled. Suppliers, inventory, costs, orders and messages are simulated.
- `cases/arch/` — Arch Skill review notes. The independent delivery prototype (#delivery) and synthetic workbench test (#workbench) cover an early revision. The offline deployment review (#decision) records a rejected finding. The video order (#retry) is a public exercise. Keep these four destinations stable for shared links and use ?via= for role-specific return paths.
- `cases/artbench/` — `#workflow` covers manual export and in-app video requests. `#architecture` shows the React client, Python service, versioned files, models and video queue. AdFactory can start from the same copy. Do not imply automatic transfer of storyboard projects. Keep the fixed-response examples, fictional UI data and illustrated shots distinct from usage figures. Check interface clearance before publishing new screenshots. Preserve `#retake`, `#guard`, `#race` and the other deep links.
- cases/adfactory/ — Ad production, shot reuse and review markers. The screenshots show real UI components with personal footage and simulated project data. The five-clip production example is separately reconstructed. Check permission for the interface before publishing.
- cases/conversapix/ — Storyboards, local edits and switching batches. The React demo uses four selected beats from the personal animation 台灣敘事 EP01, scene 6, produced in Channel Studio. The alternate shot uses frame 139 from each of two genuine trial cuts (scene frame 775). The 304-frame subtitled excerpt begins at scene frame 636. No employer footage, production data or image generation service was used.
- `cases/knoome/` — Bop and games. Link directly to `#weekly` (AI applications), `#delivery` (FDE), `#claims` (AI evaluation), `#receipts` (full-stack), `#games` (creative), or `#board` (interactive backend via Character Runtime). Keep `#bop` for earlier links. The diagrams use fixed examples. The app images come from the product's sample screens and the shared-house screenshots are from the development build. The #games chapter opens with three app screenshots of 溜搭 (11 games), followed by #village (一吋里), #roommates (development) and #play (eight standalone games). The public trial list follows the order in the supplied 溜搭 screenshots and copies individual play links. Use 780 × 1688 gameplay captures for this list. Keep the displayed Chinese titles from the menu. The lighthouse page adds the subtitle 打水漂. Verify a guest-accessible 溜搭 URL before adding a direct link to that screen.
- `cases/model-tuning/` — Character memory LoRA validation (#decision, #training) and a separate single-card serving run with the base model (#serving). Three seeds failed the eligibility rule. Holdout results were never used for scoring.
- `cases/character-runtime/` — Two-turn reveal control (`rainy-night-watch`), verbatim quote adjudication, state snapshots, and shared turn-engine `409` retraction race.
- `cases/channel-studio/` — 15-episode automated short-video compilation & release gates (`偷看底牌`), plus audience-driven cold-open rework across 13 episodes (11 zero-video-spend re-edits, 2 supplementary shots).
- `cases/zerofield/` — Short-drama SHA-256 partial remake (14 clips, 13 retained, only W13 replaced), cell-level optimistic concurrency, beat evaluation, and single-GPU lock scheduling.
- `cases/pgs-mis/` — AD Growth. Opens with the shared case opening (`.case-top` in assets/products.css: screens, then problem, trade-off, role, result, not done yet). Department reporting, shared OneDrive snapshots, migration checks and rollback. UI captures use synthetic data. The supervisor narrative was written for the example with no inference run. Confirm interface clearance before publishing. Keep the delivery-count anchor and the separate natural-language query experiment.
- `cases/pgs-mis/try/` — Interactive weekly delivery report with eight weeks of fictional data, separate from the case screenshots. Counts and comparisons run in the browser. Role changes and outages are simulations. Keep the JSON synthetic and the CSP script hash in sync with the inline script. The five steps support #1 through #5 and the return link preserves the portfolio section.
- `cases/sentinel-ops/` — SQL vs RRF hybrid retrieval split, E04 prompt-injection action boundary, live-model unauthorized proposal comparison (`14 → 4`). Keep that pre-creation rule separate from post-creation review (#review, nine warnings for 14 unwanted proposals). Also covers offline grading (#evaluation) and SQLite restart tests (#recovery).
- `cases/studio-hub/` — Screenshots of public React components at 5bf1b1a with mock orders and a personal clip. The quote and edit desk are separate views. Keep the local media test distinct from billing and API results. Go + PostgreSQL two-phase credit ledger (`100` credits / `50` concurrent goroutines under `-race`), `LeaseToken`-isolated worker outputs, and 13-tool Go MCP bridge.
- `cases/agent-delivery/` — Python MCP multi-file delivery verification prototype (`job-queue-lab`: HTML + Excel partial-keep resubmission, hidden-table inspection boundary, Redis-down fallback to PostgreSQL, explicitly separated from Go `studio-hub`).
- Additional engineering & open-source pages: `cases/okou/`, `cases/inference/`, `cases/gstack-game/`, `cases/edda/`.

Game media sources
- `assets/gameplay/ridge.mp4` is a 720p60 web transcode of the 16-second Skyline run in `yushan-alpine/qa-shots/r1/skyline/wind/skyline-timed-60.mp4`. The poster is the frame at 10.33s. No gameplay is synthesized on the portfolio page.
- `building.jpg` is from `ThisBuilding-play/docs/shots/v10/w1333-01-building.jpg`. The character sheet and the two sticker checks are from v9-art and v9-art-round2.
- The #topple case is 借潮, from the codex/topple-lantern-design worktree of Topple. Use docs/skywhale/flight/morning/Morning.html for the playable breakfast-to-flight prototype. The main checkout and flight README point to other experiments. The 36 s borrowed-tide.mp4 is a 720p transcode of Morning-preview.mp4, recorded with the project's fixed-step automatic tour and in-game audio. The poster is frame 915. whale-canal.jpg and whale-breakfast.jpg are frame 0 of Homeward and Morning respectively. The two openers are alternative designs. No player study or real-time performance result is claimed. Only the recording and stills are included here.
- The Lightnet images show the same beat in two art styles from the v14-pixel build. The 45ms freeze is defined in `src/v14/conductor/director.js`.
- Use `?via=game-dev` for links into knoome from the game page. The website route is independent of the in-app 溜搭 menu.

The London comparison on the creative and Channel Studio pages uses two excerpts of the same personal master, frames 120–231 (original narrative start) and 0–119 (added opening), at 24 fps. Neither excerpt is a separate pre-edit master. No audience improvement is claimed.

The five short previews under `assets/reel/` each use the first eight seconds of a local Channel Studio master. They play on request. The posters are stills from the same five films. Check publishing clearance before deploying the clips.

The two ZeroField images are unmodified assets from [ZeroField Studio](https://github.com/fagemx/ZeroField/tree/61fe3c212807288e4b5100559284bbed26886bdb/docs/media). Internal system examples use synthetic data and generic identifiers; do not include confidential company metrics, employer job codes, or contact details beyond the approved email.

## Covers and colour

Lead work uses `.work` cards: a cover, the name, the field, one or two paragraphs and links. Each cover is cut from the real interface or from a demo on the case page, saved in `assets/covers/`. Keep the page palette neutral with one accent (`--accent`) and let the covers carry colour, one tint per project. Do not add a cover that is only a title. Projects without a real screen stay in the text directory.

This layout follows a comparison with other live portfolios: a small name and two finished projects in the first screen, one fixed pattern per entry, and the product before the explanation on a case page.

## Public links and previews

The six Chinese entry points link to the English selection. English links carry ?via=en to the original Chinese case. Keep the dedicated email and GitHub visible. Do not link application PDFs or phone numbers. Each public index uses a 1200 × 630 JPEG in assets/share and the shared assets/kc.svg favicon. Preview cards are metadata only. The AD Growth sync delay is a synthetic test, separate from the department deployment.

## Product case navigation

Keep /fullstack/ separate from the AI landing page. These case pages reuse assets/products.css and assets/products.js. Preserve existing fragments and via return links when editing technical sections. Test direct links in a new tab, including nested reports and the knoome games library. The Bop weekly assignment is a tested workflow example, with no claim of scheduled delivery in production.
