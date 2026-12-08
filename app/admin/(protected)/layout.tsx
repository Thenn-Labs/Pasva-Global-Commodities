import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { isAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/AdminSidebar";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !(await isAdmin(supabase, user))) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-husk md:flex">
      <AdminSidebar userEmail={user.email ?? "Admin"} />
      <main className="min-w-0 flex-1 p-6 text-forest md:p-10">{children}</main>
    </div>
  );
}
