import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Droplets, MapPin, Shirt, Sparkles, WashingMachine } from "lucide-react";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh overflow-hidden bg-[#fbf8f6] text-slate-950 dark:bg-[#151419] dark:text-white">
      <a
        href="#auth-content"
        className="sr-only z-50 rounded-lg bg-white px-4 py-3 text-sm font-bold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to form
      </a>
      <header className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Wash It Izzy home" className="group inline-flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-[14px] bg-pink-600 text-white shadow-[0_7px_18px_-9px_rgba(200,63,120,.75)] transition-transform group-hover:-rotate-6">
            <Droplets size={20} strokeWidth={2.4} />
          </span>
          <span className="font-heading text-[17px] font-extrabold tracking-[-.035em]">
            Wash It <span className="text-pink-700 dark:text-pink-300">Izzy</span>
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-white hover:text-pink-800 focus-visible:outline-pink-600 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-pink-200"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Back to home</span>
          <span className="sm:hidden">Home</span>
        </Link>
      </header>

      <main
        id="auth-content"
        className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-6 pt-2 sm:px-8 lg:min-h-[calc(100svh-112px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(410px,.92fr)] lg:gap-14 lg:px-12 lg:py-8"
      >
        <aside className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden rounded-[30px] bg-[#291723] p-9 text-white shadow-[0_24px_70px_-42px_rgba(41,23,35,.7)] sm:p-11 lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-28 -top-36 size-[420px] rounded-full border border-white/[.08]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-12 -top-20 size-[290px] rounded-full border border-white/[.08]" aria-hidden="true" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-bold tracking-[.12em] text-pink-200 uppercase">
              <Sparkles size={14} />
              Laundry day, made lovely
            </div>
            <h2 className="mt-7 max-w-lg font-heading text-[clamp(2.7rem,4vw,4rem)] leading-[1.04] font-extrabold tracking-[-.045em]">
              Fresh clothes.
              <br />
              <span className="text-pink-300">Clear head.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-rose-50/75">
              Thoughtful laundry care in Calamba, from the first pickup to the final fold.
            </p>
          </div>

          <div className="relative mx-auto my-8 grid size-52 place-items-center sm:size-60" aria-hidden="true">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-5 rounded-full border border-dashed border-pink-200/25" />
            <div className="grid size-32 place-items-center rounded-[32px] bg-pink-500 text-white shadow-[0_20px_44px_-20px_rgba(236,72,153,.72)] sm:size-36">
              <WashingMachine size={68} strokeWidth={1.35} />
            </div>
            <span className="absolute -right-1 top-7 grid size-12 place-items-center rounded-2xl bg-[#f6e8ed] text-pink-800 shadow-lg">
              <Shirt size={21} />
            </span>
            <span className="absolute -bottom-1 left-2 grid size-11 place-items-center rounded-2xl border border-white/10 bg-[#382330] text-pink-200">
              <Sparkles size={19} />
            </span>
          </div>

          <div className="relative">
            <div className="grid grid-cols-3 border-y border-white/15 py-4 text-xs font-semibold text-rose-50/80">
              <span>Pickup</span>
              <span className="text-center">Care</span>
              <span className="text-right">Fresh again</span>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-rose-50/65">
              <MapPin size={14} className="text-pink-300" />
              Made for your days in Calamba City
            </p>
          </div>
        </aside>

        <div className="mx-auto w-full max-w-[520px] rounded-[26px] border border-[#eee8e7] bg-white p-5 shadow-[0_20px_65px_-48px_rgba(54,35,45,.36)] sm:p-8 lg:p-10 dark:border-white/10 dark:bg-[#1c1a20]">
          {children}
        </div>
      </main>
      <footer className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-5 text-[11px] font-medium text-slate-500 sm:px-8 lg:px-12 dark:text-slate-400">
        <span>Wash It Izzy · Calamba City, Laguna</span>
        <span className="hidden sm:inline">Laundry care, with a little more care.</span>
      </footer>
    </div>
  );
}
