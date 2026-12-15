"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCompletePasswordRecovery } from "@convex-dev/auth/methods/email-password/react";
import { api } from "../../../convex/_generated/api";

const fieldClass = "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:opacity-60 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-pink-950";

export function ResetPasswordForm({ code }: { code: string }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const state = useCompletePasswordRecovery(api.auth, { emailCode: code });
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status !== "ready") return;
    setError("");
    try {
      const result = await state.completePasswordRecovery({ newPassword: password });
      if (result.status === "complete") {
        router.replace("/app");
      } else {
        setError("Choose a stronger password and try again.");
      }
    } catch {
      setError("Your password could not be updated. Check the requirements and try again.");
    }
  }

  if (state.status === "loading") {
    return <div role="status" aria-live="polite" className="flex min-h-44 flex-col items-center justify-center gap-4 text-center">
      <span className="size-8 animate-spin rounded-full border-[3px] border-pink-200 border-t-pink-700 dark:border-pink-950 dark:border-t-pink-300" />
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Checking your reset link...</p>
    </div>;
  }

  if (state.status === "error") {
    return <section aria-labelledby="reset-error-title">
      <p className="text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">Your account, safely protected</p>
      <h1 id="reset-error-title" className="mt-2 font-heading text-[30px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">This link has expired</h1>
      <p role="alert" className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">This password reset link has expired or cannot be used. Request a new one to continue.</p>
      <Link href="/forgot-password" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white transition hover:bg-pink-800 dark:bg-pink-600 dark:hover:bg-pink-500">Request a new link <ArrowRight size={17} /></Link>
    </section>;
  }

  if (state.status === "complete") {
    return <section aria-labelledby="reset-complete-title" className="text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"><Check size={25} /></span>
      <h1 id="reset-complete-title" className="mt-5 font-heading text-[30px] font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Password updated</h1>
      <p role="status" className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Your new password is ready. Taking you back to your account...</p>
    </section>;
  }

  return (
    <section aria-labelledby="reset-password-title">
      <p className="text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">One last step</p>
      <h1 id="reset-password-title" className="mt-2 font-heading text-[28px] sm:text-[32px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Choose a new password</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Make it strong and easy for you to remember.</p>
      <form onSubmit={submit} className="mt-7 grid gap-4" aria-busy={state.pending}>
        <label htmlFor="new-password" className="block text-[13px] font-bold text-slate-800 dark:text-slate-200">New password
          <span className="relative block"><LockKeyhole size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="new-password" name="new-password" type="password" autoComplete="new-password" minLength={8} required disabled={state.pending} value={password} onChange={(event) => setPassword(event.target.value)} className={fieldClass} /></span>
        </label>
        <p className="-mt-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400">Use at least 8 characters.</p>
        {error && <p role="alert" aria-live="assertive" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-5 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
        <button type="submit" disabled={state.pending} className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(169,47,100,.8)] transition hover:-translate-y-0.5 hover:bg-pink-800 disabled:translate-y-0 disabled:opacity-60 dark:bg-pink-600 dark:hover:bg-pink-500">
          {state.pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Updating...</> : <>Update password <ArrowRight size={17} /></>}
        </button>
        <Link href="/login" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-bold text-slate-600 hover:text-pink-800 dark:text-slate-300 dark:hover:text-pink-200"><ArrowLeft size={16} />Back to log in</Link>
      </form>
    </section>
  );
}
