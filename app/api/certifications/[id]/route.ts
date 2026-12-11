import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { parseCertification } from "@/lib/certifications";

type Context = { params: Promise<{ id: string }> };

async function parseId(context: Context) {
  const n = Number((await context.params).id);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export async function PUT(request: NextRequest, context: Context) {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const id = await parseId(context);
  if (!id) return NextResponse.json({ error: "Invalid certificate id" }, { status: 400 });

  const parsed = parseCertification(await request.json().catch(() => ({})));
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { data, error } = await supabase
    .from("certifications")
    .update(parsed.data)
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

export async function DELETE(_request: NextRequest, context: Context) {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const id = await parseId(context);
  if (!id) return NextResponse.json({ error: "Invalid certificate id" }, { status: 400 });

  const { error } = await supabase.from("certifications").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ deleted: true });
}
