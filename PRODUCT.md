# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Inferred (not confirmed by the client): bulk buyers of agricultural produce, such as wholesalers, distributors and traders, who need a reliable supplier for pulses, spices, makhana and grains and want price and availability quickly.
- The immediate audience is the Pasva owner, who sees this site as a demo and decides whether to hire the team that built it.

## Product Purpose

The public website for Pasva Global Commodities, a commodity trading business in Rajkot, Gujarat. It presents the product lines and products, and turns visitors into inquiries by form, phone call or WhatsApp. An admin panel lets the business manage product lines, products and product images, review inquiries, update their status and export them to Excel.

Success: a buyer understands what Pasva trades within seconds and sends an inquiry; the owner trusts the site enough to approve it.

## Positioning

Undecided. The client has not stated what sets Pasva apart (direct sourcing, own processing, export licences or similar). Do not invent a differentiator.

## Operating Context

- Buyers ask for quotes by product, quantity, packing and delivery location. Prices are not published; products show "Price on request" unless the admin enters a price.
- Indian B2B trade runs heavily on phone calls and WhatsApp, so both are first-class contact routes beside the inquiry form.

## Capabilities and Constraints

- Stack: Next.js 15 (App Router), Tailwind CSS 4, Supabase (Postgres, Auth, Storage). Admin sign-in uses Supabase Auth; data access is protected by row-level security.
- Product lines (categories): Pulses, Spices, Makhana (fox nuts), Grains. "Grains" is inferred from the client's "Trains".
- Pages required by the client: Home, Products (with product detail pages), About us, Contact us.
- No real product photography yet. Product images are placeholders until the admin uploads real ones.

## Brand Commitments

- Name: Pasva Global Commodities. Tagline: "Excellence in every step".
- Logo: forest-green serif wordmark with a saffron leaf on the "S" and thin gold rules. Files: `public/images/pasva-logo.jpeg` (original), `pasva-logo-header.png`, `pasva-logo-full.png`, `pasva-logo-light.png` (for dark grounds).
- Direction chosen by the client (December 2026): the category standard for an agro-trading site, executed at full craft, over the rolled "Bandhani Field" and "Stencilled Sack" directions. Quality bar (inferred, client did not name references): ofi.com and Tata Sampann.
- Client direction, binding: use the logo's saffron (the leaf on the "S") as a key colour; the site must not look cheap or AI-generated; minimal but eye-catching; no emojis anywhere; animation present but moderate and well made, never cheap; a menu bar that is subtly distinctive; a grid that suits the content; no bowl illustrations on the landing page.

## Evidence on Hand

- Contact: phone +91 96649 12404 (also WhatsApp). Address: Ground Floor, Plot No. 50, Jay Gurudev, New Radha Nagar Society, Street No. 2, Sunlight English Medium School, Lal Bahadur Society, Rajkot, Gujarat 360002.
- Absent, must not be fabricated: certifications or licence numbers, years in business, founders, customers, testimonials, export destinations, volumes, prices, quality figures. An additional block of client details was sent but did not arrive; ask for it before adding company facts.

## Product Principles

1. Make the next step obvious: quote form, call or WhatsApp is always within reach.
2. Show the produce, not promises: products and product lines carry the page; no unverifiable claims.
3. Respect the brand: the logo's forest green and saffron lead, used with confidence.
4. Easy for the business to run: anything shown on the site is editable from the admin panel.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast, visible keyboard focus, 44px minimum touch targets, reduced-motion support. Many buyers will browse on phones, so mobile layouts are first-class.
