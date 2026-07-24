# Voice-to-Action Accessibility Interface

A hands-free, privacy-first web interface that translates a constrained
vocabulary of spoken commands (`up`, `down`, `left`, `right`, `go`, `stop`)
into deterministic UI navigation — entirely client-side, via ONNX Runtime
Web. See [`docs/PRD.md`](docs/PRD.md) for the full product spec.

This repo currently contains the **Phase 1 scaffold**: the Next.js
frontend foundation, the navigation Finite State Machine, and the demo
"Smart TV" dashboard UI, keyboard-driven ahead of the voice pipeline
landing in later phases (see [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md)).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Navigate the demo
dashboard with `Arrow` keys, `Enter` to select, `Escape` to pause/resume
or close a dialogue — this keyboard path stands in for the voice pipeline
during development (see `docs/RULES.md` §3, Dependency Inversion).

## Project structure

- `src/app` — Next.js App Router entry (layout, page, global styles/design tokens).
- `src/components/dashboard` — the demo TV dashboard: rows, cards, Status HUD, detail modal.
- `src/lib/fsm` — the navigation Finite State Machine (`VoiceCommand` in, focus state out).
- `src/lib/data` — demo content for the dashboard.
- `src/hooks` — the keyboard fallback that drives the FSM identically to how the voice pipeline will.

## Documentation

Project docs live in [`docs/`](docs) and are served with MkDocs:

```bash
pip install -r docs/requirements.txt
mkdocs serve
```

- [`docs/PRD.md`](docs/PRD.md) — Product Requirements
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — System Architecture
- [`docs/DESIGN.md`](docs/DESIGN.md) — Design System
- [`docs/SCHEMA.md`](docs/SCHEMA.md) — Database Schema
- [`docs/RULES.md`](docs/RULES.md) — Coding Rules
- [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md) — Phased Project Plan
