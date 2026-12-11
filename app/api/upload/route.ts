import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { requireAdmin } from "@/lib/auth";

// Which bucket (and local fallback folder) an upload goes to. Products by default.
const TARGETS = {
  products: { bucket: "product-images", folder: "products" },
  certificates: { bucket: "certificate-images", folder: "certificates" },
} as const;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: NextRequest) {
  const { supabase, unauthorizedResponse } = await requireAdmin();
  if (unauthorizedResponse) return unauthorizedResponse;

  const formData = await request.formData();
  const file = formData.get("file");
  const target = formData.get("target") === "certificates" ? TARGETS.certificates : TARGETS.products;
  const IMAGE_BUCKET = target.bucket;

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "Choose a JPG, PNG, or WebP image." },
      { status: 400 }
    );
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Image is larger than 5 MB." },
      { status: 400 }
    );
  }

  const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  // Try Supabase Storage first if the bucket is configured.
  const { error: uploadError } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(filename, buffer, {
      cacheControl: "31536000",
      contentType: file.type,
      upsert: false,
    });

  if (!uploadError) {
    const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(filename);
    return NextResponse.json({ url: data.publicUrl, storage: "supabase" });
  }

  // Fall back to local public/images/<folder> when Supabase Storage bucket is not set up.
  try {
    const uploadDir = path.join(process.cwd(), "public", "images", target.folder);
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);
    return NextResponse.json({
      url: `/images/${target.folder}/${filename}`,
      storage: "local",
    });
  } catch {
    return NextResponse.json(
      { error: `Upload failed: ${uploadError.message}` },
      { status: 500 }
    );
  }
}
