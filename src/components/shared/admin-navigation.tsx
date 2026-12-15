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

export function AdminNavigation({ compact = false, bar = false }: { compact?: boolean; bar?: boolean }) {
  const pathname = usePathname();

  if (bar) {
    return (
      <nav aria-label="Shop management" className="flex">
        {links.map(({ label, href, icon: Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 px-1 py-1.5 transition ${active ? "text-[#8E4259]" : "text-[#918A90] hover:text-[#303039]"}`}
            >
              <span className={`grid size-8 place-items-center rounded-xl transition ${active ? "bg-[#F7ECEF] text-[#A94F69]" : ""}`}>
                <Icon size={19} strokeWidth={1.9} />
              </span>
              <span className={`text-[10px] leading-none ${active ? "font-extrabold" : "font-bold"}`}>{label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Shop management" className={compact ? "flex min-w-max gap-2" : "grid gap-1.5"}>
      {links.map(({ label, href, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={compact
              ? `group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border px-3 text-xs font-bold transition ${active ? "border-[#E7C2CC] bg-[#F7ECEF] text-[#8E4259]" : "border-transparent bg-white/65 text-[#77727A] hover:border-[#E8E4E1] hover:bg-white hover:text-[#303039]"}`
              : `group flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${active ? "bg-[#F7ECEF] text-[#8E4259]" : "text-[#68636B] hover:bg-white/75 hover:text-[#303039]"}`}
          >
            <span className={compact
              ? `grid size-6 place-items-center rounded-lg ${active ? "text-[#A94F69]" : "text-[#918A90] group-hover:text-[#A94F69]"}`
              : `grid size-8 place-items-center rounded-lg transition ${active ? "bg-white text-[#A94F69] shadow-sm" : "text-[#918A90] group-hover:bg-white group-hover:text-[#A94F69]"}`}>
              <Icon size={compact ? 15 : 17} strokeWidth={1.9}/>
            </span>
            {label}
            {active && !compact && <span className="ml-auto size-1.5 rounded-full bg-[#D9829A]"/>}
          </Link>
        );
      })}
    </nav>
  );
}
