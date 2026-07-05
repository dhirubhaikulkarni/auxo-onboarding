# Live Demo Cheat Sheet

Mirrors Part 2 of the presenter script (`WoW2_Fresher_Session_Script.docx`).
Keep this file open in a second window during the demo.

Before you start: `npm install && npm test` — confirm 4 tests pass on `main`.

---

## Act 2 — Branch

```bash
git status
git checkout -b feature/order-delay-tag
```

---

## Act 3 — Locate & discovery with Claude Code

```
claude
```

**Prompt:**
```
Find where orders are rendered in this app and show me the
component that displays order status.
```

Expect it to land on `components/OrderCard.jsx` and point out that
`lib/orders.js` already has a `delayReason` field on some orders.

---

## Act 4 — Change: implement with Claude Code

**Prompt:**
```
In OrderCard.jsx, add a DelayReasonTag component that renders
next to the status badge only when order.status === 'delayed'.
It should read order.delayReason and fall back to 'Reason
pending' if that field is missing. Keep the change limited to
this component and its immediate props — do not touch the API layer.
```

Review the diff before accepting:

```bash
git diff
```

---

## Act 5 — Test

```bash
npm test -- OrderCard
```

**Prompt (write the new test):**
```
Write a test for DelayReasonTag: it renders the delay reason
when status is delayed, falls back to 'Reason pending' when
delayReason is missing, and renders nothing when status is not delayed.
```

Use the existing mock data for real cases while narrating:
- `ORD-1002` → delayed, has a `delayReason` → happy path
- `ORD-1003` → delayed, no `delayReason` → fallback path
- `ORD-1001` → not delayed → negative case

```bash
npm test -- OrderCard
```
Should now show 5+ passing tests (4 original + 1–3 new).

---

## Act 6 — Review & PR

```bash
git add -A
git commit -m "Add delay reason tag to OrderCard for delayed orders"
git push -u origin feature/order-delay-tag
gh pr create --fill
```
(No `gh` CLI? Open the repo on GitHub and click "Compare & pull request" —
the `.github/PULL_REQUEST_TEMPLATE.md` will auto-populate the PR body fields.)

**Prompt (draft the PR description):**
```
Draft a PR description for this diff: what changed, why,
how it was tested, and one open question for the reviewer.
```

**Prompt (self-review):**
```
Review this diff as a strict code reviewer. Check for edge
cases, missing tests, and any assumption about the order
data schema that isn't validated.
```

Close by showing the PR on screen: title, filled-in template, green tests.
