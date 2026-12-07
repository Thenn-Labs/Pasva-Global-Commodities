import { createClient } from "@/utils/supabase/server";
import { Navbar } from "@/components/Navbar";
import { InquiryForm } from "@/components/InquiryForm";

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("id, name")
    .eq("is_active", true)
    .order("name", { ascending: true });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900">Send an Inquiry</h1>
        <p className="mt-1 mb-6 text-sm text-slate-600">
          Fill out the form below and our team will get back to you shortly.
        </p>
        <InquiryForm
          products={products ?? []}
          defaultProductId={product ?? ""}
        />
      </main>
    </div>
  );
}
