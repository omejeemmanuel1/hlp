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
    default: "bg-surface text-foreground border border-border",
    accent: "bg-accent-subtle text-accent border border-accent-border",
    muted: "bg-transparent text-muted border border-border",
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
