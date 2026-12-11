"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Product lines" },
  { href: "/admin/certifications", label: "Licences" },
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
    <aside className="flex w-full flex-col justify-between bg-forest text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
      <div className="p-5">
        <Link href="/admin" className="block text-lg font-medium tracking-[-0.01em]">
          Pasva admin
        </Link>
        <p className="mt-1 truncate text-xs text-white/60">{userEmail}</p>

        <nav className="mt-8 flex flex-wrap gap-1 md:flex-col">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active ? "bg-white/12 text-white" : "text-white/70 hover:bg-white/6 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-white/10 p-5 text-sm md:flex-col md:items-stretch">
        <Link href="/" className="text-white/70 hover:text-white">
          View website
        </Link>
        <button type="button" onClick={handleLogout} className="text-left text-white/70 hover:text-white">
          Sign out
        </button>
      </div>
    </aside>
  );
}
