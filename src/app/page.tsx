import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VPS Verdict - Honest VPS Hosting Reviews & Comparisons",
  description: "Expert VPS hosting reviews, unbiased comparisons, and performance benchmarks. Find the best VPS provider for your budget and needs.",
};

const vpsProviders = [
  { name: "Hetzner", slug: "hetzner", rating: "4.8", strength: "Best value, NVMe included", flag: "🇩🇪" },
  { name: "DigitalOcean", slug: "digitalocean", rating: "4.6", strength: "Developer-friendly, global", flag: "🇺🇸" },
  { name: "Linode", slug: "linode", rating: "4.5", strength: "Reliable performance", flag: "🇺🇸" },
  { name: "Vultr", slug: "vultr", rating: "4.4", strength: "Global coverage", flag: "🇺🇸" },
];

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Find the Best VPS Hosting in 2026</h1>
          <p className="text-xl text-blue-100 mb-8">
            Unbiased reviews, real benchmarks, and honest comparisons to help you choose the right VPS provider.
          </p>
          <a href="/hosting-reviews" className="inline-block bg-white text-blue-700 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition">
            Browse VPS Reviews →
          </a>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Top Rated VPS Providers</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vpsProviders.map((p) => (
            <a key={p.slug} href={`/reviews/${p.slug}`} className="border rounded-xl p-6 hover:shadow-lg transition bg-white block">
              <div className="text-3xl mb-2">{p.flag}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{p.name}</h3>
              <div className="flex items-center gap-1 mb-2">
                <span className="text-yellow-500 font-bold">{p.rating}</span>
                <span className="text-gray-400 text-sm">/5</span>
              </div>
              <p className="text-sm text-gray-600">{p.strength}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">Latest Comparison</h2>
          <a href="/article/hetzner-vs-ovh-ultimate-vps-comparison-2026" className="block border rounded-xl p-8 hover:shadow-lg transition bg-white">
            <span className="text-sm text-blue-600 font-semibold">Comparison Guide</span>
            <h3 className="text-2xl font-bold mt-2 mb-3 text-gray-900">Hetzner vs OVH: Ultimate VPS Comparison 2026</h3>
            <p className="text-gray-600">Two European hosting giants battle for the title of best budget VPS. Our comprehensive analysis covers pricing, performance, features, and real-world benchmarks.</p>
            <div className="mt-4 text-blue-600 font-semibold">Read the full comparison →</div>
          </a>
        </div>
      </section>
    </div>
  );
}
