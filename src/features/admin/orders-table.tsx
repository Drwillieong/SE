"use client";

import { usePaginatedQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Money } from "@/components/shared/money";
import { StatusBadge } from "@/components/shared/status-badge";
import { toast } from "sonner";
import Link from "next/link";
import { IntakeForm } from "./intake-form";
import type { Id } from "../../../convex/_generated/dataModel";
import type { FunctionReturnType } from "convex/server";
import { PaymentReviews } from "./payment-reviews";

type Order = FunctionReturnType<typeof api.adminOrders.list>["page"][number];

const advanceStages = ["received", "washing", "drying", "folding", "ready", "out_for_delivery"];

function OrderActions({ order, onAdvance, onPickedUp, onMarkPaid }: {
  order: Order;
  onAdvance: (id: Id<"orders">) => void;
  onPickedUp: (id: Id<"orders">) => void;
  onMarkPaid: (id: Id<"orders">) => Promise<void>;
}) {
  return (
    <div className="flex flex-wrap items-start gap-2">
      {order.paymentMethod === "cash" && order.paymentStatus === "unpaid" && (
        <button
          onClick={() => void onMarkPaid(order._id)}
          className="inline-flex min-h-11 items-center rounded-lg border border-[#E8E4E1] px-3.5 text-xs font-bold text-[#A94F69]"
        >
          Mark as paid
        </button>
      )}
      {order.status === "picked_up" ? (
        <IntakeForm orderId={order._id} />
      ) : order.status === "approved" ? (
        <button onClick={() => onPickedUp(order._id)} className="inline-flex min-h-11 items-center rounded-lg bg-[#D9829A] px-4 text-sm font-bold text-[#303039]">
          Mark picked up
        </button>
      ) : advanceStages.includes(order.status) ? (
        <button onClick={() => onAdvance(order._id)} className="inline-flex min-h-11 items-center rounded-lg bg-[#D9829A] px-4 text-sm font-bold text-[#303039]">
          Advance
        </button>
      ) : null}
    </div>
  );
}

export function OrdersTable() {
  const { results, status, loadMore } = usePaginatedQuery(api.adminOrders.list, { includeArchived: false, includeDeleted: false }, { initialNumItems: 25 });
  const advance = useMutation(api.adminOrders.advance), pickedUp = useMutation(api.adminOrders.markPickedUp), markPaid = useMutation(api.payments.markCashPaid);

  async function move(id: Id<"orders">, action: "advance" | "pickedUp") {
    try {
      if (action === "pickedUp") await pickedUp({ orderId: id });
      else await advance({ orderId: id });
      toast.success(action === "pickedUp" ? "Pickup recorded." : "Order advanced.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update order.");
    }
  }
  async function markCashPaid(id: Id<"orders">) {
    try {
      await markPaid({ orderId: id });
      toast.success("Cash payment recorded.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not record payment.");
    }
  }

  const actions = {
    onAdvance: (id: Id<"orders">) => void move(id, "advance"),
    onPickedUp: (id: Id<"orders">) => void move(id, "pickedUp"),
    onMarkPaid: markCashPaid,
  };

  return (
    <div className="p-4 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-pink-700 sm:text-3xl">Orders</h1>
          <p className="mt-1 text-sm text-slate-500 sm:text-base">Track active laundry through every stage.</p>
        </div>
        <Link href="/admin/orders/new" className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#D9829A] px-4 text-sm font-bold text-[#303039] sm:w-auto">
          New walk-in order
        </Link>
      </div>

      <PaymentReviews />

      {/* Mobile card list */}
      <div className="grid gap-3 md:hidden">
        {results?.map((order) => (
          <article key={order._id} className="workspace-card rounded-2xl border border-[#E8E4E1] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-pink-700">{order.orderNumber}</strong>
              <StatusBadge status={order.status} />
            </div>
            <p className="mt-2 text-sm text-slate-500">
              {order.addressSnapshot.fullName} · Pickup {order.pickupDate} · {order.kilos ? `${order.kilos} kg` : `${order.loads} loads`}
            </p>
            <p className="mt-2 font-heading text-lg font-extrabold text-pink-700">
              <Money cents={order.total} />
            </p>
            <div className="mt-3 border-t border-[#EEEAE7] pt-3">
              <OrderActions order={order} {...actions} />
            </div>
          </article>
        ))}
        {results?.length === 0 && <p className="rounded-2xl border border-[#E8E4E1] bg-white p-8 text-center text-slate-500">No active orders.</p>}
      </div>

      {/* Desktop table */}
      <div className="workspace-card hidden overflow-x-auto rounded-2xl border border-[#E8E4E1] bg-white md:block">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="sticky top-0 bg-[#F3EEEA]">
            <tr>
              {["Order", "Customer", "Pickup", "Loads", "Total", "Status", "Action"].map((label) => (
                <th key={label} className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-pink-700">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results?.map((order) => (
              <tr key={order._id} className="border-t border-[#E8E4E1] align-top">
                <td className="px-4 py-3 font-bold text-pink-700">{order.orderNumber}</td>
                <td className="px-4 py-3">{order.addressSnapshot.fullName}</td>
                <td className="px-4 py-3">{order.pickupDate}</td>
                <td className="px-4 py-3 tabular-nums">{order.kilos ? `${order.kilos} kg` : `${order.loads} loads`}</td>
                <td className="px-4 py-3 font-extrabold text-pink-700"><Money cents={order.total} /></td>
                <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                <td className="px-4 py-3"><OrderActions order={order} {...actions} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {results?.length === 0 && <p className="p-8 text-center text-slate-500">No active orders.</p>}
      </div>

      {status === "CanLoadMore" && (
        <button onClick={() => loadMore(25)} className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-[#E8E4E1] px-4 font-bold text-pink-700">
          Load more
        </button>
      )}
    </div>
  );
}
