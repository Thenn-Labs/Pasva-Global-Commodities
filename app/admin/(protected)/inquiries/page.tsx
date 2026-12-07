import { createClient } from "@/utils/supabase/server";
import { InquiriesManager } from "@/components/InquiriesManager";
import type { FormSubmission } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("form_submissions")
    .select("*, products(id, name)")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Website Form Records</h1>
        <p className="text-sm text-slate-600">
          Review inquiries submitted from the website, update statuses, and export to Excel.
        </p>
      </div>
      <InquiriesManager initialSubmissions={(data ?? []) as FormSubmission[]} />
    </div>
  );
}
