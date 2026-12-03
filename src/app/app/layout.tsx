
import Link from "next/link";
import type { ReactNode } from "react";
import { NotificationBell } from "@/components/shared/notification-bell";
import { CustomerNavigation } from "@/components/shared/customer-navigation";
import { requirePageRole } from "@/lib/page-guard";

export default async function CustomerLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requirePageRole(["customer"], true);

  return (
    <div className="workspace-canvas min-h-screen pb-20 text-slate-900 md:pb-0 dark:bg-slate-950 dark:text-slate-100">

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Brand */}
          <Link
            href="/app"
            className="group flex items-center gap-3"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-pink-600 text-sm font-extrabold tracking-tight text-white shadow-sm transition-colors group-hover:bg-pink-700">
              WI
            </span>

            <span className="flex items-baseline gap-1 font-heading text-lg font-extrabold tracking-tight">
              <span className="text-slate-900 dark:text-white">
                Wash It
              </span>
              <span className="text-pink-600">
                Izzy
              </span>
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <NotificationBell />
          </div>
        </div>
      </header>

      {/* Main Application Layout */}
      <div className="mx-auto max-w-[1440px] md:grid md:grid-cols-[240px_minmax(0,1fr)]">

        {/* Desktop Sidebar */}
        <aside className="sticky top-[68px] hidden h-[calc(100vh-68px)] border-r border-slate-200/80 bg-white/70 px-5 py-8 backdrop-blur-sm md:block dark:border-slate-800 dark:bg-slate-950">

          <div className="mb-5 px-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Customer workspace
            </p>
          </div>

          <CustomerNavigation />

          <div className="mt-10 rounded-xl border border-pink-100 bg-pink-50/70 p-4 dark:border-pink-900/40 dark:bg-pink-950/20">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Need assistance?
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
              We're here to help with your laundry needs.
            </p>
          </div>
        </aside>

        {/* Page Content */}
        <main className="min-w-0">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <CustomerNavigation mobile />
      </div>

    </div>
  );
}
