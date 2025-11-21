import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veritas Fron",
  description: "Panel Next.js que conecta con el backend de Spring Boot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-white/10 bg-background/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              <p className="text-white font-semibold tracking-[0.5em]">Veritas Fron</p>
              <nav className="flex flex-wrap gap-3">
                <Link href="/" className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white hover:border-sky-400">
                  Clientes
                </Link>
                <Link href="/tenant" className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white hover:border-sky-400">
                  Tenant
                </Link>
                <Link href="/reportes" className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-white hover:border-sky-400">
                  Reportes
                </Link>
              </nav>
            </div>
          </header>
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
