import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
}

/**
 * Core Button atom. Variants and sizes are driven by CSS tokens in globals.css.
 * Always pair with an accessible label or aria-label when icon-only.
 */
export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:bg-primary-hover focus-visible:outline-primary",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary-hover focus-visible:outline-secondary",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-surface focus-visible:outline-primary",
    ghost:
      "bg-transparent text-foreground hover:bg-surface focus-visible:outline-primary",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm rounded-sm",
    md: "h-10 px-5 text-sm rounded-md",
    lg: "h-12 px-7 text-base rounded-md",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
