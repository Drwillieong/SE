"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Archive, CalendarDays, ClipboardList, Settings, Users } from "lucide-react";

const links = [
  { label: "Overview", href: "/admin", icon: Activity },
  { label: "Bookings", href: "/admin/bookings", icon: CalendarDays },
  { label: "Orders", href: "/admin/orders", icon: ClipboardList },
  { label: "History", href: "/admin/history", icon: Archive },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminNavigation({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  return <nav aria-label="Shop management" className={compact ? "flex gap-1.5" : "grid gap-1.5"}>
    {links.map(({ label, href, icon: Icon }) => {
      const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
      return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition sm:text-sm ${active ? "bg-pink-50 text-pink-800 dark:bg-pink-500/10 dark:text-pink-200" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5"}`}>
        <Icon size={16} strokeWidth={1.8}/>{label}{active && !compact && <span className="ml-auto size-1.5 rounded-full bg-pink-600"/>}
      </Link>;
    })}
  </nav>;
}
