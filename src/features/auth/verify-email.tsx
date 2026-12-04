  "use client";

  import { useEffect } from "react";
  import Link from "next/link";
  import { useRouter } from "next/navigation";
  import { ArrowRight, Check, MailCheck } from "lucide-react";
  import { useCompleteSignUpWithEmailPassword } from "@convex-dev/auth/methods/email-password/react";
  import { api } from "../../../convex/_generated/api";

  export function VerifyEmail({ code }: { code: string }) {
    const state = useCompleteSignUpWithEmailPassword(api.auth, { emailCode: code });
    const router = useRouter();

    useEffect(() => {
      if (state.status === "complete") router.replace("/onboarding");
    }, [state.status, router]);

    if (state.status === "complete") {
      return (
        <section aria-labelledby="verified-title" className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"><Check size={28} strokeWidth={2.5} /></span>
          <h1 id="verified-title" className="mt-5 font-heading text-[30px] font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Email verified</h1>
          <p role="status" className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">You&apos;re all set. Taking you to your account setup...</p>
          <Link href="/onboarding" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white transition hover:bg-pink-800 dark:bg-pink-600 dark:hover:bg-pink-500">Continue <ArrowRight size={17} /></Link>
        </section>
      );
    }

    if (state.status === "loading") {
      return <section role="status" aria-live="polite" className="flex min-h-48 flex-col items-center justify-center gap-4 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-200"><MailCheck size={25} /></span>
        <div><h1 className="font-heading text-xl font-extrabold text-slate-950 dark:text-white">Checking your email link</h1><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">This will only take a moment...</p></div>
        <span className="size-5 animate-spin rounded-full border-2 border-pink-200 border-t-pink-700 dark:border-pink-950 dark:border-t-pink-300" />
      </section>;
    }

    const missingSecret = state.userError.error === "MISSING_SECRET";

    return (
      <section aria-labelledby="verify-error-title">
        <span className="grid size-14 place-items-center rounded-2xl bg-pink-50 text-pink-800 dark:bg-pink-950 dark:text-pink-200"><MailCheck size={25} /></span>
        <p className="mt-6 text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">Almost there</p>
        <h1 id="verify-error-title" className="mt-2 font-heading text-[30px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">{missingSecret ? "Open the link where you signed up" : "This link could not be verified"}</h1>
        <p role="alert" className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {missingSecret
            ? "For your security, open the email link in the same browser where you started signing up."
            : "The verification link may have expired or already been used. Start again to request a fresh link."}
        </p>
        <Link href="/signup" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white transition hover:bg-pink-800 dark:bg-pink-600 dark:hover:bg-pink-500">Back to sign up <ArrowRight size={17} /></Link>
        <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">Already verified? <Link href="/login" className="font-bold text-pink-800 underline decoration-pink-300 underline-offset-4 hover:text-pink-950 dark:text-pink-300 dark:hover:text-pink-200">Log in</Link></p>
      </section>
    );
  }
