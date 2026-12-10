# nextsketch-website

Marketing site for NextSketch — Next.js (App Router) on Vercel. Since V4 (decision-log #79 to #97), nine static pages: the scrolling home page, `/pricing`, the three step pages (`/services/ai-strategy-setup`, `/services/internal-tool`, `/services/agentic-systems`), `/guides` and a page per guide (`/guides/<slug>`). The old `/services/product` and `/services/agentic-system` redirect to Step 3 (#88). Leads go through one serverless route, `POST /api/qualify` (#8).

The canonical documentation stack lives in [`docs/`](docs/); every build unit starts from a brief in [`briefs/`](briefs/) and records its as-built state in [`briefs/build-notes/`](briefs/build-notes/). Conventions, branching, and quality gates are defined in [`docs/00-project-setup.md`](docs/00-project-setup.md).

## Commands

```
npm run dev          # local dev server
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run build        # production build
npm run banned-terms # Rule 3.2 banned-term gate
```

CI runs lint, typecheck, build and the banned-terms gate on every PR (`.github/workflows/ci.yml`).

_CI smoke check: this line proves the pipeline runs on PRs._
