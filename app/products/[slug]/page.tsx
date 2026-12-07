import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ProductImage } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";
import { ChatIcon, PhoneIcon } from "@/components/Icons";
import { formatPrice, site, whatsappLink } from "@/lib/site";
import type { Product } from "@/types/database";

export const dynamic = "force-dynamic";

async function getProduct(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, categories(id, name, slug)")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  return data as Product | null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return {
    title: product?.name ?? "Product",
    description: product?.description ?? undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const supabase = await createClient();
  const { data: related } = product.category_id
    ? await supabase
        .from("products")
        .select("*, categories(id, name, slug)")
        .eq("is_active", true)
        .eq("category_id", product.category_id)
        .neq("id", product.id)
        .order("name", { ascending: true })
        .limit(3)
    : { data: [] };

  const relatedList = (related ?? []) as Product[];
  const line = product.categories;

  const details = [
    { label: "Product line", value: line?.name ?? "Other" },
    { label: "Sold per", value: product.unit ?? "Agreed per order" },
    { label: "Price", value: formatPrice(product.price, product.unit) },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title={product.name}
          crumbs={[
            { href: "/products", label: "Products" },
            ...(line ? [{ href: `/products?category=${line.slug}`, label: line.name }] : []),
          ]}
        />

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-7">
            <ProductImage
              src={product.image_url}
              alt={product.name}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[4/3] rounded-2xl"
            />
          </div>

          <div className="lg:col-span-5">
            {product.description && <p className="text-xl leading-relaxed text-forest">{product.description}</p>}

            <dl className="mt-8 rounded-2xl border border-line">
              {details.map((d, i) => (
                <div
                  key={d.label}
                  className={`flex justify-between gap-6 px-5 py-4 ${i > 0 ? "border-t border-line" : ""}`}
                >
                  <dt className="text-moss">{d.label}</dt>
                  <dd className="text-right font-semibold tabular-nums">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={`/contact?product=${product.id}#quote`}
                className="press inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-saffron px-6 font-semibold text-forest hover:bg-saffron-hover"
              >
                Request a quote
              </Link>
              <a
                href={whatsappLink(`Hello Pasva, I would like a quote for ${product.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-forest px-6 font-semibold text-forest hover:bg-forest hover:text-white"
              >
                <ChatIcon className="h-5 w-5" />
                Ask on WhatsApp
              </a>
            </div>
            <a
              href={site.phoneHref}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-moss hover:text-forest"
            >
              <PhoneIcon className="h-4 w-4" />
              Or call <span className="font-semibold tabular-nums text-forest">{site.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {relatedList.length > 0 && (
          <section className="border-t border-line">
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">More from {line?.name}</h2>
                {line && (
                  <Link
                    href={`/products?category=${line.slug}`}
                    className="inline-flex min-h-11 items-center font-semibold text-saffron-deep underline-offset-4 hover:underline"
                  >
                    See all {line.name.toLowerCase()}
                  </Link>
                )}
              </div>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedList.map((p) => (
                  <li key={p.id}>
                    <ProductCard
                      product={{
                        id: p.id,
                        name: p.name,
                        slug: p.slug,
                        description: p.description,
                        image_url: p.image_url,
                        price: p.price,
                        unit: p.unit,
                        lineName: p.categories?.name ?? null,
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
