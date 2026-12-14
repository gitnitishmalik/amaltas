# Amaltas Home website template

Built on the layout and interaction system of **coordonne.com**: header, side menu, search, homepage sections, shop grid, product page, journal, about, contact and footer. It uses Amaltas Home's own brand, images, videos and copy.

## What's in this folder

```
amaltaas website/
├── site/                    ← the website (open site/index.html)
│   ├── index.html           home
│   ├── shop.html            listing  (?cat=prints | fabrics | upholstery | homewares, or ?q=search)
│   ├── product.html         product  (?p=peacock-magnolia etc.)
│   ├── journal.html  about.html  contact.html
│   ├── css/style.css        the whole design system (tokens at the top)
│   ├── js/data.js           products, rooms, journal, community posts  ← edit content here
│   ├── js/layout.js         header, side menu, search, footer (shared by every page)
│   ├── js/main.js           behaviour (scroll header, menu, carousels, shop, product…)
│   └── assets/              images, product flat/room shots, videos, brand marks
├── reference/
│   ├── DESIGN-SPEC.md       every measurement, colour, font size and behaviour captured from coordonne.com
│   └── screenshots/         22 captures of the reference site (home, menu, shop, product, journal…)
├── preview/                 23 screenshots of the finished Amaltas template (desktop + mobile)
└── tools/
    ├── build_assets.py      regenerates site/assets from the brand images in ../advanced_ig_reel/assets
    ├── shoot.js             renders every page with Playwright for a visual check
    └── mobile_audit.js      phone/tablet check: sideways scroll, small text, small tap targets
```

## Open it
Double-click `site/index.html`, which works straight from disk. For hosting, upload the `site/` folder to any static host (Netlify, Vercel, cPanel, S3) or port it into Shopify or WordPress.

## What matches the reference
- Fixed header: transparent over the hero, beige `#f4f1ec` once scrolled; centred logo in the header colour; category links with the grow-from-right underline; search · "Shop your room" · EN ▾ · account · wishlist · bag.
- Side menu: white left half with a 70% dark right half; muted main list; large centred submenu on hover; featured image on hover; "Filters" drawer with groups and options; the hamburger animates to an ×. On mobile, a full-screen menu with sub-panels and back links.
- Split search overlay with live suggestions.
- Home: full-screen hero video with captions synced to each shot; full-screen category sections that zoom in on scroll; rounded community carousel; two-column sections; centred-image section; video call-to-action; rooms and collections carousels; Swatch Box mosaic banner; serif journal teaser; newsletter; four-cell footer with vertical rules.
- Shop: breadcrumb, title, outline button, intro, Filters ▾, Flat Shot / Room Shot toggle, sort, four-column grid, hover swap to the room shot, wishlist hearts.
- Product: sticky split gallery with a slide-in on load, a counter and arrows, ref and title, sticky price and swatch bar, wishlist, two buttons, details, accordion, "More designs" carousel, room image. The **header takes the product's colour** when scrolled, as on the reference.
- Reveal-on-scroll motion, cookie bar, and responsive layouts at the same 768 / 1090 / 1340px breakpoints.

## What was deliberately not copied
Coordonné's **logo, photography, videos, product names and text** are their property, so none of it is in `site/`. Their fonts (Supreme LL and Heldane Text) are paid licences and aren't used.

## Fonts (matched to the Amaltas design mock-up, all free Google Fonts)
| Variable in `css/style.css` | Font | Used for |
|---|---|---|
| `--display` | Playfair Display 700 / 700 italic | full-screen section titles and banners ("Shop Your / *Room Design*") |
| `--heading` | Cormorant Garamond 500 / italic | page titles, section headings, product name, prices (old-style numerals) |
| `--accent` | Marcellus | statement lines, hero captions, footer tagline |
| `--sans` | Jost | navigation, buttons, small uppercase labels |
| `--read` | Lato (regular, bold, italic) | reading text: journal, product description, about, contact |

Wrap words in `<em>` inside a heading to get the italic accent the mock-up uses; on the green sections it turns gold.

## Placeholders to replace before launch
- `js/data.js`: **ref codes, prices (AED), lead times**. The names and collections come from Amaltas' Instagram, but every number is a placeholder.
- `product.html`: the spec list (width 140 cm, repeat 64 cm, 100% linen) and the care/shipping text.
- `contact.html`: address, phone, emails (marked `[ ]`).
- Forms (newsletter and contact) are not connected; each has a `data-todo` attribute. Connect them to Shopify, Klaviyo, Formspree or similar.
- Cart, account, wishlist page and legal pages link to `#`.
- Footer Facebook and Pinterest links are `#`. Instagram points to @amaltashome.
- The hero mute button is hidden because the current clips have no sound. Set `data-has-audio="true"` on the hero when you use a video with audio.
- Product "flat shots" are cropped from the Instagram print-book images. Swap them for proper flat scans of each print in `site/assets/img/products/` (same file names, 4:5).
