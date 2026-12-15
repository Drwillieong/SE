"use client";

import Link from "next/link";
import { usePaginatedQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { StatusBadge } from "@/components/shared/status-badge";
import { Money } from "@/components/shared/money";

export function OrdersList({ history = false }: { history?: boolean }) {
  const active = usePaginatedQuery(api.orders.myOrders, {}, { initialNumItems: 20 });
  const archived = usePaginatedQuery(api.orders.myHistory, { status: undefined, search: undefined }, { initialNumItems: 20 });
  const state = history ? archived : active;

  return (
    <main className="p-4 sm:p-8">
      <h1 className="font-heading text-2xl font-extrabold text-pink-700 sm:text-3xl">{history ? "Order history" : "Your orders"}</h1>
      <div className="mt-6 grid gap-3">
        {state.results?.map((order) => (
          <Link key={order._id} href={`/app/orders/${order._id}`} className="workspace-card block rounded-2xl border border-[#E8E4E1] bg-white p-4 transition hover:border-[#D9829A] sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong className="text-pink-700">{order.orderNumber}</strong>
              <StatusBadge status={order.status} />
            </div>
            <p className="mt-2 text-sm text-slate-500">Pickup {order.pickupDate} · {order.loads} loads · {order.addressSnapshot.barangay}</p>
            <p className="mt-3 font-extrabold text-pink-700"><Money cents={order.total} /></p>
          </Link>
        ))}
      </div>
      {state.results?.length === 0 && <p className="mt-6 rounded-2xl border border-[#E8E4E1] bg-white p-8 text-center text-slate-500">No orders to show yet.</p>}
      {state.status === "CanLoadMore" && (
        <button onClick={() => state.loadMore(20)} className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-[#E8E4E1] px-4 font-bold text-pink-700">
          Load more
        </button>
      )}
    </main>
  );
}
