# Dark Mode & Theming with shadcn/ui

## Setup: `next-themes`

Install: `npm install next-themes`

```tsx
// providers/theme-provider.tsx
"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"          // adds 'dark' class to <html>
      defaultTheme="system"      // respects OS preference
      enableSystem
      disableTransitionOnChange  // prevents flash on theme switch
    >
      {children}
    </NextThemesProvider>
  )
}

// app/layout.tsx
import { ThemeProvider } from "@/providers/theme-provider"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>  {/* suppressHydrationWarning required */}
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
```

## Theme Toggle Component

```tsx
"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
```

## CSS Variable System

shadcn/ui defines all colors as CSS variables in `globals.css`. Light and dark values are set separately:

```css
/* globals.css */
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --border: 214.3 31.8% 91.4%;
    --destructive: 0 84.2% 60.2%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --border: 217.2 32.6% 17.5%;
    --destructive: 0 62.8% 30.6%;
  }
}
```

## Customizing the Theme

To change brand colors, override CSS variables — don't edit shadcn/ui component files:

```css
/* globals.css — override primary to your brand color */
:root {
  --primary: 262.1 83.3% 57.8%;          /* purple */
  --primary-foreground: 0 0% 100%;
}

.dark {
  --primary: 263.4 70% 50.4%;
  --primary-foreground: 0 0% 100%;
}
```

Use the [shadcn/ui themes page](https://ui.shadcn.com/themes) to generate a custom theme and paste the CSS variables.

## Using Theme in Components

```tsx
// ✅ Prefer CSS variable classes — auto dark mode
<div className="bg-background text-foreground border-border">
<p className="text-muted-foreground">
<div className="bg-card text-card-foreground shadow-sm">

// Only use dark: prefix when CSS vars aren't enough
<img className="opacity-90 dark:opacity-70" />
<div className="shadow-lg dark:shadow-none">
```

## Accessing Theme in JavaScript

```tsx
"use client"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

function ThemeAwareChart() {
  const { resolvedTheme } = useTheme()  // 'light' | 'dark' (resolves 'system')
  const [mounted, setMounted] = useState(false)

  // Must wait for mount to avoid hydration mismatch
  useEffect(() => setMounted(true), [])
  if (!mounted) return <Skeleton className="h-64 w-full" />

  const chartColors = resolvedTheme === "dark"
    ? { bg: "#1e293b", text: "#f1f5f9" }
    : { bg: "#ffffff", text: "#0f172a" }

  return <Chart colors={chartColors} />
}
```

## Multiple Themes (Beyond Light/Dark)

```tsx
// Support multiple named themes
<NextThemesProvider
  attribute="class"
  defaultTheme="system"
  themes={["light", "dark", "purple", "ocean"]}
>

// globals.css
.purple {
  --primary: 270 70% 60%;
  --background: 270 20% 98%;
}
.ocean {
  --primary: 200 80% 50%;
  --background: 200 20% 98%;
}
```

## Common Pitfalls

- **Always add `suppressHydrationWarning` to `<html>`** — theme class is set client-side, causing a server/client mismatch without it
- **Use `resolvedTheme` not `theme`** when you need the actual value — `theme` can be `"system"` which isn't useful for JS logic
- **Gate theme-dependent rendering behind `mounted`** — SSR always renders as if no theme class exists
