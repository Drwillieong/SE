"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, LockKeyhole, Mail, Phone, UserRound } from "lucide-react";
import { useSignUpWithEmailPassword } from "@convex-dev/auth/methods/email-password/react";
import { api } from "../../../convex/_generated/api";

const fieldClass = "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:opacity-60 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-pink-950";
const labelClass = "block text-[13px] font-bold text-slate-800 dark:text-slate-200";

export function SignupForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const auth = useSignUpWithEmailPassword(api.auth);
  const score = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!firstName.trim() || !lastName.trim() || !(/^(?:09\d{9}|\+639\d{9})$/.test(phone.replace(/[\s-]/g, "")))) {
      setError("Enter your first and last name and a valid Philippine mobile number.");
      return;
    }

    try {
      const result = await auth.signUp({ email, password });
      if (result.success) {
        setMessage("Check your email for a verification link. Open it in this browser to finish creating your account.");
      } else {
        const cause = "cause" in result.userError ? result.userError.cause : undefined;
        const causeMessage = cause instanceof Error ? cause.message : "";
        const emailSetupMissing = /MAIL_MAILER|MAIL_HOST|MAIL_PORT|MAIL_USERNAME|MAIL_PASSWORD|MAIL_FROM_ADDRESS|MAIL_SCHEME|MAIL_ENCRYPTION/.test(causeMessage);

        setError(emailSetupMissing
          ? "Account creation is unavailable because email verification isnâ€™t configured. Please contact the shop administrator."
          : result.userError.error === "EMAIL_TAKEN"
            ? "An account with this email already exists. Log in or use a different email."
            : result.userError.error === "RATE_LIMITED"
              ? "Too many attempts. Please wait before trying again."
              : result.userError.error === "PASSWORD_TOO_SHORT"
                ? "Choose a longer password."
                : "We couldnâ€™t create your account. Please try again or contact the shop administrator.");
      }
    } catch {
      setError("Unable to create your account right now. Check your connection and try again.");
    }
  }

  return (
    <section aria-labelledby="signup-title">
      <p className="text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">A brighter laundry day starts here</p>
      <h1 id="signup-title" className="mt-2 font-heading text-[28px] sm:text-[32px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Create your account</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Save your details and make your first pickup easy.</p>

      <form onSubmit={submit} className="mt-7 grid gap-4" aria-busy={auth.pending}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={labelClass} htmlFor="first-name">First name
            <span className="relative block"><UserRound size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="first-name" name="firstName" autoComplete="given-name" required disabled={auth.pending} value={firstName} onChange={(event) => setFirstName(event.target.value)} className={`${fieldClass} pl-10`} /></span>
          </label>
          <label className={labelClass} htmlFor="last-name">Last name
            <input id="last-name" name="lastName" autoComplete="family-name" required disabled={auth.pending} value={lastName} onChange={(event) => setLastName(event.target.value)} className={fieldClass} />
          </label>
        </div>
        <label className={labelClass} htmlFor="signup-phone">Mobile number
          <span className="relative block"><Phone size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="signup-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="09XX XXX XXXX" required disabled={auth.pending} value={phone} onChange={(event) => setPhone(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <label className={labelClass} htmlFor="signup-email">Email address
          <span className="relative block"><Mail size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="signup-email" name="email" type="email" autoComplete="email" required disabled={auth.pending} value={email} onChange={(event) => setEmail(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <label className={labelClass} htmlFor="signup-password">Password
          <span className="relative block"><LockKeyhole size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="signup-password" name="password" type="password" autoComplete="new-password" minLength={8} required disabled={auth.pending} value={password} onChange={(event) => setPassword(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <div className="-mt-1" aria-label={`Password strength ${score} of 4`}>
          <div className="flex gap-1.5" aria-hidden="true">{[0, 1, 2, 3].map((index) => <span key={index} className={`h-1 flex-1 rounded-full transition-colors ${index < score ? "bg-pink-600" : "bg-slate-200 dark:bg-white/10"}`} />)}</div>
          <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">Use 8+ characters, a number, and a symbol for a stronger password.</p>
        </div>

        {message && <p role="status" aria-live="polite" className="flex gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm leading-5 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"><Check size={17} className="mt-0.5 shrink-0" />{message}</p>}
        {error && <p role="alert" aria-live="assertive" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-5 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
        <button type="submit" disabled={auth.pending} className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(169,47,100,.8)] transition hover:-translate-y-0.5 hover:bg-pink-800 focus-visible:outline-pink-700 disabled:translate-y-0 disabled:opacity-60 dark:bg-pink-600 dark:hover:bg-pink-500">
          {auth.pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Creating account...</> : <>Create account <ArrowRight size={17} /></>}
        </button>
        <p className="text-center text-sm text-slate-600 dark:text-slate-300">Already have an account? <Link href="/login" className="font-extrabold text-pink-800 underline decoration-pink-300 underline-offset-4 hover:text-pink-950 dark:text-pink-300 dark:hover:text-pink-200">Log in</Link></p>
      </form>
    </section>
  );
}
