import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { getActiveCertifications } from "@/lib/certifications";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Licences and registrations",
  description: `Licences and registrations held by ${site.name}, with links to verify each one on the official website.`,
};

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function CertificationsPage() {
  const items = await getActiveCertifications();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title="Licences and registrations"
          intro="The licences and registrations we trade under. Open any certificate to see it in full, or check it on the issuing authority's website."
          crumbs={[{ href: "/certifications", label: "Licences" }]}
        />

        <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          {items.length === 0 ? (
            <div className="max-w-[46ch]">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">Certificates are on their way</h2>
              <p className="mt-3 text-lg text-moss">
                We are adding our licence copies here. To see a certificate now, ask us and we will send it.
              </p>
              <Link
                href="/contact#quote"
                className="press mt-6 inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-semibold text-white hover:bg-forest-deep"
              >
                Ask for a certificate
              </Link>
            </div>
          ) : (
            <Reveal as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c, i) => (
                <li
                  key={c.id}
                  className="reveal-item flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
                  style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
                >
                  {c.image_url ? (
                    <a
                      href={c.image_url}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative block aspect-[4/5] bg-mist"
                      aria-label={`Open the ${c.name} certificate in full size`}
                    >
                      <Image
                        src={c.image_url}
                        alt={`${c.name} certificate`}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-contain p-5 transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ transitionTimingFunction: "var(--ease-out)" }}
                      />
                      <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-forest opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        View full size
                      </span>
                    </a>
                  ) : (
                    <div className="flex aspect-[4/5] items-center justify-center bg-mist p-8 text-center text-moss">
                      Certificate copy available on request
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-3 border-t border-line p-6">
                    <h2 className="flex items-start gap-2.5 font-display text-xl font-semibold tracking-[-0.01em]">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-saffron text-forest">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {c.name}
                    </h2>
                    {c.website_url && (
                      <a
                        href={c.website_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex min-h-11 items-center gap-1.5 font-semibold text-saffron-deep underline-offset-4 hover:underline"
                      >
                        Verify on {hostname(c.website_url)}
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </Reveal>
          )}
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
