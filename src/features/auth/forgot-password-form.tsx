"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { useStartPasswordRecovery } from "@convex-dev/auth/methods/email-password/react";
import { api } from "../../../convex/_generated/api";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { startPasswordRecovery, pending } = useStartPasswordRecovery(api.auth);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const result = await startPasswordRecovery({ email });
      if (result.success) {
        setMessage(`If an account can be recovered, a reset link was sent to ${result.sentTo}.`);
      } else {
        setError("Unable to send a reset link. Check the email and try again.");
      }
    } catch {
      setError("Unable to send a reset link right now. Check your connection and try again.");
    }
  }

  return (
    <section aria-labelledby="forgot-password-title">
      <p className="text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">We&apos;ll help you back in</p>
      <h1 id="forgot-password-title" className="mt-2 font-heading text-[28px] sm:text-[32px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Reset your password</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Enter the email on your account and we&apos;ll send a secure reset link.</p>
      <form onSubmit={submit} className="mt-7 grid gap-4" aria-busy={pending}>
        <label htmlFor="recovery-email" className="block text-[13px] font-bold text-slate-800 dark:text-slate-200">Email address
          <span className="relative block"><Mail size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="recovery-email" name="email" type="email" autoComplete="email" required disabled={pending} value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:opacity-60 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-pink-950" /></span>
        </label>
        {message && <p role="status" aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm leading-5 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">{message}</p>}
        {error && <p role="alert" aria-live="assertive" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-5 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
        <button type="submit" disabled={pending} className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(169,47,100,.8)] transition hover:-translate-y-0.5 hover:bg-pink-800 disabled:translate-y-0 disabled:opacity-60 dark:bg-pink-600 dark:hover:bg-pink-500">
          {pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Sending...</> : <>Send reset link <ArrowRight size={17} /></>}
        </button>
        <Link href="/login" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-bold text-slate-600 hover:text-pink-800 dark:text-slate-300 dark:hover:text-pink-200"><ArrowLeft size={16} />Back to log in</Link>
      </form>
    </section>
  );
}
