import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRightIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Export worldwide",
  description:
    "Export of bulk makhana, pulses and rice from Gujarat, India to the USA, UK, UAE, Canada, Australia, Europe and worldwide.",
};

function CountryFlag({
  code,
}: {
  code: "US" | "GB" | "AE" | "CA" | "AU" | "DE" | "SG" | "SA";
}) {
  switch (code) {
    case "US":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="24" fill="#fff" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#b22234" />
          ))}
          <rect width="16" height="12" fill="#3c3b6e" />
        </svg>
      );
    case "GB":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#fff" strokeWidth="4" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#c8102e" strokeWidth="2" />
          <path d="M18 0V24M0 12H36" stroke="#fff" strokeWidth="6" />
          <path d="M18 0V24M0 12H36" stroke="#c8102e" strokeWidth="3.5" />
        </svg>
      );
    case "AE":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect x="9" y="0" width="27" height="8" fill="#00732f" />
          <rect x="9" y="8" width="27" height="8" fill="#fff" />
          <rect x="9" y="16" width="27" height="8" fill="#000" />
          <rect width="9" height="24" fill="#ff0000" />
        </svg>
      );
    case "CA":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="9" height="24" fill="#d80621" />
          <rect x="9" width="18" height="24" fill="#fff" />
          <rect x="27" width="9" height="24" fill="#d80621" />
          <path
            d="M18 5l1.4 3.4 2.8-.6-1 2.7 2.4 1.3-2.6 1.5.5 1.7-3-.6v3.6h-1V14.4l-3 .6.5-1.7-2.6-1.5 2.4-1.3-1-2.7 2.8.6Z"
            fill="#d80621"
          />
        </svg>
      );
    case "AU":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="24" fill="#00008b" />
          <rect width="16" height="12" fill="#012169" />
          <path d="M8 0V12M0 6H16" stroke="#fff" strokeWidth="3" />
          <path d="M8 0V12M0 6H16" stroke="#c8102e" strokeWidth="1.6" />
          <circle cx="27" cy="7" r="1.4" fill="#fff" />
          <circle cx="23" cy="12" r="1.2" fill="#fff" />
          <circle cx="30" cy="13" r="1.2" fill="#fff" />
          <circle cx="26" cy="18" r="1.4" fill="#fff" />
          <circle cx="8" cy="18" r="2" fill="#fff" />
        </svg>
      );
    case "DE":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="8" fill="#000" />
          <rect y="8" width="36" height="8" fill="#dd0000" />
          <rect y="16" width="36" height="8" fill="#ffce00" />
        </svg>
      );
    case "SG":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="12" fill="#ef3340" />
          <rect y="12" width="36" height="12" fill="#fff" />
          <circle cx="8.5" cy="6" r="3.4" fill="#fff" />
          <circle cx="10" cy="6" r="3" fill="#ef3340" />
        </svg>
      );
    case "SA":
      return (
        <svg
          viewBox="0 0 36 24"
          className="h-8 w-12 shrink-0 rounded-md border border-line shadow-sm"
          aria-hidden="true"
        >
          <rect width="36" height="24" fill="#006c35" />
          <rect x="8" y="9" width="20" height="2.2" rx="1" fill="#fff" />
          <rect x="10" y="14.5" width="16" height="1.8" rx="0.9" fill="#fff" />
        </svg>
      );
  }
}

const exportMarkets = [
  {
    code: "US" as const,
    country: "United States",
    note: "Bulk cartons & private label",
  },
  {
    code: "GB" as const,
    country: "United Kingdom",
    note: "Wholesale & retail packs",
  },
  {
    code: "AE" as const,
    country: "United Arab Emirates",
    note: "GCC wholesale & re-export",
  },
  { code: "CA" as const, country: "Canada", note: "Makhana, pulses & rice" },
  {
    code: "AU" as const,
    country: "Australia",
    note: "Graded bulk & export bags",
  },
  {
    code: "DE" as const,
    country: "European Union",
    note: "Cleaned & lab-tested lots",
  },
  {
    code: "SG" as const,
    country: "Singapore",
    note: "Container & air shipments",
  },
  {
    code: "SA" as const,
    country: "Saudi Arabia",
    note: "Foodservice & distributor lots",
  },
];

const exportDetails = [
  {
    title: "Export packing",
    body: "10 kg to 50 kg PP/jute sacks, moisture-safe master cartons for makhana, and custom buyer-branded packs.",
  },
  {
    title: "Trade documents",
    body: "Commercial invoice, packing list, IEC, FSSAI, APEDA, Phytosanitary Certificate, and Certificate of Origin.",
  },
  {
    title: "Incoterms & dispatch",
    body: "We quote FOB Mundra / Kandla, CIF to your destination port, or air freight for urgent sample and cargo orders.",
  },
];

export default function ExportPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title="Export worldwide"
          intro={`${site.name} exports bulk makhana, pulses and rice from ${site.city} to buyers across North America, Europe, the Middle East and Asia-Pacific.`}
        />

        {/* Countries & flags */}
        <section className="pt-16 lg:pt-20">
          <div className="mx-auto mb-10 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest">
                Destinations we serve
              </h2>
              <p className="mt-2 max-w-[54ch] text-moss">
                Regular export shipments for importers, supermarkets, ethnic
                grocers, and snack brands.
              </p>
            </div>
            <Link
              href="/contact#quote"
              className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-deep underline underline-offset-4 hover:text-forest"
            >
              Request export quote
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Countries: one continuously scrolling strip of flags (pauses on hover; still for reduced motion) */}
          <div className="flag-strip relative mb-16 overflow-hidden py-4 lg:mb-20">
            <p className="sr-only">
              We export to: {exportMarkets.map((m) => m.country).join(", ")}.
            </p>
            <div aria-hidden="true" className="marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center">
                  {exportMarkets.map((m) => (
                    <li
                      key={m.country}
                      className="mr-4 flex items-center gap-3.5 rounded-full border border-line bg-mist py-2.5 pl-3 pr-6"
                    >
                      <CountryFlag code={m.code} />
                      <span className="whitespace-nowrap font-display text-lg font-semibold tracking-[-0.01em] text-forest">
                        {m.country}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* Simple export process & specs */}
        <section className="border-t border-line bg-mist">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest">
              How export orders work
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {exportDetails.map((item, i) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-line bg-white p-6"
                >
                  <span className="text-xs font-semibold tabular-nums text-saffron-deep">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.01em] text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-moss">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand title="Importing to your country? Ask for a CIF or FOB quote." />
      </main>
      <Footer />
    </div>
  );
}
