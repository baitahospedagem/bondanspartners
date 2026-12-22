import { Suspense } from 'react';
import { readCmsData } from '@/lib/cms';
import { PageHero } from '@/components/PageHero';
import { BlogListClient } from '@/components/BlogListClient';

export default function BlogPage() {
  const cms = readCmsData();

  return (
    <div>
      <PageHero
        title="Blog Bond & Partners"
        eyebrow="CONTEÚDO & GUIAS PRÁTICOS"
        breadcrumbLabel="Blog"
        backgroundImage="/images/insight-1.jpg"
        backgroundMode="photo"
      />
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-[80px] space-y-14">
        <p className="text-zinc-300 text-lg max-w-2xl">
          Artigos, comparativos e orientações práticas para brasileiros interessados em cidadania e negócios internacionais.
        </p>

        <Suspense fallback={null}>
          <BlogListClient posts={cms.blogPosts} />
        </Suspense>
      </div>
    </div>
  );
}
