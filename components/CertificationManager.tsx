"use client";

import { useState } from "react";
import type { Certification } from "@/types/database";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const input =
  "w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-forest focus:outline-none";

function byOrder(a: Certification, b: Certification) {
  return a.sort_order - b.sort_order || a.id - b.id;
}

export function CertificationManager({ initialItems }: { initialItems: Certification[] }) {
  const [items, setItems] = useState<Certification[]>([...initialItems].sort(byOrder));
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function resetForm() {
    setEditingId(null);
    setName("");
    setImageUrl("");
    setWebsiteUrl("");
    setSortOrder("0");
    setIsActive(true);
    setError(null);
  }

  function startEdit(c: Certification) {
    setEditingId(c.id);
    setName(c.name);
    setImageUrl(c.image_url ?? "");
    setWebsiteUrl(c.website_url ?? "");
    setSortOrder(String(c.sort_order));
    setIsActive(c.is_active);
    setError(null);
  }

  async function handleImageUpload(file: File) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPG, PNG or WebP image.");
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
      formData.append("target", "certificates");
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "The image was not uploaded. Try again.");
        return;
      }
      setImageUrl(data.url);
    } catch {
      setError("The image was not uploaded because the connection failed. Try again.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(editingId ? `/api/certifications/${editingId}` : "/api/certifications", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          image_url: imageUrl || null,
          website_url: websiteUrl || null,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "The certificate was not saved. Try again.");
        return;
      }
      setItems((prev) =>
        (editingId ? prev.map((c) => (c.id === editingId ? data : c)) : [...prev, data]).sort(byOrder)
      );
      resetForm();
    } catch {
      setError("The certificate was not saved because the connection failed. Try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(c: Certification) {
    if (!confirm(`Delete "${c.name}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/certifications/${c.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== c.id));
      if (editingId === c.id) resetForm();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "The certificate was not deleted. Try again.");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={handleSubmit} className="h-fit space-y-4 rounded-lg border border-line bg-white p-5">
        <h2 className="text-base font-semibold text-forest">
          {editingId ? "Edit certificate" : "Add certificate"}
        </h2>

        <div>
          <label htmlFor="cert-name" className="mb-1 block text-xs font-medium text-moss">Name *</label>
          <input
            id="cert-name"
            type="text"
            required
            maxLength={160}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="FSSAI licence"
            className={input}
          />
        </div>

        <div>
          <span className="mb-1 block text-xs font-medium text-moss">Certificate image</span>
          <div className="flex items-center gap-3">
            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-husk">
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imageUrl} alt="" className="h-full w-full object-contain" />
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
        </div>

        <div>
          <label htmlFor="cert-url" className="mb-1 block text-xs font-medium text-moss">
            Verification website
          </label>
          <input
            id="cert-url"
            type="url"
            inputMode="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://foscos.fssai.gov.in"
            className={input}
          />
        </div>

        <div>
          <label htmlFor="cert-order" className="mb-1 block text-xs font-medium text-moss">
            Display order (lower shows first)
          </label>
          <input
            id="cert-order"
            type="number"
            step={1}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className={input}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-moss">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded border-line"
          />
          Show on website
        </label>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Save changes" : "Add certificate"}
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
              <th className="px-4 py-3">Certificate</th>
              <th className="px-4 py-3">Website</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-moss">
                  No certificates yet. Add your first licence with the form.
                </td>
              </tr>
            ) : (
              items.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-10 shrink-0 overflow-hidden rounded border border-line bg-husk">
                        {c.image_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.image_url} alt="" className="h-full w-full object-contain" />
                        )}
                      </div>
                      <span className="font-medium text-forest">{c.name}</span>
                    </div>
                  </td>
                  <td className="max-w-[14rem] truncate px-4 py-3 text-moss">
                    {c.website_url ? (
                      <a href={c.website_url} target="_blank" rel="noreferrer" className="hover:underline">
                        {new URL(c.website_url).hostname}
                      </a>
                    ) : (
                      "None"
                    )}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-moss">{c.sort_order}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        c.is_active ? "bg-[#e6eedf] text-forest" : "bg-husk text-moss"
                      }`}
                    >
                      {c.is_active ? "Shown" : "Hidden"}
                    </span>
                  </td>
                  <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(c)}
                      className="text-xs font-medium text-saffron-deep hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(c)}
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
