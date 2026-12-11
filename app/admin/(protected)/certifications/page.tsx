import { createClient } from "@/utils/supabase/server";
import { CertificationManager } from "@/components/CertificationManager";
import type { Certification } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminCertificationsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("certifications")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-medium tracking-[-0.02em] text-forest">Licences</h1>
        <p className="text-sm text-moss">
          Licences and registrations shown on the website&apos;s Licences page. Hidden ones stay here but are not shown.
        </p>
      </div>
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Certificates could not be loaded: {error.message}. If the table is missing, run the certifications
          section of supabase/schema.sql in the Supabase SQL Editor.
        </p>
      )}
      <CertificationManager initialItems={(data ?? []) as Certification[]} />
    </div>
  );
}
