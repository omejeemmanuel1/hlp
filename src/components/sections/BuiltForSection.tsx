import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

/**
 * "Built For" section — the four principles behind the Help app.
 *
 * Static two-column layout: a tinted card listing the four steps (the first
 * one highlighted) beside the blue wavy phone panel. The scroll-pinned wizard
 * and its card stack were removed with this design.
 */

interface BuiltForStep {
  title: string;
  description: string;
}

const STEPS: BuiltForStep[] = [
  {
    title: "Create An Account",
    description:
      "Create an account in the role of your choice, either as a client or customer who wants to book a provider or order a product, or as a provider or vendor who wants to get booked or sell products.",
  },
  {
    title: "Browse Services or Products",
    description:
      "Browse trusted service providers for jobs like cleaning, repairs, and beauty, or explore products from vendors near you, including food, groceries, and everyday items",
  },
  {
    title: "Book or Order",
    description:
      "Found what you need? Book a service provider for the job, or order a product and have it delivered to you. Pick a time or add items to your cart, check your details, and confirm when you are ready.",
  },
  {
    title: "Fast & Speedy Delivery",
    description:
      "Whether you are booking a service or ordering a product, you get it fast. Providers arrive on time, and riders bring your order straight to your door without delay",
  },
];

function StepRow({ step, active }: { step: BuiltForStep; active: boolean }) {
  return (
    <li className="px-7 py-6 sm:px-9 lg:px-10">
      <h3
        className={cn(
          "font-lato text-lg leading-snug tracking-tight lg:text-xl",
          active
            ? "font-bold text-foreground"
            : "font-medium text-built-for-item-muted"
        )}
      >
        {step.title}
      </h3>
      <p
        className={cn(
          "mt-2 max-w-[46ch] font-lato text-sm leading-relaxed lg:text-[15px]",
          active ? "text-text-secondary" : "text-built-for-item-faint"
        )}
      >
        {step.description}
      </p>
    </li>
  );
}

export function BuiltForSection() {
  return (
    <section
      className="bg-canvas py-16 sm:py-20 lg:py-28"
      aria-labelledby="built-for-heading"
    >
      <Container>
        <h2
          id="built-for-heading"
          className="font-fraunces text-[34px] font-bold leading-[1.05] tracking-tight text-foreground sm:text-[42px] lg:text-[52px]"
        >
          Built With you in Mind
        </h2>

        <p className="mt-5 max-w-4xl font-lato text-base leading-relaxed text-built-for-copy lg:text-lg">
          Help App is built on four principles: partnership, seamless
          connection, user autonomy, and safety and trust. We make it easy for
          people to find and reach the services, products they need, without
          confusion or unnecessary steps
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:mt-16">
          {/* Principles card */}
          <ul className="divide-y divide-border overflow-hidden rounded-lg bg-built-for-panel">
            {STEPS.map((step, index) => (
              <StepRow key={step.title} step={step} active={index === 0} />
            ))}
          </ul>

          {/* Blue phone panel */}
          <div className="relative h-[440px] overflow-hidden rounded-lg bg-built-for-frame-blue sm:h-[540px] md:h-auto md:min-h-[600px]">
            <Image
              src="/images/blue_Frame.png"
              alt="Help App welcome screen asking whether you are a client or a provider"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
