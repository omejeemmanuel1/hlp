import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "muted";
  className?: string;
}

/**
 * Pill badge for labels, tags, and status indicators.
 * Size is intentionally compact — use for metadata, not headlines.
 */
export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default:
      "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]",
    accent:
      "bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border)]",
    muted:
      "bg-transparent text-[var(--color-muted)] border border-[var(--color-border)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium leading-none",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
