"use client";

import { useState } from "react";
import { Check, LoaderCircle, MapPin, Truck } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Money } from "@/components/shared/money";

export function DeliveryChecker() {
  const zones = useQuery(api.catalog.listZones, {});
  const [barangay, setBarangay] = useState("");
  const [loads, setLoads] = useState(1);
  const fee = useQuery(api.catalog.quoteDelivery, barangay ? { barangay, loads } : "skip");

  return (
    <section className="rounded-[1.4rem] border border-[#E8E4E1] bg-white p-5 shadow-[0_10px_28px_-22px_rgba(48,48,57,.32)] sm:p-6" aria-labelledby="delivery-checker-title">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#EEF1EB] text-[#5C6B55]"><Truck size={20} aria-hidden="true"/></span>
        <div>
          <h3 id="delivery-checker-title" className="font-heading text-lg font-extrabold text-[#303039]">Check your delivery fee</h3>
          <p className="mt-1 text-sm leading-5 text-[#77727A]">Choose your barangay and load count to see the current fee.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-bold text-[#55515A]">
          Barangay
          <span className="relative">
            <MapPin size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8A858A]" aria-hidden="true"/>
            <select
              value={barangay}
              onChange={(event) => setBarangay(event.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-[#E8E4E1] bg-[#FCFBFA] pl-10 pr-3 text-sm font-medium text-[#303039] outline-none transition focus:border-[#C8768D] focus:ring-4 focus:ring-[#D9829A]/15"
            >
              <option value="">Select barangay</option>
              {zones?.map((zone) => <option key={zone._id} value={zone.barangay}>{zone.barangay}</option>)}
            </select>
          </span>
        </label>
        <label className="grid gap-2 text-xs font-bold text-[#55515A]">
          Laundry loads
          <select
            value={loads}
            onChange={(event) => setLoads(Number(event.target.value))}
            className="h-12 w-full rounded-xl border border-[#E8E4E1] bg-[#FCFBFA] px-3 text-sm font-medium text-[#303039] outline-none transition focus:border-[#C8768D] focus:ring-4 focus:ring-[#D9829A]/15"
          >
            <option value={1}>1 load</option>
            <option value={2}>2 loads</option>
            <option value={3}>3 loads</option>
          </select>
        </label>
      </div>

      <div aria-live="polite" aria-atomic="true" className={`mt-4 flex min-h-14 items-center gap-2.5 rounded-xl px-4 py-3 text-sm ${!barangay || fee === undefined ? "bg-[#F5F2EF] text-[#68636B]" : fee === null ? "bg-[#F7ECEF] text-[#864B5C]" : "bg-[#EEF1EB] text-[#4F6249]"}`}>
        {!barangay ? (
          <><MapPin size={17} className="shrink-0" aria-hidden="true"/><span>Select an area to check its delivery fee.</span></>
        ) : fee === undefined ? (
          <><LoaderCircle size={17} className="shrink-0 animate-spin" aria-hidden="true"/><span>Checking the fee for {barangay}…</span></>
        ) : fee === null ? (
          <><MapPin size={17} className="shrink-0" aria-hidden="true"/><span>We don’t deliver to {barangay} yet.</span></>
        ) : (
          <><Check size={17} className="shrink-0" aria-hidden="true"/><span className="flex flex-wrap items-baseline gap-x-1.5">Delivery fee for {barangay}: <strong className="font-heading text-base"><Money cents={fee}/></strong></span></>
        )}
      </div>
    </section>
  );
}
