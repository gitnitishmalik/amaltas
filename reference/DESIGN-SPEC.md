# Design spec captured from coordonne.com

Captured on 14 Dec 2026 in Chrome at 1440 × 765. Values come from the live site's computed styles and its theme stylesheet (`wp-content/themes/coordonne/css/styles.css`). The site is WordPress + WooCommerce with Bootstrap 5, Swiper, ScrollReveal and Vibrant.js.

This document records the **design system**: layout, spacing, type scale, behaviour. The Amaltas template in `../site` rebuilds that system from scratch. It does not reuse Coordonné's code, fonts, logo, photography or copy.

---

## 1. Foundations

| Token | Value | Notes |
|---|---|---|
| Root font size | `html { font-size: 10px }` | so `1rem = 10px` everywhere |
| Body | `400 1.8rem/1.2 "Supreme LL"` | colour `#212529`, background `#fff` |
| Text black | `#000` / `#212529` | header and footer use pure black |
| Beige | `#f4f1ec` | scrolled header (`--bgColor`) and footer background |
| Grey | `#9c9c9b` | breadcrumb, availability |
| Light line | `#d9d9d9` | breadcrumb link underline |
| Muted | `rgba(0,0,0,.4)` | inactive side-menu items |
| Image placeholder | `#f2f2f2` | sections show this grey before images fade in |
| Overlay on images | `rgba(0,0,0,.05)` | always on full-screen sections |
| Hover overlay | `rgba(0,0,0,.4)` | mosaic tiles |
| Menu scrim | `rgba(0,0,0,.7)` | right half while the menu is open |

### Typefaces
| Use | Reference font | Amaltas template uses |
|---|---|---|
| Everything (UI, headings) | **Supreme LL** (Lineto, licensed) | UI: **Jost**; headings: **Cormorant Garamond** and **Playfair Display** (from the Amaltas mock-up) |
| Journal titles and long-form text | **Heldane Text** (Klim, licensed) | **Lato** for reading text, **Marcellus** for statements (from the Amaltas mock-up) |

Weights: 400 for almost everything, 500 for small uppercase labels, 700 for footer column headings.

### Type scale (desktop / mobile)
| Element | Size | Notes |
|---|---|---|
| Full-screen section title `.section-intro .h1` | 8rem | white, centred |
| h1 / page titles | 5.2rem / 3.2rem | |
| h2 / section titles | 4rem / 2.4rem | |
| Side-menu big submenu | `calc(1.7rem + 1vh + 1vw)` | ≈ 39px at 1440 × 765 |
| Journal item title | 4rem serif | |
| Body | 1.8rem | |
| Header category links | 1.4rem | |
| Side-menu main list | 1.6rem | |
| Breadcrumb | 1rem, weight 500, letter-spacing .045em | |
| Buttons | 1rem uppercase, weight 500 | product buttons are 1.4rem with no uppercase |
| Header "WHERE TO BUY" | 1rem uppercase, weight 500, line-height 2 | |

### Breakpoints
`768px` (tablet), `1090px` (desktop header and split layouts), `1200px`, `1340px` (desktop side menu; wider link spacing).

---

## 2. Header (`#header`)
- `position: fixed; padding: 1.5rem 0; z-index: 100; transition: .3s`; about 60px tall.
- Inner bar: flex, `padding: 0 4.2rem` on desktop.
- **Transparent at the top**. On `.scrolled` the background becomes `var(--bgColor)`, which defaults to `#f4f1ec`.
- **Home and About** start with white text over the hero video and switch to black once scrolled.
- **Product pages** set `--bgColor` to a colour sampled from the product image with Vibrant.js. A terracotta print gives a terracotta header (screenshot 13).
- Left: hamburger (2.7 × 3rem, two 1px lines ±.4rem from centre, 2.4rem right margin), then category links (Wallpapers · Fabrics · Homewares · Paints) at 1.4rem with 3.2rem gaps.
- Centre: logo, absolutely centred, 12rem wide, an SVG using `fill: currentColor` so it takes the header colour.
- Right: search icon · "WHERE TO BUY" · language "EN ▾" · account · wishlist · bag with a subscript count. Icons are about 1.3 × 1.4rem, spaced 2.3rem apart.
- Link hover: an underline grows from right to left using `background-size` (`linear-gradient(currentColor) no-repeat right bottom / 0 1px`, `.4s ease-out`). The same pattern is used site-wide.
- Hamburger open state: the lines rotate ±45° and shrink to 74% width.

## 3. Side menu (`.main-nav`), screenshots 06–08
- Full-screen fixed layer that fades in (`.3s`).
- **Left 50%: white panel**, with `padding-top: 8.4rem` and side padding 4rem.
- **Right 50%: black at 70% opacity** over the page (`::after`). A `.nav-featured-image` slot can show a picture there.
- Main list (Products · Contract · Inspiration · About · Support) at 1.6rem in muted grey. The active item turns black with an underline.
- Hovering a main item shows its **submenu, centred in the white panel** at the large fluid size (Wallpapers / Homewares / Fabrics / Paints).
- Underline animation: a `::before` 1px line that grows from the right, `1000ms cubic-bezier(0,.97,.43,1)`.
- Under the submenu, a full-width **1px black rule** with a **"Filters"** bar (12.5rem tall). It expands into two columns: groups (Categories, Collections, Colors, Room, Style, Best Sellers, View all) and the chosen group's options.
- Mobile and tablet (below 1340px on the reference): a full-screen white panel. The main list is 2.4rem. Each item opens a sub-panel with a "‹ back" link, a centred 3.2rem list and a "Filters" bar at the bottom. Small uppercase links sit in two columns at the bottom.

## 4. Search overlay, screenshot 21
Uses the same split as the menu: a white left half with a single input that has only a 1px black bottom border, and a dark right half.

## 5. Home page sections (top to bottom)
1. **Hero video**, 100vh, with no title. A caption line changes with each shot of the video, white, about 3.2rem, near the bottom. A mute toggle sits bottom-right (2.8rem, `right: 5rem; bottom: 3.1rem`).
2. **Full-screen category sections** (`.section-intro.one-column`), each 100vh. The background image starts at `scale(1.2)` and `opacity 0` and becomes `scale(1)`, `opacity 1` when the section enters view (`.shown`). The title is 8rem white, centred, and fades in.
3. **"Join the community"** user-photo carousel: centred h2 and subtitle; prev/next arrows on the right; portrait 9:16 cards about 252px wide with **rounded corners**, an 8px gap, and the username bottom-left.
4. **Two-column full-height sections** (`.section-intro` with two columns): two images side by side, with an underlined caption at the bottom ("Discover our … collection" / "Explore our fabric collections").
5. **Video call-to-action**: a full-bleed video with a large logo overlay, a headline and a link ("Are you ready to fill your walls with colour? / Try our visualizer now!").
6. **"Get inspired by rooms"** carousel (`.section-inspire`): square images in 36rem slides with a 1rem gap, a "See all" caption, and a "Find out more" link (2rem, underlined).
7. **Mosaic banner** (`.section-mosaic`): min-height 60rem, padding `3.8rem 4.7rem 5.3rem`, a small kicker top-left, a large title, a hover overlay at 40% black.
8. **Two-column big-statement section** ("We are B Corp" / "Coordonné cares").
9. **Collections carousel** ("Collection: Core", …) followed by "Find out more".
10. **Journal**: two columns, max container 113.5rem, image ratio 70%, serif title 4rem centred, serif excerpt, "Read more", and "View archive".
11. **Newsletter**: title on the left; on the right an email field with only a bottom border, an inline grey "Subscribe" button and a country select.
12. **Footer**: beige. Four equal cells divided by **1px vertical black lines** (Support · Legal · About us · Follow us). Bold column headings, 3rem below the heading, links 1.6rem. Below that, a centred block ("WE TAKE RESPONSIBILITY" with a badge) between 1px rules, then a centred copyright line. Footer link hover: the underline scales in from the left.

## 6. Shop listing (`/shop/wallpapers/`), screenshots 09–11 and 22
- Breadcrumb top-left (`Shop > Wallpapers`), 1rem grey, with each link underlined in `#d9d9d9`.
- Centred h1, then an outline button "VISUALISATION TOOL", then an intro paragraph (1.8rem, centred, about 58rem wide).
- Toolbar: **Filters ▾** on the left; **Flat Shot ● / Room Shot ○** radio toggles and **Latest ▾** sort on the right.
- The filter panel opens under a 1px black rule as two columns: groups on the left in muted grey (active one in black), options on the right.
- Grid: **4 columns**, a 4:5 image (308 × 384 at 1440), product name centred below in 1.8rem, a heart icon top-right on the image.
- **Hovering a card swaps the flat shot for the room shot.**

## 7. Product page, screenshots 12–14
- **Split screen.** The left 50% is a sticky 100vh gallery (Swiper) with thin arrows and a "1 of 3 images" counter bottom-left. The right 50% holds the details.
- Load animation: the gallery slides in from the left (`translateX(-100%)` to 0, `1s .3s`), then the details fade in.
- Right column: breadcrumb; a centred block with "Ref. D00420B" (about 2.6rem), the product name (5.2rem) and an outline button "See this on my wall".
- A sticky bottom block (`.base-info`): price "2.00 €/sample", round colour-way swatches (3.6rem, active ring = white 2px border plus a 1px dark outline), "♡ ADD TO WISHLIST", and two outline buttons ("Order sample", "Calculate rolls"). Below those, uppercase 1rem category on the left and grey "7 – 10 WORKING DAYS" on the right.
- Further down: description columns, a "More colourways" carousel and a large room image centred.
- **The header background takes the product's dominant colour once scrolled.**

## 8. Other pages
- **Journal** (screenshots 15–16): "Journal" h1 centred, two-column serif list, images fade in on scroll.
- **About** (17–18): a hero video with a small "About us" label, a large statement and a scroll-down chevron; then a big centred statement (about 4.4rem) and a large image.
- **Contract** (19): the same listing template as the shop.
- **Contact** (20): centred h1, a short intro with an underlined "fill the form" link, then a two-column grid of blocks (medium sans headings, serif body text).

## 9. Motion summary
| What | How |
|---|---|
| Header background | `.3s` on scroll |
| Link underline | background-size `.4s ease-out`, grows from the right |
| Menu underline | `1000ms cubic-bezier(0,.97,.43,1)` |
| Section images | `scale(1.2) → 1` and fade, about `.5s .5s` |
| Text blocks | fade and rise on scroll (ScrollReveal) |
| Product gallery | slides in from the left `1s .3s`; details fade `.7s` |
| Tiles | 40% black overlay on hover `.3s`; journal images zoom `scale(1.1)` |
| Shop cards | flat shot cross-fades to room shot on hover |

## 10. Screenshot index (`screenshots/`)
| File | Shows |
|---|---|
| 01-home-hero-video | hero video, transparent white header, caption line |
| 02-home-video-to-section-transition | header turning beige; next section's title fading in |
| 03-home-category-section-wallpapers | full-screen category section with big title |
| 04-home-community-carousel | rounded portrait user-photo cards |
| 05-footer | 4-cell footer with vertical rules |
| 06-side-menu-open | white left half / dark right half, muted main list |
| 07-side-menu-products-submenu | big centred submenu, rule and filters area |
| 08-side-menu-submenu-hover-underline | underline animation on hover |
| 09-shop-listing-top | breadcrumb, title, outline button, intro, toolbar |
| 10-shop-listing-grid | 4-column grid, hearts, names |
| 11-shop-grid-hover-roomshot-swap | hover swaps to room shot |
| 12-product-page-top | split product layout |
| 13-product-header-takes-product-colour | header coloured from the product |
| 14-product-room-image | large centred room image |
| 15-journal-listing / 16-journal-image-fade-in | journal list, serif type |
| 17-about-hero-video / 18-about-statement | about page |
| 19-contract-listing | contract listing |
| 20-contact-page | contact layout |
| 21-search-overlay | split search overlay |
| 22-shop-filters-panel | two-column filter panel |

## 11. How the reference maps to Amaltas
| Coordonné | Amaltas template |
|---|---|
| Wallpapers · Fabrics · Homewares · Paints | Prints · Fabrics · Upholstery · Homewares |
| WHERE TO BUY | SHOP YOUR ROOM |
| Contract | Shop Your Room Design |
| Visualiser video | Brand foil video: "Are you ready to live a little too much?" |
| Simulator banner | Swatch Box banner |
| We are B Corp / Coordonné cares | From India, with love / Made by hand |
| "We take responsibility" + B Corp badge | "From India, with love" + amaltas flower |
| Order sample / Calculate rolls | Order sample / Calculate metres |
| Vibrant.js header colour | pre-computed `accent` per product in `js/data.js` |
