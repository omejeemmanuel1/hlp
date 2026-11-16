<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Help Africa — Agent Rules & Conventions

> These rules apply to **all agents** (Antigravity, Copilot, Cursor, etc.) working in this repository.
> Follow them without exception unless explicitly overridden by the user in the current session.

---

## 🔄 Git Discipline (NON-NEGOTIABLE)

After **every meaningful change** — no exceptions:

```bash
git add -A
git commit -m "<type>(<scope>): <short description>"
```

### Commit Message Format

Use [Conventional Commits](https://www.conventionalcommits.org/):

| Type | When to use |
|------|-------------|
| `feat` | New section, component, or feature |
| `fix` | Bug fix or visual correction |
| `style` | CSS/design token changes with no logic change |
| `refactor` | Code restructure with no behaviour change |
| `chore` | Tooling, config, deps, scaffolding |
| `docs` | README, AGENTS.md, comments |

**Examples:**
```
feat(hero): add hero section with CTA buttons
fix(navbar): correct mobile menu z-index
style(tokens): update brand color palette
chore(deps): add framer-motion and hugeicons
```

### Rules
- Commit **per section** as it is completed (hero, navbar, features, etc.)
- Never batch multiple sections into one commit
- Always run `git add -A` before `git commit` — never commit selectively unless asked
- Never force-push to `main`

---

## 🏗️ Project Architecture

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (fonts, metadata, global providers)
│   ├── page.tsx            ← Landing page — imports and composes all sections
│   └── globals.css         ← All CSS design tokens + base styles
├── components/
│   ├── sections/           ← Full-page sections (Navbar, Hero, Features, etc.)
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   └── ...
│   ├── ui/                 ← Reusable UI atoms (Button, Badge, Card, etc.)
│   │   ├── Button.tsx
│   │   └── ...
│   └── layout/             ← Structural wrappers (Container, Section, etc.)
│       └── Container.tsx
└── lib/
    └── utils.ts            ← Utility functions (cn helper, formatters, etc.)
```

### Rules
- **Sections** go in `src/components/sections/` — one file per section
- **UI atoms** go in `src/components/ui/` — reusable, design-system-level
- **No inline styles** — all styles via Tailwind utilities or CSS tokens in `globals.css`
- **No raw hex values** in JSX — use CSS token variables (`var(--token)`) or Tailwind token classes
- Mobile-first always: design for 375px before 1280px

---

## 🎨 Design System Rules

### CSS Tokens (defined in `globals.css`)
All color, typography, and spacing decisions go through CSS custom properties at `:root`.
Never bypass the token system with hardcoded values.

### Tailwind Utility Classes vs. `var()` Escape Hatch

All design tokens are bridged into Tailwind via `@theme inline` in `globals.css`. This means every token has a **first-class Tailwind utility class** — always use it. Never reach for the `[var(--token)]` arbitrary syntax when a utility already exists.

| ✅ Correct | ❌ Wrong |
|---|---|
| `bg-background` | `bg-[var(--color-bg)]` |
| `text-foreground` | `text-[var(--color-foreground)]` |
| `border-border` | `border-[var(--color-border)]` |
| `text-muted` | `text-[var(--color-muted)]` |
| `bg-primary` | `bg-[var(--color-primary)]` |
| `text-primary-foreground` | `text-[var(--color-primary-foreground)]` |
| `bg-accent` | `bg-[var(--color-accent)]` |
| `bg-surface` | `bg-[var(--color-surface)]` |

The `[var(--token)]` escape hatch is **only** acceptable for one-off values that have no utility mapping, or for opacity modifiers on a token (e.g. `bg-background/90`). If you find yourself reaching for it for a core token — stop, check `globals.css` `@theme inline`, and use the utility instead.

### Icon Library
**Hugeicons** (`@hugeicons/react` + `@hugeicons/core-free-icons`) — not Lucide, not Heroicons.

Usage:
```tsx
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon } from "@hugeicons/core-free-icons";

<HugeiconsIcon icon={Home01Icon} size={20} />
```

### Animation Library
**Framer Motion** for all transitions and animations.
- Use `useInView` for scroll-triggered entrance animations
- Animate only what earns it — no decoration animation
- Consistent easing: `ease: [0.22, 1, 0.36, 1]`, duration `0.5–0.7s`

### Typography
- Use Next.js `next/font/google` for all web fonts
- Fonts are configured in `layout.tsx` and exposed as CSS variables
- Never use `@import` for fonts — always `next/font`

---

## 🧩 Component Rules

### Naming
- PascalCase for all component files and exports: `HeroSection.tsx`, `Button.tsx`
- kebab-case for utility files: `utils.ts`, `cn.ts`

### TypeScript
- All props must have explicit TypeScript interfaces
- No `any` types — use `unknown` or proper generics
- Props interfaces named `<ComponentName>Props`

### File Structure (per component)
```tsx
// 1. Imports
// 2. Types / interfaces
// 3. Component function
// 4. Export
```

---

## 🖼️ Image Workflow (Figma → Code)

When the user provides a Figma design image:
1. Analyse the design carefully before writing any code
2. Apply the **impeccable** design philosophy — do not copy slavishly, interpret intentionally
3. Match spacing, hierarchy, and proportions from the design
4. Use real or realistic copy — no Lorem Ipsum
5. Build mobile-first; confirm the design works at 375px
6. After completing the section: `git add -A && git commit`

---

## 🏛️ Architecture Integrity (NON-NEGOTIABLE)

Always build code **cleanly, modularly, and with proper separation of concerns**.

> **Never bolt on a feature just because it was asked for.**

Before implementing any request, ask: *"Does this fit naturally into the existing architecture?"*

- If **yes** → build it cleanly, following all existing conventions.
- If **no** → **stop early**. Explain why the current structure makes it awkward, propose a refactor plan, and wait for the user's approval before writing a single line.

### What "bolting on" looks like (avoid these)
- Adding state to a component that shouldn't own it
- Reaching outside a component's responsibility to fix a sibling's bug
- Copy-pasting logic instead of extracting a shared utility or hook
- Adding a prop to paper over a missing abstraction
- Making a layout component do business logic
- Putting API/data-fetching logic directly in a presentational component

### What "clean" looks like (always do these)
- One responsibility per file — components render, utilities transform, hooks manage state
- If a component exceeds ~150 lines, consider whether it needs splitting
- Shared logic lives in `src/lib/` or a custom hook, never inlined twice
- Data flows down (props), events flow up (callbacks) — no sideways reaching
- If a new section needs shared state, evaluate context or a lightweight store first

### The refactor-first rule
If a clean implementation would require restructuring more than the feature itself, **say so before coding**. A short message like:

> *"To build this cleanly I'd need to refactor X. Here's the plan — should I proceed?"*

...is always the right move. Silently doing a messy implementation is never acceptable.

---

## 🚫 Never Do

- `npm install` — always use `pnpm`
- Raw hex values in JSX (`#FF5500`) — use token variables
- `console.log` left in committed code
- `any` TypeScript type
- Inline styles (`style={{ color: 'red' }}`) — use Tailwind or tokens
- Lorem Ipsum placeholder text
- Skipping the git commit after a completed section
- Creating a nested Next.js project inside this folder

---

## ✅ Checklist Before Every Commit

- [ ] TypeScript compiles with no errors (`pnpm run build` or `tsc --noEmit`)
- [ ] No raw hex values or inline styles
- [ ] Mobile layout works at 375px
- [ ] Hover/focus states are implemented on interactive elements
- [ ] Commit message follows Conventional Commits format
