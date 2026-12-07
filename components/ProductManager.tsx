"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/site";
import type { Category, Product } from "@/types/database";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function ProductManager({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [unit, setUnit] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleImageUpload(file: File) {
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("The image is larger than 5 MB. Choose a smaller file.");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return;
      }
      setImageUrl(data.url);
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  }

  function resetForm() {
    setEditingId(null);
    setName("");
    setSlug("");
    setCategoryId("");
    setPrice("");
    setUnit("");
    setImageUrl("");
    setDescription("");
    setIsActive(true);
    setError(null);
  }

  function startEdit(p: Product) {
    setEditingId(p.id);
    setName(p.name);
    setSlug(p.slug);
    setCategoryId(p.category_id ? String(p.category_id) : "");
    setPrice(p.price !== null ? String(p.price) : "");
    setUnit(p.unit ?? "");
    setImageUrl(p.image_url ?? "");
    setDescription(p.description ?? "");
    setIsActive(p.is_active);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug: slug || undefined,
          category_id: categoryId || null,
          price: price === "" ? null : Number(price),
          unit: unit || null,
          image_url: imageUrl || null,
          description: description || null,
          is_active: isActive,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save product.");
        return;
      }

      if (editingId) {
        setProducts((prev) => prev.map((p) => (p.id === editingId ? data : p)));
      } else {
        setProducts((prev) => [data, ...prev]);
      }
      resetForm();
    } catch {
      setError("Network error while saving product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this product? It is removed from the website.")) return;

    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit}
        className="h-fit space-y-4 rounded-lg border border-line bg-white p-5"
      >
        <h2 className="text-base font-semibold text-forest">
          {editingId ? "Edit product" : "Add product"}
        </h2>

        <div>
          <label className="mb-1 block text-xs font-medium text-moss">Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Turmeric Fingers"
            className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-moss">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
          >
            <option value="">Uncategorized</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-moss">Price (INR)</label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Empty shows Price on request"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-moss">Unit</label>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="MT / kg"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-moss">
            Slug (auto-generated if empty)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="turmeric-fingers"
            className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-1 block text-xs font-medium text-moss">Product image</span>
          <div className="flex items-center gap-3">
            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-md bg-husk">
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="flex flex-col items-start gap-1">
              <label className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm text-forest hover:border-forest">
                {uploading ? "Uploading..." : imageUrl ? "Replace image" : "Upload image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file);
                    e.target.value = "";
                  }}
                />
              </label>
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="text-xs text-moss underline underline-offset-2 hover:text-forest"
                >
                  Remove image
                </button>
              )}
            </div>
          </div>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Or paste an image URL"
            aria-label="Image URL"
            className="mt-2 w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-moss">Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-moss">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded border-line"
          />
          Active on website
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Save changes" : "Add product"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-line px-3 py-2 text-sm text-moss hover:bg-husk"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-x-auto rounded-lg border border-line bg-white lg:col-span-2">
        <table className="w-full text-left text-sm">
          <thead className="bg-husk text-xs font-medium text-moss">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-moss">
                  No products yet. Add one with the form.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-medium text-forest">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-12 shrink-0 overflow-hidden rounded bg-husk">
                        {p.image_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image_url} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                      {p.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-moss">
                    {p.categories?.name ?? "Uncategorized"}
                  </td>
                  <td className="px-4 py-3 text-moss">
                    {formatPrice(p.price, p.unit)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        p.is_active
                          ? "bg-[#e6eedf] text-forest"
                          : "bg-husk text-moss"
                      }`}
                    >
                      {p.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="space-x-3 px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="text-xs font-medium text-saffron-deep hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="text-xs font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
