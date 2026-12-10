"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  Call02Icon,
  Location01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  icon: typeof Mail01Icon;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "E-Mail",
    value: "Support@Helpappafrica.com",
    href: "mailto:Support@Helpappafrica.com",
    icon: Mail01Icon,
  },
  {
    label: "Phone Number",
    value: "09113076575",
    href: "tel:+2349113076575",
    icon: Call02Icon,
  },
  {
    label: "Address",
    value: "Yaba, Lagos State",
    icon: Location01Icon,
  },
];

const INPUT_CLASS_NAME =
  "w-full rounded-sm border border-border bg-background px-4 py-3 font-lato text-base text-foreground placeholder:text-muted/80 transition-colors focus:border-brand-purple focus:outline-none sm:text-sm";

/**
 * ContactFormSection — two-column Get In Touch info + Send a Message form.
 */
export function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    // No form backend is wired up yet, so hand the composed message to the
    // visitor's email app instead of pretending it was delivered. The typed
    // message stays in the fields until the email is actually sent.
    const subject = encodeURIComponent(
      `Message from ${name.trim()} via Help App Africa`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:Support@Helpappafrica.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section
      className="bg-surface py-8 sm:py-16 lg:py-20"
      aria-labelledby="get-in-touch-heading"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* Left on desktop, second on mobile: Get In Touch details + social links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="order-2 lg:order-1"
          >
            <h2
              id="get-in-touch-heading"
              className="font-fraunces text-xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Get In Touch
            </h2>
            <p className="mt-2 max-w-xs font-lato text-xs leading-relaxed text-muted sm:text-base">
              Send us a mail, call or visit our office address for any enquiry
            </p>

            <ul className="mt-8 space-y-6">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.label} className="flex items-start gap-4">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white"
                    aria-hidden="true"
                  >
                    <HugeiconsIcon icon={channel.icon} size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-lato text-sm font-bold text-foreground sm:text-base">
                      {channel.label}
                    </p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="mt-0.5 block break-words font-lato text-sm text-muted transition-colors hover:text-brand-purple hover:underline"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-lato text-sm text-muted">
                        {channel.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="mb-3 font-lato text-base font-bold text-foreground">
                Follow Us:
              </p>
              <SocialLinks />
            </div>
          </motion.div>

          {/* Right on desktop, first on mobile: Send a Message card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            className="order-1 rounded-lg border border-border/60 bg-background p-5 shadow-sm sm:p-8 lg:order-2 lg:p-10"
          >
            <h2 className="font-fraunces text-xl font-bold tracking-tight text-foreground sm:text-3xl">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Name"
                  aria-label="Name"
                  className={INPUT_CLASS_NAME}
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className={INPUT_CLASS_NAME}
                />
              </div>

              <textarea
                name="message"
                required
                rows={7}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your Message"
                aria-label="Your Message"
                className={`${INPUT_CLASS_NAME} resize-y`}
              />

              <button
                type="submit"
                className="w-full cursor-pointer rounded-sm bg-brand-purple py-3.5 font-lato text-sm font-semibold text-white transition-all duration-150 hover:bg-brand-purple/90 active:scale-[0.99] sm:text-base"
              >
                Submit
              </button>

              {submitted && (
                <p
                  role="status"
                  className="flex items-center gap-2 font-lato text-sm font-medium text-success"
                >
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} />
                  <span>
                    Your email app should now be open with your message
                    addressed to us — press send there, and we&rsquo;ll reply
                    to {email.trim() || "your email address"}.
                  </span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
