"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { QrCode } from "@/components/ui/QrCode";
import { SITE_LINKS } from "@/lib/site-links";

const HERO_VIDEO_SRC =
  process.env.NEXT_PUBLIC_BLOB_URL
const HERO_POSTER_SRC = "/videos/background-poster.jpg";

/**
 * Hero section — Above-the-fold centerpiece with an ambient background video,
 * elegant typographic hierarchy, and interactive QR app install block.
 * The brand color and poster frame stand in when the video cannot play.
 */
export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-primary text-white">
      {/* Ambient backdrop: covers the full screen on all viewports without letterboxing */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-[position:30%_center] sm:bg-center bg-no-repeat motion-reduce:bg-[url('/videos/background-poster.jpg')]"
        aria-hidden="true"
      >
        <video
          className="h-full w-full object-cover object-[30%_center] sm:object-center motion-reduce:hidden"
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        {/* Scrim — subtle balanced gradient keeping video clear and vivid while ensuring contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55" />
      </div>

      {/* Foreground Content: contained cleanly within the viewport */}
      <Container className="relative z-10 pt-20 pb-6 sm:pt-36 sm:pb-20">
        <div className="flex flex-col items-center text-center">
          {/* Kicker Headline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-fraunces italic text-white/95 text-xl sm:text-3xl lg:text-4xl font-extralight mb-3 sm:mb-5 select-none"
          >
            Save Time, Save Money
          </motion.p>

          {/* Primary Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold font-lato text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.18] sm:leading-tight max-w-4xl mx-auto mb-6 sm:mb-14 text-white drop-shadow-sm"
          >
            Find The Best Artisan <br />
            <span className="sm:hidden">
              For Your Service <br />
              Needs
            </span>
            <span className="hidden sm:inline">For Your Service Needs</span>
          </motion.h1>

          {/* QR Code & App Download Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-0 sm:gap-6"
          >
            {/* QR Code Container — Prominent, perfectly square card with comfortable margins */}
            <div className="bg-white rounded-2xl sm:rounded-sm p-4 sm:p-2.5 flex items-center justify-center transition-transform duration-200 hover:scale-105 shadow-2xl">
              <QrCode
                size={144}
                className="w-36 h-36 sm:w-28 sm:h-28 text-black"
              />
            </div>

            {/* Mobile Horizontal Divider */}
            <div
              className="w-24 h-px bg-white/40 my-4 sm:hidden"
              aria-hidden="true"
            />

            {/* Desktop Vertical Divider */}
            <div
              className="hidden sm:block h-20 sm:h-24 w-px bg-white/40"
              aria-hidden="true"
            />

            {/* Store Buttons Stack: Horizontal row on mobile with generous spacing, Vertical stack on desktop */}
            <div className="flex flex-row sm:flex-col gap-6 sm:gap-3.5 items-center">
              {/* Google Play Button */}
              <a
                href={SITE_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Help App Africa on Google Play Store"
                className="group flex h-12 w-12 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-white cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:scale-110"
                  aria-hidden="true"
                >
                  {/* Google Play Official 4-color Vector Triangle */}
                  <path
                    fill="#4285F4"
                    d="M3.6 1.8c-.3.4-.5.9-.5 1.6v17.2c0 .7.2 1.2.5 1.6l9.3-10.2L3.6 1.8z"
                  />
                  <path
                    fill="#EA4335"
                    d="M16.6 8.3L13 12l3.6 3.7 4.2-2.4c1.2-.7 1.2-1.9 0-2.6l-4.2-2.4z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M3.6 22.2c.4.4 1.1.5 1.9.1l11.1-6.6L12.9 12 3.6 22.2z"
                  />
                  <path
                    fill="#34A853"
                    d="M3.6 1.8L12.9 12l3.7-3.7L5.5 1.7c-.8-.4-1.5-.3-1.9.1z"
                  />
                </svg>
              </a>

              {/* Apple App Store Button */}
              <a
                href={SITE_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Help App Africa on the Apple App Store"
                className="group flex h-12 w-12 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-white cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-black transition-transform group-hover:scale-110"
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.72-.93 2.74 1 .08 2.01-.49 2.63-1.24z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
