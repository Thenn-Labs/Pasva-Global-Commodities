import Image from "next/image";
import Link from "next/link";
import { LeafMark } from "@/components/Icons";

export interface ProductCardData {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  price: number | null;
  unit: string | null;
  lineName: string | null;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

// One card, two actions: the name (stretched over the card) opens the product,
// the quote button goes straight to the form with the product selected.
export function ProductCard({
  product,
  headingLevel = "h3",
}: {
  product: ProductCardData;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const href = `/products/${product.slug}`;
  const isSvg = product.image_url?.endsWith(".svg") ?? false;

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-1.5 transition-[border-color,box-shadow] duration-300 hover:border-forest/20 hover:shadow-[var(--shadow-card)]">
      {/* Image well: inner radius = outer 16px minus the 6px inset, so the corners stay concentric */}
      <div className="relative aspect-[5/4] overflow-hidden rounded-[10px] bg-mist">
        {product.image_url ? (
          // Uploaded photos are usually shot on white: show the whole product, inset, and let
          // multiply turn the white into the well colour. Drawn placeholders fill the well.
          <Image
            src={product.image_url}
            alt=""
            fill
            unoptimized={isSvg}
            sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 100vw"
            className={`${isSvg ? "object-cover" : "object-contain p-[9%] mix-blend-multiply"} transition-transform duration-700 ease-[var(--ease-out)] motion-safe:group-hover:scale-[1.05]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-forest/25">
            <LeafMark vein={false} className="h-10 w-10" />
            <span className="text-sm font-medium text-moss/80">Photo coming soon</span>
          </div>
        )}
        {product.unit && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[13px] font-semibold text-forest backdrop-blur-sm">
            Sold per {product.unit}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-4">
        {product.lineName && <p className="text-sm font-semibold text-saffron-deep">{product.lineName}</p>}
        <Heading className="mt-1 line-clamp-2 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] text-forest">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-saffron-deep focus-visible:after:ring-offset-2"
          >
            {product.name}
          </Link>
        </Heading>
        {product.description && (
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-moss">{product.description}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0">
            <p className="text-[13px] text-moss">Price</p>
            {product.price !== null ? (
              <p className="font-semibold tabular-nums text-forest">
                {inr.format(product.price)}
                {product.unit && <span className="font-normal text-moss"> / {product.unit}</span>}
              </p>
            ) : (
              <p className="font-semibold text-forest">On request</p>
            )}
          </div>
          <Link
            href={`/contact?product=${product.id}#quote`}
            className="press relative z-10 inline-flex min-h-11 shrink-0 items-center rounded-full bg-forest px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-saffron hover:text-forest"
          >
            Request a quote
            <span className="sr-only"> for {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
