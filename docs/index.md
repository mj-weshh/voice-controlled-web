# Voice-to-Action Accessibility Interface

A hands-free, privacy-first web interface that translates a constrained
vocabulary of spoken commands (`up`, `down`, `left`, `right`, `go`, `stop`)
into deterministic UI navigation — entirely client-side, via ONNX Runtime
Web.

## Start here

- **[Product Requirements](PRD.md)** — problem statement, target audience, MVP scope, KPIs.
- **[Architecture](ARCHITECTURE.md)** — the Edge-First pipeline: audio capture → ONNX inference → FSM → UI.
- **[Design System](DESIGN.md)** — the voice-first, high-contrast visual language ("Vocal Cursor", Status HUD).
- **[Database Schema](SCHEMA.md)** — Supabase tables for opt-in telemetry and user preferences.
- **[Coding Rules](RULES.md)** — KISS, the DRY "Rule of 4", SOLID, and state-management constraints.
- **[Project Plan](PROJECT_PLAN.md)** — the phased build-out across the ML pipeline and frontend.

## Serving these docs locally

```bash
pip install -r docs/requirements.txt
mkdocs serve
```
