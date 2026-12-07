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
        <h1 className="text-2xl font-bold text-slate-900">Categories</h1>
        <p className="text-sm text-slate-600">
          Add, update, or remove product categories.
        </p>
      </div>
      <CategoryManager initialCategories={(data ?? []) as Category[]} />
    </div>
  );
}
