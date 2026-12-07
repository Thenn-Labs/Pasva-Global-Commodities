import Link from "next/link";
import { LeafMark } from "@/components/Icons";

// Forest header band for inner pages; clears the floating menu bar.
export function PageHeader({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="on-forest relative overflow-hidden bg-forest text-white">
      <LeafMark vein={false} className="unfurl pointer-events-none absolute -bottom-10 right-[-2rem] h-64 w-64 text-saffron/15 sm:h-80 sm:w-80" />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-36 sm:pb-20 sm:pt-40">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-on-forest">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="line-mask max-w-[18ch] font-display text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          <span>{title}</span>
        </h1>
        {intro && (
          <p className="settle mt-6 max-w-[58ch] text-lg text-on-forest" style={{ "--delay": "150ms" } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
