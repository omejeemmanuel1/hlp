import Image from "next/image";

/**
 * BannerPattern — mirrored brand squiggle pattern overlaid on the purple
 * page banners (Contact, About). Rendered inside a `relative` purple section.
 */
export function BannerPattern() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-10"
      aria-hidden="true"
    >
      <Image
        src="/images/contact/banner-pattern.webp"
        alt=""
        width={670}
        height={672}
        className="absolute top-0 left-0 h-full w-1/2 object-cover"
        priority
      />
      <Image
        src="/images/contact/banner-pattern.webp"
        alt=""
        width={670}
        height={672}
        className="absolute top-0 right-0 h-full w-1/2 rotate-180 -scale-y-100 object-cover"
        priority
      />
    </div>
  );
}
