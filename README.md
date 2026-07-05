# Order Support Dashboard

A tiny Next.js app used as the **live demo codebase** for the AuxoAI
"Way of Working 2" fresher training (Slides 15–27). It shows support agents
a list of orders and their status.

It is intentionally missing one feature — a **delay reason tag** — so you
can build it live in front of the room using Claude Code, following the
disciplined loop from Slide 20 (Branch → Locate → Change → Test → PR → Review).

See **`DEMO_CHEATSHEET.md`** for the exact commands and Claude Code prompts
to run during the session (mirrors the presenter script you already have).

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
```

## Run the existing tests (should be green before the demo starts)

```bash
npm test
```

## Folder structure

```
order-support-dashboard/
├── pages/
│   ├── _app.js          # App wrapper, imports global styles
│   └── index.js          # Dashboard page — renders the order list
├── components/
│   ├── OrderCard.jsx      # ⭐ file you'll modify live in the demo
│   ├── OrderList.jsx      # Renders a list of OrderCards
│   └── StatusBadge.jsx    # Colored status pill
├── lib/
│   └── orders.js          # Mock order data (stands in for an Orders API)
├── styles/
│   └── globals.css
├── __tests__/
│   └── OrderCard.test.jsx # ⭐ existing tests; you'll add one more live
├── .github/
│   └── PULL_REQUEST_TEMPLATE.md
├── DEMO_CHEATSHEET.md     # Commands + prompts for the live session
├── jest.config.js
├── jest.setup.js
└── package.json
```

## The story you're building live

> As a support agent, I want a delay reason tag on each delayed order so I
> can explain the status and suggest the next best action.

**Boundary** (say this out loud before you code): one UI change in
`OrderCard.jsx`, reading the existing `order.delayReason` field. No changes
to `lib/orders.js` (the "API layer") and no refund/approval logic — display
only.

The mock data in `lib/orders.js` already includes:
- `ORD-1002` — delayed, **with** a `delayReason` (happy path)
- `ORD-1003` — delayed, **without** a `delayReason` (fallback path)
- `ORD-1001`, `ORD-1004`, `ORD-1005` — not delayed (negative case)

That gives you all three cases the demo test suite needs, out of the box.

## Publishing this repo

```bash
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

The repo already has one commit on `main` with everything above. Create the
feature branch **live**, on stage, per `DEMO_CHEATSHEET.md` — don't
pre-create it, that step is part of the demo.
