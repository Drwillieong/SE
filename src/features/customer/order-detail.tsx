"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useMutation, useQuery } from "convex/react";
import { ArrowLeft, CalendarDays, Check, Clock, CreditCard, MapPin, Pencil, XCircle } from "lucide-react";
import { toast } from "sonner";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { StatusBadge } from "@/components/shared/status-badge";
import { Money } from "@/components/shared/money";
import { GcashProofForm } from "./gcash-proof-form";

const stages = [
  "requested",
  "approved",
  "picked_up",
  "received",
  "washing",
  "drying",
  "folding",
  "ready",
  "out_for_delivery",
  "completed",
];

const label = (value: string) => value.replaceAll("_", " ");
const formatDateTime = (ms: number) => new Date(ms).toLocaleString("en-PH", { timeZone: "Asia/Manila" });

const cardClass =
  "workspace-card rounded-2xl border bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-slate-900";

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className={cardClass}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-lg font-extrabold text-pink-700">{title}</h2>
        {aside}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function InfoRow({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-pink-50 text-pink-600 dark:bg-pink-500/10">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{title}</p>
        <div className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{children}</div>
      </div>
    </div>
  );
}

export function OrderDetail({ orderId }: { orderId: string }) {
  const detail = useQuery(api.orders.getMine, { orderId: orderId as Id<"orders"> });
  const cancel = useMutation(api.orders.cancel);
  const [cancelling, setCancelling] = useState(false);

  if (detail === undefined) {
    return (
      <main className="mx-auto w-full max-w-[96rem] animate-pulse px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-12" aria-busy="true">
        <div className="h-5 w-32 rounded bg-slate-200 dark:bg-white/10" />
        <div className="mt-4 h-10 w-64 rounded bg-slate-200 dark:bg-white/10" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="h-72 rounded-2xl bg-slate-100 dark:bg-white/5" />
          <div className="h-72 rounded-2xl bg-slate-100 dark:bg-white/5" />
        </div>
      </main>
    );
  }

  if (!detail) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-heading text-2xl font-extrabold text-pink-700">Order not found</h1>
        <p className="mt-2 text-sm text-slate-500">It may have been removed, or it doesn’t belong to your account.</p>
        <Link href="/app/orders" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 font-bold text-pink-700">
          <ArrowLeft size={16} /> Back to orders
        </Link>
      </main>
    );
  }

  const { order, items, photos, history } = detail;
  const current = stages.indexOf(order.status);
  const visibleStages = stages.filter((stage) => stage !== "out_for_delivery" || order.serviceOption === "pickupAndDelivery");
  const photosWithUrl = photos.filter((photo) => photo.url);
  const paymentLabel = order.paymentMethod === "gcash" ? "GCash" : label(String(order.paymentMethod ?? "—"));

  async function handleCancel() {
    if (!window.confirm("Cancel this order? This can’t be undone.")) return;
    setCancelling(true);
    try {
      await cancel({ orderId: order._id, reason: "Cancelled by customer" });
      toast.success("Order cancelled.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not cancel order.");
    } finally {
      setCancelling(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[96rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-12 2xl:px-16">
      {/* Header */}
      <Link href="/app/orders" className="inline-flex items-center gap-1.5 text-sm font-bold text-pink-600 hover:text-pink-700">
        <ArrowLeft size={16} /> Your orders
      </Link>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold text-pink-600">{order.orderNumber}</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-pink-700 sm:text-3xl lg:text-4xl">Order details</h1>
            <StatusBadge status={order.status} />
          </div>
        </div>
        {order.status === "requested" && (
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/app/book?edit=${order._id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-bold text-pink-700 transition hover:bg-pink-50 dark:bg-slate-900 dark:hover:bg-white/5"
            >
              <Pencil size={16} /> Edit order
            </Link>
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-4 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:opacity-50 dark:bg-slate-900 dark:hover:bg-red-500/10"
            >
              <XCircle size={16} /> {cancelling ? "Cancelling…" : "Cancel order"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-8">
        {/* Sidebar: summary + payment (first in DOM so it shows first on mobile) */}
        <aside className="space-y-6 lg:col-start-2 lg:row-start-1 lg:sticky lg:top-6">
          <section className={cardClass}>
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Total</p>
            <p className="mt-1 font-heading text-3xl font-extrabold text-pink-700">
              <Money cents={order.total} />
            </p>
            <div className="mt-5 space-y-4 border-t pt-5 dark:border-white/10">
              <InfoRow icon={<CalendarDays size={16} />} title="Pickup date">
                {order.pickupDate}
              </InfoRow>
              <InfoRow icon={<MapPin size={16} />} title="Pickup address">
                {order.addressSnapshot.street}, {order.addressSnapshot.barangay}
              </InfoRow>
              {order.estimatedReadyAt && (
                <InfoRow icon={<Clock size={16} />} title="Estimated ready">
                  {formatDateTime(order.estimatedReadyAt)}
                </InfoRow>
              )}
              <InfoRow icon={<CreditCard size={16} />} title="Payment">
                <span className="capitalize">{paymentLabel}</span>
              </InfoRow>
            </div>
          </section>

          {order.paymentMethod === "gcash" && <GcashProofForm orderId={order._id} total={order.total} />}
        </aside>

        {/* Main column */}
        <div className="space-y-6 lg:col-start-1 lg:row-start-1">
          <Section title="Progress">
            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {visibleStages.map((stage, index) => {
                const position = stages.indexOf(stage);
                const done = position < current;
                const active = position === current;
                return (
                  <li
                    key={stage}
                    aria-current={active ? "step" : undefined}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 text-sm capitalize ${
                      active
                        ? "border-pink-300 bg-pink-50 font-bold text-pink-700 ring-2 ring-pink-200 dark:border-pink-500/40 dark:bg-pink-500/10 dark:ring-pink-500/20"
                        : done
                          ? "border-transparent bg-pink-50/70 font-semibold text-pink-700 dark:bg-pink-500/10"
                          : "border-transparent bg-slate-50 text-slate-400 dark:bg-white/5"
                    }`}
                  >
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        done || active ? "bg-pink-600 text-white" : "bg-slate-200 text-slate-500 dark:bg-white/10"
                      }`}
                    >
                      {done ? <Check size={14} /> : index + 1}
                    </span>
                    <span className="min-w-0 leading-tight">{label(stage)}</span>
                  </li>
                );
              })}
            </ol>
          </Section>

          <Section title="Items" aside={<span className="text-sm text-slate-500">{items.length} {items.length === 1 ? "item" : "items"}</span>}>
            <ul className="divide-y dark:divide-white/10">
              {items.map((item) => (
                <li key={item._id} className="flex items-center justify-between gap-4 py-3 text-sm first:pt-0">
                  <span className="min-w-0 font-semibold text-slate-700 dark:text-slate-200">
                    {item.name} <span className="font-normal text-slate-400">× {item.quantity}</span>
                  </span>
                  <Money cents={item.subtotal} />
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-center justify-between border-t pt-4 font-extrabold text-pink-700 dark:border-white/10">
              Total <Money cents={order.total} />
            </p>
          </Section>

          <div className="grid items-start gap-6 xl:grid-cols-2">
            <Section title="Photos" aside={photosWithUrl.length > 0 ? <span className="text-sm text-slate-500">{photosWithUrl.length}</span> : undefined}>
              {photosWithUrl.length === 0 ? (
                <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500 dark:bg-white/5">No photos yet.</p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-3 2xl:grid-cols-4">
                  {photos.map(
                    (photo) =>
                      photo.url && (
                        <a key={photo._id} href={photo.url} target="_blank" rel="noreferrer" className="group block">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.url}
                            alt={`${photo.kind} laundry`}
                            className="aspect-square w-full rounded-xl object-cover transition group-hover:opacity-90"
                          />
                          <span className="mt-1 block text-xs font-semibold capitalize text-slate-500">{photo.kind}</span>
                        </a>
                      ),
                  )}
                </div>
              )}
            </Section>

            <Section title="Updates">
              {history.length === 0 ? (
                <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500 dark:bg-white/5">No updates yet.</p>
              ) : (
                <ol className="space-y-5 border-l-2 border-pink-200 pl-5 dark:border-pink-500/30">
                  {history.map((item) => (
                    <li key={item._id} className="relative text-sm">
                      <span className="absolute -left-[1.72rem] top-1 size-3 rounded-full border-2 border-white bg-pink-500 dark:border-slate-900" />
                      <strong className="capitalize text-slate-800 dark:text-slate-100">{label(item.to)}</strong>
                      <p className="text-xs text-slate-400">{formatDateTime(item._creationTime)}</p>
                      {item.note && <p className="mt-1 text-slate-500">{item.note}</p>}
                    </li>
                  ))}
                </ol>
              )}
            </Section>
          </div>
        </div>
      </div>
    </main>
  );
}