"use client";

import { useQuery } from "convex/react";
import { useState } from "react";
import { Activity, AlertCircle, CalendarDays, CheckCircle2, CircleDollarSign, ClipboardCheck, Clock3, PackageCheck, Users, WashingMachine } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { Money } from "@/components/shared/money";

const labels = {
  todayPickups: "Today’s pickups",
  pendingApprovals: "Pending approvals",
  inProgress: "In progress",
  ready: "Ready for return",
};

const metricStyle = {
  rose: { icon: "bg-[#F7ECEF] text-[#A94F69]", bar: "bg-[#D9829A]" },
  sage: { icon: "bg-[#EEF1EB] text-[#5C6B55]", bar: "bg-[#A8B8A0]" },
  amber: { icon: "bg-[#F5EFE3] text-[#94713A]", bar: "bg-[#D6B77D]" },
  blue: { icon: "bg-[#EAF0F1] text-[#587B88]", bar: "bg-[#8EAEB5]" },
};

export function AdminDashboard() {
  const me = useQuery(api.users.me, {});
  const [range, setRange] = useState<"1d" | "7d" | "30d" | "90d">("7d");
  const admin = me?.user.role === "admin";
  const analytics = useQuery(api.analytics.dashboard, admin ? { range } : "skip");
  const operations = useQuery(api.analytics.operations, !admin ? {} : "skip");
  const metrics = admin ? analytics : operations;

  if (me === undefined || metrics === undefined) {
    return <main className="mx-auto max-w-7xl p-5 sm:p-8"><div className="h-36 animate-pulse rounded-3xl bg-[#F0ECE8]"/><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0,1,2].map((item)=><div key={item} className="h-32 animate-pulse rounded-2xl bg-white"/>)}</div></main>;
  }

  const cards = admin && analytics
    ? [
        { label: "Revenue", value: <Money cents={analytics.revenue}/>, icon: CircleDollarSign, tone: "rose" as const },
        { label: "Completed orders", value: analytics.completedOrders, icon: CheckCircle2, tone: "sage" as const },
        { label: "Average order value", value: <Money cents={analytics.averageOrderValue}/>, icon: Activity, tone: "blue" as const },
        { label: labels.todayPickups, value: analytics.todayPickups, icon: CalendarDays, tone: "rose" as const },
        { label: labels.pendingApprovals, value: analytics.pendingApprovals, icon: ClipboardCheck, tone: "amber" as const },
        { label: labels.inProgress, value: analytics.inProgress, icon: WashingMachine, tone: "blue" as const },
        { label: labels.ready, value: analytics.ready, icon: PackageCheck, tone: "sage" as const },
        { label: "Unpaid completed", value: analytics.unpaidCompleted, icon: CircleDollarSign, tone: "amber" as const },
        { label: "GCash awaiting review", value: analytics.gcashAwaitingReview, icon: Clock3, tone: "rose" as const },
      ]
    : [
        { label: labels.todayPickups, value: operations?.todayPickups ?? 0, icon: CalendarDays, tone: "rose" as const },
        { label: labels.pendingApprovals, value: operations?.pendingApprovals ?? 0, icon: ClipboardCheck, tone: "amber" as const },
        { label: labels.inProgress, value: operations?.inProgress ?? 0, icon: WashingMachine, tone: "blue" as const },
        { label: labels.ready, value: operations?.ready ?? 0, icon: PackageCheck, tone: "sage" as const },
      ];

  const maxRevenue = admin && analytics ? Math.max(...analytics.revenueSeries.map((day) => day.revenue), 1) : 1;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-7 sm:py-9 lg:px-9">
      <section className="relative isolate overflow-hidden rounded-[1.8rem] border border-[#E7DDD8] bg-white px-5 py-6 shadow-[0_14px_44px_-30px_rgba(48,48,57,.28)] sm:px-8 sm:py-8">
        <div aria-hidden="true" className="absolute -right-12 -top-24 -z-10 size-64 rounded-full bg-[#F4E5E8] sm:size-80"/>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#EEF1EB] px-3 py-1.5 text-xs font-bold text-[#5C6B55]"><span className="size-1.5 rounded-full bg-[#7D9A74]"/> Shop workspace</p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-.04em] text-[#303039] sm:text-4xl">{admin ? "Dashboard" : "Operations"}</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77727A]">{admin ? "A clear view of shop performance and the work that needs attention." : "Today’s pickups and laundry progress, all in one place."}</p>
          </div>
          {admin && <label className="grid gap-1.5 text-xs font-bold text-[#68636B]">Report period<select value={range} onChange={(event) => setRange(event.target.value as typeof range)} className="h-11 min-w-40 rounded-xl border border-[#E8E4E1] bg-[#FCFBFA] px-3 text-sm font-semibold text-[#303039] focus:border-[#C8768D]"><option value="1d">Today</option><option value="7d">Last 7 days</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option></select></label>}
        </div>
      </section>

      <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3" aria-label="Shop metrics">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <article key={label} className="group rounded-2xl border border-[#E8E4E1] bg-white p-4 shadow-[0_8px_26px_-22px_rgba(48,48,57,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-26px_rgba(48,48,57,.32)] sm:p-5">
            <div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold text-[#77727A]">{label}</p><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${metricStyle[tone].icon}`}><Icon size={19} strokeWidth={1.9}/></span></div>
            <p className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#303039]">{value}</p>
            <div className="mt-4 flex items-center gap-1.5 border-t border-[#F0ECE8] pt-3 text-[11px] font-semibold text-[#8B858B]"><span className={`size-1.5 rounded-full ${metricStyle[tone].bar}`}/>Live shop data</div>
          </article>
        ))}
      </section>

      {admin && analytics && <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <section className="rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-[0_8px_26px_-22px_rgba(48,48,57,.35)] sm:p-6" aria-labelledby="revenue-heading">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.12em] text-[#A94F69]">Sales overview</p><h2 id="revenue-heading" className="mt-1 font-heading text-xl font-extrabold">Revenue</h2></div><span className="rounded-full bg-[#F7ECEF] px-3 py-1.5 text-xs font-bold text-[#8E4259]">{range === "1d" ? "Today" : `Last ${range.slice(0, -1)} days`}</span></div>
          {analytics.revenueSeries.length > 0 ? <div className="mt-6 overflow-x-auto" role="img" aria-label="Revenue by day"><div className="flex h-48 min-w-[560px] gap-3 sm:min-w-0">
            {analytics.revenueSeries.map((day) => <div key={day.date} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2 text-center"><div className="flex h-32 w-full items-end overflow-hidden rounded-t-lg bg-[#F7F3F0]"><div className="w-full rounded-t-lg bg-[#D9829A] transition-all" style={{height: `${Math.max((day.revenue / maxRevenue) * 100, 5)}%`}} title={`${day.date}: ${day.revenue}`}/></div><span className="w-full truncate text-[10px] font-medium text-[#77727A] sm:text-xs">{day.date}</span><strong className="hidden text-[10px] text-[#48444C] sm:block"><Money cents={day.revenue}/></strong></div>)}
          </div></div> : <p className="mt-6 rounded-2xl bg-[#F7F3F0] p-6 text-center text-sm text-[#77727A]">No revenue activity for this period.</p>}
        </section>

        <section className="rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-[0_8px_26px_-22px_rgba(48,48,57,.35)] sm:p-6" aria-labelledby="attention-heading">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#F5EFE3] text-[#94713A]"><AlertCircle size={19}/></span><div><p className="text-xs font-bold uppercase tracking-[.12em] text-[#94713A]">Operations</p><h2 id="attention-heading" className="font-heading text-xl font-extrabold">Needs attention</h2></div></div>
          {analytics.needsAttention.length > 0 ? <ul className="mt-5 grid gap-2">{analytics.needsAttention.map((item) => <li key={item.type} className="flex items-center justify-between gap-3 rounded-xl border border-[#EEEAE7] bg-[#FCFBFA] px-4 py-3 text-sm"><span className="capitalize text-[#68636B]">{item.type.replaceAll(/([A-Z])/g, " $1")}</span><span className="min-w-8 rounded-full bg-[#F1DEE3] px-2 py-1 text-center font-extrabold text-[#8E4259]">{item.count}</span></li>)}</ul> : <div className="mt-5 rounded-2xl bg-[#EEF1EB] p-5 text-sm text-[#5C6B55]"><CheckCircle2 size={18} className="mb-2"/>Everything is caught up.</div>}
          <div className="mt-5 flex items-center gap-2 border-t border-[#EEEAE7] pt-4 text-xs text-[#77727A]"><Users size={15}/> Shop activity updates as orders change.</div>
        </section>
      </div>}
    </main>
  );
}
