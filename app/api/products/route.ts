import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { toSlug } from "@/lib/slug";
import { parseProductPayload } from "@/lib/validators";

export async function GET() {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const { data, error } = await supabase
    .from("products")
    .select("*, categories(id, name, slug)")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const body = (await request.json()) as Record<string, unknown>;
  const payload = parseProductPayload(body, toSlug);

  if (!payload.name || !payload.slug) {
    return NextResponse.json(
      { error: "Product name is required." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("products")
    .insert(payload)
    .select("*, categories(id, name, slug)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data, { status: 201 });
}
