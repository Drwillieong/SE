"use client";

import { useMemo, useState } from "react";
import { Check, MapPin, Sparkles } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { computeQuote } from "../../../convex/lib/pricing";
import { addDays, todayManila } from "../../../convex/lib/dates";
import { Money } from "@/components/shared/money";
import type { Id } from "../../../convex/_generated/dataModel";

const blankAddress = { label: "Home", barangay: "", street: "", blockLot: "", landmark: "", city: "Calamba City" };
const stepNames = ["Services", "Return", "Schedule", "Address", "Review"];

function isValidPhilippineMobile(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return /^(?:09|639|9)\d{9}$/.test(digits);
}

export function BookingWizard() {
  const [step, setStep] = useState(0);
  const [loads, setLoads] = useState(1);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [serviceOption, setServiceOption] = useState<"pickupOnly" | "pickupAndDelivery">("pickupAndDelivery");
  const [pickupDate, setPickupDate] = useState(todayManila());
  const [pickupSlotId, setPickupSlotId] = useState("am");
  const [addressId, setAddressId] = useState("");
  const [address, setAddress] = useState(blankAddress);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [instructions, setInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "gcash">("cash");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ orderNumber: string; orderId: string } | null>(null);

  const month = pickupDate.slice(0, 7);
  const services = useQuery(api.catalog.listServices, {});
  const zones = useQuery(api.catalog.listZones, {});
  const options = useQuery(api.catalog.getBookingOptions, {});
  const calendar = useQuery(api.availability.getMonth, { month });
  const addresses = useQuery(api.addresses.list, {});
  const create = useMutation(api.orders.create);
  const chosen = useMemo(
    () => Object.entries(selected).filter(([, quantity]) => quantity > 0).map(([serviceId, quantity]) => ({ serviceId, quantity })),
    [selected],
  );
  const selectedAddress = addresses?.find((item) => item._id === addressId);
  const zone = zones?.find((item) => item.barangay === (selectedAddress?.barangay ?? address.barangay)) ?? null;
  const quote = useMemo(
    () => services && (serviceOption === "pickupOnly" || zone)
      ? computeQuote({ services, selections: chosen, loads, serviceOption, zone })
      : null,
    [services, chosen, loads, serviceOption, zone],
  );
  const day = calendar?.find((item) => item.date === pickupDate);
  const today = todayManila();
  const max = options ? addDays(today, options.advanceBookingDays) : undefined;

  async function submit() {
    setError("");
    try {
      const order = await create({
        selections: chosen.map((item) => ({ serviceId: item.serviceId as Id<"services">, quantity: item.quantity })),
        loads,
        serviceOption,
        pickupDate,
        pickupSlotId,
        ...(addressId ? { addressId: addressId as Id<"addresses"> } : { newAddress: address }),
        contact: { fullName, phone },
        instructions: instructions || undefined,
        paymentMethod,
      });
      setResult({ orderNumber: order.orderNumber, orderId: order.orderId });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "We couldn't place your booking. Please try again.");
    }
  }

  if (result) {
    return (
      <section className="grid min-h-[calc(100svh-140px)] w-full place-items-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-4xl rounded-3xl border border-[#D9E4D5] bg-white p-7 shadow-sm sm:p-10">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#EAF0E7] text-[#5C6B55]"><Check size={23}/></span>
          <p className="mt-5 text-sm font-bold uppercase tracking-wider text-[#5C6B55]">Booking received</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold">Pickup requested</h2>
          <p className="mt-2 text-[#68636B]">Your order number is <strong className="text-[#303039]">{result.orderNumber}</strong>. We’ll keep you updated as your laundry moves along.</p>
          <a className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[#D9829A] px-5 font-bold text-[#303039]" href={`/app/orders/${result.orderId}`}>View order</a>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto grid min-h-[calc(100svh-68px)] w-full max-w-[1440px] content-start gap-5 px-4 py-5 pb-48 sm:px-6 sm:py-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 lg:px-8 lg:pb-8 xl:grid-cols-[minmax(0,1fr)_360px]">
      <header className="rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#A94F69]">Your laundry booking</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">Let’s get your laundry sorted.</h1><p className="mt-2 text-sm text-[#68636B]">A few quick details, then we’ll take it from here.</p></div>
          <span className="hidden items-center gap-1.5 rounded-full bg-[#EEF1EB] px-3 py-1.5 text-xs font-bold text-[#5C6B55] sm:inline-flex"><Sparkles size={14}/> 5 simple steps</span>
        </div>
        <ol className="mt-6 grid grid-cols-5 gap-2" aria-label={`Step ${step + 1} of 5: ${stepNames[step]}`}>
          {stepNames.map((name, index) => <li key={name} title={name} aria-current={step === index ? "step" : undefined} className="min-w-0"><div className={`h-1.5 rounded-full ${index <= step ? "bg-[#D9829A]" : "bg-[#EEEAE7]"}`}/><p className={`mt-2 truncate text-[10px] font-bold sm:text-xs ${index === step ? "text-[#8E4259]" : "hidden text-[#77727A] sm:block"}`}>{name}</p></li>)}
        </ol>
      </header>

      <div className="min-w-0 rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-sm sm:p-7 lg:min-h-[460px]">
        {step === 0 && <section>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">What needs a fresh start?</h2>
          <label className="mt-5 inline-flex items-center gap-3 font-semibold">Loads <select className="h-11 rounded-xl border px-3" value={loads} onChange={(event) => setLoads(Number(event.target.value))}>{Array.from({ length: options?.maxLoads ?? 5 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count} load{count === 1 ? "" : "s"}</option>)}</select></label>
          <div className="mt-5 grid gap-3 lg:grid-cols-2">
            {services?.filter((service) => service.category !== "selfService").map((service) => <label key={service._id} className="flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-[#E8E4E1] bg-[#FCFBFA] p-4 transition hover:border-[#DDB7C1] sm:p-5"><span><span className="block font-bold">{service.name}</span><span className="mt-1 block text-sm leading-5 text-[#77727A]">{service.description}</span></span><input aria-label={`Select ${service.name}`} type="checkbox" checked={Boolean(selected[service._id])} onChange={(event) => setSelected((current) => ({ ...current, [service._id]: event.target.checked ? 1 : 0 }))}/></label>)}
          </div>
          <p className="mt-4 text-sm text-[#77727A]">Dry-cleaning services are priced after inspection. The listed starting price is an estimate.</p>
        </section>}

        {step === 1 && <section>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">How should we return it?</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{([ ["pickupAndDelivery", "Pickup & delivery"], ["pickupOnly", "Pickup only"] ] as const).map(([value, label]) => <button key={value} type="button" onClick={() => setServiceOption(value)} aria-pressed={serviceOption === value} className={`min-h-28 rounded-2xl border p-5 text-left font-bold transition ${serviceOption === value ? "border-[#D7A6B3] bg-[#F7ECEF] text-[#71384A] shadow-sm" : "border-[#E8E4E1] bg-[#FCFBFA] hover:border-[#DDB7C1]"}`}><span className="block">{label}</span><span className="mt-2 block text-sm font-normal text-[#77727A]">{value === "pickupAndDelivery" ? "We’ll collect and return your laundry." : "We’ll collect your laundry from your door."}</span></button>)}</div>
        </section>}

        {step === 2 && <section>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">Choose a pickup day</h2>
          <label className="mt-5 block text-sm font-semibold">Date<input type="date" min={today} max={max} value={pickupDate} onChange={(event) => setPickupDate(event.target.value)} className="mt-2 block h-12 w-full rounded-xl border px-3"/></label>
          {day && <p className={`mt-3 rounded-xl p-3 text-sm font-semibold ${day.full ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>{day.closed ? "Closed" : day.full ? "FULL" : `${day.booked}/${day.limit} bookings available`}</p>}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{options?.timeSlots.map((slot) => <button key={slot.id} type="button" onClick={() => setPickupSlotId(slot.id)} aria-pressed={pickupSlotId === slot.id} className={`min-h-12 rounded-xl border px-4 py-3 text-left font-bold transition ${pickupSlotId === slot.id ? "border-[#D7A6B3] bg-[#F7ECEF] text-[#71384A]" : "border-[#E8E4E1] bg-[#FCFBFA] hover:border-[#DDB7C1]"}`}>{slot.label}</button>)}</div>
        </section>}

        {step === 3 && <section>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">Where should we pick up?</h2>
          {addresses && addresses.length > 0 && <label className="mt-4 block text-sm font-semibold">Saved address<select value={addressId} onChange={(event) => setAddressId(event.target.value)} className="mt-2 h-12 w-full rounded-xl border px-3"><option value="">Enter a new address</option>{addresses.map((item) => <option key={item._id} value={item._id}>{item.label} · {item.street}, {item.barangay}</option>)}</select></label>}
          {!addressId && <div className="mt-4 grid gap-3 sm:grid-cols-2">{([["label", "Label"], ["barangay", "Barangay"], ["street", "Street"], ["blockLot", "Block / lot"], ["landmark", "Landmark"]] as const).map(([key, label]) => <label key={key} className="text-sm font-semibold">{label}<input required={key === "barangay" || key === "street"} value={address[key]} onChange={(event) => setAddress((current) => ({ ...current, [key]: event.target.value }))} className="mt-1 h-11 w-full rounded-xl border px-3"/></label>)}</div>}
          <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Contact name<input value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-1 h-11 w-full rounded-xl border px-3"/></label><label className="text-sm font-semibold">Mobile number<input type="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={`mt-1 h-11 w-full rounded-xl border px-3 ${phone && !isValidPhilippineMobile(phone) ? "border-red-500" : ""}`}/>{phone && !isValidPhilippineMobile(phone) && <p className="mt-1 text-xs text-red-600">Enter a valid Philippine mobile number (e.g. 09123456789)</p>}</label></div>
          <label className="mt-3 block text-sm font-semibold">Instructions<textarea value={instructions} onChange={(event) => setInstructions(event.target.value)} className="mt-1 w-full rounded-xl border p-3" rows={3}/></label>
        </section>}

        {step === 4 && <section>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">Review your pickup</h2>
          <div className="mt-5 rounded-2xl border border-[#E8E4E1] bg-[#FCFBFA] p-5">
            <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#EEF1EB] text-[#5C6B55]"><MapPin size={17}/></span><div><p className="font-bold">{pickupDate} · {options?.timeSlots.find((slot) => slot.id === pickupSlotId)?.label}</p><p className="mt-1 text-sm text-[#77727A]">{selectedAddress ? `${selectedAddress.street}, ${selectedAddress.barangay}` : `${address.street}, ${address.barangay}`}</p></div></div>
            {quote?.lines.map((line) => <p key={line.serviceId} className="mt-4 flex justify-between gap-3 border-t border-[#E8E4E1] pt-3 text-sm"><span>{line.name} × {line.quantity}{line.startingPrice ? " · final price after inspection" : ""}</span><Money cents={line.subtotal}/></p>)}
            <p className="mt-3 flex justify-between border-t border-[#E8E4E1] pt-3 text-sm">Delivery fee <Money cents={quote?.deliveryFee ?? 0}/></p>
            <p className="mt-3 flex justify-between font-extrabold">Total <Money cents={quote?.total ?? 0}/></p>
          </div>
          <fieldset className="mt-5"><legend className="text-sm font-bold">Choose a payment method</legend><div className="mt-3 grid gap-3 sm:grid-cols-2">{([ ["cash", "Cash"], ["gcash", "GCash"] ] as const).map(([value, label]) => <button key={value} type="button" onClick={() => setPaymentMethod(value)} aria-pressed={paymentMethod === value} className={`min-h-12 rounded-xl border px-4 py-3 text-left font-bold transition ${paymentMethod === value ? "border-[#D7A6B3] bg-[#F7ECEF] text-[#71384A]" : "border-[#E8E4E1] bg-white hover:border-[#DDB7C1]"}`}>{label}</button>)}</div></fieldset>
          {paymentMethod === "gcash" && <p className="mt-3 text-sm text-[#77727A]">GCash payment instructions will be provided after booking.</p>}
        </section>}

        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
      </div>

      <aside className="hidden self-start rounded-3xl border border-[#E8E4E1] bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:block xl:p-6" aria-label="Booking summary">
        <p className="text-xs font-bold uppercase tracking-[.13em] text-[#A94F69]">Your estimate</p>
        <h2 className="mt-1 font-heading text-xl font-extrabold">Booking summary</h2>
        <div className="mt-5 space-y-3 border-b border-[#EEEAE7] pb-4 text-sm"><div className="flex justify-between gap-3"><span className="text-[#77727A]">Laundry loads</span><strong>{loads}</strong></div><div className="flex justify-between gap-3"><span className="text-[#77727A]">Service option</span><strong className="text-right">{serviceOption === "pickupAndDelivery" ? "Pickup & delivery" : "Pickup only"}</strong></div><div className="flex justify-between gap-3"><span className="text-[#77727A]">Pickup date</span><strong>{pickupDate}</strong></div><div className="flex justify-between gap-3"><span className="text-[#77727A]">Time</span><strong>{options?.timeSlots.find((slot) => slot.id === pickupSlotId)?.label ?? "—"}</strong></div></div>
        <div className="mt-4 space-y-3 border-b border-[#EEEAE7] pb-4"><p className="text-xs font-bold uppercase tracking-wider text-[#8B858B]">Selected services</p>{quote?.lines.length ? quote.lines.map((line) => <div key={line.serviceId} className="flex justify-between gap-3 text-sm"><span className="text-[#68636B]">{line.name} × {line.quantity}</span><strong><Money cents={line.subtotal}/></strong></div>) : <p className="text-sm leading-5 text-[#8B858B]">Choose services to see your estimate.</p>}</div>
        <div className="mt-4 flex justify-between gap-3 text-sm"><span className="text-[#77727A]">Delivery fee</span><strong>{quote ? <Money cents={quote.deliveryFee}/> : "—"}</strong></div>
        <div className="mt-4 flex items-end justify-between gap-3 rounded-2xl bg-[#F7ECEF] p-4"><span className="text-sm font-bold text-[#71384A]">Estimated total</span><strong className="font-heading text-xl font-extrabold text-[#303039]">{quote ? <Money cents={quote.total}/> : "—"}</strong></div>
        <p className="mt-3 text-xs leading-5 text-[#8B858B]">Dry-cleaning prices may change after item inspection.</p>
      </aside>

      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-10 border-t border-[#E8E4E1] bg-white/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_26px_-22px_rgba(48,48,57,.35)] backdrop-blur md:bottom-0 md:p-4 lg:static lg:col-start-1 lg:rounded-2xl lg:border lg:p-4">
        <div className="mx-auto flex w-full items-center justify-between gap-3"><div className="text-sm"><span className="block text-xs text-[#77727A] lg:hidden">Live estimate</span><strong className="lg:hidden">{quote ? <Money cents={quote.total}/> : "—"}</strong><strong className="hidden lg:block">Step {step + 1} of 5</strong></div><div className="flex gap-2">{step > 0 && <button onClick={() => setStep(step - 1)} className="min-h-11 rounded-xl border border-[#E8E4E1] px-4 py-2 font-bold">Back</button>}{step < 4 ? <button onClick={() => { setError(""); setStep(step + 1); }} disabled={step === 0 && chosen.length === 0 || step === 2 && Boolean(day?.full || day?.closed) || step === 3 && (!fullName.trim() || !phone.trim() || !isValidPhilippineMobile(phone) || (!addressId && (!address.street.trim() || !address.barangay.trim())))} className="min-h-11 rounded-xl bg-[#D9829A] px-5 py-2 font-bold text-[#303039] disabled:opacity-50">Continue</button> : <button onClick={submit} disabled={!quote} className="min-h-11 rounded-xl bg-[#D9829A] px-5 py-2 font-bold text-[#303039] disabled:opacity-50">Confirm pickup</button>}</div></div>
      </div>
    </div>
  );
}
