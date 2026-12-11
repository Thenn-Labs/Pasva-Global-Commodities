import { createClient } from "@/utils/supabase/server";
import type { FormProduct } from "@/components/InquiryForm";

export interface LineProduct {
  id: number;
  name: string;
  slug: string;
  image_url: string | null;
}

export interface ProductLine {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  products: LineProduct[];
}

type RawLine = Omit<ProductLine, "products"> & {
  products: (LineProduct & { is_active: boolean })[] | null;
};

// Active product lines with their active products, in admin order.
export async function getProductLines(): Promise<ProductLine[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, products(id, name, slug, image_url, is_active)")
    .eq("is_active", true)
    .order("id", { ascending: true });
  if (error) console.error("[catalog] getProductLines failed:", error.message);

  return ((data ?? []) as RawLine[]).map((line) => ({
    ...line,
    products: (line.products ?? [])
      .filter((p) => p.is_active)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(({ id, name, slug, image_url }) => ({ id, name, slug, image_url })),
  }));
}

// Products for the quote form's product select, grouped by line in the form.
export async function getFormProducts(): Promise<FormProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, categories(name)")
    .eq("is_active", true)
    .order("name", { ascending: true });
  if (error) console.error("[catalog] getFormProducts failed:", error.message);

  type Row = { id: number; name: string; categories: { name: string } | { name: string }[] | null };
  return ((data ?? []) as Row[]).map((p) => {
    const cat = Array.isArray(p.categories) ? p.categories[0] : p.categories;
    return { id: p.id, name: p.name, line: cat?.name ?? null };
  });
}
