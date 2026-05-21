import type { Metadata } from "next";
import { Fraunces, Geist, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SideNav } from "@/components/side-nav";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/lib/query-client";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chinook · Catalog Desk",
  description: "Editorial back-office para o catálogo Chinook — Artists, Albums, Tracks.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`dark h-full antialiased ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="relative min-h-full bg-background font-body text-foreground">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 bg-grain opacity-[0.08]"
        />
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-vignette" />

        <QueryProvider>
          <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="relative border-b border-border bg-sidebar/60 px-8 pb-10 pt-9 lg:border-b-0 lg:border-r lg:px-10 lg:pb-14 lg:pt-12 backdrop-blur-[2px]">
              <Link href="/" className="group block">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[2.6rem] font-light leading-none tracking-tight text-bone">
                    Chinook
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">
                    /SIDE&nbsp;B
                  </span>
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Catalog desk · est.&nbsp;1971
                </p>
              </Link>

              <div className="mt-10 hairline h-px w-full" />

              <p className="mt-8 mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Catálogo
              </p>
              <SideNav />

              <div className="mt-12 hairline h-px w-full" />

              <div className="mt-8 hidden lg:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Pressing room
                </p>
                <p className="mt-4 max-w-[26ch] font-display text-[15px] italic leading-snug text-bone/75">
                  &ldquo;Each side of a record tells a different story. The B-side is where we keep
                  the truth.&rdquo;
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
                  — Liner notes, 1973
                </p>
              </div>

              <div
                aria-hidden
                className="absolute right-6 top-6 hidden h-12 w-12 rounded-full bg-disc opacity-60 animate-spin-slow lg:block"
              />
            </aside>

            <div className="relative">
              <main className="relative mx-auto w-full max-w-6xl px-6 py-10 lg:px-14 lg:py-14">
                {children}
              </main>
              <footer className="mx-auto w-full max-w-6xl border-t border-border px-6 py-6 lg:px-14">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
                  <span>Cat&nbsp;№ CHK·{new Date().getFullYear()}·B</span>
                  <span className="hidden sm:inline">33 ⅓ rpm · pressed in postgres</span>
                  <span>side&nbsp;B</span>
                </div>
              </footer>
            </div>
          </div>
          <Toaster
            theme="dark"
            toastOptions={{
              classNames: {
                toast:
                  "border border-border bg-card text-card-foreground font-body shadow-2xl shadow-black/40",
                title: "font-display text-base tracking-tight",
                description: "text-muted-foreground",
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
