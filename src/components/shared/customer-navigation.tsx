"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Home, UserRound, WashingMachine, Clock3 } from "lucide-react";
const links = [
  { label: "Home", href: "/app", icon: Home },
  { label: "Book", href: "/app/book", icon: WashingMachine },
  { label: "Orders", href: "/app/orders", icon: ClipboardList },
  { label: "History", href: "/app/history", icon: Clock3 },
  { label: "Profile", href: "/app/profile", icon: UserRound },
];
export function CustomerNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  return <nav aria-label="Customer" className={mobile ? "grid grid-cols-5" : "grid gap-1.5"}>
    {links.map(({ label, href, icon: Icon }) => {
      const active = href === "/app" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
      return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={mobile ? `flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold ${active ? "text-pink-700 dark:text-pink-300" : "text-slate-500"}` : `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold ${active ? "bg-pink-50 text-pink-800 dark:bg-pink-500/10 dark:text-pink-200" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"}`}><Icon size={18} strokeWidth={1.8}/>{label}</Link>;
    })}
  </nav>;
}
