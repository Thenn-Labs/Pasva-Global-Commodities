import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const { data, error } = await supabase
    .from("form_submissions")
    .select("*, products(id, name)")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const body = (await request.json()) as Record<string, unknown>;

  const full_name = String(body.full_name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!full_name || !email || !message) {
    return NextResponse.json(
      { error: "Full name, email, and message are required." },
      { status: 400 }
    );
  }

  const productIdRaw =
    body.product_id === "" || body.product_id === null || body.product_id === undefined
      ? null
      : Number(body.product_id);

  const { error } = await supabase.from("form_submissions").insert({
    full_name,
    email,
    phone: body.phone ? String(body.phone).trim() : null,
    company_name: body.company_name ? String(body.company_name).trim() : null,
    product_id: Number.isFinite(productIdRaw) ? productIdRaw : null,
    subject: body.subject ? String(body.subject).trim() : null,
    message,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ submitted: true }, { status: 201 });
}
