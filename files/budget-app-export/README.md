# Family Budget App V2

Premium family budget tracking with NSFW transaction detection, subscription management, multi-mode dashboards, and AI-powered insights.

**Design system**: Inspired by Rocket Money + Quicken Simplifi. Dark/light mode, glassmorphic cards, custom SVG icon system, IBM Plex Mono for financial data.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Tailwind directives, font imports, base styles
│   ├── layout.js         # Root layout with metadata
│   └── page.js           # Entry point — renders BudgetApp
├── components/
│   └── BudgetApp.jsx     # Full prototype (monolith — ready to decompose)
└── lib/
    ├── themes.js          # Dark/light theme token system
    └── mockData.js        # Members, transactions, subs, bills, categories, notifications
```

---

## Architecture Notes

### Current State (Prototype)
`BudgetApp.jsx` is a self-contained monolith with all screens, icons, and logic in one file. This is intentional for rapid prototyping. All mock data is duplicated inside the component — `lib/mockData.js` and `lib/themes.js` are extracted copies ready for import when you decompose.

### Recommended Decomposition Order
1. **Extract Icon component** → `components/ui/Icon.jsx`
2. **Extract shared UI** → `components/ui/Card.jsx`, `Ring.jsx`, `BudgetBar.jsx`, `Header.jsx`
3. **Extract screens** → `components/screens/Dashboard.jsx`, `Subscriptions.jsx`, etc.
4. **Wire up data layer** → Replace mock data with Supabase + Plaid
5. **Add routing** → Next.js App Router pages instead of state-based navigation

### Theme System
20+ semantic tokens per theme. All components reference `t.ac`, `t.card`, `t.tx`, etc. Switch is instant via React state. Tokens in `lib/themes.js`.

### Icon System
Custom SVG icon component with 25+ icons. Stroke-based, size/color props. No emoji anywhere in the UI.

### NSFW Detection
Transactions with `flag: true` render with red backgrounds, shield icons, and critical notifications. In production, flag via MCC codes from Plaid transaction metadata (codes 5967, 7273, 7297, 7841).

---

## Production Roadmap

### Phase 1 — Data Layer
- [ ] Supabase project setup (auth, database, RLS)
- [ ] Plaid Link integration for bank connections
- [ ] Transaction sync via Plaid webhooks
- [ ] Subscription detection engine (recurring charge patterns)
- [ ] Bill detection and due date extraction

### Phase 2 — Auth & Multi-User
- [ ] Supabase Auth (email + Google)
- [ ] Household creation and invite flow
- [ ] Role-based access (Admin vs Teen)
- [ ] Per-member budget allocation

### Phase 3 — Intelligence
- [ ] Spending trend analysis
- [ ] Subscription waste detection (unused services)
- [ ] Budget recommendation engine
- [ ] Anomaly alerts (unusual charges)
- [ ] NSFW/restricted merchant flagging via MCC codes

### Phase 4 — Polish
- [ ] Framer Motion page transitions
- [ ] Pull-to-refresh on mobile
- [ ] Push notifications (web + mobile)
- [ ] CSV/PDF export
- [ ] PWA manifest for home screen install

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS + inline theme tokens |
| Auth | Supabase Auth |
| Database | Supabase (Postgres + RLS) |
| Banking | Plaid API |
| Fonts | Inter (UI), IBM Plex Mono (data) |
| Icons | Custom SVG system |
| Deploy | Vercel |

---

## Monetization Model

- **Free**: 1 bank account, individual mode only
- **Plus ($4.99/mo)**: Unlimited banks, couple mode, subscription tracking
- **Family ($9.99/mo)**: Teen accounts, NSFW detection, family dashboard, AI insights
- **Premium ($14.99/mo)**: Priority support, advanced analytics, bill negotiation

---

## Design Tokens Reference

Access via theme object (`t.propertyName`):

| Token | Purpose |
|-------|---------|
| `bg`, `bg2` | Page backgrounds |
| `card`, `cardH` | Card fill, hover state |
| `bdr`, `bdrS` | Border primary, subtle |
| `tx`, `tx2`, `tx3` | Text primary, secondary, muted |
| `ac`, `acL`, `acT` | Accent, accent light bg, accent text |
| `ok`, `okL` | Success green, success bg |
| `wn`, `wnL` | Warning amber, warning bg |
| `er`, `erL`, `erB` | Error red, error bg, error border |
| `ring` | Progress ring track |
| `nav` | Navigation bar (frosted) |
| `sh` | Box shadow |
