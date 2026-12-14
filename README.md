# Kai Chen · Portfolio

Static HTML for GitHub Pages. Open `index.html` directly or serve the repository root with `python -m http.server 8090`.

| Route | Positioning | Priority Showcase |
| --- | --- | --- |
| `/` | AI Application Engineer | AdFactory (featured), ConversaPix, delivery reporting, knoome, Character Runtime |
| `/fde/` | Enterprise AI & FDE | AD Growth (featured), knoome, ZeroField |
| `/rd/` | AI Engineering, Eval & RAG | SentinelOps, knoome, Local run workbench and Ollama diagnostics |
| `/fullstack/` | Backend & Full-Stack | 片場工作檯 (React + Python editing workflow), studio-hub, knoome, Okou |
| `/creative/` | Creative Technologist | Channel Studio (two London openings), AdFactory, 片場工作檯 (direction and shot reuse), Short-drama editing |

Each route opens with selected work. The rest of the projects appear in the index below, followed by the notes and contributions to Okou. Role pages use the `via` query parameter (and `sessionStorage` fallback) to preserve return navigation across tabs.

Project case pages
- cases/artbench/ — The FDE dashboard and this editing workspace are different views of departmental work. Full-stack focuses on draft saving, guarded prompt updates and a concurrent edit test. Creative links to #retake for direction and partial storyboard regeneration. The three UI captures contain a fictional story and a fixed response. Check interface clearance before publishing.
- cases/adfactory/ — Ad production, shot reuse and review markers. The screenshots show real UI components with personal footage and simulated project data. The five-clip production example is separately reconstructed. Check permission for the interface before publishing.
- cases/conversapix/ — Storyboards, local edits and switching batches. Illustrated example.
- `cases/knoome/` — Bop and games. Link directly to `#weekly` (AI applications), `#delivery` (FDE), `#claims` (AI evaluation), `#receipts` (full-stack), `#games` (creative), or `#board` (interactive backend via Character Runtime). Keep `#bop` for earlier links. The diagrams use fixed examples. The app images come from the product's sample screens and the shared-house screenshots are from the development build. The game design chapter leads with 一吋里, then #roommates and #play. The eight covers follow the guest menu order. When the public game index is live, update the entire .play-where sentence including #game-door. Copying the invitation uses that sentence and the two public URLs.
- `cases/character-runtime/` — Two-turn reveal control (`rainy-night-watch`), verbatim quote adjudication, state snapshots, and shared turn-engine `409` retraction race.
- `cases/channel-studio/` — 15-episode automated short-video compilation & release gates (`偷看底牌`), plus audience-driven cold-open rework across 13 episodes (11 zero-video-spend re-edits, 2 supplementary shots).
- `cases/zerofield/` — Short-drama SHA-256 partial remake (14 clips, 13 retained, only W13 replaced), cell-level optimistic concurrency, beat evaluation, and single-GPU lock scheduling.
- `cases/pgs-mis/` — AD Growth. Department reporting, shared OneDrive snapshots, migration checks and rollback. UI captures use synthetic data. The supervisor narrative was written for the example with no inference run. Confirm interface clearance before publishing. Keep the delivery-count anchor and the separate natural-language query experiment.
- `cases/sentinel-ops/` — SQL vs RRF hybrid retrieval split, E04 prompt-injection action boundary, live-model unauthorized proposal comparison (`14 → 4`), and concurrent approval tests.
- `cases/studio-hub/` — Go + PostgreSQL two-phase credit ledger (`100` credits / `50` concurrent goroutines under `-race`), `LeaseToken`-isolated worker outputs, and 13-tool Go MCP bridge.
- `cases/agent-delivery/` — Python MCP multi-file delivery verification prototype (`job-queue-lab`: HTML + Excel partial-keep resubmission, hidden-table inspection boundary, Redis-down fallback to PostgreSQL, explicitly separated from Go `studio-hub`).
- Additional engineering & open-source pages: `cases/okou/`, `cases/inference/`, `cases/gstack-game/`, `cases/edda/`.

The London comparison on the creative and Channel Studio pages uses two excerpts of the same personal master, frames 120–231 (original narrative start) and 0–119 (added opening), at 24 fps. Neither excerpt is a separate pre-edit master. No audience improvement is claimed.\n\nThe five short previews under `assets/reel/` each use the first eight seconds of a local Channel Studio master. They play on request. The posters are stills from the same five films. Check publishing clearance before deploying the clips.

The two ZeroField images are unmodified assets from [ZeroField Studio](https://github.com/fagemx/ZeroField/tree/61fe3c212807288e4b5100559284bbed26886bdb/docs/media). Internal system examples use synthetic data and generic identifiers; do not include confidential company metrics, employer job codes, or contact details beyond the approved email.
