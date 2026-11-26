"use client";

import { useState, useRef, useId } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface FAQItem {
  question: string;
  answer: string;
}

type TabKey = "clients" | "providers";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const FAQ_DATA: Record<TabKey, FAQItem[]> = {
  clients: [
    {
      question: "What is Help App all about ?",
      answer:
        "Help App Africa is a platform that connects you with your nearest local service providers. Whether you need a plumber, electrician, cleaner, or any other professional, Help App Africa makes it easy to find and book reliable service providers.",
    },
    {
      question: "Is Help App currently in my city ?",
      answer:
        "Help App Africa is rapidly expanding across major cities in Africa. We're currently available in Lagos, Abuja, Accra, Nairobi, and several other cities — with more coming soon. Check the app to see if we're live in your area.",
    },
    {
      question: "How can I book a service provider ?",
      answer:
        "Simply open the Help App, search for the service you need, browse nearby providers with their ratings and reviews, then tap 'Book Now'. You'll receive instant confirmation and real-time updates as your provider heads to you.",
    },
    {
      question: "Can I register as a provider on the platform ?",
      answer:
        "Absolutely! If you're a skilled professional, you can sign up as a service provider directly in the app. Complete your profile, verify your credentials, and start receiving job requests from clients near you.",
    },
  ],
  providers: [
    {
      question: "How do I get started as a provider ?",
      answer:
        "Download Help App Africa, tap 'Register as a Provider', fill in your personal and professional details, upload your certifications, and you'll be verified within 24 hours. After approval you can immediately start accepting jobs.",
    },
    {
      question: "How do I receive payments ?",
      answer:
        "Payments are processed securely through the app. After completing a job, the client confirms completion and funds are released to your wallet. You can withdraw to your bank account or mobile money at any time.",
    },
    {
      question: "Is there a fee to join as a vendor ?",
      answer:
        "Joining Help App Africa as a vendor is completely free. We only earn a small service fee on completed transactions, so you only pay when you earn.",
    },
    {
      question: "What support is available for providers ?",
      answer:
        "We provide 24/7 in-app support, a dedicated provider helpline, and regular training webinars to help you grow your business on the platform.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Accordion Item
// ---------------------------------------------------------------------------

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  isLast: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, isLast, onToggle }: AccordionItemProps) {
  const answerId = useId();
  const questionId = useId();
  const reducedMotion = useReducedMotion();

  return (
    <div className="first:pt-3 last:pb-3 lg:first:pt-0 lg:last:pb-0">
      <div className="px-3 py-1.5 lg:px-7 lg:py-5">
        {/* Question row — the question sits in its own outlined pill, with the
            +/- control in a circle immediately after it (design, not
            right-aligned to the card) */}
        <button
          id={questionId}
          type="button"
          onClick={onToggle}
          className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-sm text-left focus-visible:outline-brand-purple lg:gap-3.5"
          aria-expanded={isOpen}
          aria-controls={isOpen ? answerId : undefined}
        >
          <span className="inline-flex min-w-0 items-center rounded-full border border-border bg-background px-3 py-2 font-lato text-sm font-bold leading-tight text-balance text-foreground lg:px-5 lg:py-2.5 lg:text-base lg:leading-normal">
            {item.question}
          </span>

          {/* Toggle button — circular, bordered, 44×44px */}
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-foreground lg:size-11">
            <HugeiconsIcon
              icon={isOpen ? MinusSignIcon : PlusSignIcon}
              size={20}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        </button>

        {/* Answer panel — inset grey block, borderless */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              key="answer"
              initial={reducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-2 border border-border bg-faq px-4 py-4 lg:mt-4 lg:rounded-sm lg:border-0 lg:bg-faq-answer lg:px-5">
                <p className="font-lato text-xs font-semibold leading-tight text-text-secondary lg:text-sm lg:font-normal lg:leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Divider — inset to the card padding, as in the design */}
      {!isLast && <div className="mx-7 hidden h-px bg-border lg:block" aria-hidden="true" />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export function FAQSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("clients");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = useReducedMotion();

  const faqs = FAQ_DATA[activeTab];

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setOpenIndex(0);
  };

  return (
    <section ref={ref} aria-labelledby="faq-heading" className="bg-faq py-6 sm:py-16 md:min-h-[100dvh] lg:py-28">
      <Container>
        <motion.div
          initial={false}
          animate={{ y: reducedMotion || isInView ? 0 : 12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-start gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16"
        >
          {/* ----------------------------------------------------------------
              Left Column: heading + tab switcher + phone image
          ---------------------------------------------------------------- */}
          <div className="flex flex-col">
            {/* Heading */}
            <h2 id="faq-heading" className="font-fraunces text-3xl font-bold leading-tight text-foreground lg:text-4xl">
              Do You Have <br className="sm:hidden" />Questions ?
            </h2>

            {/* Sub-heading */}
            <p className="mt-3 font-lato text-sm leading-6 text-text-secondary lg:text-base lg:leading-7">
              We have answers for you
            </p>

            {/* Tab switcher pill */}
            <div role="group" aria-label="FAQ audiences" className="mt-4 flex h-14 w-76 max-w-full gap-1 overflow-hidden rounded-full border border-border bg-background p-1.5 lg:mt-6 lg:h-12 lg:w-fit">
              <motion.button
                type="button"
                aria-pressed={activeTab === "clients"}
                onClick={() => handleTabChange("clients")}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`flex-1 cursor-pointer whitespace-nowrap rounded-full px-3 font-lato text-sm font-semibold leading-5 hover:bg-faq focus-visible:outline-brand-purple lg:flex-none lg:px-4 ${
                  activeTab === "clients"
                    ? "bg-background shadow-sm text-foreground"
                    : "text-text-secondary/80"
                }`}
              >
                Clients
              </motion.button>
              <motion.button
                type="button"
                aria-pressed={activeTab === "providers"}
                onClick={() => handleTabChange("providers")}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`flex-[1.4] cursor-pointer whitespace-nowrap rounded-full px-3 font-lato text-sm font-semibold leading-5 hover:bg-faq focus-visible:outline-brand-purple lg:flex-none lg:px-4 ${
                  activeTab === "providers"
                    ? "bg-background shadow-sm text-foreground"
                    : "text-text-secondary/80"
                }`}
              >
                Providers / Vendors
              </motion.button>
            </div>

            {/* QR code card — download the app */}
            <div className="mt-8 hidden w-64 rounded-xl bg-background p-6 lg:block lg:w-72">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/faq-phone.png"
                  alt="QR code to download the Help App"
                  fill
                  sizes="(min-width: 640px) 288px, 256px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* ----------------------------------------------------------------
              Right Column: FAQ Accordion Card
          ---------------------------------------------------------------- */}
          <motion.div
            initial={false}
            animate={{ y: reducedMotion || isInView ? 0 : 12 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border border-border bg-background lg:rounded-lg"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeTab}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {faqs.map((item, index) => (
                  <AccordionItem
                    key={item.question}
                    item={item}
                    isOpen={openIndex === index}
                    isLast={index === faqs.length - 1}
                    onToggle={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
