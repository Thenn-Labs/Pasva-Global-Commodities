"use client";

export function ExportExcelButton({
  status = "all",
  from = "",
  to = "",
}: {
  status?: string;
  from?: string;
  to?: string;
}) {
  const params = new URLSearchParams();
  if (status && status !== "all") params.set("status", status);
  if (from) params.set("from", from);
  if (to) params.set("to", to);

  const href = `/api/export${params.toString() ? `?${params.toString()}` : ""}`;

  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
    >
      Export Excel (.xlsx)
    </a>
  );
}
