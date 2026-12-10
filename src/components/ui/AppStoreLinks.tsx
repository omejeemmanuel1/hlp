"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { AppleIcon } from "@hugeicons/core-free-icons";
import { SITE_LINKS } from "@/lib/site-links";
import { cn } from "@/lib/utils";

interface AppStoreLinksProps {
  className?: string;
}

export function AppStoreLinks({ className }: AppStoreLinksProps) {
  const reducedMotion = useReducedMotion();
  const linkClassName =
    "flex size-14 shrink-0 items-center justify-center rounded-full bg-background text-foreground hover:bg-footer-foreground focus-visible:outline-footer-accent motion-reduce:transform-none!";
  const interaction = {
    whileHover: reducedMotion ? undefined : { scale: 1.05 },
    whileTap: reducedMotion ? undefined : { scale: 0.96 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <motion.a
        href={SITE_LINKS.googlePlay}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Help Africa on Google Play"
        className={linkClassName}
        {...interaction}
      >
        <Image
          src="/images/footer/google-play.svg"
          alt=""
          width={30}
          height={30}
          aria-hidden="true"
        />
      </motion.a>
      <motion.a
        href={SITE_LINKS.appStore}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Help Africa on the App Store"
        className={linkClassName}
        {...interaction}
      >
        <HugeiconsIcon
          icon={AppleIcon}
          size={30}
          fill="currentColor"
          aria-hidden="true"
        />
      </motion.a>
    </div>
  );
}
