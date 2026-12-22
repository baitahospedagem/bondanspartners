import Link from 'next/link';
import { readCmsData } from '@/lib/cms';
import { ArrowRight } from 'lucide-react';

export default function CbiInsightsPage() {
  const cms = readCmsData();

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-14">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#D4AF5A] font-semibold">
          Análises &amp; Tendências
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold">CBI Insights</h1>
        <p className="text-zinc-300 text-lg">
          Relatórios, guias e análises estratégicas sobre cidadania por investimento, residência fiscal e mobilidade global.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cms.cbiInsights.map((art) => (
          <Link
            key={art.slug}
            href={`/cbi-insights/${art.slug}`}
            className="group bg-[#071626] border border-white/10 hover:border-[#D4AF5A]/50 rounded-2xl overflow-hidden flex flex-col transition"
          >
            <img src={art.image} alt={art.title} className="h-48 w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-wider text-[#D4AF5A] font-semibold">
                  {art.category} • {art.readTime}
                </span>
                <h2 className="text-lg font-semibold text-white group-hover:text-[#D4AF5A] transition">
                  {art.title}
                </h2>
                <p className="text-xs text-zinc-400 line-clamp-3">{art.excerpt}</p>
              </div>
              <span className="text-xs text-zinc-300 inline-flex items-center gap-1">
                Ler artigo <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
