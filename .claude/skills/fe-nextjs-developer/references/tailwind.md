# Tailwind CSS Reference

## Core Conventions

Always use Tailwind utility classes. Never write raw CSS unless absolutely necessary (e.g., keyframe animations not in Tailwind).

```tsx
// ✅ Correct
<div className="flex items-center gap-4 rounded-lg border p-4 shadow-sm">

// ❌ Avoid
<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
```

## `cn()` Utility — Always Use for Conditional Classes

```tsx
import { cn } from "@/lib/utils"

// Merges Tailwind classes safely (handles conflicts via clsx + tailwind-merge)
<div className={cn(
  "rounded-md px-3 py-2 text-sm font-medium",
  isActive && "bg-primary text-primary-foreground",
  isDisabled && "cursor-not-allowed opacity-50",
  className  // always accept + forward className prop
)} />
```

Never use template literals for conditional classes — they don't deduplicate conflicting Tailwind utilities:

```tsx
// ❌ Wrong — "p-2 p-4" doesn't resolve correctly
`p-2 ${size === 'lg' ? 'p-4' : ''}`

// ✅ Correct — tailwind-merge resolves conflicts
cn("p-2", size === 'lg' && "p-4")
```

## Responsive Design

Mobile-first by default. Unprefixed classes apply to all sizes; add prefixes to override upward.

| Prefix | Breakpoint |
|--------|-----------|
| (none) | All sizes (mobile first) |
| `sm:` | ≥ 640px |
| `md:` | ≥ 768px |
| `lg:` | ≥ 1024px |
| `xl:` | ≥ 1280px |
| `2xl:` | ≥ 1536px |

```tsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {/* 1 col on mobile → 2 on sm → 3 on lg */}
</div>

<h1 className="text-2xl font-bold md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>
```

## Dark Mode

shadcn/ui uses the `class` strategy — the `dark` class is added to `<html>` by `next-themes` (or your ThemeProvider). Use `dark:` prefix for overrides.

```tsx
<div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-50">
  Content
</div>

// shadcn/ui CSS variables handle most theming automatically:
<div className="bg-background text-foreground">
  Uses CSS vars — works in light & dark automatically
</div>
```

Prefer CSS variable–based classes (`bg-background`, `text-foreground`, `border-border`, `text-muted-foreground`) over hard-coded colors — they adapt to dark mode without `dark:` prefixes.

## shadcn/ui CSS Variable Classes

| Class | Light | Dark |
|-------|-------|------|
| `bg-background` | white | dark gray |
| `bg-card` | white | slightly lighter dark |
| `bg-primary` | brand color | brand color |
| `bg-muted` | light gray | dark muted |
| `text-foreground` | near black | near white |
| `text-muted-foreground` | medium gray | medium gray |
| `border-border` | light gray | dark border |
| `text-destructive` | red | red |

## Layout Patterns

```tsx
// Centered page content
<main className="container mx-auto max-w-5xl px-4 py-8">

// Sidebar + content
<div className="flex min-h-screen">
  <aside className="w-64 shrink-0 border-r">...</aside>
  <main className="flex-1 overflow-auto p-6">...</main>
</div>

// Responsive card grid
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

// Sticky header
<header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
```

## Typography

```tsx
// Heading hierarchy
<h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
<h2 className="scroll-m-20 text-3xl font-semibold tracking-tight">
<h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
<p className="text-base leading-7 text-muted-foreground">

// Prose content (install @tailwindcss/typography)
<article className="prose prose-gray dark:prose-invert max-w-none">
```

## Tailwind v4 Notes (if using)

Tailwind v4 uses a CSS-first config (`@import "tailwindcss"` in CSS file, no `tailwind.config.js` by default). Custom theme tokens are defined in CSS:

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(65% 0.2 250);
  --font-sans: "Inter", sans-serif;
}
```

If using v3 (most shadcn/ui setups), stick with `tailwind.config.ts` and `content` array configuration.

## Common Pitfalls

- **Don't construct class names dynamically** — Tailwind purges unused classes at build time
  ```tsx
  // ❌ Purged: `text-${color}-500`
  // ✅ Safe: cn({ "text-red-500": isError, "text-green-500": isSuccess })
  ```
- **Don't use `@apply` heavily** — defeats the purpose; use `cn()` and component abstraction instead
- **Order matters with `cn()`** — later classes win when merged by `tailwind-merge`
