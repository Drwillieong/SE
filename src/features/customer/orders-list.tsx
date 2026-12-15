"use client";

import Link from "next/link";
import { usePaginatedQuery } from "convex/react";
import { ArrowRight, CalendarDays, Layers, MapPin, PackageOpen, Plus } from "lucide-react";
import { api } from "../../../convex/_generated/api";
import { StatusBadge } from "@/components/shared/status-badge";
import { Money } from "@/components/shared/money";

const gridClass = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4";

export function OrdersList({ history = false }: { history?: boolean }) {
  // Only run the query that is actually shown.
  const active = usePaginatedQuery(api.orders.myOrders, history ? "skip" : {}, { initialNumItems: 20 });
  const archived = usePaginatedQuery(
    api.orders.myHistory,
    history ? { status: undefined, search: undefined } : "skip",
    { initialNumItems: 20 },
  );
  const state = history ? archived : active;

  const loadingFirst = state.status === "LoadingFirstPage";
  const orders = state.results ?? [];

  return (
    <main className="mx-auto w-full max-w-[96rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-12 2xl:px-16">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-pink-700 sm:text-3xl lg:text-4xl">
            {history ? "Order history" : "Your orders"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {history ? "Completed and past orders." : "Track your laundry from pickup to delivery."}
          </p>
        </div>
        {!history && (
          <Link
            href="/app/book"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 text-sm font-bold text-white transition hover:bg-pink-700"
          >
            <Plus size={16} /> Book a pickup
          </Link>
        )}
      </header>

      {/* Loading skeleton */}
      {loadingFirst && (
        <div className={`mt-6 ${gridClass}`} aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-slate-100 dark:bg-white/5" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loadingFirst && orders.length === 0 && (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed px-6 py-14 text-center dark:border-white/10">
          <span className="grid size-14 place-items-center rounded-full bg-pink-50 text-pink-600 dark:bg-pink-500/10">
            <PackageOpen size={26} />
          </span>
          <h2 className="mt-4 font-heading text-lg font-extrabold text-slate-800 dark:text-slate-100">No orders to show yet</h2>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            {history ? "Finished orders will show up here." : "When you book a pickup, you’ll be able to follow it here."}
          </p>
          {!history && (
            <Link href="/app/book" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-pink-600 px-5 text-sm font-bold text-white hover:bg-pink-700">
              <Plus size={16} /> Book a pickup
            </Link>
          )}
        </div>
      )}

      {/* Orders grid */}
      {orders.length > 0 && (
        <div className={`mt-6 ${gridClass}`}>
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/app/orders/${order._id}`}
              className="workspace-card group flex flex-col rounded-2xl border bg-white p-4 transition hover:-translate-y-0.5 hover:border-pink-300 hover:shadow-md dark:border-white/10 dark:bg-slate-900 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-pink-700">{order.orderNumber}</strong>
                <StatusBadge status={order.status} />
              </div>

              <dl className="mt-4 space-y-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CalendarDays size={15} className="shrink-0 text-pink-500" />
                  <dt className="sr-only">Pickup date</dt>
                  <dd>Pickup {order.pickupDate}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Layers size={15} className="shrink-0 text-pink-500" />
                  <dt className="sr-only">Loads</dt>
                  <dd>
                    {order.loads} {order.loads === 1 ? "load" : "loads"}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="shrink-0 text-pink-500" />
                  <dt className="sr-only">Barangay</dt>
                  <dd className="truncate">{order.addressSnapshot.barangay}</dd>
                </div>
              </dl>

              <div className="mt-auto flex items-center justify-between border-t pt-4 dark:border-white/10">
                <p className="mt-3 font-extrabold text-pink-700">
                  <Money cents={order.total} />
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-pink-600 transition group-hover:gap-2">
                  View <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {(state.status === "CanLoadMore" || state.status === "LoadingMore") && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => state.loadMore(20)}
            disabled={state.status === "LoadingMore"}
            className="inline-flex min-h-11 items-center rounded-xl border bg-white px-6 text-sm font-bold text-pink-700 transition hover:bg-pink-50 disabled:opacity-50 dark:bg-slate-900 dark:hover:bg-white/5"
          >
            {state.status === "LoadingMore" ? "Loading…" : "Load more"}
          </button>
        </div>
      )}
    </main>
  );
}