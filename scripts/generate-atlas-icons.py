#!/usr/bin/env python3
"""
Generate all PNG icons for Atlas branding.

Inputs (already created):
  /home/z/my-project/public/logo.svg         (32x32 mark)
  /home/z/my-project/public/logo-mark.svg    (64x64 mark)
  /home/z/my-project/public/logo-horizontal.svg         (light bg)
  /home/z/my-project/public/logo-horizontal-dark.svg    (dark bg)
  /home/z/my-project/src/app/icon.svg        (32x32 favicon)

Outputs:
  /home/z/my-project/src/app/apple-icon.png              (180x180)
  /home/z/my-project/public/icons/favicon-16.png         (16x16)
  /home/z/my-project/public/icons/favicon-32.png         (32x32)
  /home/z/my-project/public/icons/icon-192.png           (192x192)
  /home/z/my-project/public/icons/icon-512.png           (512x512)
  /home/z/my-project/public/icons/icon-maskable-512.png  (512x512, safe zone)
  /home/z/my-project/public/og-image.png                 (1200x630)
"""

import os
import cairosvg
from PIL import Image, ImageDraw, ImageFont

PROJECT = "/home/z/my-project"

# ---------------------------------------------------------------------------
# Brand colors
# ---------------------------------------------------------------------------
VERMILLION_TOP = "#FF6B47"
VERMILLION_BOTTOM = "#E8421F"
INK = "#0A0A0A"
PAPER = "#FAFAF7"

# ---------------------------------------------------------------------------
# Master mark SVG (parametric on size) — used to render every square icon
# ---------------------------------------------------------------------------
def mark_svg(size: int, maskable: bool = False) -> str:
    """Return the Atlas mark as an SVG string at the requested pixel size.

    If maskable=True, the mark is scaled down to fit within the safe zone
    (80% of canvas) so the maskable icon reads well on any PWA mask shape.
    """
    # base drawing happens in a 32x32 coordinate system, then scaled
    if maskable:
        # Scale mark into central 70% of canvas for maskable safe zone
        inner = size * 0.70
        offset = (size - inner) / 2
        # We want the inner mark drawn into inner x inner box, offset by offset
        scale = inner / 32
        return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">
  <defs>
    <linearGradient id="v" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{VERMILLION_TOP}"/>
      <stop offset="100%" stop-color="{VERMILLION_BOTTOM}"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="{size}" height="{size}" fill="{VERMILLION_BOTTOM}"/>
  <g transform="translate({offset},{offset}) scale({scale})">
    <rect x="0" y="0" width="32" height="32" rx="7.5" fill="url(#v)"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 9.5 24 L 16 8"/>
      <path d="M 16 8 L 22.5 24"/>
      <path d="M 12 18.5 L 20 18.5"/>
    </g>
    <circle cx="16" cy="4.6" r="2.1" fill="{INK}"/>
  </g>
</svg>"""
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">
  <defs>
    <linearGradient id="v" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{VERMILLION_TOP}"/>
      <stop offset="100%" stop-color="{VERMILLION_BOTTOM}"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="{size}" height="{size}" rx="{size * 0.234}" fill="url(#v)"/>
  <g fill="none" stroke="#FFFFFF" stroke-width="{size * 0.075}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M {size*0.297} {size*0.75} L {size*0.5} {size*0.25}"/>
    <path d="M {size*0.5} {size*0.25} L {size*0.703} {size*0.75}"/>
    <path d="M {size*0.375} {size*0.578} L {size*0.625} {size*0.578}"/>
  </g>
  <circle cx="{size*0.5}" cy="{size*0.144}" r="{size*0.066}" fill="{INK}"/>
</svg>"""


def render_png(svg_str: str, out_path: str, size: int) -> None:
    cairosvg.svg2png(
        bytestring=svg_str.encode("utf-8"),
        write_to=out_path,
        output_width=size,
        output_height=size,
    )
    print(f"  wrote {out_path}")


# ---------------------------------------------------------------------------
# Square icons
# ---------------------------------------------------------------------------
def generate_square_icons():
    print("Generating square icons...")
    # Apple touch icon (180x180) — no transparency, solid bg
    render_png(
        mark_svg(180),
        os.path.join(PROJECT, "src/app/apple-icon.png"),
        180,
    )
    # Favicons
    render_png(
        mark_svg(16),
        os.path.join(PROJECT, "public/icons/favicon-16.png"),
        16,
    )
    render_png(
        mark_svg(32),
        os.path.join(PROJECT, "public/icons/favicon-32.png"),
        32,
    )
    # PWA icons
    render_png(
        mark_svg(192),
        os.path.join(PROJECT, "public/icons/icon-192.png"),
        192,
    )
    render_png(
        mark_svg(512),
        os.path.join(PROJECT, "public/icons/icon-512.png"),
        512,
    )
    # Maskable (safe-zone padded)
    render_png(
        mark_svg(512, maskable=True),
        os.path.join(PROJECT, "public/icons/icon-maskable-512.png"),
        512,
    )


# ---------------------------------------------------------------------------
# OG image (1200x630) — composed with PIL for full layout control
# ---------------------------------------------------------------------------
def generate_og_image():
    print("Generating OG image (1200x630)...")
    W, H = 1200, 630

    # Background: deep ink with subtle vermillion gradient strip
    img = Image.new("RGBA", (W, H), (0x0A, 0x0A, 0x0A, 255))
    draw = ImageDraw.Draw(img)

    # Subtle vermillion radial glow in upper-right (composite via RGBA layer)
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    cx, cy = W - 100, 50
    for r in range(500, 0, -10):
        alpha = int(60 * (1 - r / 500) ** 1.6)
        glow_draw.ellipse(
            [cx - r, cy - r, cx + r, cy + r],
            fill=(255, 92, 57, max(0, alpha)),
        )
    img.paste(glow, (0, 0), glow)

    # Top-left: thick vermillion accent bar
    draw.rectangle([0, 0, 8, H], fill=VERMILLION_BOTTOM)

    # Render the Atlas mark (large) onto the left side
    mark_size = 220
    mark_png_path = os.path.join(PROJECT, "public/icons/icon-512.png")
    mark_img = Image.open(mark_png_path).convert("RGBA").resize(
        (mark_size, mark_size), Image.LANCZOS
    )
    # Round the corners a touch (already rounded in the SVG, so just paste)
    img.paste(mark_img, (90, 120), mark_img)

    # Wordmark + tagline text
    # Use a serif if available; fall back to default
    serif_candidates = [
        "/usr/share/fonts/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
        "/usr/share/fonts/truetype/english/Tinos-Regular.ttf",
    ]
    serif_path = None
    for p in serif_candidates:
        if not os.path.exists(p):
            continue
        try:
            ImageFont.truetype(p, 16)
            serif_path = p
            break
        except Exception:
            continue

    sans_candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]
    sans_path = None
    for p in sans_candidates:
        if not os.path.exists(p):
            continue
        try:
            ImageFont.truetype(p, 16)
            sans_path = p
            break
        except Exception:
            continue

    # "Atlas" wordmark — large serif
    if serif_path:
        font_atlas = ImageFont.truetype(serif_path, 110)
        font_tagline = ImageFont.truetype(serif_path, 28)
    else:
        font_atlas = ImageFont.load_default()
        font_tagline = ImageFont.load_default()
    if sans_path:
        font_label = ImageFont.truetype(sans_path, 16)
        font_url = ImageFont.truetype(sans_path, 22)
    else:
        font_label = ImageFont.load_default()
        font_url = ImageFont.load_default()

    # "ATLAS" wordmark next to the mark
    draw.text((340, 130), "Atlas", fill="#FFFFFF", font=font_atlas)

    # Vermillion divider line
    draw.rectangle([340, 280, 460, 282], fill=VERMILLION_TOP)

    # Tagline (serif italic-style, but we'll use regular serif)
    draw.text(
        (340, 305),
        "A portfolio that sounds like you,",
        fill="#E8E8E8",
        font=font_tagline,
    )
    draw.text(
        (340, 345),
        "not your last intern.",
        fill="#E8E8E8",
        font=font_tagline,
    )

    # Small label at top
    draw.text((90, 70), "ATLAS — PORTFOLIO BUILDER", fill=VERMILLION_TOP, font=font_label)

    # Bottom URL strip
    draw.rectangle([0, H - 60, W, H - 58], fill="#1A1A1A")
    draw.text((90, H - 45), "atlas.so", fill="#FFFFFF", font=font_url)
    draw.text((W - 280, H - 42), "Built by Atlas Labs", fill="#888888", font=font_label)

    out_path = os.path.join(PROJECT, "public/og-image.png")
    # Flatten RGBA → RGB on white-free ink background for OG compatibility
    background = Image.new("RGB", img.size, (0x0A, 0x0A, 0x0A))
    background.paste(img, mask=img.split()[3] if img.mode == "RGBA" else None)
    background.save(out_path, "PNG", optimize=True)
    print(f"  wrote {out_path}")


# ---------------------------------------------------------------------------
# Favicon.ico (multi-size) — composed with PIL from the PNGs we just made
# ---------------------------------------------------------------------------
def generate_favicon_ico():
    print("Generating favicon.ico...")
    sizes = [16, 32, 48]
    images = []
    for s in sizes:
        # Re-render at the requested size for crispness
        svg = mark_svg(s)
        png_bytes = cairosvg.svg2png(bytestring=svg.encode("utf-8"), output_width=s, output_height=s)
        from io import BytesIO
        images.append(Image.open(BytesIO(png_bytes)).convert("RGBA"))
    out_path = os.path.join(PROJECT, "public/favicon.ico")
    images[0].save(out_path, format="ICO", sizes=[(s, s) for s in sizes])
    print(f"  wrote {out_path}")


if __name__ == "__main__":
    generate_square_icons()
    generate_favicon_ico()
    generate_og_image()
    print("\nAll Atlas brand assets generated.")
