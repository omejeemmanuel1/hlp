import Image from "next/image";
import downloadPortrait from "../../../public/images/footer/download-portrait.webp";
import downloadBrush from "../../../public/images/footer/download-brush.webp";
import { Container } from "@/components/layout/Container";
import { AppStoreLinks } from "@/components/ui/AppStoreLinks";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SITE_LINKS } from "@/lib/site-links";

export function Footer() {
  return (
    <footer id="footer" className="bg-footer text-footer-foreground">
      <section className="footer-banner" aria-labelledby="footer-download-heading">
        <Container className="grid gap-8 md:min-h-94 md:grid-cols-[3fr_2fr] md:items-end md:gap-12 lg:pl-18 lg:pr-12">
          <div className="pt-10 text-center md:py-12 md:text-left">
            <h2
              id="footer-download-heading"
              className="font-serif text-2xl font-bold leading-tight tracking-normal text-footer-foreground sm:text-3xl lg:text-4xl"
            >
              Relax. Let Us Handle The Rest
              <span className="mt-1 block italic text-footer-accent">
                The Help Way
              </span>
            </h2>
            <div className="mt-8 flex items-center justify-center gap-8 md:justify-start md:gap-10">
              <Image
                src="/images/footer/download-qr.png"
                alt="Scan to download the Help Africa app"
                width={144}
                height={144}
                unoptimized
                className="size-32 shrink-0 rounded-sm bg-background md:size-36"
              />
              <AppStoreLinks />
            </div>
          </div>
          <div className="relative isolate mx-auto w-64 max-w-full self-end sm:w-80 md:mr-3 md:w-84">
            <Image
              src={downloadBrush}
              alt=""
              aria-hidden="true"
              sizes="(min-width: 768px) 280px, (min-width: 640px) 267px, 214px"
              className="absolute left-6 top-1/4 z-0 h-auto w-5/6"
            />
            <Image
              src={downloadPortrait}
              alt="A smiling woman holding her phone and a takeaway coffee"
              sizes="(min-width: 768px) 336px, (min-width: 640px) 320px, 256px"
              className="relative z-10 h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1.15fr_0.85fr_1.5fr] lg:pt-20">
        <div>
          <h2 className="font-serif text-xl font-bold leading-tight text-footer-foreground sm:text-2xl">
            Always Your Help In
            <br />
            Need
          </h2>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="font-lato text-lg font-normal text-footer-foreground sm:text-xl">
              United States
            </h3>
            <address className="mt-5 font-lato text-sm not-italic leading-snug text-footer-muted">
              2321 Taylor, Park Dr. #1049
              <br />
              Reynoldsburg OH, 43068
            </address>
          </div>
          <div>
            <h3 className="font-lato text-lg font-normal text-footer-foreground sm:text-xl">
              Lagos, Nigeria
            </h3>
            <address className="mt-5 font-lato text-sm not-italic leading-snug text-footer-muted whitespace-nowrap">
              27 Montgomery Yaba, Lagos State
              <a
                href="tel:+2348054648121"
                className=" block mt-2 min-h-11 items-center rounded-sm hover:text-footer-foreground hover:underline focus-visible:outline-footer-accent"
              >
                +234 805 464 8121
              </a>
            </address>
          </div>
        </div>

        <nav aria-labelledby="footer-links-heading">
          <h3
            id="footer-links-heading"
            className="font-lato text-lg font-normal text-footer-foreground sm:text-xl"
          >
            Action Links
          </h3>
          <ul className="mt-3 font-lato text-sm text-footer-muted">
            <li>
              <a
                href={SITE_LINKS.terms}
                className="inline-flex min-h-11 items-center rounded-sm hover:text-footer-foreground hover:underline focus-visible:outline-footer-accent"
              >
                Terms Of Use
              </a>
            </li>
            <li>
              <a
                href={SITE_LINKS.privacy}
                className="inline-flex min-h-11 items-center rounded-sm hover:text-footer-foreground hover:underline focus-visible:outline-footer-accent"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="mb-5 font-lato text-base font-normal text-footer-foreground sm:text-lg">
            Subscribe to our newsletter
          </h3>
          <NewsletterForm />
        </div>
      </Container>
    </footer>
  );
}

