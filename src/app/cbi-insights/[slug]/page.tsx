import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readCmsData } from '@/lib/cms';
import { ArrowLeft } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';

export function generateStaticParams() {
  const cms = readCmsData();
  return cms.cbiInsights.map((p) => ({ slug: p.slug }));
}

export default async function CbiInsightSinglePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = readCmsData();
  const article = cms.cbiInsights.find((a) => a.slug === slug);
  if (!article) return notFound();

  return (
    <article className="max-w-4xl mx-auto px-6 py-20 space-y-10">
      <Link
        href="/cbi-insights"
        className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-[#D4AF5A]"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar para CBI Insights
      </Link>

      <header className="space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#D4AF5A] font-semibold">
          {article.category} • {article.date} • {article.readTime}
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight">{article.title}</h1>
        <p className="text-lg text-zinc-300">{article.excerpt}</p>
      </header>

      <img
        src={article.image}
        alt={article.title}
        className="w-full h-80 object-cover rounded-2xl border border-white/10"
      />

      <div className="space-y-5 text-zinc-300 leading-relaxed whitespace-pre-line">
        {article.content}
      </div>

      <div className="pt-8">
        <LeadForm sourcePage={`/cbi-insights/${article.slug}`} />
      </div>
    </article>
  );
}
