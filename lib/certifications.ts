import { createClient } from "@/utils/supabase/server";
import type { Certification } from "@/types/database";

// Shared by the admin API (create/update) so both validate the same way.
export function parseCertification(body: Record<string, unknown>) {
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 160) : "";
  if (!name) return { error: "Enter the certificate name." } as const;

  const rawUrl = typeof body.website_url === "string" ? body.website_url.trim() : "";
  let website_url: string | null = null;
  if (rawUrl) {
    try {
      const u = new URL(/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`);
      if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
      website_url = u.toString();
    } catch {
      return { error: "Enter a valid website link, for example https://foscos.fssai.gov.in." } as const;
    }
  }

  const image_url = typeof body.image_url === "string" && body.image_url.trim() ? body.image_url.trim() : null;
  const sortRaw = Number(body.sort_order);
  const sort_order = Number.isFinite(sortRaw) ? Math.trunc(sortRaw) : 0;

  return {
    data: { name, image_url, website_url, is_active: body.is_active !== false, sort_order },
  } as const;
}

// Active certificates for the public page, in admin order.
export async function getActiveCertifications() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("certifications")
    .select("id, name, image_url, website_url")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });
  if (error) console.error("[certifications] list failed:", error.message);
  return (data ?? []) as Pick<Certification, "id" | "name" | "image_url" | "website_url">[];
}
