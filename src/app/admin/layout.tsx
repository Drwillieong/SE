import Link from "next/link";
import type { ReactNode } from "react";
import { Droplets, MapPin } from "lucide-react";
import { NotificationBell } from "@/components/shared/notification-bell";
import { AdminNavigation } from "@/components/shared/admin-navigation";
import { LogoutButton } from "@/components/shared/logout-button";
import { requirePageRole } from "@/lib/page-guard";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requirePageRole(["staff", "admin"]);

  return (
    <div className="workspace-canvas min-h-screen md:grid md:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-[#E8E4E1] bg-[#FBF9F7]/90 px-4 py-6 backdrop-blur md:flex xl:px-5">
        <Link href="/admin" className="flex items-center gap-3 rounded-2xl px-2 py-1 font-heading text-base font-extrabold tracking-tight text-[#303039]">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#D9829A] text-[#303039] shadow-sm"><img src="/logo.png" alt="Wash It Izzy" className="size-6 rounded" /></span>
          <span>Wash It <span className="text-[#A94F69]">Izzy</span><span className="mt-0.5 block font-sans text-[10px] font-bold uppercase tracking-[.14em] text-[#8B858B]">Shop workspace</span></span>
        </Link>

        <div className="mt-10 px-3"><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#A19A9F]">Manage your shop</p></div>
        <div className="mt-3"><AdminNavigation/></div>

        <div className="mt-auto rounded-2xl border border-[#E5E2D9] bg-[#EEF1EB] p-4">
          <span className="grid size-9 place-items-center rounded-xl bg-white/80 text-[#5C6B55]"><MapPin size={17}/></span>
          <strong className="mt-3 block text-sm text-[#303039]">Calamba City</strong>
          <p className="mt-1 text-xs leading-5 text-[#687163]">Your daily laundry operations, all in one place.</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-[#E8E4E1] bg-[#F9F6F3]/95 backdrop-blur-xl">
          <div className="flex h-[62px] items-center justify-between px-4 sm:px-6">
            <Link href="/admin" className="flex items-center gap-2 font-heading text-sm font-extrabold text-[#303039] md:hidden"><span className="grid size-8 place-items-center rounded-xl bg-[#D9829A] text-[#303039]"><img src="/logo.png" alt="Wash It Izzy" className="size-5 rounded" /></span>Wash It <span className="-ml-2 text-[#A94F69]">Izzy</span></Link>
            <div className="hidden items-center gap-2 text-xs font-semibold text-[#8B858B] md:flex"><span>Shop workspace</span><span className="text-[#D0C9C5]">/</span><span className="text-[#48444C]">Operations</span></div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3"><span className="hidden rounded-full bg-[#EEF1EB] px-3 py-1.5 text-[11px] font-bold text-[#5C6B55] sm:inline-flex">Admin workspace</span><NotificationBell admin/><LogoutButton/></div>
          </div>
        </header>
        {children}
        <div aria-hidden="true" className="h-[calc(3.5rem+env(safe-area-inset-bottom))] md:hidden" />
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E4E1] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
          <AdminNavigation bar/>
        </div>
      </div>
    </div>
  );
}
