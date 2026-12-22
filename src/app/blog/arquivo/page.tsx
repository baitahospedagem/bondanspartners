import Link from 'next/link';
import { readCmsData } from '@/lib/cms';
import { ArrowRight } from 'lucide-react';

export default function BlogArchivePage() {
  const cms = readCmsData();

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 space-y-12">
      <div className="space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#D4AF5A] font-semibold">
          Histórico de Publicações
        </span>
        <h1 className="text-4xl font-serif font-bold">Arquivo do Blog</h1>
      </div>

      <div className="divide-y divide-white/10 border-y border-white/10">
        {cms.blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] px-3 rounded-lg transition"
          >
            <div className="space-y-1">
              <span className="text-xs text-[#D4AF5A] font-semibold">
                {post.date} • {post.category}
              </span>
              <h2 className="text-lg font-semibold text-white">{post.title}</h2>
              <p className="text-sm text-zinc-400">{post.excerpt}</p>
            </div>
            <span className="text-xs text-[#D4AF5A] inline-flex items-center gap-1 shrink-0">
              Ler <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
