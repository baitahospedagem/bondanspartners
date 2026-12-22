import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { Building2, Globe2, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Negócios | Bond & Partners Brasil',
  description:
    'Configuração de negócios simplificada para sucesso global: abertura de empresas offshore, estruturação jurídica e proteção patrimonial internacional.',
};

const JURISDICTIONS = [
  {
    name: 'Emirados Árabes Unidos (UAE)',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/6484.jpg',
    highlights: ['Um dos maiores hubs logísticos do mundo', 'Principal destino para investimento estrangeiro global'],
  },
  {
    name: 'Hong Kong',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/5165.jpg',
    highlights: ['Centro financeiro internacional', 'Sistema tributário simples e competitivo'],
  },
  {
    name: 'Singapura',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/688.jpg',
    highlights: ['Centro econômico estratégico na Ásia', 'Ambiente de negócios amigável e transparente'],
  },
  {
    name: 'Labuan, Malásia',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/6833.jpg',
    highlights: ['Centro financeiro no Sudeste Asiático', 'Isenção de imposto de renda para holdings'],
  },
  {
    name: 'Vietnã',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/caribbean.jpg',
    highlights: ['Membro de diversas instituições comerciais', 'A economia emergente mais dinâmica'],
  },
  {
    name: 'Ilhas Marshall',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/58406.jpg',
    highlights: ['Atividades marítimas líderes mundiais', 'Sem exigência de capital mínimo'],
  },
  {
    name: 'Reino Unido (UK)',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/1397.jpg',
    highlights: ['Porta de entrada para acessar mercados europeus', 'Centro global de serviços financeiros'],
  },
  {
    name: 'Liechtenstein',
    image: '/images/liechtenstein.jpg',
    highlights: ['Políticas de economia aberta', 'Porta de entrada para os mercados da UE/EEE e Suíça'],
  },
  {
    name: 'Chipre',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/46870.jpg',
    highlights: ['Baixas alíquotas de imposto corporativo', 'Infraestrutura empresarial altamente desenvolvida'],
  },
  {
    name: 'Luxemburgo',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/7789.jpg',
    highlights: ['Centro financeiro europeu de referência', 'Estabilidade jurídica e regulatória'],
  },
  {
    name: 'Gibraltar',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/23520.jpg',
    highlights: ['Isenção fiscal para empresas estrangeiras', 'Excelente sistema de comunicação e infraestrutura'],
  },
  {
    name: 'Suíça',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/9643.jpg',
    highlights: ['Sistema tributário liberal e previsível', 'Sede de grandes empresas multinacionais'],
  },
  {
    name: 'Malta',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/39193.jpg',
    highlights: ['Sistema jurídico moderno', 'Hub estratégico de transporte e logística'],
  },
  {
    name: 'Países Baixos',
    image: '/images/paises-baixos.jpg',
    highlights: ['Alta concentração de instituições financeiras', 'Política abrangente de proteção'],
  },
  {
    name: 'Seychelles',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/12618.jpg',
    highlights: ['Diversos incentivos fiscais', 'Proteção patrimonial segura'],
  },
  {
    name: 'Maurício',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/7479.jpg',
    highlights: ['Uma das economias que mais crescem', 'Ambiente de negócios livre e aberto'],
  },
  {
    name: 'Delaware (EUA)',
    image: '/images/delaware.jpg',
    highlights: ['Legislação societária mais flexível', 'Sem imposto corporativo fora de Delaware'],
  },
  {
    name: 'Estados Unidos (EUA)',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/1679.jpg',
    highlights: ['Proteção patrimonial via corporação', 'Infraestrutura bancária avançada'],
  },
  {
    name: 'Ilhas Virgens Britânicas (BVI)',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/bvi.webp',
    highlights: ['Economia próspera no Caribe', 'Ideal para gestão de iates, navios e holdings'],
  },
  {
    name: 'Belize',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/belize.webp',
    highlights: ['Isenção de impostos sobre lucros e ganhos de capital', 'Alto nível de confidencialidade'],
  },
  {
    name: 'Ilhas Cayman',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/cayman.webp',
    highlights: ['Centro financeiro global de referência', 'Neutralidade fiscal e segurança jurídica'],
  },
  {
    name: 'Anguilla',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/Anguilla.webp',
    highlights: ['Estrutura societária ágil e flexível', 'Sem tributação direta sobre lucros externos'],
  },
  {
    name: 'Bahamas',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/bahamas.webp',
    highlights: ['Forte tradição em gestão patrimonial', 'Privacidade e estabilidade regulatória'],
  },
  {
    name: 'Nevis',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/nevis.webp',
    highlights: ['Referência mundial em proteção de ativos', 'LLCs com blindagem jurídica robusta'],
  },
  {
    name: 'Panamá',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/panama.webp',
    highlights: ['Hub comercial e logístico das Américas', 'Sistema territorial de tributação'],
  },
  {
    name: 'São Vicente',
    image: 'https://bondandpartners.com/wp-content/uploads/2025/06/caribbean.webp',
    highlights: ['Constituição rápida e simplificada', 'Flexibilidade operacional internacional'],
  },
];

export default function NegociosPage() {
  return (
    <div className="text-[#FAFAFA] overflow-x-hidden">
      <PageHero
        title="Negócios"
        eyebrow="ESTRUTURAÇÃO GLOBAL"
        breadcrumbLabel="Negócios"
        backgroundImage="/images/hero-business.jpg"
        backgroundMode="photo"
      />

      {/* INTRO / OFFSHORE COMPANY FORMATION */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-display text-[13px] uppercase tracking-[4px] text-gold-gradient">
                ABERTURA DE EMPRESAS OFFSHORE
              </p>
              <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[58px] font-normal leading-[1.12] text-[#FAFAFA]">
                Configuração de negócios simplificada para sucesso global
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#D4D4D4]">
                Serviços abrangentes e estratégicos de abertura de empresas offshore projetados para facilitar a expansão global dos seus negócios, garantir total conformidade regulatória e maximizar a proteção patrimonial nas principais jurisdições internacionais.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 border-l border-[#D4AF5A]/30 pl-6 lg:pl-10 text-[15px] sm:text-[16px] leading-[1.75] text-[#B9B9B9]">
              <p>
                Na Bond &amp; Partners, somos especialistas em ajudar empreendedores e investidores globais a estabelecer entidades empresariais sólidas e em conformidade nas jurisdições mais estratégicas do mundo. Com profundo conhecimento das tendências do mercado internacional, dinâmicas econômicas e marcos regulatórios, entregamos soluções sob medida alinhadas aos objetivos únicos de cada cliente.
              </p>
              <p>
                Seja expandindo para um novo mercado ou lançando um novo empreendimento, nossa equipe dedicada garante que a estruturação do seu negócio atenda a todos os requisitos legais, financeiros e operacionais essenciais para o sucesso sustentável. Temos orgulho de oferecer suporte discreto e de alto nível em cada etapa, tornando-nos um parceiro confiável para quem navega pelas complexidades da expansão corporativa global em diversos setores.
              </p>
              <p>
                Nosso compromisso vai muito além da simples constituição societária. Oferecemos suporte completo, incluindo estruturação jurídica, licenciamento, registro e abertura de contas bancárias internacionais, criando um caminho ágil e eficiente para entrada em novos mercados, otimização tributária e proteção de ativos valiosos.
              </p>
              <p>
                Cada estruturação de negócios é cuidadosamente elaborada para proporcionar agilidade no curto prazo e resiliência no longo prazo, ajudando clientes a construir uma base verdadeiramente internacional para crescimento e sustentabilidade. Seja nosso parceiro para transformar sua visão global em resultados mensuráveis e descubra por que a Bond &amp; Partners é onde a soberania começa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ALL JURISDICTIONS */}
      <section className="pt-12 pb-[80px] lg:pt-16 lg:pb-[80px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
              TODAS AS JURISDIÇÕES
            </p>
            <h2 className="mt-3 font-display text-[32px] sm:text-[42px] font-normal text-[#FAFAFA]">
              Jurisdições offshore internacionais
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {JURISDICTIONS.map((j) => (
              <div
                key={j.name}
                className="group relative overflow-hidden rounded-[22px] border border-[#D4AF5A]/30 bg-[#001429] p-6 aspect-square flex flex-col justify-end gap-4 hover:border-[#D4AF5A]/60 transition-colors"
              >
                <img
                  src={j.image}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 select-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001429]/95 via-[#001429]/45 to-transparent" />
                <div className="relative z-10 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#071626]/80 text-[#D4AF5A]">
                    <Globe2 className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-[18px] font-normal text-[#FAFAFA]">
                    {j.name}
                  </h3>
                </div>
                <ul className="relative z-10 space-y-2">
                  {j.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[14px] text-[#B9B9B9]">
                      <CheckCircle2 className="h-4 w-4 text-[#D4AF5A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* CTA Card filling the last grid slot */}
            <div className="relative overflow-hidden rounded-[22px] border border-[#D4AF5A]/50 bg-gradient-to-br from-[#5C4419] via-[#8E6D2F] to-[#4A3612] p-6 aspect-square flex flex-col justify-between">
              <div className="flex h-[79px] w-[79px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#FAFAFA]">
                <Building2 className="h-[47px] w-[47px]" strokeWidth={1.25} />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-[36px] sm:text-[48px] font-normal leading-[1.12] text-[#FAFAFA]">
                  Estruture sua empresa internacional
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#F2ECE1]">
                  Fale com nossos especialistas e receba uma análise personalizada para o seu negócio global.
                </p>
                <Link
                  href="/contato"
                  className="inline-flex items-center gap-2 rounded-full bg-[#001429] px-6 py-3 font-display text-[14px] font-medium text-[#EDD78E] hover:bg-[#071626] transition-all duration-200 hover:scale-105"
                >
                  Falar com Especialista <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
