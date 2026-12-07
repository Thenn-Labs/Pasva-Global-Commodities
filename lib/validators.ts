export function parseProductPayload(body: Record<string, unknown>, toSlugFn: (v: string) => string) {
  const name = String(body.name ?? "").trim();
  const slug = String(body.slug ?? "").trim() || toSlugFn(name);
  const categoryId =
    body.category_id === "" || body.category_id === null || body.category_id === undefined
      ? null
      : Number(body.category_id);
  const price =
    body.price === "" || body.price === null || body.price === undefined
      ? null
      : Number(body.price);

  return {
    name,
    slug,
    category_id: Number.isFinite(categoryId) ? categoryId : null,
    description: body.description ? String(body.description).trim() : null,
    price: Number.isFinite(price) ? price : null,
    unit: body.unit ? String(body.unit).trim() : null,
    image_url: body.image_url ? String(body.image_url).trim() : null,
    is_active: Boolean(body.is_active ?? true),
  };
}
