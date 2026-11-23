# Footer artwork

The portrait and purple brush use the supplied `../footer_dark_woman.jpg` and `../sig.jpg` assets. Their white backgrounds were removed and the portrait cropped to create `download-portrait.webp` and `download-brush.webp`. The footer positions these transparent images separately so the brush sits behind the woman at every screen size.

The banner texture and QR image were recovered from the supplied footer screenshot because the Figma connection could not export the original assets. For sharper artwork, export these remaining layers from Figma:

- **Purple banner texture:** the background alone, without the text, portrait, or download controls. This replaces `banner-texture.webp` after conversion to WebP.
- **QR code:** the original PNG or SVG. This replaces `download-qr.png`.

The screenshot QR is scannable and points to `https://www.helpappafrica.com/download`.

The Google Play logo is an SVG asset. Apple, Facebook, LinkedIn, and WhatsApp use the project's Hugeicons library.
