import { HugeiconsIcon } from "@hugeicons/react";
import {
  Facebook02Icon,
  Linkedin02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { SITE_LINKS } from "@/lib/site-links";

const SOCIAL_LINK_CLASS_NAME =
  "flex size-11 items-center justify-center rounded-sm hover:bg-footer-foreground/10 focus-visible:outline-footer-accent";

export function SocialLinks() {
  return (
    <div className="flex gap-4" role="group" aria-label="Help Africa social accounts">
      <span
        role="img"
        aria-label="Facebook link coming soon"
        title="Facebook link coming soon"
        className="flex size-11 items-center justify-center"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-purple text-white">
          <HugeiconsIcon
            icon={Facebook02Icon}
            size={24}
            fill="currentColor"
            aria-hidden="true"
          />
        </span>
      </span>
      <a
        href={SITE_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Help Africa on LinkedIn"
        className={SOCIAL_LINK_CLASS_NAME}
      >
        <span className="flex size-8 items-center justify-center rounded-sm bg-brand-purple text-white">
          <HugeiconsIcon
            icon={Linkedin02Icon}
            size={24}
            fill="currentColor"
            aria-hidden="true"
          />
        </span>
      </a>
      <a
        href={SITE_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Help Africa on WhatsApp"
        className={SOCIAL_LINK_CLASS_NAME}
      >
        <HugeiconsIcon
          icon={WhatsappIcon}
          size={34}
          className="text-brand-purple"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
