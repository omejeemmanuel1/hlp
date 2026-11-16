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
      "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-hover)] focus-visible:outline-[var(--color-primary)]",
    secondary:
      "bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] hover:bg-[var(--color-secondary-hover)] focus-visible:outline-[var(--color-secondary)]",
    outline:
      "border border-[var(--color-border)] bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface)] focus-visible:outline-[var(--color-primary)]",
    ghost:
      "bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface)] focus-visible:outline-[var(--color-primary)]",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm rounded-[var(--radius-sm)]",
    md: "h-10 px-5 text-sm rounded-[var(--radius-md)]",
    lg: "h-12 px-7 text-base rounded-[var(--radius-md)]",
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
