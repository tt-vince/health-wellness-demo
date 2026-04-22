import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-label font-medium tracking-wide transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-on-primary hover:bg-primary/90",
        signature:
          "btn-signature text-on-primary shadow-lg shadow-primary/20 hover:opacity-95",
        outline:
          "border border-outline-variant text-on-surface hover:bg-surface-container-highest",
        ghost: "text-on-surface hover:bg-surface-container-high",
        secondary:
          "bg-secondary-container text-on-secondary hover:bg-secondary-container/90",
      },
      size: {
        default: "h-11 px-6 rounded-full",
        sm: "h-9 px-4 rounded-full text-sm",
        lg: "h-14 px-8 rounded-full text-lg",
        icon: "h-10 w-10 rounded-full",
        pill: "w-full py-4 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
