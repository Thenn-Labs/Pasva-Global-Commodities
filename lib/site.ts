// Business details and shared content for the public site. Edit here, not in individual pages.
const phoneDigits = "919664912404";

export const site = {
  name: "Pasva Global Commodities",
  tagline: "Excellence in every step",
  phoneDisplay: "+91 96649 12404",
  phoneHref: `tel:+${phoneDigits}`,
  whatsappHref: `https://wa.me/${phoneDigits}`,
  city: "Rajkot, Gujarat",
  addressLines: [
    "Ground Floor, Plot No. 50, Jay Gurudev",
    "New Radha Nagar Society, Street No. 2",
    "Sunlight English Medium School, Lal Bahadur Society",
    "Rajkot, Gujarat 360002",
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/export", label: "Export" },
  { href: "/about", label: "About us" },
  { href: "/certifications", label: "Licences" },
  { href: "/contact", label: "Contact us" },
];

const addressQuery = encodeURIComponent(site.addressLines.join(", "));
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;
export const mapsEmbedSrc = `https://www.google.com/maps?q=${addressQuery}&output=embed`;

// Marketing copy for the four product lines. Slugs match the `categories` table;
// names, descriptions and products shown on the site come from the database when present.
export const productLineCopy: Record<string, string> = {
  pulses: "Split and whole pulses, cleaned and graded.",
  spices: "Whole and ground spices for colour and aroma.",
  makhana: "Fox nuts in premium and roasted grades.",
  grains: "Basmati rice and millets for bulk supply.",
};

// Fallback names for the moving strip when the database has no products yet.
export const fallbackItems = [
  "Toor dal",
  "Moong dal",
  "Kabuli chana",
  "Masoor dal",
  "Turmeric",
  "Cumin seeds",
  "Red chilli",
  "Makhana",
  "Basmati rice",
  "Pearl millet",
];

export function whatsappLink(text: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

export function formatPrice(price: number | null, unit: string | null) {
  if (price === null) return "Price on request";
  const amount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(price);
  return unit ? `${amount} per ${unit}` : amount;
}

// Footer lists. Edit here to change what the footer shows.
export const footerProductRange = [
  "Fox Nuts & Peanuts Exporter",
  "Pulses Exporter",
  "Rice Exporter",
];

export const footerRiceVarieties = [
  "1121 Basmati Rice",
  "1509 Basmati Rice",
  "1401 Basmati Rice",
  "1718 Basmati Rice",
  "Pusa Basmati Rice",
  "Sugandha Rice",
  "Sharbati Rice",
  "PR11 Rice",
  "PR106 Rice",
  "IR64 Rice",
];
