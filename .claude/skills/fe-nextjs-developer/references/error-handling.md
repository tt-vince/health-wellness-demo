# Error Handling Patterns

## Error Boundary Placement Strategy

Use multiple error boundaries at different granularities — not just one at the root.

```
App
├── RootErrorBoundary          ← catches catastrophic failures
│   ├── Layout
│   │   ├── RouteErrorBoundary ← catches page-level errors (per route)
│   │   │   ├── Suspense
│   │   │   │   ├── FeatureErrorBoundary ← catches widget/feature errors
│   │   │   │   └── <FeatureComponent />
```

## Using `react-error-boundary` (Recommended)

Install: `npm install react-error-boundary`

```tsx
import { ErrorBoundary } from "react-error-boundary"

// Fallback component receives error + reset function
function ErrorFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error
  resetErrorBoundary: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-destructive/50 p-6 text-center">
      <p className="text-sm font-medium text-destructive">Something went wrong</p>
      <p className="text-xs text-muted-foreground">{error.message}</p>
      <Button variant="outline" size="sm" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </div>
  )
}

// Wrap features individually so one failure doesn't crash the whole page
function DashboardPage() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <StatsWidget />
      </ErrorBoundary>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <ActivityFeed />
      </ErrorBoundary>
    </div>
  )
}
```

## Pairing Error Boundaries with Suspense

```tsx
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Skeleton } from "@/components/ui/skeleton"

// Always wrap Suspense inside ErrorBoundary, not the other way around
function AsyncFeature() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense fallback={<Skeleton className="h-40 w-full" />}>
        <DataDrivenComponent />
      </Suspense>
    </ErrorBoundary>
  )
}
```

## Route-Level Error Handling (Next.js App Router)

Use `error.tsx` and `not-found.tsx` files for route-level boundaries:

```tsx
// app/dashboard/error.tsx
"use client"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <h2 className="text-lg font-semibold">Failed to load dashboard</h2>
      <p className="text-sm text-muted-foreground">{error.message}</p>
      <Button onClick={reset}>Retry</Button>
    </div>
  )
}

// app/not-found.tsx
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">Page not found</p>
      <Button asChild><a href="/">Go home</a></Button>
    </div>
  )
}
```

## TanStack Query Error Handling

```tsx
function UserProfile({ userId }: { userId: string }) {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
    retry: 2,                          // retry failed requests twice
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000), // exponential backoff
  })

  if (isLoading) return <Skeleton className="h-24 w-full" />

  if (isError) return (
    <Alert variant="destructive">
      <AlertDescription>
        {error instanceof Error ? error.message : "Failed to load user"}
      </AlertDescription>
      <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
    </Alert>
  )

  return <UserCard user={data} />
}
```

## API / Fetch Error Handling

Define typed errors for predictable handling:

```tsx
class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message)
    this.name = "ApiError"
  }
}

async function fetchUser(id: string): Promise<User> {
  const res = await fetch(`/api/users/${id}`)

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new ApiError(res.status, data.message ?? "Request failed", data)
  }

  return res.json()
}

// Usage in component
if (isError) {
  if (error instanceof ApiError && error.status === 404) {
    return <p>User not found</p>
  }
  return <p>Unexpected error: {error.message}</p>
}
```

## Global Error Toast (Sonner + TanStack Query)

```tsx
// lib/query-client.ts
import { QueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      onError: (error) => {
        toast.error(error instanceof Error ? error.message : "Something went wrong")
      },
    },
  },
})
```

## Quick Reference

| Scenario | Solution |
|----------|---------|
| Async component crash | `ErrorBoundary` + `Suspense` |
| Route failure (Next.js) | `error.tsx` file |
| Query failure | `isError` + `refetch` in component |
| Mutation failure | `onError` callback or global QueryClient handler |
| 404 page | `not-found.tsx` or `notFound()` function |
| API errors | Typed `ApiError` class + status-based handling |
