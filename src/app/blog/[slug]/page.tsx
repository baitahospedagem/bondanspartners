import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readCmsData } from '@/lib/cms';
import { ArrowLeft, Gem } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { PageHero } from '@/components/PageHero';

export function generateStaticParams() {
  const cms = readCmsData();
  return cms.blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = readCmsData();
  const post = cms.blogPosts.find((p) => p.slug === slug);
  if (!post) return notFound();

  const metaEyebrow = [
    post.category,
    post.author ? `Por ${post.author}` : null,
    post.date,
  ]
    .filter(Boolean)
    .join(' • ');

  return (
    <div>
      <PageHero
        title={post.title}
        eyebrow={metaEyebrow}
        breadcrumbLabel="Blog"
        backgroundImage={post.image}
        backgroundMode="photo"
        titleClassName="text-[32px] sm:text-[42px]"
        contentClassName="max-w-7xl"
      />

      <article className="max-w-7xl mx-auto px-6 pt-12 pb-[80px] space-y-10">
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-[#D4AF5A]">
          <ArrowLeft className="w-4 h-4" /> Voltar para o Blog
        </Link>

        <div className="space-y-5 text-zinc-300 leading-relaxed">
          {post.content
            .split('\n\n')
            .map((b) => b.trim())
            .filter(Boolean)
            .map((block, idx) => {
            const imgMatch = block.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
            if (imgMatch) {
              return (
                <img
                  key={idx}
                  src={imgMatch[2]}
                  alt={imgMatch[1]}
                  className="w-full max-w-4xl mx-auto rounded-2xl my-6"
                />
              );
            }
            const cardsMatch = block.match(/^\[cards:([\s\S]+)\]$/);
            if (cardsMatch) {
              const parts = cardsMatch[1].split('|').map((s) => s.trim()).filter(Boolean);
              const heading = parts[0];
              const items = parts.slice(1);
              return (
                <div key={idx} className="my-8 space-y-6">
                  {heading && (
                    <h3 className="text-center font-display text-2xl font-normal text-[#FAFAFA]">
                      {heading}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center text-center gap-3 rounded-2xl border border-white/10 bg-[#071626]/80 p-5"
                      >
                        <Gem className="h-6 w-6 text-[#F6A32F]" />
                        <p className="text-sm text-zinc-300 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            const mapMatch = block.trim().match(/^\[map:([^\]]+)\]$/);
            if (mapMatch) {
              const query = encodeURIComponent(mapMatch[1].trim());
              return (
                <div key={idx} className="w-full overflow-hidden rounded-2xl my-6">
                  <iframe
                    title={`Mapa: ${mapMatch[1].trim()}`}
                    src={`https://maps.google.com/maps?q=${query}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-[320px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              );
            }
            return (
              <p key={idx} className="whitespace-pre-line">
                {block}
              </p>
            );
          })}
        </div>

        <div className="pt-8">
          <LeadForm sourcePage={`/blog/${post.slug}`} />
        </div>
      </article>
    </div>
  );
}
