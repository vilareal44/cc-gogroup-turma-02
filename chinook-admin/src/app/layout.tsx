import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/lib/query-client";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chinook Admin",
  description: "CRUD do banco Chinook (Artist, Album, Track).",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>
          <header className="border-b">
            <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4 text-sm">
              <Link href="/" className="font-semibold">
                Chinook Admin
              </Link>
              <Link href="/artists" className="text-muted-foreground hover:text-foreground">
                Artists
              </Link>
              <Link href="/albums" className="text-muted-foreground hover:text-foreground">
                Albums
              </Link>
              <Link href="/tracks" className="text-muted-foreground hover:text-foreground">
                Tracks
              </Link>
            </nav>
          </header>
          <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  );
}
