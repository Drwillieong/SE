"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useSignInWithEmailPassword } from "@convex-dev/auth/methods/email-password/react";
import { useSignInWithGoogle, useOauth } from "@convex-dev/auth/methods/google/react";
import { api } from "../../../convex/_generated/api";

const fieldClass = "mt-2 h-12 w-full rounded-xl border border-[#E8E4E1] bg-[#FFFFFF] px-4 text-sm text-[#303039] placeholder:text-[#77727A] focus:border-[#A94F69] focus:outline-none focus:ring-4 focus:ring-[#EAD5DB] disabled:opacity-60";
const labelClass = "block text-[13px] font-bold text-[#A94F69]";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState("");
  const [googlePending, setGooglePending] = useState(false);
  const emailAuth = useSignInWithEmailPassword(api.auth);
  const google = useSignInWithGoogle(api.auth);
  const oauth = useOauth();
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (attempts >= 3) {
      setError("Too many attempts. Please try again later.");
      return;
    }

    try {
      const result = await emailAuth.signIn({ email, password });
      if (result.status === "complete") {
        router.replace("/admin");
      } else {
        setAttempts((a) => a + 1);
        setError(result.userError.error === "INVALID_CREDENTIALS"
          ? "Email or password is incorrect. Check your details and try again."
          : result.userError.error === "RATE_LIMITED"
            ? `Too many attempts. Try again in ${Math.ceil(result.userError.retryAfterMs / 1000)} seconds.`
            : "Unable to sign in. Check your details and try again.");
      }
    } catch {
      setAttempts((a) => a + 1);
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
      <h1 id="login-title" className="mt-2 font-heading text-[28px] sm:text-[32px] leading-tight font-extrabold tracking-[-.04em] text-[#A94F69]">Welcome back</h1>
      <p className="mt-2 text-sm leading-6 text-[#77727A]">Log in to book a pickup or check on your laundry.</p>

      <form onSubmit={submit} className="mt-7 grid gap-4" aria-busy={emailAuth.pending}>
        <label className={labelClass} htmlFor="login-email">Email address
          <span className="relative block"><Mail size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-[#77727A]" /><input id="login-email" name="email" type="email" autoComplete="username" required disabled={emailAuth.pending} value={email} onChange={(event) => setEmail(event.target.value)} className={`${fieldClass} pl-10`} /></span>
        </label>
        <label className={labelClass} htmlFor="login-password">Password
          <span className="relative block"><LockKeyhole size={16} aria-hidden="true" className="pointer-events-none absolute top-[18px] left-3.5 text-[#77727A]" /><input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required disabled={emailAuth.pending} value={password} onChange={(event) => setPassword(event.target.value)} className={`${fieldClass} pl-10 pr-10`} /><button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute top-[18px] right-3 text-[#77727A] hover:text-[#A94F69]">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span>
        </label>
        <div className="-mt-1 text-right"><Link href="/forgot-password" className="text-xs font-bold text-[#A94F69] underline decoration-[#D9829A] underline-offset-4 hover:text-[#8E4259]">Forgot password?</Link></div>
        {error && <p role="alert" aria-live="assertive" className="rounded-xl border border-[#E8C7D0] bg-[#F7ECEF] p-3.5 text-sm leading-5 text-[#8E4259]">{error}</p>}
        <button type="submit" disabled={emailAuth.pending || attempts >= 3} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D9829A] px-5 text-sm font-extrabold text-[#303039] shadow-[0_8px_18px_-10px_rgba(169,47,100,.8)] transition hover:-translate-y-0.5 hover:bg-[#CB738B] focus-visible:outline-[#A94F69] disabled:translate-y-0 disabled:opacity-60">
          {emailAuth.pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Logging in...</> : <>Log in <ArrowRight size={17} /></>}
        </button>
        <div className="flex items-center gap-3 py-1 text-[11px] font-semibold text-[#77727A] before:h-px before:flex-1 before:bg-[#E8E4E1] after:h-px after:flex-1 after:bg-[#E8E4E1]">OR</div>
        <button type="button" onClick={signInWithGoogle} disabled={googlePending} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#E8E4E1] bg-[#FFFFFF] px-5 text-sm font-bold text-[#303039] transition hover:border-[#A94F69] hover:bg-[#F3EEEA] focus-visible:outline-[#D9829A] disabled:opacity-60">
          <span aria-hidden="true" className="font-heading text-base font-extrabold text-[#4285F4]">G</span>
          {googlePending ? "Connecting..." : "Continue with Google"}
        </button>
        {oauth.flowError && <p role="alert" aria-live="assertive" className="rounded-xl border border-[#E8C7D0] bg-[#F7ECEF] p-3.5 text-sm text-[#8E4259]">Google sign-in did not complete. Please try again.</p>}
        <p className="pt-1 text-center text-sm text-[#77727A]">New to Wash It Izzy? <Link className="font-extrabold text-[#A94F69] underline decoration-[#D9829A] underline-offset-4 hover:text-[#8E4259]" href="/signup">Create an account</Link></p>
      </form>
    </section>
  );
}
