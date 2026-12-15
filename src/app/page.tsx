import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Clock3, Droplets, Heart, MapPin, PackageCheck, ShieldCheck, Shirt, Sparkles, Truck, WashingMachine } from "lucide-react";
import { Money } from "@/components/shared/money";
import { DeliveryChecker } from "@/components/marketing/delivery-checker";
import { ServiceCatalog } from "@/components/marketing/service-catalog";

const steps = [
  { icon: Truck, title: "We pick it up", text: "Choose a pickup time that works for you. We’ll come right to your door." },
  { icon: WashingMachine, title: "We care for it", text: "Your laundry is checked, washed, dried, and folded with care." },
  { icon: PackageCheck, title: "Fresh, back home", text: "Track every step, then get your clothes back ready to wear." },
];
const faqs = [
  ["How long does laundry take?", "Most orders are ready in 24–48 hours."],
  ["How much does it cost?", "Wash, dry and fold starts at ₱179 per load. Final pricing can depend on the service and laundry weight."],
  ["Where is delivery free?", "Pickup and delivery is free for two or more loads in selected barangays. Other areas have a ₱30 fee."],
  ["How can I pay?", "Pay with cash or GCash."],
];

export default function Home() {
  return <main className="overflow-x-clip bg-[#F9F6F3] text-[#303039]">
    <header className="sticky top-0 z-30 border-b border-[#E8E4E1] bg-[#F9F6F3]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" aria-label="Wash It Izzy home">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#D9829A] text-[#303039]"><img src="/logo.png" alt="Wash It Izzy" className="size-6 rounded" /></span>
          <span className="font-heading text-lg font-extrabold tracking-[-.04em]">Wash It <span className="text-[#A94F69]">Izzy</span></span>
        </Link>
        <div className="hidden items-center gap-8 text-sm font-semibold text-[#68636B] md:flex">
          <a href="#services" className="hover:text-[#A94F69]">Services</a><a href="#how-it-works" className="hover:text-[#A94F69]">How it works</a><a href="#delivery" className="hover:text-[#A94F69]">Delivery areas</a><a href="#faq" className="hover:text-[#A94F69]">FAQs</a>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4"><Link href="/login" className="inline-flex min-h-11 items-center rounded-xl px-2.5 text-sm font-bold hover:bg-white sm:px-3">Log in</Link><Link href="/signup" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#D9829A] px-3.5 text-sm font-extrabold text-[#303039] shadow-sm hover:bg-[#CB738B] sm:px-5"><span className="hidden min-[430px]:inline">Book a pickup</span><span className="min-[430px]:hidden">Book</span> <ArrowRight size={16}/></Link></div>
      </nav>
    </header>

    <section className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_15%,#EAD5DB_0%,transparent_35%),linear-gradient(110deg,#F9F6F3_44%,#F1EAE4_100%)]"/>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[.95fr_1.05fr] md:gap-10 md:py-20 lg:px-12 lg:py-24">
        <div className="max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9D5C8] bg-white/75 px-3.5 py-2 text-xs font-bold text-[#5C6B55]"><MapPin size={14}/> Thoughtful laundry care in Calamba</p>
          <h1 className="font-heading text-[2.5rem] leading-[1.05] font-extrabold tracking-[-.055em] sm:text-6xl lg:text-[4.45rem]">Laundry day,<br/><span className="text-[#A94F69]">made lovely.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#68636B] sm:text-lg sm:leading-8">Fresh, folded laundry without the fuss. We pick up from your doorstep and bring everything back ready to wear.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/signup" className="inline-flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-[#D9829A] px-6 text-sm font-extrabold text-[#303039] shadow-[0_12px_24px_-14px_rgba(169,79,105,.65)] hover:-translate-y-0.5 hover:bg-[#CB738B] sm:flex-none">Book a laundry service <ArrowRight size={17}/></Link><a href="#services" className="inline-flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl border border-[#D7D1CD] bg-white/70 px-6 text-sm font-bold hover:border-[#D9829A] sm:flex-none">Explore services <ArrowDown size={16}/></a></div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3 border-t border-[#DCD5D1] pt-6">
            <div><p className="text-xs text-[#77727A]">Wash & fold</p><p className="mt-1 font-heading text-lg font-extrabold sm:text-xl"><Money cents={17900}/><span className="text-xs font-semibold text-[#77727A]"> / load</span></p></div>
            <div><p className="text-xs text-[#77727A]">Turnaround</p><p className="mt-1 flex items-center gap-1.5 font-heading text-base font-extrabold sm:text-lg"><Clock3 size={16} className="shrink-0 text-[#71836A]"/>24–48 hrs</p></div>
            <div><p className="text-xs text-[#77727A]">Pickup from</p><p className="mt-1 font-heading text-lg font-extrabold sm:text-xl">₱30</p></div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[600px] md:ml-auto">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-[#D9829A]/20 blur-2xl"/>
          <div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white shadow-[0_28px_70px_-38px_rgba(48,48,57,.42)]">
            <div role="img" aria-label="Freshly folded laundry ready for pickup" className="min-h-[340px] bg-cover bg-center sm:min-h-[450px]" style={{backgroundImage:"linear-gradient(180deg,transparent 50%,rgba(35,38,33,.7)),url(https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1400&q=85)"}}>
              <div className="flex min-h-[340px] items-end p-5 sm:min-h-[450px] sm:p-8"><div className="max-w-xs text-white"><span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold backdrop-blur"><Sparkles size={14}/> A little more care</span><p className="mt-3 font-heading text-2xl font-extrabold leading-tight sm:text-3xl">Your week, with one less thing to worry about.</p></div></div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-[#E8E4E1] bg-white p-3.5 shadow-xl sm:-left-8 sm:p-4"><span className="grid size-10 place-items-center rounded-xl bg-[#EAF0E7] text-[#5C6B55]"><Check size={20}/></span><span><span className="block text-xs text-[#77727A]">Pickup to delivery</span><strong className="text-sm">Tracked with care</strong></span></div>
          <div className="absolute -right-2 top-8 hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur sm:block"><Heart size={19} className="text-[#A94F69]"/><p className="mt-2 text-xs font-bold">Care in every fold</p></div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#E8E4E1] bg-white/65"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-6 text-sm sm:grid-cols-4 sm:px-8 lg:px-12"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[#F7ECEF] text-[#A94F69]"><ShieldCheck size={18}/></span><span className="font-semibold">Careful handling</span></div><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[#EEF1EB] text-[#5C6B55]"><Clock3 size={18}/></span><span className="font-semibold">24–48 hour service</span></div><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[#F7ECEF] text-[#A94F69]"><Truck size={18}/></span><span className="font-semibold">Doorstep pickup</span></div><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[#EEF1EB] text-[#5C6B55]"><Shirt size={18}/></span><span className="font-semibold">Fresh, folded return</span></div></div></section>

    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="max-w-xl"><p className="text-sm font-extrabold text-[#A94F69]">A simple routine</p><h2 className="mt-2 font-heading text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">More time for the good stuff.</h2><p className="mt-3 text-sm leading-6 text-[#68636B]">From your first booking to your next fresh outfit, we keep it easy.</p></div>
      <ol className="mt-9 grid gap-4 md:grid-cols-3">{steps.map(({icon:Icon,title,text},i)=><li key={title} className="rounded-2xl border border-[#E8E4E1] bg-white p-6"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#F7ECEF] text-[#A94F69]"><Icon size={22}/></span><span className="font-heading text-4xl font-extrabold text-[#EAD5DB]">0{i+1}</span></div><h3 className="mt-5 font-heading text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#68636B]">{text}</p></li>)}</ol>
    </section>

    <section id="services" className="border-y border-[#E8E4E1] bg-[#F2ECE7] py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold text-[#A94F69]">Laundry, your way</p><h2 className="mt-2 font-heading text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Find your fresh.</h2></div><p className="max-w-md text-sm leading-6 text-[#68636B]">Everyday laundry care and help for the pieces that need a little extra attention.</p></div><ServiceCatalog/></div></section>

    <section id="delivery" className="bg-[#E7ECE3] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 md:items-center lg:px-12"><div><p className="text-sm font-extrabold text-[#5C6B55]">At your doorstep</p><h2 className="mt-2 max-w-lg font-heading text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Easy pickup around Calamba.</h2><p className="mt-4 max-w-lg text-base leading-7 text-[#555B54]">Pickup and delivery starts at ₱30. Get delivery on us when you book two or more loads in select areas.</p></div><div className="rounded-3xl border border-white/80 bg-white p-2 shadow-[0_20px_55px_-36px_rgba(48,48,57,.28)] sm:p-3"><DeliveryChecker/></div></div></section>

    <section id="faq" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20"><div className="text-center"><p className="text-sm font-extrabold text-[#A94F69]">Good to know</p><h2 className="mt-2 font-heading text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">A few fresh answers.</h2></div><div className="mt-9 grid gap-3">{faqs.map(([q,a])=><details key={q} className="group rounded-2xl border border-[#E8E4E1] bg-white px-5 py-4 open:border-[#E8C7D0] open:bg-[#FCF7F8]"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold marker:content-none">{q}<span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F1DEE3] text-lg text-[#A94F69] transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-prose text-sm leading-6 text-[#68636B]">{a}</p></details>)}</div></section>

    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12" aria-labelledby="closing-cta-title">
      <div className="relative isolate flex flex-col items-start justify-between gap-7 overflow-hidden rounded-[2rem] border border-[#E4C0CA] bg-[#EAD5DB] px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center md:px-12">
        <div aria-hidden="true" className="absolute -right-16 -top-28 -z-10 size-72 rounded-full border border-white/60 sm:-right-8 sm:-top-36 sm:size-96" />
        <div aria-hidden="true" className="absolute -right-1 -top-20 -z-10 size-56 rounded-full border border-white/50 sm:right-12 sm:-top-24" />
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <span className="hidden size-14 shrink-0 place-items-center rounded-2xl bg-white/70 text-[#A94F69] sm:grid"><Sparkles size={24}/></span>
          <div>
            <p className="text-sm font-extrabold text-[#8E4259]">A fresher week starts here</p>
            <h2 id="closing-cta-title" className="mt-2 max-w-xl font-heading text-2xl font-extrabold tracking-[-.04em] text-[#303039] sm:text-3xl">Ready to leave laundry to us?</h2>
            <p className="mt-2 text-sm leading-6 text-[#62565B] sm:text-base">Create an account and book your first pickup in minutes.</p>
          </div>
        </div>
        <Link href="/signup" className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D9829A] px-6 text-sm font-extrabold text-[#303039] shadow-[0_10px_22px_-14px_rgba(142,66,89,.6)] transition hover:-translate-y-0.5 hover:bg-[#CB738B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4259] sm:w-auto">Book your pickup <ArrowRight size={17}/></Link>
      </div>
    </section>

    <footer className="border-t border-[#E8E4E1] bg-white py-8"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-xs text-[#77727A] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><Link href="/" className="font-heading text-sm font-extrabold text-[#303039]">Wash It <span className="text-[#A94F69]">Izzy</span></Link><span>Calamba City, Laguna · Hours to be announced</span><div className="flex gap-4"><Link href="/login" className="hover:text-[#A94F69]">Customer login</Link><span>© {new Date().getFullYear()} Wash It Izzy</span></div></div></footer>
  </main>;
}
