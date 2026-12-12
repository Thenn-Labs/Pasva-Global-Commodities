import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { InquiryForm } from "@/components/InquiryForm";
import { ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { getFormProducts } from "@/lib/catalog";
import { mapsEmbedSrc, mapsHref, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Request a quote from Pasva Global Commodities by form, phone or WhatsApp. Office in Rajkot, Gujarat.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  const products = await getFormProducts();

  const methods = [
    {
      icon: PhoneIcon,
      title: "Call us",
      value: site.phoneDisplay,
      href: site.phoneHref,
      action: "Call now",
      external: false,
    },
    {
      icon: ChatIcon,
      title: "WhatsApp",
      value: site.phoneDisplay,
      href: site.whatsappHref,
      action: "Chat now",
      external: true,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title="Contact us"
          intro="Tell us the product, quantity and delivery location. We reply by phone or email with price and availability."
        />

        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <section
            id="quote"
            aria-labelledby="quote-title"
            className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7"
          >
            <h2 id="quote-title" className="font-display text-3xl font-semibold tracking-[-0.02em]">
              Request a quote
            </h2>
            <p className="mb-8 mt-2 text-moss">All fields except phone, company and subject are required.</p>
            <InquiryForm products={products} defaultProductId={product ?? ""} variant="full" />
          </section>

          <aside className="space-y-4 lg:col-span-5">
            {methods.map((m) => (
              <a
                key={m.title}
                href={m.href}
                {...(m.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-2xl bg-mist p-5 transition-colors duration-200 hover:bg-saffron-wash sm:gap-5 sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white transition-colors duration-200 group-hover:bg-saffron group-hover:text-forest">
                  <m.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-moss">{m.title}</span>
                  <span className="block whitespace-nowrap font-display text-lg font-semibold tabular-nums sm:text-xl">
                    {m.value}
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-saffron-deep">
                  {m.action}
                </span>
              </a>
            ))}

            <div className="rounded-2xl bg-forest p-6 text-white on-forest">
              <div className="flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-saffron text-forest">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm text-on-forest">Office</h2>
                  <address className="mt-1 not-italic leading-relaxed">
                    {site.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center font-semibold text-saffron underline-offset-4 hover:underline"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section aria-label="Map" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              title={`Map showing ${site.name}, ${site.city}`}
              src={mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full lg:h-[440px]"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
