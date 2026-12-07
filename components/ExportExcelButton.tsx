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
      className="inline-flex items-center gap-2 rounded-md bg-forest px-4 py-2.5 text-sm font-medium text-white hover:bg-forest-deep"
    >
      Export to Excel
    </a>
  );
}
