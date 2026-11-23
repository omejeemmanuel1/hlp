"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const reducedMotion = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // No subscription service is configured in this landing page yet.
    setMessage("Newsletter signup is coming soon. Please check back.");
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Newsletter subscription">
      <label htmlFor="footer-newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex min-h-11 w-full border border-footer-border focus-within:border-footer-accent">
        <input
          id="footer-newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Enter email here ..."
          aria-describedby="footer-newsletter-message"
          onChange={() => setMessage("")}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 font-lato text-base text-footer-foreground placeholder:text-footer-muted focus-visible:outline-footer-accent focus-visible:-outline-offset-2 sm:text-sm"
        />
        <motion.button
          type="submit"
          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 cursor-pointer bg-background px-4 py-2 font-lato text-sm font-bold text-brand-purple hover:bg-footer-foreground focus-visible:outline-footer-accent focus-visible:-outline-offset-2 motion-reduce:transform-none!"
        >
          Subscribe
        </motion.button>
      </div>
      <p
        id="footer-newsletter-message"
        role="status"
        aria-live="polite"
        className={
          message ? "mt-3 text-sm leading-relaxed text-footer-muted" : "sr-only"
        }
      >
        {message}
      </p>
    </form>
  );
}
