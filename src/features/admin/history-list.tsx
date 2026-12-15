"use client";

import { usePaginatedQuery, useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { StatusBadge } from "@/components/shared/status-badge";
import { toast } from "sonner";

export function AdminHistoryList() {
  const { results, status, loadMore } = usePaginatedQuery(api.adminOrders.list, { includeArchived: true, includeDeleted: false }, { initialNumItems: 30 });
  const me = useQuery(api.users.me, {}), restore = useMutation(api.adminOrders.restore), softDelete = useMutation(api.adminOrders.softDelete), purge = useMutation(api.adminOrders.purge);
  const history = results?.filter((order) => order.status === "completed" || order.status === "rejected" || order.status === "cancelled" || order.archivedAt !== undefined);

  async function act(action: "restore" | "delete" | "purge", id: Id<"orders">) {
    if (action === "purge" && !window.confirm("Permanently delete this order and its photos? This cannot be undone.")) return;
    try {
      if (action === "restore") await restore({ orderId: id });
      else if (action === "delete") await softDelete({ orderId: id });
      else await purge({ orderId: id });
      toast.success(action === "restore" ? "Order restored." : action === "delete" ? "Order hidden from history." : "Order permanently deleted.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Action failed.");
    }
  }

  return (
    <main className="p-4 sm:p-8">
      <h1 className="font-heading text-2xl font-extrabold sm:text-3xl">History &amp; archive</h1>
      <p className="mt-1 text-sm text-slate-500 sm:text-base">Completed, rejected, cancelled and archived orders.</p>
      <div className="mt-6 grid gap-3">
        {history?.map((order) => (
          <article key={order._id} className="workspace-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-4 dark:border-white/10 dark:bg-slate-900 sm:p-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <strong>{order.orderNumber}</strong>
                <StatusBadge status={order.status} />
              </div>
              <p className="mt-2 text-sm text-slate-500">{order.addressSnapshot.fullName} · {order.pickupDate} · {order.addressSnapshot.barangay}</p>
            </div>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <button onClick={() => void act("restore", order._id)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border px-3.5 text-sm font-bold sm:flex-none">Restore</button>
              <button onClick={() => void act("delete", order._id)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border px-3.5 text-sm font-bold sm:flex-none">Hide</button>
              {me?.user.role === "admin" && <button onClick={() => void act("purge", order._id)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-red-600 px-3.5 text-sm font-bold text-white sm:flex-none">Purge</button>}
            </div>
          </article>
        ))}
      </div>
      {history?.length === 0 && <p className="mt-6 rounded-2xl border p-8 text-center text-slate-500">No archived orders.</p>}
      {status === "CanLoadMore" && (
        <button onClick={() => loadMore(30)} className="mt-4 inline-flex min-h-11 items-center rounded-xl border px-4 font-bold">
          Load more
        </button>
      )}
    </main>
  );
}
