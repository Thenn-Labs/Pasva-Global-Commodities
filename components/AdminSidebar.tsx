"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/inquiries", label: "Form Records" },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full flex-col justify-between border-b border-slate-200 bg-slate-900 text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="p-5">
        <Link href="/admin" className="block text-base font-bold tracking-tight">
          Pasva Admin
        </Link>
        <p className="mt-1 truncate text-xs text-slate-400">{userEmail}</p>

        <nav className="mt-6 flex flex-wrap gap-1 md:flex-col">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-800 p-4 md:flex-col md:items-stretch">
        <Link
          href="/"
          className="rounded-lg border border-slate-700 px-3 py-2 text-center text-xs font-medium text-slate-300 hover:bg-slate-800"
        >
          View Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg bg-red-600/90 px-3 py-2 text-xs font-semibold text-white hover:bg-red-600"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
