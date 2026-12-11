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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  const v = typeof value === "string" ? value.trim() : "";
  return v.slice(0, max);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "The request could not be read. Reload the page and try again." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (text(body.hp_check, 200)) {
    return NextResponse.json({ submitted: true }, { status: 201 });
  }

  const full_name = text(body.full_name, 120);
  const email = text(body.email, 160);
  const message = text(body.message, 2000);

  if (!full_name) {
    return NextResponse.json({ error: "Enter your name." }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address, for example name@company.com." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Tell us the quantity and delivery location." }, { status: 400 });
  }

  const productIdRaw = Number(body.product_id);
  const product_id = Number.isInteger(productIdRaw) && productIdRaw > 0 ? productIdRaw : null;

  const supabase = await createClient();
  const { error } = await supabase.from("form_submissions").insert({
    full_name,
    email,
    phone: text(body.phone, 30) || null,
    company_name: text(body.company_name, 160) || null,
    product_id,
    subject: text(body.subject, 160) || null,
    message,
  });

  if (error) {
    console.error("[inquiries] insert failed:", error.code, error.message);
    return NextResponse.json(
      { error: "The request could not be saved. Try again, or call us directly." },
      { status: 500 }
    );
  }
  return NextResponse.json({ submitted: true }, { status: 201 });
}
