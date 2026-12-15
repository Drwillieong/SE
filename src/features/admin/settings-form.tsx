"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import type { FunctionReturnType } from "convex/server";
import { toast } from "sonner";

type Settings = Exclude<FunctionReturnType<typeof api.adminSettings.get>, null>;

const inputClass = "min-h-11 w-full rounded-lg border bg-white px-3 py-2 dark:bg-slate-950";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="workspace-card grid gap-4 rounded-2xl border bg-white p-4 sm:grid-cols-2 sm:p-5 dark:border-white/10 dark:bg-slate-900">
      <h2 className="font-bold sm:col-span-2">{title}</h2>
      {children}
    </section>
  );
}

export function SettingsForm() {
  const data = useQuery(api.adminSettings.get, {});
  const save = useMutation(api.adminSettings.save);
  const [form, setForm] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (data) setForm(data); }, [data]);

  if (data === undefined || !form) return <p className="p-6 text-slate-500">Loading settings…</p>;

  const field = (label: string, value: string | number, onChange: (v: string) => void, type = "text") => (
    <label className="grid gap-1.5 text-sm font-medium">
      {label}
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </label>
  );
  const setShop = (key: keyof Settings["shop"], value: string) => setForm({ ...form, shop: { ...form.shop, [key]: value } });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await save({
        shop: form!.shop,
        gcashNumber: form!.gcashNumber,
        gcashAccountName: form!.gcashAccountName,
        dailyLimit: form!.dailyLimit,
        maxLoads: form!.maxLoads,
        advanceBookingDays: form!.advanceBookingDays,
        autoArchiveDays: form!.autoArchiveDays,
        stageMinutes: form!.stageMinutes,
        rushSurcharge: form!.rushSurcharge ?? 5000,
        rushTurnaroundHours: form!.rushTurnaroundHours ?? 24,
      });
      toast.success("Settings saved.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save settings.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-5xl space-y-5 p-4 sm:p-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold sm:text-3xl">Shop settings</h1>
        <p className="mt-1 text-sm text-slate-500 sm:text-base">Updates apply to booking capacity, payment instructions and shop contact details.</p>
      </div>

      <Section title="Shop information">
        {field("Shop name", form.shop.name, (v) => setShop("name", v))}
        {field("Phone", form.shop.phone, (v) => setShop("phone", v))}
        {field("Address", form.shop.address, (v) => setShop("address", v))}
        {field("Hours", form.shop.hours, (v) => setShop("hours", v))}
        {field("Facebook URL", form.shop.facebookUrl ?? "", (v) => setShop("facebookUrl", v))}
      </Section>

      <Section title="Payments and rush orders">
        {field("GCash number", form.gcashNumber, (v) => setForm({ ...form, gcashNumber: v }))}
        {field("GCash account name", form.gcashAccountName, (v) => setForm({ ...form, gcashAccountName: v }))}
        {field("Rush surcharge (centavos)", form.rushSurcharge ?? 5000, (v) => setForm({ ...form, rushSurcharge: Number(v) }), "number")}
        {field("Rush turnaround (hours)", form.rushTurnaroundHours ?? 24, (v) => setForm({ ...form, rushTurnaroundHours: Number(v) }), "number")}
      </Section>

      <Section title="Capacity and operations">
        {field("Daily booking limit", form.dailyLimit, (v) => setForm({ ...form, dailyLimit: Number(v) }), "number")}
        {field("Maximum loads per booking", form.maxLoads, (v) => setForm({ ...form, maxLoads: Number(v) }), "number")}
        {field("Advance booking days", form.advanceBookingDays, (v) => setForm({ ...form, advanceBookingDays: Number(v) }), "number")}
        {field("Auto archive after days (0 disables)", form.autoArchiveDays, (v) => setForm({ ...form, autoArchiveDays: Number(v) }), "number")}
        {(["washing", "drying", "folding"] as const).map((stage) =>
          field(`${stage} minutes`, form.stageMinutes[stage], (v) => setForm({ ...form, stageMinutes: { ...form.stageMinutes, [stage]: Number(v) } }), "number"))}
      </Section>

      <button disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-pink-600 px-6 font-bold text-white disabled:opacity-50 sm:w-auto">
        {busy ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
