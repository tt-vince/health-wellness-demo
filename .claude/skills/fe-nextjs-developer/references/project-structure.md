# Project Structure Conventions

## Recommended: Feature-Based Structure

Organize by feature/domain, not by file type. This scales better and keeps related code co-located.

```
src/
├── app/                        # Next.js App Router pages (or routes/ for React Router)
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                     # shadcn/ui components (auto-generated, don't hand-edit)
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   └── shared/                 # Reusable app-level components (not feature-specific)
│       ├── header.tsx
│       ├── sidebar.tsx
│       └── theme-toggle.tsx
│
├── features/                   # Feature modules — the core of the app
│   ├── auth/
│   │   ├── components/         # UI only used within this feature
│   │   │   ├── login-form.tsx
│   │   │   └── oauth-buttons.tsx
│   │   ├── hooks/
│   │   │   └── use-auth.ts
│   │   ├── lib/
│   │   │   └── auth-schema.ts  # zod schemas for this feature
│   │   └── types.ts
│   │
│   └── dashboard/
│       ├── components/
│       │   ├── stats-card.tsx
│       │   └── activity-feed.tsx
│       ├── hooks/
│       │   └── use-dashboard-data.ts
│       └── types.ts
│
├── hooks/                      # Global custom hooks (used across features)
│   ├── use-debounce.ts
│   ├── use-media-query.ts
│   └── use-local-storage.ts
│
├── lib/                        # Utilities, configs, third-party setup
│   ├── utils.ts                # cn() and other utilities
│   ├── api.ts                  # API client / fetch wrapper
│   ├── query-client.ts         # TanStack Query client setup
│   └── constants.ts
│
├── providers/                  # React context providers
│   ├── theme-provider.tsx
│   ├── query-provider.tsx
│   └── index.tsx               # Combined root provider
│
├── store/                      # Global state (Zustand stores)
│   ├── use-cart-store.ts
│   └── use-ui-store.ts
│
└── types/                      # Shared TypeScript types/interfaces
    ├── api.ts
    └── index.ts
```

## Component File Anatomy

Each component file should follow this order:

```tsx
// 1. Imports — external libraries first, then internal
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { User } from "@/types"

// 2. Types / interfaces
interface UserCardProps {
  user: User
  className?: string
  onSelect?: (id: string) => void
}

// 3. Component
export function UserCard({ user, className, onSelect }: UserCardProps) {
  // 3a. Hooks first (state, queries, etc.)
  const [expanded, setExpanded] = useState(false)

  // 3b. Derived values / handlers
  const handleClick = () => onSelect?.(user.id)

  // 3c. Render
  return (
    <div className={cn("rounded-lg border p-4", className)}>
      ...
    </div>
  )
}

// 4. Subcomponents (only if tightly coupled and small)
function UserAvatar({ src }: { src: string }) {
  return <img src={src} className="h-8 w-8 rounded-full" alt="" />
}
```

## Naming Conventions

| Thing | Convention | Example |
|-------|-----------|---------|
| Component files | kebab-case | `user-profile-card.tsx` |
| Component exports | PascalCase | `export function UserProfileCard` |
| Hook files | kebab-case, `use-` prefix | `use-auth.ts` |
| Hook exports | camelCase, `use` prefix | `export function useAuth` |
| Utility files | kebab-case | `format-currency.ts` |
| Type files | kebab-case | `api-types.ts` |
| Store files | kebab-case, `use-` prefix | `use-cart-store.ts` |

## Barrel Exports (use sparingly)

Only use barrel `index.ts` files at feature boundaries, not within every subfolder — they slow down bundlers and create circular dependency risks.

```ts
// ✅ OK: features/auth/index.ts — public API of the feature
export { LoginForm } from "./components/login-form"
export { useAuth } from "./hooks/use-auth"
export type { AuthUser } from "./types"

// ❌ Avoid: components/ui/index.ts — just import directly from shadcn files
// import { Button } from "@/components/ui" ← harder to tree-shake
// import { Button } from "@/components/ui/button" ← prefer this
```

## Co-location Rule

**Keep things close to where they're used.** Only promote to a higher level when used in 2+ features.

```
1 feature uses it     → lives inside that feature/
2+ features use it    → lives in shared/ or hooks/ or lib/
App-wide concern      → lives in providers/ or store/
```

## Test File Co-location

Place test files next to the files they test:

```
features/auth/components/
├── login-form.tsx
└── login-form.test.tsx   ← co-located, not in a separate __tests__/ dir
```

---

## Project README Requirements

Every Next.js project must have a root `README.md` and feature-level READMEs. These fields align with what `codebase-reader` extracts to build its understanding of the project — keeping them accurate means any developer or LLM can orient themselves without tracing through code.

### Root `README.md` fields

| Field | What to write |
|---|---|
| **Purpose** | What the app does and who uses it (1–2 sentences) |
| **Stack** | Next.js version, React version, key libraries (shadcn/ui, Tailwind, state management, auth, form lib, etc.) |
| **Architecture** | Rendering strategy + structure overview (e.g., "Next.js 14 App Router. Server Components by default, `'use client'` pushed to leaves. Feature-based under `src/features/`. shadcn/ui + Tailwind for UI.") |
| **Entry points** | `app/layout.tsx`, `app/page.tsx`, `middleware.ts` (if present) |
| **Key modules** | List of major features/routes with one-line descriptions (e.g., `features/auth/` — user authentication and session management) |
| **How to run** | Prerequisites, env var setup, dev server command, any required external services |
| **Notes** | Gotchas, non-obvious patterns, third-party service dependencies, known limitations |

### Feature-level `features/<name>/README.md`

Each feature directory should have a short README covering:

```markdown
# <Feature Name>

## Purpose
What this feature does and why it exists (1–2 sentences).

## Architecture
How this feature is structured: key components, hooks, server actions, and how data flows through them.

## Structure
Key files with one-line descriptions.

## Dependencies & Relationships
External APIs or backend services this feature calls. Shared hooks, stores, or providers it relies on.

## Notes
Non-obvious patterns, edge cases, or anything a new developer needs to know.
```

Keep READMEs current — update them whenever the structure or routing changes.
