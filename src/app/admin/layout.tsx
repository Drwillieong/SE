import Link from "next/link";
import type { ReactNode } from "react";
import { NotificationBell } from "@/components/shared/notification-bell";
import { AdminNavigation } from "@/components/shared/admin-navigation";
import { requirePageRole } from "@/lib/page-guard";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requirePageRole(["staff", "admin"]);
  return <div className="workspace-canvas min-h-screen md:grid md:grid-cols-[232px_minmax(0,1fr)]">
    <aside className="hidden border-r border-slate-200 bg-white/70 px-4 py-6 backdrop-blur-sm md:block dark:border-white/10 dark:bg-slate-950">
      <Link href="/admin" className="flex items-center gap-2 px-2 font-heading text-lg font-extrabold tracking-tight"><span className="grid size-8 place-items-center rounded-lg bg-pink-600 text-sm text-white">WI</span><span>Wash It <span className="text-pink-600">Izzy</span></span></Link>
      <p className="mb-3 mt-9 px-3 text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Shop workspace</p>
      <AdminNavigation />
      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 text-slate-500 dark:border-white/10 dark:bg-white/[.03]"><strong className="block text-slate-700 dark:text-slate-200">Calamba City</strong>Manage daily laundry operations.</div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-slate-950/95">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Link href="/admin" className="font-heading text-base font-extrabold md:hidden">Wash It <span className="text-pink-600">Izzy</span></Link>
          <p className="hidden text-sm font-semibold text-slate-500 md:block">Shop workspace <span className="mx-2 text-slate-300">/</span> Operations</p>
          <div className="ml-auto"><NotificationBell admin /></div>
        </div>
        <div className="border-t border-slate-100 px-3 py-2 md:hidden dark:border-white/10"><div className="overflow-x-auto"><div className="min-w-max"><AdminNavigation compact /></div></div></div>
      </header>
      {children}
    </div>
  </div>;
}
