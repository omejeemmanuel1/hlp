"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MISSION_PARAGRAPHS = [
  "The pandemic pushed daily life online almost overnight, and many underserved communities were left behind in the new digital economy.",
  "Help App Africa was created to close that gap. We give local service providers, vendors, and sellers a simple way to be found by customers in their own communities.",
  "We are a free-to-use platform that brings everyday needs into one place: home services, products, food, bill payments, and foodstuff sourcing. Providers and vendors can showcase what they offer, manage their availability, and set their own prices. Customers can see who they are dealing with, what it will cost, and when to expect it.",
  "Whether you need a plumber, a carpenter, a house cleaner, or a delivery person, or you want lunch from a vendor nearby, a household item, an electricity bill paid, or foodstuff bought for you from the market, you can arrange it from one app. Our providers and vendors are vetted and rated, so you know what to expect before you book or order.",
  "Trust and security sit at the Centre of the platform. We work with trusted organizations to verify the people and businesses on Help App Africa, and with licensed financial partners to process payments securely and settle providers quickly for the work they have done.",
  "We are also committed to reducing unemployment across African countries by creating opportunities for qualified and underprivileged young people, and by supporting the communities they live in.",
];

interface ImpactStat {
  value: string;
  label: string;
}

const IMPACT_STATS: ImpactStat[] = [
  { value: "100 +", label: "Providers / vendors" },
  { value: "1k +", label: "Requests Processed" },
  { value: "50 +", label: "Partnerships Across Nigeria" },
];

/**
 * AboutMissionSection — "Our Vision & Mission" editorial narrative.
 */
export function AboutMissionSection() {
  return (
    <section
      className="bg-background py-12 sm:py-16 lg:py-20"
      aria-labelledby="about-mission-heading"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-5xl"
        >
          <h2
            id="about-mission-heading"
            className="font-fraunces text-2xl font-bold capitalize tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Our Vision &amp; Mission
          </h2>

          <div className="mt-6 space-y-5 font-lato text-sm font-medium leading-relaxed tracking-[0.3px] text-text-secondary sm:mt-8 sm:space-y-6 sm:text-lg lg:text-xl">
            {MISSION_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-8 text-center sm:mt-16 md:grid-cols-3 md:gap-12 md:text-left">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                <dt className="font-lato text-xs font-medium text-muted sm:text-base lg:text-lg">
                  {stat.label}
                </dt>
                <dd className="font-lato text-4xl font-bold tracking-wide text-foreground sm:text-5xl lg:text-6xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}
