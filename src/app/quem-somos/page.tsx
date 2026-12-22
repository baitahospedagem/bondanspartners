import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Globe, Scale, Lock, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';

export const metadata = {
  title: 'Quem Somos | Bond & Partners Brasil',
  description:
    'Assessoria especializada para brasileiros em cidadania por investimento, segundo passaporte e estruturação internacional de negócios.',
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Due Diligence Rigorosa',
    description:
      'Análise prévia completa antes do protocolo oficial junto ao governo, garantindo segurança e previsibilidade.',
  },
  {
    icon: Globe,
    title: 'Alcance Global, Suporte Local',
    description:
      'Atendimento dedicado em português do início à entrega dos documentos, com presença internacional.',
  },
  {
    icon: Scale,
    title: 'Conformidade Jurídica',
    description:
      'Operações 100% aderentes às legislações internacionais, compliance bancário e planejamento sucessório.',
  },
  {
    icon: Lock,
    title: 'Sigilo & Proteção',
    description:
      'Confidencialidade absoluta em todas as etapas para proteger o patrimônio e a privacidade da sua família.',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Christina Browne',
    role: 'Diretora Executiva — Emirados Árabes Unidos',
    languages: 'Idiomas: Inglês',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/11/christina.png',
  },
  {
    name: 'Berk Kacaroglu',
    role: 'Diretor Executivo — Turquia',
    languages: 'Idiomas: Inglês e Turco',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/11/berk.png',
  },
  {
    name: 'Leonardo Latif',
    role: 'Relações com Clientes & Serviços Corporativos',
    languages: 'Idiomas: Português e Inglês',
    image: '/images/leonardo-latif.jpg',
  },
];

export default function QuemSomosPage() {
  return (
    <div className="text-[#FAFAFA] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <PageHero
        title="Quem Somos"
        eyebrow="BOND & PARTNERS"
        breadcrumbLabel="Quem Somos"
        backgroundImage="/images/ref/map-background.png"
        backgroundMode="map"
      />

      {/* 2. ABOUT / STORY SPLIT SECTION */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1]">
                <img
                  src="/images/quem-somos-story.jpg"
                  alt="Bond & Partners Brasil"
                  className="h-[360px] sm:h-[440px] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001429]/80 via-[#001429]/20 to-transparent" />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
                NOSSA HISTÓRIA
              </p>
              <h2 className="font-display text-[32px] sm:text-[42px] font-normal leading-[1.18] text-[#FAFAFA]">
                Excelência e discrição para decisões que atravessam gerações
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#B9B9B9]">
                Atuamos de forma independente e estratégica, conectando famílias brasileiras aos programas mais respeitados de cidadania e residência por investimento no mundo — como Vanuatu, Turquia e São Tomé e Príncipe.
              </p>
              <p className="text-[16px] leading-[1.7] text-[#B9B9B9]">
                Cada projeto é conduzido sob medida, unindo análise jurídica prévia, transparência documental e acompanhamento integral até a emissão final dos passaportes.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] text-gold-gradient">1.200+</p>
                  <p className="text-[13px] text-[#929292] mt-1">Famílias Atendidas</p>
                </div>
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] text-gold-gradient">99.8%</p>
                  <p className="text-[13px] text-[#929292] mt-1">Aprovação Garantida</p>
                </div>
                <div>
                  <p className="font-display text-[28px] sm:text-[34px] text-gold-gradient">15+</p>
                  <p className="text-[13px] text-[#929292] mt-1">Anos de Experiência</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="font-display text-[26px] sm:text-[34px] font-normal leading-[1.2] text-[#FAFAFA]">
              Nossos consultores privados a seu serviço
            </h3>
            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#B9B9B9]">
              <p>
                Na Bond and Partners, nossa equipe discreta de consultores privados é especializada em cidadania por investimento, estruturação offshore e soluções internacionais, guiando discretamente os clientes rumo à liberdade global.
              </p>
              <p>
                Fundada por Salih Abdulatif, a Bond And Partners Hc, sediada em Dubai, Emirados Árabes Unidos, combina expertise jurídica, acesso multijurisdicional e rigorosa confidencialidade para oferecer estratégias que protegem seu legado e aumentam sua soberania financeira.
              </p>
              <p>
                Cada solução fornecida por nossos consultores privados é cuidadosamente personalizada para atender às necessidades únicas de nossos clientes, seja em garantir um segundo passaporte, estabelecer uma entidade offshore em conformidade ou construir estruturas internacionais de longo prazo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES / PILLARS */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
              NOSSOS PILARES
            </p>
            <h2 className="mt-3 font-display text-[32px] sm:text-[42px] font-normal text-[#FAFAFA]">
              O que sustenta cada processo
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-7"
                >
                  <div className="pointer-events-none absolute -top-16 -right-10 h-40 w-48 rounded-full bg-[#D4AF5A]/20 blur-[70px]" />
                  <div className="relative flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#D4AF5A]/40 text-[#D4AF5A]">
                    <Icon className="h-6 w-6" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-6 font-display text-[20px] font-normal text-[#FAFAFA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#B9B9B9]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NOSSA EQUIPE */}
      <section id="nossa-equipe" className="py-16 lg:py-24 scroll-mt-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
              NOSSA EQUIPE
            </p>
            <h2 className="mt-3 font-display text-[32px] sm:text-[42px] font-normal text-[#FAFAFA]">
              Equipe executiva Bond &amp; Partners
            </h2>
          </div>

          {/* Founder & CEO */}
          <div className="group relative overflow-hidden mb-12 rounded-[24px] border border-[#D4AF5A]/50 bg-gradient-to-br from-[#5C4419] via-[#8E6D2F] to-[#4A3612] p-6 sm:p-10">
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-[20px] border border-white/20 bg-white">
                  <img
                    src="/images/salih-abdulatif.jpg"
                    alt="Salih Abdulatif"
                    className="h-[400px] w-full scale-105 object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <p className="font-display text-[13px] uppercase tracking-[4px] text-[#F0D78C]">
                  Fundador &amp; CEO
                </p>
                <h3 className="font-display text-[28px] sm:text-[36px] font-normal text-[#FAFAFA]">
                  Salih Abdulatif
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#F2ECE1]">
                  Salih Abdulatif é o Fundador e CEO da Bond &amp; Partners, uma consultoria privada criada em 2023 para atender indivíduos e famílias de alto patrimônio com soluções estratégicas em segunda cidadania, estruturação offshore e planejamento patrimonial internacional. Com uma década de experiência em assessoria internacional, CBI (Cidadania por Investimento) e RBI (Residência por Investimento), Salih já assessorou clientes em diversas jurisdições, unindo profundo conhecimento geopolítico a uma execução discreta.
                </p>
                <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#F2ECE1]">
                  Desde que ingressou no setor de cidadania por investimento em 2018, conduziu com sucesso mais de 500 processos de cidadania, construindo uma sólida reputação por confidencialidade e resultados. De origem brasileiro-turca, possui múltiplas nacionalidades e compreende na prática as prioridades de clientes globalmente móveis. Sob sua liderança, a Bond &amp; Partners opera a partir de hubs globais estratégicos: Dubai, Istambul e Cairo.
                </p>
              </div>
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-6 flex flex-col"
              >
                <div className="overflow-hidden rounded-[18px] border border-white/[0.06] bg-white h-[280px] flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top transition-all duration-500 group-hover:grayscale"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#D4AF5A]/10 font-display text-[24px] text-[#D4AF5A]">
                      MT
                    </div>
                  )}
                </div>
                <h3 className="mt-5 font-display text-[20px] font-normal text-[#FAFAFA]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#D4AF5A]">
                  {member.role}
                </p>
                <p className="mt-2 text-[13px] text-[#929292]">
                  {member.languages}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="pt-16 pb-[80px] lg:pt-24 lg:pb-[80px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF5A]/20 bg-[#071626] px-8 py-20 lg:px-16 lg:py-24 text-center">
            <img
              src="/images/second-passport-bg.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 select-none"
            />
            <div className="relative mx-auto max-w-3xl">
              <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
                — MOBILIDADE GLOBAL —
              </p>
              <h2 className="mt-4 font-display text-[34px] sm:text-[48px] font-normal leading-[1.15] text-[#FAFAFA]">
                Pronto para conquistar seu segundo passaporte?
              </h2>
              <p className="mt-4 text-[16px] text-[#B9B9B9]">
                Fale com nossos especialistas e receba um diagnóstico personalizado para o seu perfil patrimonial e familiar.
              </p>
              <div className="mt-8">
                <Link
                  href="/segundo-passaporte"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-3 font-display text-[15px] font-medium text-[#353535]"
                >
                  Ver Programas &amp; Valores <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
