import Link from 'next/link';
import { readCmsData } from '@/lib/cms';
import { ArrowRight, Clock, Globe2, Wallet } from 'lucide-react';
import { CbiLeadForm } from '@/components/CbiLeadForm';
import { PageHero } from '@/components/PageHero';

export default function SegundoPassaportePage() {
  const cms = readCmsData();
  const list = [
    cms.countries.vanuatu,
    cms.countries.turquia,
    cms.countries['sao-tome-principe'],
  ];

  return (
    <div>
      <PageHero
        title="Segundo passaporte para brasileiros"
        eyebrow="CIDADANIA POR INVESTIMENTO"
        breadcrumbLabel="Segundo Passaporte"
        backgroundImage="/images/second-passport-bg.jpg"
        backgroundMode="photo"
      />
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-[80px] space-y-16">
        <p className="text-zinc-300 text-[16px] leading-relaxed">
          Na Bond and Partners, ajudamos indivíduos de alto patrimônio a conquistarem mobilidade global, liberdade financeira e segurança por meio da cidadania por investimento. Nossos programas oferecem acesso a segundos passaportes, viagens sem visto e oportunidades internacionais em países como Vanuatu, Turquia e São Tomé &amp; Príncipe.
        </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {list.map((c) => (
          <div
            key={c.slug}
            className="bg-[#071626] border border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF5A]/60 hover:shadow-[0_12px_40px_rgba(212,175,90,0.12)]"
          >
            <img src={c.heroImage} alt={c.name} className="h-52 w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-white">{c.name}</h2>
                <p className="text-sm text-zinc-400">{c.subtitle}</p>
                <div className="space-y-2 pt-2 text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-[#D4AF5A]" />{' '}
                    {c.slug === 'sao-tome-principe' ? 'A partir de US$ 100.000' : c.investmentFrom}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D4AF5A]" /> {c.processingTime}
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-[#D4AF5A]" /> {c.visaFreeCount}
                  </div>
                </div>
              </div>
              <Link
                href={`/${c.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-gold-gradient hover:bg-[#ffb74d] text-black font-semibold text-sm py-3 rounded-xl transition"
              >
                Explorar {c.name} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF5A]/20 bg-[#071626]">
        <img
          src="/images/newsletter-beach.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left select-none"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071626]/30 via-[#071626]/85 to-[#071626]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-6 lg:col-span-7 p-6 sm:p-10 lg:p-12">
            <CbiLeadForm />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
