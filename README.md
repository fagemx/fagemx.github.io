# Kai Chen · Portfolio

Static HTML for GitHub Pages. Open `index.html` directly or serve the repository root with `python -m http.server 8090`.

| Route | Positioning | Priority Showcase |
| --- | --- | --- |
| `/` | AI Application Engineer | Channel Studio, Character Runtime, SentinelOps |
| `/fde/` | Enterprise AI & FDE | PGS-MIS, Controlled Semantic Reporting Query, ZeroField Merge Rules |
| `/rd/` | AI Engineering, Eval & RAG | SentinelOps, Local Inference Diagnostics (Ollama), Character Runtime |
| `/fullstack/` | Backend & Full-Stack | studio-hub (Go Ledger & Leases), Character Runtime, Okou (18 Merged PRs) |
| `/creative/` | Creative Technologist | Channel Studio, Short-Drama W13 Partial Remake & ZeroField, Character Runtime |

Each route opens with selected work. The rest of the projects appear in the index below, followed by the notes and contributions to Okou. Role pages use the `via` query parameter (and `sessionStorage` fallback) to preserve return navigation across tabs.

Project case pages live under `cases/`:
- `cases/character-runtime/` — Two-turn reveal control (`rainy-night-watch`), verbatim quote adjudication, state snapshots, and shared turn-engine `409` retraction race.
- `cases/channel-studio/` — 15-episode automated short-video compilation & release gates (`偷看底牌`), plus audience-driven cold-open rework across 13 episodes (11 zero-video-spend re-edits, 2 supplementary shots).
- `cases/zerofield/` — Short-drama SHA-256 partial remake (14 clips, 13 retained, only W13 replaced), cell-level optimistic concurrency, beat evaluation, and single-GPU lock scheduling.
- `cases/pgs-mis/` — OneDrive scheduled snapshots, synthetic piece-counting contract, stale-sync troubleshooting, controlled semantic query boundary, and rollback drill.
- `cases/sentinel-ops/` — SQL vs RRF hybrid retrieval split, E04 prompt-injection action boundary, live-model unauthorized proposal comparison (`14 → 4`), and concurrent approval tests.
- `cases/studio-hub/` — Go + PostgreSQL two-phase credit ledger (`100` credits / `50` concurrent goroutines under `-race`), `LeaseToken`-isolated worker outputs, and 13-tool Go MCP bridge.
- `cases/agent-delivery/` — Python MCP multi-file delivery verification prototype (`job-queue-lab`: HTML + Excel partial-keep resubmission, hidden-table inspection boundary, Redis-down fallback to PostgreSQL, explicitly separated from Go `studio-hub`).
- Additional engineering & open-source pages: `cases/okou/`, `cases/inference/`, `cases/gstack-game/`, `cases/edda/`.

The five short previews under `assets/reel/` each use the first eight seconds of a local Channel Studio master. They play on request. The posters are stills from the same five films. Check publishing clearance before deploying the clips.

The two ZeroField images are unmodified assets from [ZeroField Studio](https://github.com/fagemx/ZeroField/tree/61fe3c212807288e4b5100559284bbed26886bdb/docs/media). Internal system examples use synthetic data and generic identifiers; do not include confidential company metrics, employer job codes, or contact details beyond the approved email.
