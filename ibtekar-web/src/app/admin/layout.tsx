import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen flex bg-paper">
      <aside className="w-60 bg-navy text-white flex flex-col shrink-0">
        <div className="px-5 py-5 border-b border-white/10">
          <p className="font-mono text-sm font-semibold">Ibtekar Admin</p>
          <p className="text-xs text-white/60 mt-1">{session.user?.name}</p>
          <p className="text-[11px] text-cyan font-mono uppercase">{session.user?.role}</p>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          <Link href="/admin" className="px-3 py-2 rounded-md text-sm hover:bg-white/10">
            Overview
          </Link>
          <Link href="/admin/registrations" className="px-3 py-2 rounded-md text-sm hover:bg-white/10">
            Registrations
          </Link>
          <Link href="/admin/courses" className="px-3 py-2 rounded-md text-sm hover:bg-white/10">
            Courses
          </Link>
          {session.user?.role === "ADMIN" && (
            <Link href="/admin/staff" className="px-3 py-2 rounded-md text-sm hover:bg-white/10">
              Staff Accounts
            </Link>
          )}
        </nav>
        <div className="p-3 border-t border-white/10">
          <SignOutButton />
        </div>
      </aside>
      <div className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-8 py-8">{children}</div>
      </div>
    </div>
  );
}
