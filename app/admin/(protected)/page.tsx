import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { ExportExcelButton } from "@/components/ExportExcelButton";
import type { FormSubmission } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalProducts },
    { count: totalCategories },
    { count: totalInquiries },
    { count: newInquiries },
    { data: recentInquiries },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("categories").select("*", { count: "exact", head: true }),
    supabase.from("form_submissions").select("*", { count: "exact", head: true }),
    supabase
      .from("form_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("form_submissions")
      .select("*, products(id, name)")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const submissions = (recentInquiries ?? []) as FormSubmission[];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-medium tracking-[-0.02em] text-forest">Overview</h1>
          <p className="text-sm text-moss">
            Inquiries from the website and the state of your catalog.
          </p>
        </div>
        <ExportExcelButton />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="text-sm text-moss">Products</p>
          <p className="mt-2 text-3xl font-medium text-forest">{totalProducts ?? 0}</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="text-sm text-moss">Product lines</p>
          <p className="mt-2 text-3xl font-medium text-forest">{totalCategories ?? 0}</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="text-sm text-moss">All inquiries</p>
          <p className="mt-2 text-3xl font-medium text-forest">{totalInquiries ?? 0}</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="text-sm text-moss">New inquiries</p>
          <p className="mt-2 text-3xl font-medium text-saffron-deep">{newInquiries ?? 0}</p>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-medium text-forest">Latest inquiries</h2>
          <Link
            href="/admin/inquiries"
            className="text-sm font-medium text-saffron-deep hover:underline"
          >
            Manage all inquiries
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-husk text-xs font-medium text-moss">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-moss">
                    No inquiries yet. They appear here when someone sends the contact form.
                  </td>
                </tr>
              ) : (
                submissions.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 font-medium text-forest">
                      {item.full_name}
                    </td>
                    <td className="px-4 py-3 text-moss">{item.email}</td>
                    <td className="px-4 py-3 text-moss">
                      {item.products?.name ?? "General Inquiry"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-husk px-2.5 py-0.5 text-xs font-medium capitalize text-moss">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-moss">
                      {new Date(item.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
