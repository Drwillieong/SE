import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-7 sm:py-9 lg:px-9">
      <section className="relative isolate overflow-hidden rounded-[1.8rem] border border-[#E7DDD8] bg-white px-5 py-7 shadow-[0_14px_44px_-30px_rgba(48,48,57,.25)] sm:px-8 sm:py-9">
        <div aria-hidden="true" className="absolute -right-14 -top-24 -z-10 size-64 rounded-full bg-[#F4E5E8] sm:size-80" />
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#F7ECEF] px-3 py-1.5 text-xs font-bold text-[#8E4259]">
            Your account
          </p>
          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-.045em] text-[#303039] sm:text-4xl">
            Your profile
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#77727A] sm:text-base">
            Your saved contact and pickup details help make booking easier.
          </p>
        </div>
      </section>

      <section className="mt-6 max-w-3xl rounded-3xl border border-[#E8E4E1] bg-[#FCFBFA] p-5 sm:mt-7 sm:p-6" aria-labelledby="profile-management-heading">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#EEF1EB] text-[#5C6B55]">
            <UserRound size={20} />
          </span>
          <div>
            <h2 id="profile-management-heading" className="font-heading text-lg font-extrabold text-[#303039]">
              Profile management is coming soon
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#77727A]">
              You can review or update your contact and pickup address details when you book a service.
            </p>
            <Link
              href="/app/book"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#D9829A] px-4 text-sm font-extrabold text-[#303039] transition hover:-translate-y-0.5 hover:bg-[#CB738B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94F69]"
            >
              Review booking details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
