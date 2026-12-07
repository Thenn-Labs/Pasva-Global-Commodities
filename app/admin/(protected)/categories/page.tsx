import { createClient } from "@/utils/supabase/server";
import { CategoryManager } from "@/components/CategoryManager";
import type { Category } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-medium tracking-[-0.02em] text-forest">Product lines</h1>
        <p className="text-sm text-moss">
          Product lines group products on the website, for example Pulses or Spices.
        </p>
      </div>
      <CategoryManager initialCategories={(data ?? []) as Category[]} />
    </div>
  );
}
