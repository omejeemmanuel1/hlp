import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Help brand logo with iconic twin-figure "H" mark.
 * Scalable vector representation matching the brand identity.
 */
export function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-auto",
    md: "h-8 w-auto",
    lg: "h-10 w-auto",
  };

  return (
    <div className={cn("inline-flex items-center", className)}>
      <svg
        viewBox="0 0 108 40"
        fill="currentColor"
        className={cn("text-white", sizeClasses[size])}
        role="img"
        aria-label="Help Logo"
      >
        {/* Left person head dot */}
        <circle cx="10" cy="8" r="4.5" />
        {/* Right person head dot */}
        <circle cx="28" cy="8" r="4.5" />

        {/* 'H' body (two people holding hands / crossbar) */}
        {/* Left vertical pillar */}
        <rect x="7" y="16" width="6" height="21" rx="3" />
        {/* Right vertical pillar */}
        <rect x="25" y="16" width="6" height="21" rx="3" />
        {/* Connecting bar */}
        <rect x="10" y="23" width="18" height="6" rx="3" />

        {/* 'e' */}
        <path
          d="M 49 26.5 C 49 20.5 44 16 38 16 C 31.8 16 27 21 27 27 C 27 33 32 37.5 38.5 37.5 C 42.5 37.5 45.8 35.8 47.8 33.5 C 48.3 32.9 47.9 32 47.1 32 C 46.5 32 46.1 32.3 45.7 32.7 C 44 34.6 41.5 35.7 38.5 35.7 C 33.8 35.7 30 32.3 29.8 28 L 48.5 28 C 48.8 28 49 27.5 49 26.5 Z M 29.8 25 C 30.5 20.8 34 18 38 18 C 42.5 18 45.8 20.8 46.2 25 L 29.8 25 Z"
          transform="translate(14, 0)"
        />

        {/* 'l' */}
        <rect x="68" y="12" width="5.5" height="25" rx="2.75" />

        {/* 'p' */}
        <path
          d="M 86 16 C 80.5 16 76 20.5 76 26.8 C 76 33 80.5 37.5 86 37.5 C 89 37.5 91.5 36.2 93 34 L 93 42 C 93 43.5 94.2 44.5 95.5 44.5 C 97 44.5 98.2 43.5 98.2 42 L 98.2 18.5 C 98.2 17.2 97 16.2 95.5 16.2 C 94.2 16.2 93.3 17.2 93 18.5 C 91.5 16.8 89 16 86 16 Z M 87 35 C 82.5 35 79 31.5 79 26.8 C 79 22 82.5 18.5 87 18.5 C 91.5 18.5 95 22 95 26.8 C 95 31.5 91.5 35 87 35 Z"
        />
      </svg>
    </div>
  );
}
