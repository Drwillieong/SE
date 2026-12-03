import Link from "next/link";
import { ArrowRight, Check, Clock3, Droplets, PackageCheck, Shirt, Sparkles, Truck, WashingMachine } from "lucide-react";
import { Money } from "@/components/shared/money";
import { DeliveryChecker } from "@/components/marketing/delivery-checker";
import { ServiceCatalog } from "@/components/marketing/service-catalog";

const steps = [
  { icon: Sparkles, title: "Pickup and check", text: "We begin with a thorough check, including pockets." },
  { icon: WashingMachine, title: "Washed your way", text: "We follow your preferences and care for every item." },
  { icon: PackageCheck, title: "Delivered folded", text: "We deliver your laundry, fresh and perfectly folded." },
];

const tracker = [
  { label: "Pickup confirmed", time: "9:00 AM", state: "done" },
  { label: "Sorted and checked", time: "10:15 AM", state: "done" },
  { label: "Washing and drying", time: "In progress", state: "now" },
  { label: "Folded and packed", time: "Next", state: "todo" },
  { label: "Delivered to your door", time: "Tomorrow", state: "todo" },
] as const;

const faqs = [
  ["How long does laundry take?", "Most orders are ready in 24–48 hours."],
  ["How much does it cost?", "Wash, dry and fold starts at ₱179 per load. Final pricing can depend on the service and laundry weight."],
  ["Where is delivery free?", "Pickup and delivery is free for two or more loads in selected barangays. Other areas have a ₱30 fee."],
  ["How can I pay?", "Pay with cash or GCash."],
];

const eyebrow = "text-sm font-bold text-pink-700 dark:text-pink-300";
const h2 = "mt-2 font-heading text-3xl font-extrabold tracking-[-.03em] text-slate-950 sm:text-4xl dark:text-white";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-700";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900 dark:bg-[#151419] dark:text-slate-100">
      <style>{`
        @keyframes izzy-fill { from { transform: scaleY(0) } to { transform: scaleY(1) } }
        @keyframes izzy-pulse { 0% { box-shadow: 0 0 0 0 rgba(219,39,119,.45) } 100% { box-shadow: 0 0 0 10px rgba(219,39,119,0) } }
        .izzy-fill { transform-origin: top; animation: izzy-fill 1.4s cubic-bezier(.2,.7,.2,1) .3s both }
        .izzy-pulse { animation: izzy-pulse 1.8s ease-out infinite }
        @media (prefers-reduced-motion: reduce) { .izzy-fill, .izzy-pulse { animation: none } }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#151419]/90">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <Link href="/" className={`flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight ${focus}`}>
            <span className="grid size-9 place-items-center rounded-xl bg-pink-700 text-white"><Droplets size={19} aria-hidden="true" /></span>
            Wash It <span className="-ml-1.5 text-pink-700 dark:text-pink-300">Izzy</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex dark:text-slate-300">
            {[["#how-it-works", "How it works"], ["#services", "Services"], ["#delivery", "Delivery"], ["#faq", "FAQs"]].map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-pink-700 dark:hover:text-pink-300">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link className="rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-white/5" href="/login">Log in</Link>
            <Link className={`inline-flex items-center gap-1.5 rounded-lg bg-pink-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-pink-800 ${focus}`} href="/signup">
              Book a pickup <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-0 h-full bg-gradient-to-b from-pink-50 via-white to-white dark:from-pink-950/30 dark:via-[#151419] dark:to-[#151419]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-20 lg:px-8">
          <div className="max-w-xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <Truck size={15} aria-hidden="true" /> Free pickup and delivery on 2+ loads
            </span>
            <h1 className="font-heading text-[2.6rem] leading-[1.04] font-extrabold tracking-[-.045em] text-slate-950 sm:text-6xl lg:text-[4.2rem] dark:text-white">
              Laundry day, made lovely.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-300">
              Fresh, folded laundry without the fuss. We pick up from your doorstep in Calamba and bring it back ready to wear.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className={`inline-flex items-center gap-2 rounded-xl bg-pink-700 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-12px_rgba(190,24,93,.7)] transition hover:-translate-y-0.5 hover:bg-pink-800 ${focus}`}>
                Schedule a pickup <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#services" className={`rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-pink-300 hover:text-pink-800 dark:border-white/15 dark:bg-white/5 dark:text-white ${focus}`}>
                Explore services
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
              <div><dt className="text-xs text-slate-500 dark:text-slate-400">Starting at</dt><dd className="mt-1 font-heading text-lg font-extrabold"><Money cents={17900} /><span className="text-xs font-medium text-slate-500"> / load</span></dd></div>
              <div><dt className="text-xs text-slate-500 dark:text-slate-400">Turnaround</dt><dd className="mt-1 flex items-center gap-1.5 font-heading text-lg font-extrabold"><Clock3 size={16} className="text-sky-700 dark:text-sky-300" aria-hidden="true" />24–48 hrs</dd></div>
              <div><dt className="text-xs text-slate-500 dark:text-slate-400">Pickup from</dt><dd className="mt-1 font-heading text-lg font-extrabold">₱30</dd></div>
            </dl>
          </div>

          {/* Order tracker */}
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute -inset-4 -z-0 rounded-[2rem] bg-pink-200/50 blur-2xl dark:bg-pink-700/20" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_70px_-40px_rgba(48,34,43,.55)] dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Example order</p>
                  <h2 className="mt-0.5 font-heading text-xl font-extrabold">Your laundry, handled</h2>
                </div>
                <span className="grid size-11 place-items-center rounded-2xl bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-300"><Shirt size={21} aria-hidden="true" /></span>
              </div>
              <ol className="relative mt-7 grid gap-6">
                <span aria-hidden="true" className="absolute top-3 bottom-3 left-[13px] w-0.5 bg-slate-200 dark:bg-white/10" />
                <span aria-hidden="true" className="izzy-fill absolute top-3 left-[13px] h-[44%] w-0.5 bg-pink-600" />
                {tracker.map((item) => (
                  <li key={item.label} className="relative flex items-center gap-4" aria-current={item.state === "now" ? "step" : undefined}>
                    <span className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-2 ${
                      item.state === "done" ? "border-pink-600 bg-pink-600 text-white"
                      : item.state === "now" ? "izzy-pulse border-pink-600 bg-white text-pink-700 dark:bg-slate-900"
                      : "border-slate-200 bg-white text-transparent dark:border-white/15 dark:bg-slate-900"}`}>
                      {item.state === "done" ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : item.state === "now" ? <span className="size-2.5 rounded-full bg-pink-600" /> : <span className="size-2" />}
                    </span>
                    <span className="flex flex-1 items-baseline justify-between gap-3">
                      <span className={`text-sm ${item.state === "todo" ? "text-slate-500 dark:text-slate-400" : "font-bold text-slate-900 dark:text-white"}`}>{item.label}</span>
                      <span className={`text-xs ${item.state === "now" ? "font-bold text-pink-700 dark:text-pink-300" : "text-slate-500 dark:text-slate-400"}`}>{item.time}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className={eyebrow}>Simple as one, two, clean</p>
          <h2 className={h2}>More weekend. Less laundry.</h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[.03]">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-300"><Icon size={22} aria-hidden="true" /></span>
                <span className="font-heading text-4xl font-extrabold text-pink-100 dark:text-white/10" aria-hidden="true">{index + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Services */}
      <section id="services" className="border-y border-slate-200 bg-slate-50/70 py-16 dark:border-white/10 dark:bg-white/[.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={eyebrow}>A little care goes a long way</p>
              <h2 className={h2}>Find your fresh</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">Thoughtful laundry care for everyday favorites and special pieces alike.</p>
          </div>
          <ServiceCatalog />
        </div>
      </section>

      {/* Delivery */}
      <section id="delivery" className="bg-[#2a1226] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <p className="text-sm font-bold text-pink-300">At your doorstep</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-[-.03em] sm:text-4xl">Easy pickup across Calamba</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-pink-50/80">Pickup and delivery starts at ₱30. Get delivery on us when you book two or more loads in select areas.</p>
          </div>
          <div className="rounded-2xl bg-white p-5 text-slate-900 shadow-2xl sm:p-6 dark:bg-slate-900 dark:text-white"><DeliveryChecker /></div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <p className={eyebrow}>Good to know</p>
          <h2 className={h2}>A few fresh answers</h2>
        </div>
        <div className="mt-9 grid gap-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 transition open:border-pink-200 open:bg-pink-50/50 dark:border-white/10 dark:bg-white/[.03] dark:open:border-pink-500/30 dark:open:bg-pink-500/5">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded font-semibold marker:content-none ${focus}`}>
                {q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-pink-100 text-lg leading-none text-pink-700 transition group-open:rotate-45 dark:bg-pink-500/15 dark:text-pink-300" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 max-w-prose text-sm leading-6 text-slate-600 dark:text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-pink-700 px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12 dark:bg-pink-800">
          <div>
            <h2 className="font-heading text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">Ready for a fresher week?</h2>
            <p className="mt-2 text-sm text-pink-100 sm:text-base">Create an account and book your first pickup in minutes.</p>
          </div>
          <Link href="/signup" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-pink-800 transition hover:-translate-y-0.5 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Book a pickup <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-7 dark:border-white/10 dark:bg-[#151419]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <Link href="/" className="font-heading text-sm font-extrabold text-slate-900 dark:text-white">Wash It Izzy</Link>
          <span>Calamba City, Laguna · Hours to be announced</span>
          <span>© {new Date().getFullYear()} Wash It Izzy</span>
        </div>
      </footer>
    </main>
  );
}