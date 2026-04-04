# Digital Aura Engine — Project Handoff

## What This Is
A React 19 + TypeScript + Tailwind v4 web app — a personal growth tracker framed as a self-narrative RPG. Users log life moments ("memories"), complete personal quests, earn XP, level up, and track their "main character arc." All data persists in `localStorage` — no backend.

**Live site:** https://itsakiwi.github.io/aura-engine/
**GitHub:** https://github.com/ItsAKiwi/aura-engine
**Local path:** `J:\aura-engine\`
**Deploy:** Auto-deploys via GitHub Actions on every push to `master`

---

## Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Styles | Tailwind CSS v4 (`@tailwindcss/vite` plugin, no config file) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Routing | State-based (`useState<ViewName>`) — no React Router |
| Data | `localStorage` via custom DataManager |

**Key config quirk:** `base: '/aura-engine/'` in `vite.config.ts` is required for GitHub Pages — do not remove it.

---

## File Structure

```
J:\aura-engine\
├── src/
│   ├── main.tsx                    — Entry point
│   ├── App.tsx                     — Provider tree + AppRouter
│   ├── index.css                   — Tailwind import + design tokens + keyframes
│   ├── types/
│   │   └── index.ts                — All TypeScript interfaces
│   ├── lib/
│   │   ├── storage.ts              — Generic localStorage get/set/remove
│   │   ├── data-manager.ts         — Domain CRUD (users, memories, quests, activities)
│   │   ├── seed-data.ts            — Default demo data
│   │   ├── xp.ts                   — XP math + level-up logic
│   │   └── id.ts                   — generateId() utility
│   ├── context/
│   │   ├── AuthContext.tsx         — Login/signup/logout state
│   │   └── AppContext.tsx          — App state + all reducers + localStorage sync
│   ├── hooks/
│   │   ├── useAuth.ts              — Auth context consumer
│   │   ├── useApp.ts               — App context consumer
│   │   └── useXP.ts                — XP event toasts
│   ├── components/
│   │   ├── primitives/             — GradientText, RippleButton, ProgressRing, Toast, Modal, TextInput, ToggleSwitch, Icon, NotificationBadge
│   │   ├── cards/                  — GlowCard, TiltCard, HeroCard, StatsCard, ProfileCard, MiniStats, LikeButton, ReplyBox, MemoryCard, QuestCard, ActivityItem
│   │   ├── sections/               — MemoryFeed, QuestBoard, ActivityFeed, ComposeSection
│   │   ├── modals/                 — CreateMemoryModal, CreateQuestModal
│   │   └── layout/
│   │       ├── AppShell.tsx        — Sidebar + TopBar wrapper for authenticated views
│   │       ├── Sidebar.tsx         — Nav sidebar
│   │       ├── TopBar.tsx          — Top navigation bar
│   │       └── SpacePanel.tsx      — Animated space visual (right panel on auth pages)
│   └── views/
│       ├── LoginView.tsx           — Split layout: form left / SpacePanel right
│       ├── SignupView.tsx          — Split layout: form left / SpacePanel right
│       ├── DashboardView.tsx       — Main dashboard (stats, compose, quests, activity, feed)
│       ├── LoreVaultView.tsx       — Full memory archive with filter tabs
│       ├── BountyBoardView.tsx     — Quest management with category filters
│       └── PersonaForgeView.tsx    — User profile / settings / stats
├── .github/workflows/deploy.yml   — GitHub Actions: build → GitHub Pages
└── vite.config.ts
```

---

## Core Concepts

### State & Routing
`App.tsx` has two nested contexts (AuthProvider → AppProvider) wrapping `AppRouter`. Routing is a single `useState<ViewName>`. Auth views (login/signup) render without AppShell; all others render inside AppShell.

```ts
type ViewName = 'login' | 'signup' | 'dashboard' | 'lore-vault' | 'bounty-board' | 'persona-forge';
```

### Auth Flow
1. `AuthProvider` calls `dm.initializeIfEmpty()` at the top of its function body — **before** `useReducer`. This seeds localStorage on first visit.
2. Login: case-insensitive username match + password match against `AURA_USERS`.
3. On success, `AuthContext` saves `{ isAuthenticated: true, currentUserId }` to `AURA_AUTH`.
4. `AppRouter` detects `auth.isAuthenticated` change and dispatches `LOAD_FROM_STORAGE`.

**Critical:** `initializeIfEmpty()` MUST run before any login attempt. The bug where `@AuraKing / aura123` failed was because it previously only ran after a successful login.

### Data Layer
`localStorage` keys: `AURA_AUTH`, `AURA_USERS`, `AURA_MEMORIES`, `AURA_QUESTS`, `AURA_ACTIVITIES`

`data-manager.ts` is a thin CRUD wrapper. `AppContext.tsx` holds the in-memory state and syncs to localStorage via `useEffect` on every state change (skipped when `currentUser` is null to avoid overwriting on logout).

### XP System
```ts
xpForLevel(level) = Math.floor(1000 * 1.15^(level - 1))
```
`addXP()` handles multi-level-ups in a while loop. Dispatching `ADD_XP` updates both `currentUser` and `allUsers`. The `useXP` hook fires toast notifications via `useXP.lastEvent`.

---

## Design System

### Colors
| Token | Value | Use |
|---|---|---|
| Background | `#0B0C15` | Page bg |
| Aura Violet | `#7E3AF2` | Primary accent |
| Aura Blue | `#4C6EF5` | Secondary accent |
| Muted text | `#8F90A6` | Labels, hints |
| Subtle text | `#4a4b5e` | Placeholders, footers |

### Liquid Glass Effect
Cards and modals use this pattern (30% black tint for readability):
```css
background: rgba(0, 0, 0, 0.30);
backdrop-filter: blur(24px) saturate(1.4);
border: 1px solid rgba(255, 255, 255, 0.08);
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
```

### Keyframe Animations (defined in `index.css`)
- `breathe` — scale 1 → 1.05 → 1
- `morph` — organic border-radius shape-shifting
- `float` — gentle vertical bobbing
- `ripple` — expanding ring pulse

### GradientText Component
Uses `createElement()` (not JSX tag variable) to avoid CI TypeScript errors:
```tsx
// Usage: <GradientText as="h1">Title</GradientText>
// Default tag: span
```
The gradient is `from-[#7E3AF2] to-[#4C6EF5]`.

---

## Auth Pages (Login / Signup)

Split layout — left 45% / right 55%:
- **Left:** Logo top-left → eyebrow label → large title with gradient dot → nav link → labeled inputs with right icon → two buttons (primary + secondary) → copyright footer
- **Right:** `<SpacePanel />` — hides on mobile (`hidden md:block`)

### SpacePanel.tsx
- 160 stars: seeded positions (`i * 137.508 % 100`), no `Math.random` in render
- 4 nebula globs: Framer Motion scale + opacity + position animations
- Planet: CSS gradient sphere with ring + `float` animation
- Shooting star: canvas `requestAnimationFrame` loop
- Left-edge fade gradient to blend into form panel

---

## Deploy Pipeline

```yaml
# .github/workflows/deploy.yml
# Triggered on: push to master
# Steps: npm ci → npm run build → upload-pages-artifact → deploy-pages
```

The site is served from the `dist/` folder built by Vite. GitHub Pages serves it at the `/aura-engine/` sub-path, which is why `vite.config.ts` has `base: '/aura-engine/'`.

To deploy: just `git push origin master`. Actions takes ~2 min.

---

## Demo Accounts

| Username | Password | Level |
|---|---|---|
| @AuraKing | aura123 | 47 |
| @NeonDrifter | neon123 | 23 |
| @VoidWalker | void123 | 31 |

Seed data is created in `src/lib/seed-data.ts` and only written to localStorage once (`initializeIfEmpty()` checks `AURA_USERS.length === 0`). To reset, run `localStorage.clear()` in the browser console.

---

## Known Issues / Watch-Outs

1. **Seed timing:** `dm.initializeIfEmpty()` must be called at the top of `AuthProvider` body, before `useReducer`. Don't move it.
2. **GradientText CI:** Uses `createElement()` not dynamic JSX tag (`<Tag>`). The JSX tag approach causes `Cannot find namespace 'JSX'` in GitHub Actions strict TypeScript — do not revert.
3. **Tailwind v4:** No `tailwind.config.js`. Config lives in `vite.config.ts` (the plugin) and `index.css` (`@import "tailwindcss"`). Custom utilities go in `index.css` via `@layer`.
4. **No React Router:** Navigation is `onNavigate(viewName)` props passed down from `AppRouter`. Adding React Router would require restructuring.
5. **XP toast dismiss:** `Toast` receives `onDismiss={() => {}}` — the auto-dismiss timer is internal to the component. The `useXP` hook clears `lastEvent` after a delay.

---

## What's Not Built Yet (logical next features)

- **Notifications tab** — `NotificationBadge` primitive exists, no view yet
- **Leaderboard** — `allUsers` is in state, just needs a view
- **Profile pages for other users** — data exists, no routing to other profiles
- **Real daily quest reset** — quests don't auto-reset at midnight
- **XP animation on level-up** — level-up is detected in `addXP()` but there's no full-screen level-up celebration
- **Search / filter in Lore Vault** — filter tabs exist (All/Mine/Liked), no text search
- **Tags on memories** — stored in data but not rendered as clickable filters
