import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRightIcon, ArrowUpRightIcon, PinIcon } from "@/components/Icons";
import { getProductLines } from "@/lib/catalog";
import { mapsEmbedSrc, mapsHref, productLineCopy, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Pasva Global Commodities is a Rajkot, Gujarat trading company with 5+ years of experience supplying makhana, pulses and rice across India and overseas.",
};

const experienceStats = [
  { value: "5+ Years", label: "Bulk commodity trading experience" },
  { value: "Makhana, Pulses & Rice", label: "Three core product lines" },
  { value: "Rajkot, Gujarat", label: "India & export supply hub" },
];

const whatWeDo = [
  {
    text: "Bulk makhana (fox nuts) graded by size and quality, packed in cartons for wholesale and export orders.",
    href: "/products?category=makhana",
    linkLabel: "See makhana",
  },
  {
    text: "Cleaned and graded pulses and rice in wholesale and retail-ready bulk lots for distributors and food brands.",
    href: "/products",
    linkLabel: "Browse all products",
  },
  {
    text: "Private label and custom bulk packing tailored to your pack sizes, cartons, and buyer specifications.",
    href: "/contact#quote",
    linkLabel: "How it works",
  },
  {
    text: "Pan-India and worldwide dispatch from Gujarat, quoted transparently by quantity, packing, and delivery location.",
    href: "/export",
    linkLabel: "Export details",
  },
];

const whyPasvaPoints = [
  {
    title: "5+ years of proven trade experience",
    body: "Long-standing relationships with mills, processors, and growers keep supply steady across seasons.",
  },
  {
    title: "Checked lot by lot",
    body: "Every batch is inspected for grade, moisture, and cleanliness before packing and dispatch.",
  },
  {
    title: "Direct quote-based pricing",
    body: "Pricing reflects your exact quantity, packing format, and delivery destination—no guesswork.",
  },
];

export default async function AboutPage() {
  const lines = await getProductLines();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title="About Pasva"
          intro={`${site.name} is a trading company in ${site.city} with over 5 years of experience supplying makhana, pulses and rice to bulk buyers.`}
        />

        {/* 5+ Years experience strip */}
        <section className="border-b border-line bg-mist">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
            {experienceStats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-saffron pl-5">
                <p className="font-display text-3xl font-semibold tracking-[-0.02em] text-forest">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-moss">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who we are (full width: narrative left, visual + experience highlight right) */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest">
              Who we are
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-moss">
              <p>
                <strong className="font-semibold text-forest">{site.name}</strong> is a bulk commodity
                trading firm based in <strong className="font-semibold text-forest">{site.city}</strong>,
                backed by over <strong className="font-semibold text-forest">5 years of experience</strong>{" "}
                in agricultural sourcing and trade. We partner directly with trusted growers, processing
                centres, and mills to supply makhana (fox nuts), pulses, and rice across India and overseas.
              </p>
              <p>
                Pasva grew from a simple observation in bulk trade: India’s farms produce exceptional
                harvests, yet buyers too often struggle with inconsistent grading, unclear timelines, and
                fragmented suppliers.
              </p>
              <p>
                We set out to close that gap—delivering honest quality, dependable grading, and{" "}
                <strong className="font-semibold text-forest">excellence in every step</strong> from
                farm-gate sourcing to final dispatch.
              </p>
            </div>
            <p className="mt-6">
              <Link
                href="/contact#quote"
                className="inline-flex items-center gap-2 font-semibold text-saffron-deep underline underline-offset-4 hover:text-forest"
              >
                Talk to us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-mist lg:col-span-5">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero-bowls.jpg"
                alt="Bowls of makhana, grains and commodities supplied by Pasva"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line bg-white px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-forest">5+ Years of Direct Sourcing</p>
                <p className="text-xs text-moss">Makhana, Pulses &amp; Rice from Rajkot, Gujarat</p>
              </div>
              <span className="rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-forest">
                Est. 5+ yrs
              </span>
            </div>
          </div>
        </section>

        {/* What we do (full-width 2x2 grid) */}
        <section className="border-y border-line bg-mist">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest">
              What we do
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {whatWeDo.map((item, i) => (
                <li
                  key={item.text}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6"
                >
                  <div>
                    <span className="text-xs font-semibold tabular-nums text-saffron-deep">
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-lg leading-relaxed text-moss">{item.text}</p>
                  </div>
                  <div className="mt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep underline underline-offset-4 hover:text-forest"
                    >
                      {item.linkLabel}
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Pasva (full-width two balanced columns) */}
        <section className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest">
              Why Pasva
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-moss">
              <p>
                Operating from <strong className="font-semibold text-forest">{site.city}</strong> puts
                us at the heart of Gujarat’s agro-trading network with fast highway connectivity and
                close access to western ports. Paired with our direct sourcing ties in Bihar’s makhana
                belt and India’s major pulse and rice milling centres, every lot is checked before it
                leaves our network.
              </p>
              <p>
                With <strong className="font-semibold text-forest">5+ years of hands-on trade experience</strong>,
                we quote every order to your exact quantity, grade, packing, and delivery location—so one
                conversation covers your full requirement without hidden surprises.
              </p>
            </div>
            <p className="mt-6">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 font-semibold text-saffron-deep underline underline-offset-4 hover:text-forest"
              >
                Explore our products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </p>
          </div>

          <ul className="divide-y divide-line rounded-2xl border border-line bg-mist/60 px-6 lg:col-span-6">
            {whyPasvaPoints.map((point, i) => (
              <li key={point.title} className="py-5">
                <p className="text-xs font-semibold tabular-nums text-saffron-deep">0{i + 1}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.01em] text-forest">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-moss">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {lines.length > 0 && (
          <section className="border-t border-line bg-mist">
            <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
              <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                What we trade
              </h2>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {lines.map((line) => (
                  <li key={line.id}>
                    <Link
                      href={`/products?category=${line.slug}`}
                      className="group grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-12"
                    >
                      <span className="font-display text-3xl font-semibold tracking-[-0.02em] sm:col-span-4">
                        {line.name}
                      </span>
                      <span className="text-moss sm:col-span-6">{line.description ?? productLineCopy[line.slug]}</span>
                      <span className="flex items-center gap-3 text-sm font-semibold tabular-nums sm:col-span-2 sm:justify-end">
                        {line.products.length} {line.products.length === 1 ? "product" : "products"}
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors duration-200 group-hover:bg-saffron">
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Where we are
            </h2>
            <div className="mt-6 flex gap-3">
              <PinIcon className="mt-1 h-5 w-5 shrink-0 text-saffron-deep" />
              <address className="not-italic leading-relaxed text-moss">
                {site.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="press mt-6 inline-flex min-h-11 items-center rounded-full border-2 border-forest px-5 font-semibold hover:bg-forest hover:text-white"
            >
              Get directions
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line lg:col-span-8">
            <iframe
              title={`Map showing ${site.name}, ${site.city}`}
              src={mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full lg:h-[420px]"
            />
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
