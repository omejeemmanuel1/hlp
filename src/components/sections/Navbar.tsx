"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { SITE_LINKS } from "@/lib/site-links";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  /** Use "light" on light-background pages. */
  variant?: "dark" | "light";
}

const NAV_ITEMS: NavItem[] = [
  { label: "Business", href: "/#business" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const MOBILE_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Business", href: "/#business" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "Contact Us", href: "/contact" },
];

/**
 * Navbar section — floating transparent header overlaid on hero background.
 * Matches design with brand logo, centered navigation links, and glassmorphic 'Open App' CTA.
 * Includes full-screen white mobile overlay navigation matching reference design.
 */
export function Navbar({ variant = "dark" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isLight = variant === "light";

  // Prevent background scroll and allow Escape to close when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full transition-all duration-200">
      <Container>
        <div className="flex h-20 sm:h-24 items-center justify-between">
          {/* Left: Mobile Hamburger + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
              className={cn(
                "sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors cursor-pointer",
                isLight
                  ? "text-foreground hover:bg-surface focus-visible:outline-primary"
                  : "text-white hover:bg-white/10 focus-visible:outline-white",
              )}
            >
              {mobileMenuOpen ? (
                <HugeiconsIcon icon={Cancel01Icon} size={22} />
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="14" y2="18" />
                </svg>
              )}
            </button>

            {/* Brand Logo */}
            <Link
              href="/"
              className={cn(
                "flex items-center focus-visible:rounded-md transition-opacity hover:opacity-90",
                isLight ? "focus-visible:outline-primary" : "focus-visible:outline-white",
              )}
              aria-label="Help Home"
            >
              <Image
                src="/help-logo.svg"
                alt="Help Logo"
                width={84}
                height={50}
                priority
                className={cn(
                  "w-auto h-8 sm:h-11",
                  !isLight && "brightness-0 invert",
                )}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8 lg:gap-10"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "font-lato text-sm font-bold transition-colors duration-150 focus-visible:rounded",
                    isLight
                      ? "focus-visible:outline-primary"
                      : "focus-visible:outline-white",
                    isActive
                      ? isLight
                        ? "text-brand-purple"
                        : "text-contact-eyebrow"
                      : isLight
                        ? "text-text-secondary hover:text-foreground"
                        : "text-white/90 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA (Desktop & Mobile) */}
          <div className="flex items-center">
            <Link
              href={SITE_LINKS.download}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium backdrop-blur-sm transition-all duration-200 cursor-pointer active:scale-95",
                isLight
                  ? "border-text-secondary/60 bg-white/80 text-text-secondary hover:bg-surface hover:border-foreground focus-visible:outline-primary"
                  : "border-white/50 bg-white/5 text-white hover:bg-white/15 hover:border-white/70 focus-visible:outline-white",
              )}
            >
              <span>Open App</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />
            </Link>
          </div>
        </div>
      </Container>

      {/* Full-screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-white sm:hidden overflow-y-auto"
            data-lenis-prevent
          >
            {/* Top Bar matching reference */}
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Navigation Menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-surface transition-colors cursor-pointer"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={22} />
                </button>
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center"
                  aria-label="Help Home"
                >
                  <Image
                    src="/help-logo.svg"
                    alt="Help Logo"
                    width={68}
                    height={38}
                    style={{ height: "auto" }}
                    priority
                  />
                </Link>
              </div>

              <Link
                href={SITE_LINKS.download}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong/60 bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface active:scale-95"
              >
                <span>Open App</span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />
              </Link>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              {MOBILE_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-border/80 px-6 py-4.5 font-lato text-base font-semibold transition-colors hover:bg-surface active:bg-border/40",
                      isActive ? "text-brand-purple" : "text-foreground/90",
                    )}
                  >
                    <span>{item.label}</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={18}
                      className={
                        isActive ? "text-brand-purple" : "text-foreground/70"
                      }
                    />
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
