"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { useSignInWithEmailPassword } from "@convex-dev/auth/methods/email-password/react";
import { useSignInWithGoogle, useOauth } from "@convex-dev/auth/methods/google/react";
import { api } from "../../../convex/_generated/api";

const fieldClass = "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:opacity-60 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-pink-950";
const labelClass = "block text-[13px] font-bold text-slate-800 dark:text-slate-200";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [googlePending, setGooglePending] = useState(false);
  const emailAuth = useSignInWithEmailPassword(api.auth);
  const google = useSignInWithGoogle(api.auth);
  const oauth = useOauth();
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      const result = await emailAuth.signIn({ email, password });
      if (result.status === "complete") {
        // Let the protected workspace layout route customers back to /app.
        // Admin and staff accounts can enter their workspace directly.
        router.replace("/admin");
      } else {
        setError(result.userError.error === "INVALID_CREDENTIALS"
          ? "Email or password is incorrect. Check your details and try again."
          : result.userError.error === "RATE_LIMITED"
            ? `Too many attempts. Try again in ${Math.ceil(result.userError.retryAfterMs / 1000)} seconds.`
            : "Unable to sign in. Check your details and try again.");
      }
    } catch {
      setError("Unable to sign in right now. Check your connection and try again.");
    }
  }

  async function signInWithGoogle() {
    setError("");
    setGooglePending(true);
    try {
      const result = await google.signIn();
      if (result.status === "error") {
        setError("Google sign-in could not start. Please try again.");
        setGooglePending(false);
      }
    } catch {
      setError("Google sign-in could not start. Check your connection and try again.");
      setGooglePending(false);
    }
  }

  return (
    <section aria-labelledby="login-title">
      <p className="text-xs font-extrabold tracking-[.15em] text-pink-700 uppercase dark:text-pink-300">Good to see you again</p>
      <h1 id="login-title" className="mt-2 font-heading text-[32px] leading-tight font-extrabold tracking-[-.04em] text-slate-950 dark:text-white">Welcome back</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Log in to book a pickup or check on your laundry.</p>

      <form onSubmit={submit} className="mt-7 grid gap-4" aria-busy={emailAuth.pending}>
        <label className={labelClass} htmlFor="login-email">Email address
          <span className="relative block"><Mail size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="login-email" name="email" type="email" autoComplete="username" required disabled={emailAuth.pending} value={email} onChange={(event) => setEmail(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <label className={labelClass} htmlFor="login-password">Password
          <span className="relative block"><LockKeyhole size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-slate-400" /><input id="login-password" name="password" type="password" autoComplete="current-password" required disabled={emailAuth.pending} value={password} onChange={(event) => setPassword(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <div className="-mt-1 text-right"><Link href="/forgot-password" className="text-xs font-bold text-pink-800 underline decoration-pink-300 underline-offset-4 hover:text-pink-950 dark:text-pink-300 dark:hover:text-pink-200">Forgot password?</Link></div>
        {error && <p role="alert" aria-live="assertive" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-5 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
        <button type="submit" disabled={emailAuth.pending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-pink-700 px-5 text-sm font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(169,47,100,.8)] transition hover:-translate-y-0.5 hover:bg-pink-800 focus-visible:outline-pink-700 disabled:translate-y-0 disabled:opacity-60 dark:bg-pink-600 dark:hover:bg-pink-500">
          {emailAuth.pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Logging in...</> : <>Log in <ArrowRight size={17} /></>}
        </button>
        <div className="flex items-center gap-3 py-1 text-[11px] font-semibold text-slate-400 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200 dark:before:bg-white/10 dark:after:bg-white/10">OR</div>
        <button type="button" onClick={signInWithGoogle} disabled={googlePending} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-pink-600 disabled:opacity-60 dark:border-white/10 dark:bg-white/[.03] dark:text-white dark:hover:bg-white/[.07]">
          <span aria-hidden="true" className="font-heading text-base font-extrabold text-[#4285F4]">G</span>
          {googlePending ? "Connecting..." : "Continue with Google"}
        </button>
        {oauth.flowError && <p role="alert" aria-live="assertive" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">Google sign-in did not complete. Please try again.</p>}
        <p className="pt-1 text-center text-sm text-slate-600 dark:text-slate-300">New to Wash It Izzy? <Link className="font-extrabold text-pink-800 underline decoration-pink-300 underline-offset-4 hover:text-pink-950 dark:text-pink-300 dark:hover:text-pink-200" href="/signup">Create an account</Link></p>
      </form>
    </section>
  );
}
