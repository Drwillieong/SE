import { BadgeCheck, Ban, CircleDot, Droplets, PackageCheck, Shirt, Sparkles, Truck } from "lucide-react";
import type { ReactNode } from "react";

const styles: Record<string, { label: string; className: string; icon: ReactNode }> = {
  requested: { label: "Requested", className: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200", icon: <CircleDot/> },
  approved: { label: "Approved", className: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200", icon: <BadgeCheck/> },
  picked_up: { label: "Picked up", className: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200", icon: <Truck/> },
  received: { label: "Received", className: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200", icon: <PackageCheck/> },
  washing: { label: "Washing", className: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200", icon: <Droplets/> },
  drying: { label: "Drying", className: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200", icon: <Sparkles/> },
  folding: { label: "Folding", className: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200", icon: <Shirt/> },
  ready: { label: "Ready", className: "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200", icon: <PackageCheck/> },
  out_for_delivery: { label: "Out for delivery", className: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200", icon: <Truck/> },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200", icon: <BadgeCheck/> },
  rejected: { label: "Rejected", className: "bg-red-50 text-red-800 dark:bg-red-400/10 dark:text-red-200", icon: <Ban/> },
  cancelled: { label: "Cancelled", className: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200", icon: <Ban/> },
};

export function StatusBadge({ status }: { status: string }) {
  const item = styles[status] ?? styles.requested;
  return <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold [&_svg]:size-3.5 ${item.className}`}>{item.icon}{item.label}</span>;
}
