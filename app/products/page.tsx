import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import type { Category, Product } from "@/types/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description: "Makhana, pulses and rice supplied by Pasva Global Commodities. Request a quote for any product.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const supabase = await createClient();

  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase.from("categories").select("*").eq("is_active", true).order("id", { ascending: true }),
    supabase
      .from("products")
      .select("*, categories(id, name, slug)")
      .eq("is_active", true)
      .order("name", { ascending: true }),
  ]);

  const fallbackCategories: Category[] = [
    { id: -1, name: "Makhana", slug: "makhana", description: "Fox nuts in premium and roasted grades.", is_active: true, created_at: "", updated_at: "" },
    { id: -2, name: "Rice", slug: "rice", description: "Basmati and non-basmati rice for bulk supply.", is_active: true, created_at: "", updated_at: "" },
    { id: -3, name: "Pulses", slug: "pulses", description: "Split and whole pulses, cleaned and graded.", is_active: true, created_at: "", updated_at: "" },
  ];

  const dbLines = (categories ?? []) as Category[];
  const lines = dbLines.length > 0 ? dbLines : fallbackCategories;
  const all = (products ?? []) as Product[];
  const selected = lines.find((c) => c.slug === category) ?? null;

  const matchesLine = (p: Product, line: Category) => {
    if (line.id > 0) return p.category_id === line.id;
    const text = `${p.name} ${p.slug}`.toLowerCase();
    return text.includes(line.slug) || (line.slug === "pulses" && text.includes("dal"));
  };

  const shown = selected ? all.filter((p) => matchesLine(p, selected)) : all;
  const countFor = (line: Category) => all.filter((p) => matchesLine(p, line)).length;

  const filters = [{ label: "All products", href: "/products", active: !selected, count: all.length }].concat(
    lines.map((c) => ({
      label: c.name,
      href: `/products?category=${c.slug}`,
      active: selected?.id === c.id,
      count: countFor(c),
    }))
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader
          title={selected ? selected.name : "Our products"}
          intro={
            selected?.description ??
            "Every product here can be quoted in bulk. Prices depend on quantity, packing and delivery location."
          }
          crumbs={selected ? [{ href: "/products", label: "Products" }] : undefined}
        />

        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 px-6 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Product line filter: sticky list on desktop, scrollable pills on mobile */}
          <aside className="min-w-0 lg:col-span-3">
            <nav aria-label="Product lines" className="lg:sticky lg:top-28">
              <h2 className="sr-only">Product lines</h2>
              <ul className="filter-scroll -mx-6 flex snap-x gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
                {filters.map((f) => (
                  <li key={f.href} className="shrink-0 snap-start scroll-ml-6">
                    <Link
                      href={f.href}
                      aria-current={f.active ? "page" : undefined}
                      className={`press flex min-h-11 items-center justify-between gap-4 rounded-full px-4 text-[15px] font-medium lg:rounded-xl ${
                        f.active ? "bg-saffron text-forest" : "bg-mist text-forest hover:bg-line lg:bg-transparent lg:hover:bg-mist"
                      }`}
                    >
                      {f.label}
                      <span className={`text-sm tabular-nums ${f.active ? "text-forest/75" : "text-moss"}`}>{f.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <p className="text-sm text-moss" aria-live="polite">
              Showing <span className="font-semibold tabular-nums text-forest">{shown.length}</span>{" "}
              {shown.length === 1 ? "product" : "products"}
              {selected ? ` in ${selected.name}` : ""}
            </p>

            {shown.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-mist px-8 py-14">
                <h2 className="font-display text-2xl font-semibold">No products listed here yet.</h2>
                <p className="mt-2 max-w-[48ch] text-moss">
                  Ask us about what you need, or{" "}
                  <Link href="/products" className="font-medium text-forest underline underline-offset-4">
                    see all products
                  </Link>
                  .
                </p>
                <Link
                  href="/contact#quote"
                  className="press mt-6 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white hover:bg-forest-deep"
                >
                  Ask about a product
                </Link>
              </div>
            ) : (
              <Reveal as="ul" className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                {shown.map((p, i) => (
                  <li key={p.id} className="reveal-item" style={{ "--delay": `${Math.min(i, 8) * 45}ms` } as React.CSSProperties}>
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
              </Reveal>
            )}
          </div>
        </div>

        <CtaBand title="Need a product in bulk? Ask for a quote." />
      </main>
      <Footer />
    </div>
  );
}
