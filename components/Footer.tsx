import Image from "next/image";
import Link from "next/link";
import { footerProductRange, footerRiceVarieties, mapsHref, navLinks, site } from "@/lib/site";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold text-white">
      {children}
      <span aria-hidden="true" className="mt-2.5 block h-0.5 w-8 rounded-full bg-saffron" />
    </h2>
  );
}

function LinkList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-1">
      {items.map((item) => (
        <li key={item}>
          <Link href="/products" className="inline-flex min-h-9 items-center text-on-forest hover:text-white">
            {item}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="on-forest mt-auto bg-forest text-white">
      <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-12 px-6 pb-12 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-3">
          <Image
            src="/images/pasva-logo-light.png"
            alt={site.name}
            width={1030}
            height={440}
            className="h-20 w-auto"
          />
          <p className="mt-6 max-w-[34ch] text-on-forest">
            Makhana, pulses and rice, supplied from {site.city}.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <ColumnHeading>Pages</ColumnHeading>
          <ul className="mt-4 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-9 items-center text-on-forest hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <ColumnHeading>Product Range</ColumnHeading>
          <LinkList items={footerProductRange} />
        </div>

        <div className="lg:col-span-2">
          <ColumnHeading>Rice Varieties</ColumnHeading>
          <LinkList items={footerRiceVarieties} />
        </div>

        <div className="lg:col-span-3">
          <ColumnHeading>Talk to us</ColumnHeading>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={site.phoneHref} className="inline-flex min-h-9 items-center text-on-forest tabular-nums hover:text-white">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-9 items-center text-on-forest hover:text-white"
              >
                WhatsApp
              </a>
            </li>
          </ul>
          <address className="mt-4 not-italic leading-relaxed text-on-forest">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-9 items-center text-white underline decoration-saffron decoration-2 underline-offset-4"
          >
            Open in Google Maps
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-on-forest">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.tagline}.
          </p>
        </div>
      </div>
    </footer>
  );
}
