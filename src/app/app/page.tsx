import Link from "next/link";
import { ArrowRight, ClipboardList, Clock3, Sparkles, Truck, WashingMachine } from "lucide-react";

const shortcuts = [
  { href: "/app/book", icon: WashingMachine, eyebrow: "Start here", title: "Book a pickup", description: "Choose a service and a pickup time that works for you.", tone: "rose" },
  { href: "/app/orders", icon: ClipboardList, eyebrow: "Stay up to date", title: "Your orders", description: "Follow order progress and find payment details.", tone: "sage" },
  { href: "/app/history", icon: Clock3, eyebrow: "Past visits", title: "Order history", description: "Review your completed and previous orders.", tone: "warm" },
] as const;

const journey = [
  { icon: Truck, title: "Pickup", text: "We collect from your door." },
  { icon: Sparkles, title: "Laundry care", text: "We wash, dry, and fold." },
  { icon: WashingMachine, title: "Fresh again", text: "Follow your order on the way back." },
];

export default function CustomerHome() {
  return (
    <main className="px-4 py-6 sm:px-7 sm:py-9 lg:px-9">
      <section className="relative isolate overflow-hidden rounded-[1.8rem] border border-[#E7DDD8] bg-white px-5 py-7 shadow-[0_14px_44px_-30px_rgba(48,48,57,.25)] sm:px-8 sm:py-9">
        <div aria-hidden="true" className="absolute -right-14 -top-24 -z-10 size-64 rounded-full bg-[#F4E5E8] sm:size-80"/>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#F7ECEF] px-3 py-1.5 text-xs font-bold text-[#8E4259]">Your Wash It Izzy account</p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-.045em] text-[#303039] sm:text-4xl">A little more time for you.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#77727A] sm:text-base">Book a pickup, follow your laundry as it moves through the shop, and find your past orders here.</p>
          </div>
          <Link className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-[#D9829A] px-5 text-sm font-extrabold text-[#303039] shadow-[0_10px_22px_-14px_rgba(142,66,89,.55)] transition hover:-translate-y-0.5 hover:bg-[#CB738B]" href="/app/book">Book a pickup <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="mt-7" aria-labelledby="shortcuts-heading">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.13em] text-[#A94F69]">Your shortcuts</p><h2 id="shortcuts-heading" className="mt-1 font-heading text-xl font-extrabold text-[#303039]">What would you like to do?</h2></div><span className="text-xs font-medium text-[#8B858B]">Manage your laundry in one place</span></div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {shortcuts.map(({ href, icon: Icon, eyebrow, title, description, tone }) => (
            <Link key={href} href={href} className="group flex min-h-52 flex-col rounded-2xl border border-[#E8E4E1] bg-white p-5 shadow-[0_8px_26px_-22px_rgba(48,48,57,.35)] transition duration-200 hover:-translate-y-1 hover:border-[#DDB7C1] hover:shadow-[0_18px_36px_-24px_rgba(48,48,57,.28)] focus-visible:outline-offset-4 sm:p-6">
              <div className="flex items-start justify-between"><span className={`grid size-11 place-items-center rounded-2xl ${tone === "rose" ? "bg-[#F7ECEF] text-[#A94F69]" : tone === "sage" ? "bg-[#EEF1EB] text-[#5C6B55]" : "bg-[#F5F2EF] text-[#766B67]"}`}><Icon size={20}/></span><ArrowRight size={17} className="mt-1 text-[#B5ADB0] transition group-hover:translate-x-1 group-hover:text-[#A94F69]"/></div>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[.1em] text-[#8B858B]">{eyebrow}</p>
              <h3 className="mt-1 font-heading text-lg font-extrabold text-[#303039]">{title}</h3>
              <p className="mt-1 text-sm leading-5 text-[#77727A]">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-7 rounded-3xl border border-[#E8E4E1] bg-[#FCFBFA] p-5 sm:p-6" aria-labelledby="journey-heading">
        <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="text-xs font-bold uppercase tracking-[.13em] text-[#5C6B55]">From pickup to fresh</p><h2 id="journey-heading" className="mt-1 font-heading text-xl font-extrabold text-[#303039]">Here’s how it works</h2></div><Link href="/app/orders" className="inline-flex items-center gap-1 text-sm font-bold text-[#8E4259] hover:text-[#71384A]">Track an order <ArrowRight size={15}/></Link></div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {journey.map(({ icon: Icon, title, text }, index) => <li key={title} className="flex items-center gap-3 rounded-2xl bg-white p-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EEF1EB] text-[#5C6B55]"><Icon size={18}/></span><span><span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B858B]">Step 0{index + 1}</span><strong className="mt-0.5 block text-sm text-[#303039]">{title}</strong><span className="mt-0.5 block text-xs leading-5 text-[#77727A]">{text}</span></span></li>)}
        </ol>
      </section>

      <p className="mt-6 border-t border-[#E8E4E1] pt-5 text-xs leading-5 text-[#77727A]">Need help with an order? Open its details to find updates and payment options.</p>
    </main>
  );
}
