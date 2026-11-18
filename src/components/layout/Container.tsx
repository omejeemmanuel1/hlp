import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

/**
 * Centered content container with consistent horizontal padding.
 * Max width: 1280px. Use this in every section.
 */
export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-6xl px-6 sm:px-14 lg:px-16",
        className
      )}
    >
      {children}
    </Tag>
  );
}
