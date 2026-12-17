import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/admin-session";
import { listPages } from "@/lib/content/store";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const dynamic = "force-dynamic";

export default async function CmsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  return (
    <div className="min-h-screen lg:flex">
      <AdminSidebar pages={listPages()} />
      <div className="min-w-0 flex-1 overflow-x-hidden">{children}</div>
    </div>
  );
}
