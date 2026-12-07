import Link from "next/link";
import { site } from "@/lib/site";
import { ChatIcon, LeafMark } from "@/components/Icons";

export function CtaBand({
  title = "Tell us what you need. We will send you a price.",
}: {
  title?: string;
}) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[28px] bg-saffron">
        <LeafMark vein={false} className="pointer-events-none absolute -right-12 -top-24 h-56 w-56 text-white/25 sm:h-64 sm:w-64" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:py-20 md:grid-cols-12 md:items-end">
          <h2 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest md:col-span-7">
            {title}
          </h2>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Link
              href="/contact#quote"
              className="press inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-[16px] font-semibold text-white hover:bg-forest-deep"
            >
              Request a quote
            </Link>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-forest px-6 text-[16px] font-semibold text-forest hover:bg-forest hover:text-white"
            >
              <ChatIcon className="h-5 w-5" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
