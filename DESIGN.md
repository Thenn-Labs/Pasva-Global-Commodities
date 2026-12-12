---
name: Pasva Global Commodities
description: Bulk pulses, spices, makhana and grains from Rajkot, quoted per inquiry. Excellence in every step.
colors:
  forest: "#243020"
  forest-deep: "#1a2317"
  on-forest: "#c9d1bf"
  moss: "#5e6b52"
  saffron: "#ec8c3c"
  saffron-hover: "#f29d55"
  saffron-deep: "#a35517"
  saffron-wash: "#fcebda"
  mist: "#f4f5f0"
  line: "#e3e6dc"
  paper: "#ffffff"
  error-ink: "#8f2a1f"
  error-stroke: "#c0392b"
  error-wash: "#fbeceb"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 6.4vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline-small:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title-large:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body-large:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  nav:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  field: "12px"
  card: "16px"
  band: "28px"
  pill: "9999px"
spacing:
  chip-gap: "8px"
  tile-gap: "16px"
  grid-gap: "20px"
  gutter: "24px"
  card-pad: "28px"
  card-pad-wide: "32px"
  section: "96px"
  section-wide: "128px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.forest}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.saffron-hover}"
    textColor: "{colors.forest}"
  button-forest:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-forest-hover:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.paper}"
  button-outline:
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
  card-product:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    rounded: "{rounded.card}"
    padding: "20px"
  card-quote:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    rounded: "{rounded.card}"
    padding: "32px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    height: "64px"
  nav-link-active:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  chip-filter:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  chip-filter-active:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.forest}"
  quote-band:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.forest}"
    rounded: "{rounded.band}"
    padding: "80px 24px"
---

# Design System: Pasva Global Commodities

## Overview

**Creative North Star: "The Forest Ledger"**

Pasva's world is the category standard for an Indian agro-trading house, executed at full craft. Two colours from the logo do all the talking: the wordmark's forest green holds the ground at the top and bottom of every page (hero, inner-page header, footer), and the saffron of the leaf on the "S" marks every place a buyer can act. Between them, white paper and a faint green-tinted mist carry the content. The product range itself, as live data from the admin, is the only proof the site offers; nothing is dressed up to look like evidence it does not have.

Density is generous but not airy: a 72rem container on a 12-column grid, sections of 96 to 128px, big Bricolage Grotesque headlines set tight, and Hanken Grotesk for everything a buyer reads. Shapes are soft and consistent (16px cards, full pills for every control). Depth is mostly flat, with borders doing the separating and soft forest-tinted shadows reserved for things that float. Motion is one authored load sequence plus small, well-eased responses; it never loops for attention except the product-name strip, which can be paused.

The single ornament is the leaf from the logo's "S", drawn as a filled mark. There are no stock farm photos, no stat rows, no badges, no emojis.

**Key Characteristics:**
- Forest grounds the frame, saffron marks the action; paper and mist carry content.
- Bricolage Grotesque display set tight and large; Hanken Grotesk text at 16px with relaxed leading.
- Pill controls, 16px cards, 12px fields, one 28px closing band.
- Flat surfaces with hairline borders; soft forest-tinted shadow only on floating or lifted elements.
- One line-icon family (24px grid, 1.75 stroke, round joins) plus the leaf mark.
- One easing curve, cubic-bezier(0.16, 1, 0.3, 1), and a 0.97 press scale on everything that acts like a button.

## Colors

A two-colour brand palette lifted straight from the logo, set on paper with a green-tinted neutral family.

### Primary
- **Wordmark Forest** (forest): the ground for the hero, every inner-page header, the footer, the lead product-line tile and the step numbers. Also the default ink for text on light surfaces. Deepens to **Night Forest** (forest-deep) on hover for forest buttons.
- **Leaf Saffron** (saffron): every primary action (quote submit, "Request a quote" on product pages and in the hero on mobile), the active menu highlight, the moving product strip, the active filter, the open FAQ marker, the process-line fill and the closing quote band. Lightens to **Warm Saffron** (saffron-hover) on hover. Text on saffron is always forest, never white.

### Secondary
- **Burnt Saffron** (saffron-deep): saffron's legible relative on white. Focus outlines on light grounds, caret, form accent-color, text links ("Ask about a product", "See all ..."), the product-line label on product cards and the pin icon.
- **Saffron Wash** (saffron-wash): a pale tint for one product-line tile and the hover state of contact-method cards.

### Neutral
- **Paper** (paper): page background, cards, the quote card and form fields.
- **Mist** (mist): alternating section ground (FAQ, "What we trade"), the fourth product-line tile, contact-method cards, inactive filter chips, icon chips on cards.
- **Hairline** (line): every border and divider: card outlines, field strokes, section rules, FAQ and list dividers, the unfilled process line.
- **Moss** (moss): secondary text on light grounds: intros, step bodies, card descriptions, helper text, placeholders (at 70%).
- **Lichen** (on-forest): secondary text on forest grounds: hero sentence, page-header intros, footer copy and links.

### Error
- **Error Ink** (error-ink) for field and form messages, **Error Stroke** (error-stroke) for the invalid field border, **Error Wash** (error-wash) behind the form-level alert. These live as literals in the form today, not as theme tokens.

### Named Rules
**The Saffron Means Act Rule.** Saffron fills mark where a buyer can do something (request, filter, open, send). Saffron is not used for decorative panels except the product strip, the closing band and one product-line tile, all of which are themselves links or carry actions.

**The Forest Ink Rule.** On saffron, saffron-wash, mist or paper, text is forest. White text appears only on forest.

**The Deep for Small Rule.** Bright saffron never sets small text on white; use Burnt Saffron. Burnt Saffron (#a35517) measures about 5.4:1 on white and 4.9:1 on mist, so it passes AA for small text on light grounds. Keep it for labels, links and non-text marks (focus rings, icons); it never sits on saffron or forest.

## Typography

**Display Font:** Bricolage Grotesque (falls back to Hanken Grotesk, then ui-sans-serif)
**Body Font:** Hanken Grotesk (falls back to ui-sans-serif, system-ui)

**Character:** Bricolage brings a slightly quirky, ink-trapped grotesque with real presence at large sizes, set tight and semibold. Hanken is a calm, even grotesque that keeps forms, prices and contact details plain and readable.

### Hierarchy
- **Display** (600, clamp(2.75rem, 6.4vw, 4.75rem), 0.98, -0.035em): the hero headline and inner-page titles (titles use 1.02 line-height and -0.03em). Large product-line names on the lead tile reach 5rem at the same tracking.
- **Headline** (600, clamp(2.25rem, 4.4vw, 3.5rem), 1.04, -0.03em): section headings on Home and About; the closing band uses a slightly larger clamp up to 3.75rem.
- **Headline Small** (600, clamp(2rem, 3.6vw, 2.75rem), 1.06, -0.025em): secondary section headings on About.
- **Title Large** (600, 1.5rem, -0.015em): quote-card and empty-state headings; 1.875rem on the Contact form card and related-products heading.
- **Title** (600, 1.25rem, -0.01em): product names, step titles, FAQ questions, contact values, expectation headings. Also the product strip at 1.25 to 1.5rem.
- **Body Large** (400, 1.125rem, 1.625): intros and lead sentences, capped at 44 to 58ch.
- **Body** (400, 16px, 1.625): all running text, capped at 30 to 60ch depending on column. Form fields are 16px so mobile browsers do not zoom.
- **Nav** (500, 15px): menu links, filter chips, header phone.
- **Label** (600, 14px): form labels, counts, product-line label on cards, footer column headings. Sentence case, no tracking.

### Named Rules
**The Tight Display Rule.** Bricolage at headline size and above is always semibold with negative tracking (-0.025em to -0.035em) and line-height at or below 1.06, balanced with `text-wrap: balance`.

**The Tabular Figures Rule.** Phone numbers, counts, prices and step numbers use tabular figures.

**The Sentence Case Rule.** Labels and headings are sentence case. No uppercase tracked labels anywhere.

## Layout

A centred 72rem container with 24px side gutters on a 12-column grid. The hero splits 7 / 5 (headline and contact links left, quote card right); section intros split 7 / 5 or 5 / 7 (heading against supporting text). Product lines sit in a bento: the lead line spans 7 columns and two rows, the next two stack in 5, the fourth and a "not listed" tile split 6 / 6. Products use a 3 / 9 split with a sticky filter list on desktop that becomes a horizontally scrolling pill row on mobile; the product grid runs 1, 2, then 3 columns.

Vertical rhythm is 96px per section, 128px from the large breakpoint (Home), 112px on About. Grids use 16px gaps for tiles, 20px for product cards and 32 to 40px for step and expectation rows. Inner pages start with a forest header band whose top padding (144 to 160px) clears the floating menu. The closing quote band and the menu both sit inset from the viewport edge (12px, 20px from small screens), so neither touches the edges.

Touch targets are at least 44px (most controls 44 or 48px tall). Anchored sections scroll with 6rem padding so the floating menu never covers a heading.

## Elevation & Depth

Flat by default. Surfaces separate by ground colour (forest, paper, mist, saffron) and 1px hairline borders, not by shadow. Shadows are soft, forest-tinted, offset downward and appear only on things that float above the page or respond to hover.

### Shadow Vocabulary
- **Card lift** (`0 1px 2px rgb(36 48 32 / 0.06), 0 12px 32px -12px rgb(36 48 32 / 0.18)`): product cards on hover, the Contact page form card at rest.
- **Float** (`0 2px 6px rgb(36 48 32 / 0.08), 0 18px 40px -16px rgb(36 48 32 / 0.28)`): the menu bar once the page scrolls, the mobile menu panel.
- **Focus glow** (`0 0 0 3px rgb(236 140 60 / 0.35)`): form fields on focus, paired with a forest border.

### Named Rules
**The Earned Shadow Rule.** A shadow means the element floats (menu) or is being pointed at (card hover). At rest, content cards carry a hairline border and no shadow; the quote form card is the one resting exception, because it is the page's action surface.

## Shapes

Soft and uniform. Every control is a full pill: buttons, menu bar, menu highlight, filter chips, product-name chips, icon chips (36 to 48px circles). Containers are 16px: product cards, product-line tiles, the quote card, the map frame, the details list, contact cards. Form fields step down to 12px so they nest inside 16px cards. The closing quote band alone is 28px, the largest radius, because it is the widest surface.

The leaf mark (a filled, pointed leaf with an optional pale vein) is the one recurring silhouette: unfurled beside the hero headline, oversized and faint in page headers and the closing band, small between names in the product strip. Circular icon chips rotate on hover (45 degrees for the arrow on product-line tiles and the plus on an open FAQ).

## Components

### Buttons
Confident pills that press in.
- **Shape:** full pill (9999px), 48px tall for page actions, 44px in the menu.
- **Primary (saffron):** saffron fill, forest semibold text, 24px side padding. The quote submit, product "Request a quote", hero mobile quote link. Hover lightens to Warm Saffron.
- **Forest:** forest fill, white text. Used when the ground is saffron (closing band) or when saffron is already taken nearby (menu "Request a quote", empty states). Hover deepens to Night Forest.
- **Outline:** 2px forest border, forest text, transparent; fills forest with white text on hover. WhatsApp and directions actions.
- **Press:** every button scales to 0.97 on press over 160ms with the standard ease-out; colour changes run 200ms.
- **Submit morph:** the quote submit goes saffron to "Sending request..." (spinner, cursor-progress) to a forest "Quote request sent" with a saffron check, then the form gives way to a confirmation panel.

### Chips
- **Filter chips:** 44px pills (12px radius in the desktop sidebar list), mist with forest text and a moss count; active is saffron with forest text and `aria-current`.
- **Product-name chips:** read-only pills inside product-line tiles, white at 10% on forest, white at 60% on light tiles.

### Cards / Containers
- **Product card:** paper, 1px hairline border, 16px radius, 4:3 image on top (image scales to 1.04 over 700ms on hover), 20px body with line label, title, two-line description, price ("Price on request" by default) and a mist arrow chip that turns saffron on hover. Hover adds Card lift and darkens the border.
- **Product-line tile:** 16px radius, ground cycles forest, saffron, saffron-wash, mist by position; display-size name, short description, product chips, count.
- **Quote card:** paper, 16px radius, 24 to 32px padding; on the forest hero it carries a deep one-off drop shadow.
- **Internal padding:** 20px (product cards), 24px (contact cards, mobile), 28 to 32px (tiles, quote card), 40px (Contact form card on wide screens).

### Inputs / Fields
- **Style:** paper fill, 1px hairline stroke, 12px radius, 12px by 16px padding, 16px forest text, labels above in 14px semibold forest; optional fields say "(optional)" in moss.
- **Hover:** border darkens to forest at 30%.
- **Focus:** forest border plus the saffron Focus glow.
- **Error:** Error Stroke border, Error Ink message below in 14px medium; the first invalid field takes focus. Form-level failures show in an Error Wash panel with `role="alert"`.
- **Select:** custom forest chevron, products grouped by product line.

### Navigation
- **Menu bar:** a floating white pill (64px, 90% opaque with backdrop blur) inset from the viewport top, max 72rem. Logo left, links centre, phone and a forest "Request a quote" right. On scroll past 24px it gains a hairline border and the Float shadow.
- **Signature highlight:** a saffron copy of the link list sits over the real one, clipped with `clip-path: inset(... round 999px)` to the active or hovered link, sliding over 280ms on cubic-bezier(0.77, 0, 0.175, 1). It is placed without animation on load.
- **Mobile:** links collapse to a 44px menu button; the panel scales in from its top-right corner (0.96 to 1, 200ms) as a 16px card with 48px rows, the active row saffron. Escape closes and returns focus.
- **Footer:** forest ground, light logo, Lichen links that turn white on hover, a saffron-underlined maps link.

### Product strip (signature)
A full-bleed saffron band of product names in Bricolage semibold forest, separated by small leaf marks at 45% forest, scrolling right to left over 45s. It pauses on hover, focus, when offscreen and when the tab is hidden, has a 44px pause button, exposes the list to screen readers as one sentence, and stands still under reduced motion.

### Hero sunlight (signature)
Afternoon sun falls through leaves onto the home hero (`components/LeafLight.tsx`). Warm light (`rgb(255 214 150 / 0.28)`) covers the whole hero, brightest at the top left (the side the hero photo is lit from), broken up by the shadows of three layers of branches cut from the logo leaf, reaching in from both top corners and the lower left. Phones add a mirrored canopy lower down so the tall stacked hero is covered too. Nearer branches cast sharper shadows (blur 3, 7, 14, drawn into the SVG so it is computed once, not on every frame), and each layer sways on its own uneven breeze (8s, 12s, 16s). Shadows only show inside the light. Background only, never over text contrast; static under reduced motion. It is the one ambient motion on the site: don't add a second.

### Process line
Four numbered forest circles (48px, ringed in paper) on a hairline that fills saffron from left to right over 1200ms when the steps scroll into view.

### Closing quote band
A saffron panel, 28px radius, inset from the page edges, with a faint oversized leaf in the corner, a forest headline on 7 columns and forest / outline actions on 5.

### FAQ
Hairline-divided list; questions in Title type, hover to Burnt Saffron. The plus chip is mist when closed and saffron, rotated 45 degrees, when open. Panels open by animating grid rows over 300ms ease-out; closed panels are inert.

## Do's and Don'ts

### Do:
- **Do** keep forest on the frame (hero or page header, footer) and saffron on the actions, on every page.
- **Do** put text in forest on any saffron, saffron-wash, mist or paper ground, and white only on forest.
- **Do** use the one ease-out curve, cubic-bezier(0.16, 1, 0.3, 1), for entrances and state changes, and 0.97 press scale on buttons.
- **Do** limit authored motion to the load sequence (headline lines rise from a mask at 80ms steps, leaf unfurls, quote card settles) and staggered list reveals at 45 to 90ms steps; give every animation a reduced-motion path.
- **Do** draw icons from the single line family (24px grid, 1.75 stroke, round caps and joins) and use the leaf mark as the only ornament.
- **Do** show prices as "Price on request" unless the admin entered one, and keep the quote form, phone and WhatsApp reachable from every page.
- **Do** keep touch targets at 44px or more and visible focus outlines (Burnt Saffron on light, saffron on forest, 2px, 3px offset).

### Don't:
- **Don't** use stock farm photography, stat rows, badge strips, testimonials or certificates; the site has no such proof and must not imply it.
- **Don't** use emojis or glyph characters as icons.
- **Don't** add uppercase tracked eyebrow labels above headings.
- **Don't** set white text on saffron, or bright saffron text on white.
- **Don't** add shadows to resting content cards, or hard offset shadows anywhere.
- **Don't** add bowl or produce illustrations to the home page.
- **Don't** introduce a third accent colour on public pages; forest and saffron carry the brand.
