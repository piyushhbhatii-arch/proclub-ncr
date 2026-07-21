import type { Metadata } from "next";
import { isAuthed } from "@/lib/admin-store";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminShell from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false },
};

// Admin is a server-rendered, session-gated area (excluded from static export).
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAuthed();
  if (!authed) return <AdminLogin />;
  return <AdminShell>{children}</AdminShell>;
}
