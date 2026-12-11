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

// Image and name only; the name link is stretched over the whole card to open the product.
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
    <article className="group relative flex flex-col rounded-2xl border border-line bg-white p-1.5 transition-[border-color,box-shadow] duration-300 hover:border-forest/20 hover:shadow-[var(--shadow-card)]">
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
      </div>

      <div className="px-2.5 pb-3.5 pt-3 sm:px-3.5 sm:pb-4 sm:pt-4">
        <Heading className="line-clamp-2 text-center font-display text-[1.05rem] sm:text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] text-forest">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-saffron-deep focus-visible:after:ring-offset-2"
          >
            {product.name}
          </Link>
        </Heading>
      </div>
    </article>
  );
}
