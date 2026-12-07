import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import type { Category, Product } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const selectedCategoryId = category ? Number(category) : null;

  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("name", { ascending: true });

  let productQuery = supabase
    .from("products")
    .select("*, categories(id, name, slug)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (selectedCategoryId && Number.isInteger(selectedCategoryId)) {
    productQuery = productQuery.eq("category_id", selectedCategoryId);
  }

  const { data: products } = await productQuery;

  const categoryList = (categories ?? []) as Category[];
  const productList = (products ?? []) as Product[];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900">Product Catalog</h1>
        <p className="mt-1 text-sm text-slate-600">
          Filter commodities by category or request a quote.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              !selectedCategoryId
                ? "bg-emerald-700 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            All
          </Link>
          {categoryList.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                selectedCategoryId === cat.id
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productList.length === 0 ? (
            <p className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No products found in this category.
            </p>
          ) : (
            productList.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    {product.categories?.name ?? "Uncategorized"}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold text-slate-900">
                    {product.name}
                  </h2>
                  {product.description && (
                    <p className="mt-1 text-sm text-slate-600">{product.description}</p>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-sm font-semibold text-slate-900">
                    {product.price !== null
                      ? `$${product.price}${product.unit ? ` / ${product.unit}` : ""}`
                      : "Request Quote"}
                  </span>
                  <Link
                    href={`/contact?product=${product.id}`}
                    className="text-sm font-medium text-emerald-700 hover:underline"
                  >
                    Inquire →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
