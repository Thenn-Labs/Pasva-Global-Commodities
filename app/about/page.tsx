import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRightIcon, PinIcon } from "@/components/Icons";
import { getProductLines } from "@/lib/catalog";
import { mapsEmbedSrc, mapsHref, productLineCopy, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About us",
  description: "Pasva Global Commodities is a trading company in Rajkot, Gujarat, supplying pulses, spices, makhana and grains.",
};

const expectations = [
  {
    title: "A price for your order",
    body: "Every inquiry gets a quote for your quantity, packing and delivery location, not a list price.",
  },
  {
    title: "Four lines, one supplier",
    body: "Pulses, spices, makhana and grains from a single contact, so one conversation covers more of your order.",
  },
  {
    title: "Easy to reach",
    body: "Call, message on WhatsApp or send the form. Use whichever suits how you work.",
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
          intro={`${site.name} is a trading company in ${site.city}, supplying pulses, spices, makhana and grains to bulk buyers.`}
        />

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-12 lg:py-32">
          <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] lg:col-span-5">
            Excellence in every step.
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-moss lg:col-span-6 lg:col-start-7">
            <p>
              Our name carries a promise: excellence in every step, from your first inquiry to the day your goods
              are dispatched.
            </p>
            <p>
              We work on a quote basis. Tell us the product, quantity, packing and delivery location, and we come
              back with price and availability for your order.
            </p>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
            <h2 className="max-w-[20ch] font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
              What you can expect
            </h2>
            <Reveal as="ul" className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {expectations.map((item, i) => (
                <li
                  key={item.title}
                  className="reveal-item border-t-2 border-forest pt-6"
                  style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}
                >
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-moss">{item.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {lines.length > 0 && (
          <section className="bg-mist">
            <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
              <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
                What we trade
              </h2>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {lines.map((line) => (
                  <li key={line.id}>
                    <Link
                      href={`/products?category=${line.slug}`}
                      className="group grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-12"
                    >
                      <span className="font-display text-3xl font-semibold tracking-[-0.025em] sm:col-span-4">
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

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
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
