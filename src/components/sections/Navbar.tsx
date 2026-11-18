"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Menu01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Business", href: "#business" },
  { label: "About Us", href: "#about" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Contact Us", href: "#contact" },
];

/**
 * Navbar section — floating transparent header overlaid on hero background.
 * Matches design with brand logo, centered navigation links, and glassmorphic 'Open App' CTA.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full transition-all duration-200">
      <Container>
        <div className="flex h-20 sm:h-24 items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-white focus-visible:rounded-md transition-opacity hover:opacity-90"
            aria-label="Help Home"
          >
            <Image
              src="/help-logo.svg"
              alt="Help Logo"
              width={100}
              height={36}
              loading="eager"
              style={{ width: "auto", height: "36px" }}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8 lg:gap-10"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-lato text-[15px] font-bold text-white/90 hover:text-white transition-colors duration-150 focus-visible:outline-white focus-visible:rounded"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center">
            <Link
              href="#open-app"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:border-white/60 focus-visible:outline-white cursor-pointer active:scale-95"
            >
              <span>Open App</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Link
              href="#open-app"
              className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
            >
              <span>Open App</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-white cursor-pointer"
            >
              <HugeiconsIcon
                icon={mobileMenuOpen ? Cancel01Icon : Menu01Icon}
                size={20}
              />
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="sm:hidden border-b border-white/20 bg-black/85 backdrop-blur-xl px-6 py-6 shadow-2xl"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-lato text-base font-bold text-white/90 hover:text-white transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-white/15">
                <Link
                  href="#open-app"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/15 py-2.5 text-sm font-medium text-white backdrop-blur-md"
                >
                  <span>Open App</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
