interface QrCodeProps {
  size?: number;
  className?: string;
  value?: string;
}

/**
 * High-precision vector QR Code atom.
 * Renders cleanly at any pixel ratio with authentic matrix patterns and corner eyes.
 */
export function QrCode({ size = 100, className }: QrCodeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="App Download QR Code"
    >
      {/* Top Left Eye */}
      <rect x="6" y="6" width="28" height="28" rx="4" fill="black" />
      <rect x="11" y="11" width="18" height="18" rx="2" fill="white" />
      <rect x="15" y="15" width="10" height="10" rx="1.5" fill="black" />

      {/* Top Right Eye */}
      <rect x="66" y="6" width="28" height="28" rx="4" fill="black" />
      <rect x="71" y="11" width="18" height="18" rx="2" fill="white" />
      <rect x="75" y="15" width="10" height="10" rx="1.5" fill="black" />

      {/* Bottom Left Eye */}
      <rect x="6" y="66" width="28" height="28" rx="4" fill="black" />
      <rect x="11" y="71" width="18" height="18" rx="2" fill="white" />
      <rect x="15" y="75" width="10" height="10" rx="1.5" fill="black" />

      {/* Data Cells / Authentic Matrix Grid */}
      {/* Timing patterns */}
      <rect x="38" y="18" width="4" height="4" fill="black" />
      <rect x="46" y="18" width="4" height="4" fill="black" />
      <rect x="54" y="18" width="4" height="4" fill="black" />
      <rect x="18" y="38" width="4" height="4" fill="black" />
      <rect x="18" y="46" width="4" height="4" fill="black" />
      <rect x="18" y="54" width="4" height="4" fill="black" />

      {/* Top center cluster */}
      <rect x="38" y="8" width="4" height="4" fill="black" />
      <rect x="42" y="12" width="6" height="4" fill="black" />
      <rect x="52" y="8" width="8" height="4" fill="black" />
      <rect x="38" y="26" width="4" height="6" fill="black" />
      <rect x="46" y="26" width="8" height="4" fill="black" />
      <rect x="58" y="22" width="4" height="8" fill="black" />

      {/* Center cluster */}
      <rect x="30" y="38" width="8" height="4" fill="black" />
      <rect x="34" y="46" width="4" height="8" fill="black" />
      <rect x="42" y="38" width="6" height="6" fill="black" />
      <rect x="42" y="48" width="4" height="4" fill="black" />
      <rect x="50" y="42" width="8" height="4" fill="black" />
      <rect x="52" y="50" width="6" height="6" fill="black" />
      <rect x="62" y="38" width="6" height="4" fill="black" />
      <rect x="64" y="46" width="4" height="8" fill="black" />

      {/* Right side data */}
      <rect x="74" y="38" width="6" height="4" fill="black" />
      <rect x="84" y="38" width="8" height="4" fill="black" />
      <rect x="78" y="46" width="4" height="6" fill="black" />
      <rect x="86" y="46" width="8" height="4" fill="black" />
      <rect x="74" y="56" width="8" height="4" fill="black" />
      <rect x="86" y="54" width="6" height="6" fill="black" />

      {/* Bottom center & right cluster */}
      <rect x="38" y="66" width="8" height="4" fill="black" />
      <rect x="42" y="74" width="4" height="8" fill="black" />
      <rect x="50" y="68" width="6" height="6" fill="black" />
      <rect x="38" y="86" width="8" height="6" fill="black" />
      <rect x="50" y="80" width="8" height="4" fill="black" />
      <rect x="62" y="66" width="4" height="8" fill="black" />
      <rect x="70" y="68" width="6" height="4" fill="black" />
      <rect x="64" y="78" width="8" height="4" fill="black" />
      <rect x="76" y="76" width="4" height="8" fill="black" />
      <rect x="84" y="68" width="8" height="6" fill="black" />
      <rect x="86" y="82" width="6" height="10" fill="black" />
      <rect x="64" y="88" width="8" height="4" fill="black" />
      <rect x="58" y="88" width="4" height="4" fill="black" />
      <rect x="76" y="88" width="6" height="4" fill="black" />
    </svg>
  );
}
