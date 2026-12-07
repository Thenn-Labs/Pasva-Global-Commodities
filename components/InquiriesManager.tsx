"use client";

import { useState } from "react";
import { ExportExcelButton } from "@/components/ExportExcelButton";
import type { FormSubmission, SubmissionStatus } from "@/types/database";

export function InquiriesManager({
  initialSubmissions,
}: {
  initialSubmissions: FormSubmission[];
}) {
  const [submissions, setSubmissions] = useState<FormSubmission[]>(initialSubmissions);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  const filtered = submissions.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    const itemDate = item.created_at.slice(0, 10);
    if (fromDate && itemDate < fromDate) return false;
    if (toDate && itemDate > toDate) return false;
    return true;
  });

  async function updateStatus(id: number, status: SubmissionStatus) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setSubmissions((prev) => prev.map((s) => (s.id === id ? updated : s)));
    }
  }

  async function deleteSubmission(id: number) {
    if (!confirm("Delete this inquiry?")) return;
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-lg border border-line bg-white p-4">
        <div className="flex flex-wrap gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-moss">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-moss">From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="rounded-lg border border-line px-3 py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-moss">To</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="rounded-lg border border-line px-3 py-1.5 text-sm"
            />
          </div>
        </div>

        <ExportExcelButton status={statusFilter} from={fromDate} to={toDate} />
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-husk text-xs font-medium text-moss">
            <tr>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Company / Product</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-moss">
                  No inquiries match these filters.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="px-4 py-3">
                    <div className="font-medium text-forest">{item.full_name}</div>
                    <div className="text-xs text-moss">{item.email}</div>
                    {item.phone && (
                      <div className="text-xs text-moss">{item.phone}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-forest">{item.company_name || "—"}</div>
                    <div className="text-xs text-saffron-deep">
                      {item.products?.name ?? "General Inquiry"}
                    </div>
                  </td>
                  <td className="max-w-xs px-4 py-3 text-moss">
                    {item.subject && (
                      <div className="font-medium text-forest">{item.subject}</div>
                    )}
                    <p className="line-clamp-3 text-xs">{item.message}</p>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(item.id, e.target.value as SubmissionStatus)
                      }
                      className="rounded-lg border border-line bg-white px-2 py-1 text-xs capitalize"
                    >
                      <option value="new">new</option>
                      <option value="contacted">contacted</option>
                      <option value="closed">closed</option>
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-moss">
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteSubmission(item.id)}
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
