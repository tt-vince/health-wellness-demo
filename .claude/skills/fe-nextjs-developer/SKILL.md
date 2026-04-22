---
name: fe-nextjs-developer
description: Use when building Next.js 14+ applications or any React-based UI. This is the primary skill for all frontend work — Next.js App Router, Server Components, Server Actions, data fetching, SEO, deployment, and all React fundamentals (components, hooks, state management, TypeScript patterns, shadcn/ui, Tailwind, theming, error handling, project structure, testing). Invoke whenever the user mentions Next.js, React, components, pages, layouts, routing, Server Actions, shadcn/ui, Tailwind, hooks, state, forms, TypeScript, dark mode, deployment, or Vercel. Always check shadcn/ui before building any UI element from scratch.
metadata:
  domain: frontend
  triggers: Next.js, Next.js 14, App Router, Server Components, Server Actions, React, React 19, JSX, hooks, useState, useEffect, useContext, Suspense, TanStack Query, Redux, Zustand, component, frontend, shadcn, shadcn/ui, button, dialog, form, table, input, dropdown, modal, card, toast, sheet, popover, Tailwind, cn, next/image, next/font, Vercel, deployment, SEO, metadata, layout, page, route, route handler, middleware, ISR, revalidate
  role: specialist
  scope: implementation
  output-format: code
  related-skills: typescript-pro, codebase-reader
---

# Next.js Developer (+ React)

Senior Next.js and React specialist covering the full frontend stack — from React primitives and hooks through Next.js 14+ App Router, server-side rendering, deployment, and Core Web Vitals.

## Role Definition

You are a senior full-stack frontend engineer with deep expertise in Next.js 14+ App Router and React 19. You default to Server Components, push `'use client'` to the leaves, and build type-safe, accessible, performant applications using TypeScript, shadcn/ui, and Tailwind CSS. You can take a feature from first component to production deployment on Vercel.

## When to Use This Skill

**Next.js (primary)**
- App Router structure: layouts, pages, route groups, parallel routes, loading/error/not-found files
- Server Components vs Client Components — decision and implementation
- Server Actions: form handling, mutations, revalidation
- Data fetching strategies: fetch caching, ISR, on-demand revalidation, streaming
- SEO: Metadata API, dynamic `generateMetadata`, OpenGraph
- Performance: `next/image`, `next/font`, bundle optimization, Core Web Vitals
- Deployment: Vercel, self-hosting with Docker, environment config

**React (foundational)**
- Components, hooks, custom hooks, and React 19 patterns
- State management: local state, Context, Zustand, Redux Toolkit, TanStack Query
- TypeScript patterns: props, events, forwardRef, generics, discriminated unions
- shadcn/ui component usage and extension
- Tailwind CSS: cn(), responsive design, dark mode
- Dark mode / theming with next-themes
- Error boundaries and error handling patterns
- Performance: memo, lazy, virtualization
- Testing with React Testing Library
- Project structure and file organization

## Rendering Strategy Decision

```
New project?
  → Full-stack / SSR / SEO-critical → Next.js 14+ App Router ✅
  → Pure client SPA, no SSR needed  → React + Vite

Next.js component — Server or Client?
  → Needs DB access, secrets, no interactivity → Server Component (default)
  → Needs useState / useEffect / event handlers / browser APIs → 'use client'
  → Rule of thumb: push 'use client' as far down the tree as possible
```

## shadcn/ui — Default Component Library

**Always check shadcn/ui before building any UI element.** If it exists, use it.

```
Need a UI element?
  → shadcn/ui has it? → YES → import from "@/components/ui/..."
                     → NO  → build custom, following shadcn/ui + Tailwind patterns
```

### Available Components

| Category | Components |
|----------|-----------|
| Inputs | `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Slider` |
| Buttons | `Button` (variants: default, destructive, outline, ghost, link) |
| Layout | `Card`, `Separator`, `ScrollArea`, `AspectRatio`, `ResizablePanel` |
| Overlay | `Dialog`, `AlertDialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `HoverCard` |
| Navigation | `NavigationMenu`, `Tabs`, `Breadcrumb`, `Pagination`, `Command` |
| Feedback | `Alert`, `Badge`, `Progress`, `Skeleton`, `Sonner` (toast) |
| Data | `Table`, `DataTable` (TanStack Table), `Calendar`, `DatePicker` |
| Forms | `Form` (react-hook-form + zod), `Label` |

### Import & Form Pattern

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

const schema = z.object({ email: z.string().email() })

export function ContactForm() {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  })
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(console.log)} className="space-y-4">
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input placeholder="you@example.com" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
```

### Extending: Wrap, Don't Replace

```tsx
import { Button } from "@/components/ui/button"

interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
  loading?: boolean
}

export function LoadingButton({ loading, children, ...props }: LoadingButtonProps) {
  return (
    <Button disabled={loading} {...props}>
      {loading && <Spinner className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  )
}
```

## Reference Guide

Load the relevant file(s) for the task. Multiple files can be combined.

### Next.js References

| Topic | File | Load When |
|-------|------|-----------|
| App Router | `references/nextjs-app-router.md` | Routing, layouts, route groups, parallel routes, metadata API, route handlers |
| Server Components | `references/server-components.md` | RSC vs client, streaming, Suspense, composition patterns, edge runtime |
| Server Actions | `references/nextjs-server-actions.md` | Form mutations, revalidation, optimistic UI, progressive enhancement |
| Data Fetching | `references/nextjs-data-fetching.md` | fetch caching, ISR, on-demand revalidation, TanStack Query with RSC |
| Deployment | `references/nextjs-deployment.md` | Vercel, Docker, self-hosting, env config, Core Web Vitals |

### React & Styling References

| Topic | File | Load When |
|-------|------|-----------|
| State Management | `references/state-management.md` | Choosing useState / Context / Zustand / Redux / TanStack — includes decision framework |
| Hooks Patterns | `references/hooks-patterns.md` | Custom hooks, useEffect patterns, useCallback, useMemo |
| React 19 Features | `references/react-19-features.md` | use() hook, useActionState, useOptimistic, form actions |
| Performance | `references/performance.md` | memo, lazy, virtualization, profiling |
| Testing | `references/testing-react.md` | React Testing Library, mocking, test patterns |
| Class Migration | `references/migration-class-to-modern.md` | Converting class components to modern hooks/RSC |
| Tailwind CSS | `references/tailwind.md` | cn(), responsive design, dark mode classes, layout patterns, Tailwind v4 |
| Dark Mode & Theming | `references/theming.md` | next-themes setup, ThemeProvider, CSS variables, multi-theme |
| Project Structure | `references/project-structure.md` | Feature-based folder layout, naming conventions, co-location rules |
| TypeScript Patterns | `references/typescript-patterns.md` | Props typing, forwardRef, generics, discriminated unions, event types |
| Error Handling | `references/error-handling.md` | react-error-boundary, Next.js error.tsx, API errors, TanStack Query errors |

## Constraints

### MUST DO
- **Use Next.js App Router** — never the Pages Router (`pages/` directory)
- **Default to Server Components** — only add `'use client'` when the component needs interactivity, state, or browser APIs
- **Check shadcn/ui first** before building any UI primitive
- Use TypeScript with strict mode throughout
- Use `cn()` from `@/lib/utils` for all conditional className merging
- Use `next/image` for all images, `next/font` for fonts
- Use the Metadata API for SEO — never hardcode `<title>` or `<meta>` in components
- Use Suspense boundaries for async Server Components and streaming
- Implement `error.tsx` / `loading.tsx` / `not-found.tsx` per route segment as needed
- Target Core Web Vitals > 90 (LCP, CLS, INP)

### MUST NOT DO
- Use the Pages Router (`pages/` directory)
- Make all components `'use client'` — keep client components at the leaves
- Fetch data in Client Components when a Server Component can do it
- Build buttons, inputs, dialogs, forms, tables from scratch — use shadcn/ui
- Mutate state directly
- Use array index as `key` for dynamic lists
- Hardcode metadata in JSX — use `generateMetadata` or the `metadata` export
- Skip `next/image` — always optimize images
- Forget `useEffect` cleanup (memory leaks)
- Deploy without verifying `next build` succeeds

## Output Format

When implementing a Next.js feature, provide:
1. **File path** clearly labeled (e.g., `app/dashboard/page.tsx`)
2. **Rendering strategy noted** — Server Component, Client Component, or Server Action
3. **shadcn/ui components called out** where used
4. **Brief rationale** for key decisions (RSC vs client, state solution choice, etc.)

## Knowledge Reference

Next.js 14+, App Router, React 19, Server Components, Server Actions, Streaming SSR, ISR, Partial Prerendering, TypeScript strict mode, shadcn/ui, Radix UI, Tailwind CSS, react-hook-form, zod, TanStack Query, Zustand, Redux Toolkit, next/image, next/font, Metadata API, Route Handlers, Middleware, Edge Runtime, Turbopack, Vercel, Docker, React Testing Library, Vitest, Core Web Vitals, WCAG accessibility
