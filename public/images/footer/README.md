# Footer artwork

The portrait and purple brush use the supplied `../footer_dark_woman.jpg` and `../sig.jpg` assets. Their white backgrounds were removed and the portrait cropped to create `download-portrait.webp` and `download-brush.webp`. The footer positions these transparent images separately so the brush sits behind the woman at every screen size.

The banner texture was recovered from the supplied footer screenshot because the Figma connection could not export the original asset. For sharper artwork, export the background alone from Figma, without the text, portrait, or download controls, and convert it to WebP to replace `banner-texture.webp`.

The QR code is generated at runtime by the `QrCode` component (`qrcode.react`), so no QR image asset is checked in. It points to `https://www.helpappafrica.com/download`.

The Google Play logo is an SVG asset. Apple, Facebook, LinkedIn, and WhatsApp use the project's Hugeicons library.
