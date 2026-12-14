import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { LeafLight } from "@/components/LeafLight";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRightIcon, ChatIcon, LeafMark, PhoneIcon } from "@/components/Icons";
import { getFormProducts, getProductLines, type ProductLine } from "@/lib/catalog";
import { fallbackItems, productLineCopy, site } from "@/lib/site";

export const dynamic = "force-dynamic";

// Shown as "typically quoted" names when a line has no products in the database yet.
const typicalProducts: Record<string, string[]> = {
  pulses: ["Toor dal", "Moong dal", "Kabuli chana", "Masoor dal"],
  spices: ["Turmeric", "Cumin seeds", "Red chilli"],
  makhana: ["Premium makhana", "Roasted makhana"],
  grains: ["Basmati rice", "Pearl millet"],
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

const fallbackLines: ProductLine[] = ["Pulses", "Spices", "Makhana"].map((name, i) => ({
  id: -i - 1,
  name,
  slug: name.toLowerCase(),
  description: null,
  products: [],
}));

// Bento placement and colour per position, so the grid follows the content order set in the admin.
const tileStyles = [
  "md:col-span-7 md:row-span-2 bg-forest text-white on-forest",
  "md:col-span-5 bg-saffron text-forest",
  "md:col-span-5 bg-saffron-wash text-forest",
];

const steps = [
  { title: "Send your requirement", body: "Product, quantity, packing and delivery location, by form, phone or WhatsApp." },
  { title: "Receive a quote", body: "We confirm price, availability and lead time for your quantity." },
  { title: "Confirm the order", body: "Your order is packed to the specification you agreed." },
  { title: "Dispatch", body: "Goods are dispatched to your location as agreed." },
];

export default async function HomePage() {
  const [dbLines, formProducts] = await Promise.all([getProductLines(), getFormProducts()]);
  const lines = dbLines.length > 0 ? dbLines : fallbackLines;
  const baseStripItems =
    formProducts.length > 0 ? formProducts.map((p) => p.name) : fallbackItems;
  const stripItems = baseStripItems.some((item) => item.toLowerCase() === "pulses")
    ? baseStripItems
    : [...baseStripItems, "Pulses"];

  const faqs = [
    {
      q: "Do you publish prices?",
      a: "No. Prices depend on the product, quantity, packing and delivery location, so we quote each request.",
    },
    {
      q: "How do I get a quote?",
      a: (
        <>
          Use the quote form, call{" "}
          <a href={site.phoneHref} className="font-medium text-forest underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          , or message us on WhatsApp. Tell us the product, quantity, packing and delivery location.
        </>
      ),
    },
    {
      q: "Which products do you supply?",
      a: (
        <>
          Makhana, pulses and rice. The{" "}
          <Link href="/products" className="font-medium text-forest underline underline-offset-4">
            products page
          </Link>{" "}
          lists everything we currently quote.
        </>
      ),
    },
    {
      q: "Where are you based?",
      a: `In ${site.city}. Our office is at ${site.addressLines.join(", ")}.`,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main" className="flex-1">
        {/* First fold: transparent white masthead + forest hero + soft-blur saffron strip fill the full screen */}
        <div className="on-forest relative flex min-h-[100svh] flex-col overflow-hidden bg-forest text-white">
          <LeafLight />
          {/* Hero: the offer on the left, the product on the right */}
          <section className="relative z-10 flex flex-1 items-center">
            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-6 pb-10 pt-28 sm:gap-10 sm:pb-12 sm:pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-14 lg:pt-28">
              <div className="min-w-0 lg:col-span-7">
                <span className="unfurl mb-6 hidden h-11 w-11 lg:block" style={delay(2700)}>
                  <LeafMark className="h-11 w-11 text-saffron" />
                </span>
                {/* The leaf writes the headline: each line is wiped in behind a moving leaf (CSS only). */}
                <h1 className="font-display text-display font-semibold leading-[0.98] tracking-[-0.035em]">
                  <span className="write-line" style={delay(200)}>
                    <span className="write-ink">Makhana,</span>
                  </span>
                  <span className="write-line" style={delay(1060)}>
                    <span className="write-ink">Pulses &amp;</span>
                  </span>
                  <span className="write-line" style={delay(1920)}>
                    <span className="write-ink">Rice.</span>
                  </span>
                </h1>
                <p className="settle mt-6 max-w-[44ch] text-lg leading-relaxed text-on-forest" style={delay(1500)}>
                  {site.name} supplies bulk buyers with makhana, pulses and rice. Tell us what you need and
                  we reply with price and availability.
                </p>
                <div className="settle mt-7 flex flex-wrap gap-3" style={delay(1650)}>
                  <Link
                    href="/contact#quote"
                    className="press inline-flex min-h-12 items-center rounded-full bg-saffron px-6 font-semibold text-forest hover:bg-saffron-hover"
                  >
                    Request a quote
                  </Link>
                  <Link
                    href="/products"
                    className="press inline-flex min-h-12 items-center rounded-full border-2 border-white/30 px-6 font-semibold text-white hover:border-white"
                  >
                    See products
                  </Link>
                </div>
                <div className="settle mt-5 flex flex-wrap gap-x-7 gap-y-1" style={delay(1750)}>
                  <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-white hover:text-saffron">
                    <PhoneIcon className="h-5 w-5 text-saffron" />
                    <span className="tabular-nums">{site.phoneDisplay}</span>
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-white hover:text-saffron"
                  >
                    <ChatIcon className="h-5 w-5 text-saffron" />
                    WhatsApp us
                  </a>
                </div>
              </div>

              {/* Phones: photo first, then the words. Desktop: words left, photo right. */}
              <div className="order-first min-w-0 lg:order-none lg:col-span-5">
                {/* Round photo inside a thin saffron ring; the ring sits outside the clipped photo */}
                <div className="mx-auto aspect-square w-full max-w-[18rem] rounded-full p-2.5 ring-1 ring-saffron/40 sm:max-w-[24rem] lg:max-w-[min(30rem,56svh)] lg:p-3">
                  <div className="hero-photo relative h-full w-full overflow-hidden rounded-full bg-[#d9cbb4] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
                    <Image
                      src="/images/hero-bowls.jpg"
                      alt="Three bowls of rolled oats, makhana and sunflower seeds on a stone slab"
                      fill
                      priority
                      sizes="(min-width: 1024px) 480px, (min-width: 640px) 384px, 288px"
                      className="object-cover object-[50%_56%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Marquee items={stripItems} />
        </div>

        {/* Product lines: the real range is the proof */}
        <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-section font-semibold tracking-[-0.03em] md:col-span-7">
              Three product lines, one supplier.
            </h2>
            <div className="md:col-span-5">
              <p className="max-w-[44ch] text-lg text-moss">
                Everything listed can be quoted in bulk. Choose a line to see its products.
              </p>
            </div>
          </div>

          <Reveal as="ul" className="mt-14 grid gap-4 md:grid-cols-12">
            {lines.slice(0, 3).map((line, i) => {
              const big = i === 0;
              const count = line.products.length;
              const names = count > 0 ? line.products.map((p) => p.name) : (typicalProducts[line.slug] ?? []);
              const limit = big ? 6 : 3;
              return (
                <li key={line.id} className={`reveal-item rounded-2xl ${tileStyles[i]}`} style={delay(i * 70)}>
                  <Link
                    href={`/products?category=${line.slug}`}
                    className={`group flex h-full flex-col rounded-2xl p-7 sm:p-8 ${big ? "min-h-[16rem]" : "min-h-[12rem]"}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className={`font-display font-semibold leading-none tracking-[-0.035em] ${
                          big ? "text-display" : "text-section"
                        }`}
                      >
                        {line.name}
                      </h3>
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                          big ? "bg-saffron text-forest" : "bg-forest text-white"
                        }`}
                        style={{ transitionTimingFunction: "var(--ease-out)" }}
                      >
                        <ArrowUpRightIcon className="h-5 w-5" />
                      </span>
                    </div>
                    <p className={`mt-4 max-w-[34ch] ${big ? "text-lg text-on-forest" : "opacity-80"}`}>
                      {line.description ?? productLineCopy[line.slug] ?? ""}
                    </p>

                    {names.length > 0 && big && (
                      <ul className="mt-auto border-b border-white/10 pt-8 text-lg">
                        {names.slice(0, limit).map((name) => (
                          <li key={name} className="flex items-center gap-3 border-t border-white/10 py-3 font-medium">
                            <LeafMark vein={false} className="h-3.5 w-3.5 shrink-0 text-saffron" />
                            {name}
                          </li>
                        ))}
                        {names.length > limit && (
                          <li className="border-t border-white/10 py-3 font-medium text-on-forest">
                            +{names.length - limit} more
                          </li>
                        )}
                      </ul>
                    )}
                    {names.length > 0 && !big && (
                      <ul className="mt-auto flex flex-wrap gap-2 pt-8 text-base">
                        {names.slice(0, limit).map((name) => (
                          <li key={name} className="rounded-full bg-white/60 px-3.5 py-1.5 font-medium text-forest">
                            {name}
                          </li>
                        ))}
                        {names.length > limit && (
                          <li className="px-2 py-1.5 font-medium opacity-80">+{names.length - limit} more</li>
                        )}
                      </ul>
                    )}
                    <p className={`text-sm font-semibold tabular-nums ${names.length > 0 ? "mt-5" : "mt-auto pt-8"} opacity-80`}>
                      {count > 0 ? `${count} ${count === 1 ? "product" : "products"}` : "Ask for availability"}
                    </p>
                  </Link>
                </li>
              );
            })}
            <li className="reveal-item rounded-2xl border border-line md:col-span-12" style={delay(210)}>
              <Link
                href="/contact#quote"
                className="group flex h-full flex-col justify-between gap-6 rounded-2xl p-7 sm:p-8 md:flex-row md:items-center"
              >
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em]">
                    Looking for something not listed?
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-moss">Ask us. If we can source it, we will quote it.</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-saffron-deep">
                  Ask about a product
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          </Reveal>
        </section>

        {/* How ordering works: a real sequence, so it is numbered */}
        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <h2 className="max-w-[20ch] font-display text-section font-semibold tracking-[-0.03em]">
              How ordering works
            </h2>
            <Reveal as="div" className="relative mt-16">
              <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-line lg:block">
                <div className="process-fill h-full bg-saffron" />
              </div>
              <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {steps.map((step, i) => (
                  <li key={step.title} className="reveal-item" style={delay(150 + i * 90)}>
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold tabular-nums text-white ring-8 ring-white">
                      {i + 1}
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-2 max-w-[30ch] text-moss">{step.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Questions */}
        <section className="bg-mist">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-12 lg:py-32">
            <div className="lg:col-span-5">
              <h2 className="max-w-[14ch] font-display text-section font-semibold tracking-[-0.03em]">
                Questions buyers ask
              </h2>
              <p className="mt-5 max-w-[38ch] text-lg text-moss">
                Anything else, call us on{" "}
                <a href={site.phoneHref} className="font-semibold text-forest tabular-nums underline underline-offset-4">
                  {site.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-7">
              <Faq items={faqs} />
            </div>
          </div>
        </section>

        <div className="bg-mist pt-3 sm:pt-5">
          <CtaBand />
        </div>
      </main>

      <Footer />
    </div>
  );
}
