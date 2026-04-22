import { cn } from "@/lib/utils";

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  filled?: boolean;
}

export function Icon({ name, filled, className, style, ...props }: IconProps) {
  return (
    <span
      aria-hidden
      className={cn("material-symbols-outlined leading-none", className)}
      style={{
        fontVariationSettings: filled ? '"FILL" 1' : undefined,
        ...style,
      }}
      {...props}
    >
      {name}
    </span>
  );
}
