"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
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
// Inline SVG Icons (from Figma vuesax/linear assets)
// ---------------------------------------------------------------------------

function MinusIconSmall() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 20H30"
        stroke="black"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIconSmall() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 20H30"
        stroke="black"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 30V10"
        stroke="black"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
  return (
    <div>
      <div className="px-7 py-5">
        {/* Question row — the question sits in its own outlined pill, with the
            +/- control in a circle immediately after it (design, not
            right-aligned to the card) */}
        <button
          onClick={onToggle}
          className="flex w-full items-center gap-3.5 text-left cursor-pointer"
          aria-expanded={isOpen}
        >
          <span className="inline-flex items-center rounded-full border border-border bg-white px-5 py-2.5 font-lato font-bold text-base text-foreground leading-normal">
            {item.question}
          </span>

          {/* Toggle button — circular, bordered, 44×44px */}
          <span className="flex size-11 flex-shrink-0 items-center justify-center rounded-full border border-border bg-white overflow-hidden">
            {isOpen ? <MinusIconSmall /> : <PlusIconSmall />}
          </span>
        </button>

        {/* Answer panel — inset grey block, borderless */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-sm bg-faq-answer px-5 py-4">
                <p className="font-lato text-sm text-muted leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Divider — inset to the card padding, as in the design */}
      {!isLast && <div className="mx-7 h-px bg-border" aria-hidden="true" />}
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

  const faqs = FAQ_DATA[activeTab];

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setOpenIndex(0);
  };

  return (
    <section ref={ref} className="bg-faq py-16 sm:py-20 lg:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] gap-12 lg:gap-16 items-start"
        >
          {/* ----------------------------------------------------------------
              Left Column: heading + tab switcher + phone image
          ---------------------------------------------------------------- */}
          <div className="flex flex-col">
            {/* Heading */}
            <h2 className="font-fraunces font-bold text-2xl sm:text-3xl lg:text-4xl text-foreground leading-tight tracking-wide capitalize">
              Do you have Questions ?
            </h2>

            {/* Sub-heading */}
            <p className="mt-3 font-lato text-base text-muted leading-7 tracking-wide">
              We have answers for you
            </p>

            {/* Tab switcher pill */}
            <div className="mt-6 flex bg-white border border-border rounded-full h-12 w-fit overflow-hidden p-1.5 gap-1">
              <button
                onClick={() => handleTabChange("clients")}
                className={`px-4 rounded-full font-lato font-semibold text-sm leading-5 tracking-wide transition-all duration-300 whitespace-nowrap ${
                  activeTab === "clients"
                    ? "bg-white shadow-sm text-foreground"
                    : "text-muted"
                }`}
              >
                Clients
              </button>
              <button
                onClick={() => handleTabChange("providers")}
                className={`px-4 rounded-full font-lato font-semibold text-sm leading-5 tracking-wide transition-all duration-300 whitespace-nowrap ${
                  activeTab === "providers"
                    ? "bg-white shadow-sm text-foreground"
                    : "text-muted"
                }`}
              >
                Providers / Vendors
              </button>
            </div>

            {/* QR code card — download the app */}
            <div className="mt-8 w-64 rounded-xl bg-white p-6 sm:w-72">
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
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border border-border rounded-lg overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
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
