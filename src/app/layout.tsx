import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Suspense } from "react";
import { Droplets } from "lucide-react";
import { ConvexAuthNextjsServerProvider } from "@/lib/convexAuth";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wash It Izzy | Laundry care made lovely",
  description: "Fresh, folded laundry without the fuss. Book pickup and delivery in Calamba City, Laguna.",
  icons: { icon: "/logo.png", shortcut: "/logo.png", apple: "/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F9F6F3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div role="status" aria-live="polite" className="workspace-canvas grid min-h-svh flex-1 place-items-center p-6"><div className="flex flex-col items-center text-center"><span className="grid size-14 place-items-center rounded-2xl bg-[#D9829A] text-[#303039] shadow-sm"><Droplets size={24}/></span><span className="mt-4 font-heading text-lg font-extrabold text-[#303039]">Wash It Izzy</span><span className="mt-1 text-sm text-[#77727A]">Loading your workspace…</span><span className="sr-only">Please wait while your account is being loaded.</span></div></div>}>
          <ConvexAuthNextjsServerProvider><Providers>{children}</Providers></ConvexAuthNextjsServerProvider>
        </Suspense>
      </body>
    </html>
  );
}
