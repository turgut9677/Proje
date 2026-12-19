import { redirect } from "next/navigation";
import { hasAdminSession } from "@/lib/auth";
import { AdminDashboard } from "@/components/admin-dashboard";
import { listContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await hasAdminSession())) redirect("/admin/giris");
  return <AdminDashboard
    initialItems={await listContent()}
    useVercelBlob={Boolean(process.env.VERCEL)}
  />;
}
