'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import type { ArticleItem } from '@/lib/cms';

const POSTS_PER_PAGE = 9;

function slugifyCategory(cat: string) {
  return cat
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function BlogListClient({ posts }: { posts: ArticleItem[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categories = ['Todas', ...Array.from(new Set(posts.map((p) => p.category)))];
  const catParam = searchParams.get('categoria');
  const activeCategory =
    categories.find((c) => c !== 'Todas' && slugifyCategory(c) === catParam) ?? 'Todas';

  const pageParam = Number(searchParams.get('pagina') || '1');
  const currentPage = Number.isFinite(pageParam) && pageParam >= 1 ? Math.floor(pageParam) : 1;

  const filtered =
    activeCategory === 'Todas'
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const updateUrl = (cat: string, page: number) => {
    const params = new URLSearchParams();
    if (cat !== 'Todas') params.set('categoria', slugifyCategory(cat));
    if (page > 1) params.set('pagina', String(page));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleCategoryChange = (cat: string) => {
    updateUrl(cat, 1);
  };

  const setCurrentPage = (updater: number | ((p: number) => number)) => {
    const next = typeof updater === 'function' ? updater(safePage) : updater;
    updateUrl(activeCategory, next);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-gold-gradient text-[#1A1A1A]'
                : 'border border-white/10 bg-[#071626] text-[#B9B9B9] hover:border-[#D4AF5A]/50 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginated.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-[#071626] border border-white/10 hover:border-[#D4AF5A]/50 rounded-2xl overflow-hidden flex flex-col transition"
          >
            <img src={post.image} alt={post.title} className="h-56 w-full object-cover" />
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs text-[#D4AF5A] font-semibold">
                  {post.category} • {post.date}
                </span>
                <h2 className="text-xl font-semibold text-white group-hover:text-[#D4AF5A] transition line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-sm text-zinc-400 line-clamp-3">{post.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF5A] pt-2">
                Ler artigo <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="rounded-full border border-white/10 bg-[#071626] px-4 py-2 text-sm text-[#B9B9B9] transition hover:border-[#D4AF5A]/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Anterior
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`h-9 w-9 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                safePage === page
                  ? 'bg-gold-gradient text-[#1A1A1A]'
                  : 'border border-white/10 bg-[#071626] text-[#B9B9B9] hover:border-[#D4AF5A]/50 hover:text-white'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-full border border-white/10 bg-[#071626] px-4 py-2 text-sm text-[#B9B9B9] transition hover:border-[#D4AF5A]/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
}
