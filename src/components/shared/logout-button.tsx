"use client";

import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const { signOut } = useAuthActions();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setPending(true);
    setError("");
    try {
      await signOut();
      router.replace("/login");
    } catch {
      setPending(false);
      setError("Could not log out. Please try again.");
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={logout}
        disabled={pending}
        aria-label={pending ? "Logging out" : "Log out"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-[#E8E4E1] bg-white px-3 text-sm font-bold text-[#68636B] transition hover:border-[#DDB7C1] hover:bg-[#F7ECEF] hover:text-[#71384A] disabled:opacity-60 sm:px-3.5"
      >
        {pending ? <span className="size-4 animate-spin rounded-full border-2 border-[#D8C5CA] border-t-[#A94F69]"/> : <LogOut size={16}/>}
        <span className="hidden sm:inline">{pending ? "Logging out" : "Log out"}</span>
      </button>
      {error && <p role="alert" className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-red-200 bg-white p-3 text-xs font-semibold text-red-700 shadow-lg">{error}</p>}
    </div>
  );
}
