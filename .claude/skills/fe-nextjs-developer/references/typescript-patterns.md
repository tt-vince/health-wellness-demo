# TypeScript + React Patterns & Pitfalls

## Typing Props

```tsx
// ✅ Interface for component props (preferred over type for props)
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: "primary" | "secondary" | "ghost"
  disabled?: boolean
  children?: React.ReactNode           // any renderable content
  className?: string                   // always accept className for composability
}

// Extending HTML element props — use React.ComponentProps
interface InputProps extends React.ComponentProps<"input"> {
  label: string
  error?: string
}
// Now InputProps includes all native <input> props automatically

// Extending a shadcn/ui component's props
import { Button } from "@/components/ui/button"

interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
  loading?: boolean
}
```

## Typing Children

```tsx
// React.ReactNode — most permissive, use for general children
interface LayoutProps {
  children: React.ReactNode
}

// React.ReactElement — a single React element (not string/number)
interface IconProps {
  icon: React.ReactElement
}

// Render prop pattern
interface ListProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
}
```

## Typing Event Handlers

```tsx
// Always use React's synthetic event types
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value)
}

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
}

const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter") submit()
}

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.stopPropagation()
}

// Shorthand for onClick when you don't need the event
onClick={() => handleSelect(item.id)  // no event needed — just wrap it
```

## `forwardRef` — Typing Pattern

```tsx
import { forwardRef } from "react"

interface InputProps extends React.ComponentProps<"input"> {
  label: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">{label}</label>
        <input ref={ref} className={cn("rounded border px-3 py-2", className)} {...props} />
      </div>
    )
  }
)
Input.displayName = "Input"  // required for React DevTools
```

## Discriminated Unions for Props

Use discriminated unions when a component has mutually exclusive prop combinations:

```tsx
// ❌ Ambiguous — can pass both href and onClick
interface ButtonProps {
  href?: string
  onClick?: () => void
  label: string
}

// ✅ Clear — either a link or a button, not both
type ButtonProps =
  | { as: "link"; href: string; label: string }
  | { as: "button"; onClick: () => void; label: string }

function ActionButton(props: ButtonProps) {
  if (props.as === "link") {
    return <a href={props.href}>{props.label}</a>  // TypeScript knows href exists
  }
  return <button onClick={props.onClick}>{props.label}</button>
}
```

## Generic Components

```tsx
// Type-safe list component
interface SelectProps<T> {
  options: T[]
  value: T
  onChange: (value: T) => void
  getLabel: (option: T) => string
  getValue: (option: T) => string
}

function Select<T>({ options, value, onChange, getLabel, getValue }: SelectProps<T>) {
  return (
    <select value={getValue(value)} onChange={e => {
      const selected = options.find(o => getValue(o) === e.target.value)
      if (selected) onChange(selected)
    }}>
      {options.map(option => (
        <option key={getValue(option)} value={getValue(option)}>
          {getLabel(option)}
        </option>
      ))}
    </select>
  )
}
```

## Common Type Utilities

```tsx
// Pick only some props from a component
type ButtonSize = React.ComponentProps<typeof Button>["size"]  // "sm" | "default" | "lg" | ...

// Make specific keys required
type WithRequired<T, K extends keyof T> = T & Required<Pick<T, K>>
type RequiredHref = WithRequired<React.ComponentProps<"a">, "href">

// Omit props you don't want to expose
type InputWithoutType = Omit<React.ComponentProps<"input">, "type">
```

## `useRef` Typing

```tsx
// DOM ref — initialize to null, assert non-null when accessing
const inputRef = useRef<HTMLInputElement>(null)
const handleFocus = () => inputRef.current?.focus()

// Mutable value ref (not a DOM node) — provide initial value
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
const prevValueRef = useRef<string>(initialValue)
```

## Async State Patterns

```tsx
// Avoid: separate loading/error states → hard to keep in sync
const [data, setData] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

// Prefer: discriminated union state — impossible states become impossible
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error }

const [state, setState] = useState<AsyncState<User>>({ status: "idle" })

// Usage
if (state.status === "loading") return <Skeleton />
if (state.status === "error") return <p>{state.error.message}</p>
if (state.status === "success") return <UserCard user={state.data} />

// Note: prefer TanStack Query over manual async state — it handles this for you
```

## Common Pitfalls

| Pitfall | Fix |
|---------|-----|
| `any` for event types | Use `React.ChangeEvent<HTMLInputElement>` etc. |
| Non-null assertion `!` overuse | Use optional chaining `?.` or null checks |
| Missing `displayName` on `forwardRef` | Always set `Component.displayName = "..."` |
| Typing `children` as `JSX.Element` | Use `React.ReactNode` for flexibility |
| Forgetting `key` type must be `string \| number` | Never use objects as keys |
| `useState<Type>()` without initial value | TypeScript infers `undefined` — be explicit |
