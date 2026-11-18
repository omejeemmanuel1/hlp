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

function MinusIcon() {
  return (
    <svg
      width="40"
      height="40"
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

function PlusIcon() {
  return (
    <svg
      width="40"
      height="40"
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

// Scaled-down versions for the UI (28×28 viewBox drawn in 40×40 space)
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
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-[#e6e6e6] last:border-b-0">
      {/* Question row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="font-lato font-bold text-base text-foreground leading-normal">
          {item.question}
        </span>

        {/* Toggle button — circular, bordered, 44×44px */}
        <span className="flex-shrink-0 w-11 h-11 rounded-full border border-[#e6e6e6] bg-white flex items-center justify-center overflow-hidden">
          {isOpen ? <MinusIconSmall /> : <PlusIconSmall />}
        </span>
      </button>

      {/* Answer panel */}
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
            <div className="mx-7 mb-5 bg-[#f6f7f9] border border-[#e6e6e6]">
              <p className="font-lato text-sm text-muted leading-relaxed tracking-[0.2px] p-4">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
    <section ref={ref} className="py-16 sm:py-20 lg:py-28" style={{ backgroundColor: "#efeee8" }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start"
        >
          {/* ----------------------------------------------------------------
              Left Column: heading + tab switcher + phone image
          ---------------------------------------------------------------- */}
          <div className="flex flex-col">
            {/* Heading */}
            <h2 className="font-fraunces font-bold text-2xl sm:text-3xl lg:text-4xl text-foreground leading-[1.207] tracking-[0.72px] capitalize">
              Do you have Questions ?
            </h2>

            {/* Sub-heading */}
            <p className="mt-3 font-lato text-base text-muted leading-7 tracking-[0.2px]">
              We have answers for you
            </p>

            {/* Tab switcher pill */}
            <div className="mt-6 flex bg-white border border-[#e6e6e6] rounded-full h-[48px] w-fit overflow-hidden p-[6px] gap-1">
              <button
                onClick={() => handleTabChange("clients")}
                className={`px-4 rounded-full font-lato font-semibold text-sm leading-5 tracking-[0.32px] transition-all duration-300 whitespace-nowrap ${
                  activeTab === "clients"
                    ? "bg-white shadow-[0px_1px_11.1px_rgba(0,0,0,0.1)] text-foreground"
                    : "text-muted"
                }`}
              >
                Clients
              </button>
              <button
                onClick={() => handleTabChange("providers")}
                className={`px-4 rounded-full font-lato font-semibold text-sm leading-5 tracking-[0.32px] transition-all duration-300 whitespace-nowrap ${
                  activeTab === "providers"
                    ? "bg-white shadow-[0px_1px_11.1px_rgba(0,0,0,0.1)] text-foreground"
                    : "text-muted"
                }`}
              >
                Providers / Vendors
              </button>
            </div>

            {/* Phone app screenshot */}
            <div className="mt-8 relative w-[280px] lg:w-[323px] aspect-square rounded-[12.667px] overflow-hidden flex-shrink-0">
              <Image
                src="https://placehold.co/323x323/e8e4dc/333333?text=App+Screenshot"
                alt="Help App screenshot"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          {/* ----------------------------------------------------------------
              Right Column: FAQ Accordion Card
          ---------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border border-[#e6e6e6] rounded-lg overflow-hidden"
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
                    index={index}
                    isOpen={openIndex === index}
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
