import { QRCodeSVG } from "qrcode.react";

export interface QrCodeProps {
  size?: number;
  className?: string;
  /** Destination URL encoded in the QR code. */
  value?: string;
}

const DEFAULT_QR_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.helpappafrica.com";

/**
 * Scannable vector QR Code atom powered by qrcode.react.
 * Renders cleanly at any pixel ratio for mobile camera scanning.
 */
export function QrCode({
  size = 100,
  className,
  value = DEFAULT_QR_URL,
}: QrCodeProps) {
  return (
    <QRCodeSVG
      value={value}
      size={size}
      level="M"
      className={className}
      role="img"
      aria-label={`QR code for ${value}`}
    />
  );
}
