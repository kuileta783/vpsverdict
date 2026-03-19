import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VPS Verdict - Honest VPS Hosting Reviews & Comparisons", template: "%s | VPS Verdict" },
  description: "Expert VPS hosting reviews, unbiased comparisons, and performance benchmarks. Find the best VPS provider for your budget and needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-3">
                <div className="text-2xl font-bold">VPS</div>
                <div className="text-xl font-semibold">Verdict</div>
              </a>
              <nav className="hidden md:flex items-center gap-6">
                <a href="/hosting-reviews" className="hover:text-blue-200 transition">Hosting Reviews</a>
                <a href="/benchmarks" className="hover:text-blue-200 transition">Benchmarks</a>
                <a href="/tutorials" className="hover:text-blue-200 transition">Tutorials</a>
                <a href="/about" className="hover:text-blue-200 transition">About</a>
              </nav>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-900 text-gray-400 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>© 2026 VPS Verdict. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
