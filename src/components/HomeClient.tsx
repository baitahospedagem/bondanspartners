'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { NewsletterPopup } from '@/components/NewsletterPopup';
import {
  Shield,
  Globe,
  Zap,
  Play,
  Star,
  Plus,
  Check,
  X,
  Lock,
  Clock,
  Users,
  Award,
  Building2,
  Briefcase,
  FileCheck,
  Compass,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import type { CmsData } from '@/lib/cms';

interface HomeClientProps {
  cms: CmsData;
}

const PARTNER_LOGOS = [
  'VANUATU CBI',
  'TURKEY INVEST',
  'SÃO TOMÉ GLOBAL',
  'BOND LEGAL',
  'GLOBAL TRUST',
  'SHIELD CAPITAL',
  'NEXUS ASSET',
  'PRIME VISA',
  'EUROPA HUB',
  'ATLANTIC LAW',
];

export function HomeClient({ cms }: HomeClientProps) {
  const [videoOpen, setVideoOpen] = useState(false);
  void cms;

  return (
    <div className="text-[#FAFAFA] overflow-x-hidden">
      <NewsletterPopup />
      {/* =========================================================
          1. HERO SECTION
      ========================================================= */}
      <section className="relative pt-[170px] pb-20 lg:pb-24 overflow-hidden">
        {/* Top golden ambient glow right behind transparent header */}
        <img
          src="/images/top-glow.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1440px] max-w-none select-none"
        />

        {/* Dotted World Map */}
        <img
          src="/images/ref/map-background.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[120px] left-1/2 -translate-x-1/2 w-[1230px] max-w-none opacity-50 select-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1440px] px-6 lg:px-12"
        >
          {/* Center Stack */}
          <div className="mx-auto mt-[50px] max-w-5xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[14px] sm:text-[15px] font-normal uppercase tracking-[5px] text-gold-gradient"
            >
              SEMPRE PROTEGIDO
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[42px] sm:text-[60px] lg:text-[73px] font-normal leading-[1.15] text-[#FAFAFA]"
            >
              Sua liberdade global, protegida em cada fronteira
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 max-w-2xl text-[16px] lg:text-[18px] leading-[1.55] text-[#B9B9B9]"
            >
              Cidadania por investimento e estruturação internacional, seu patrimônio e mobilidade permanecem blindados.
            </motion.p>

            {/* CTA Pair */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center justify-center gap-5"
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-cbi-modal'))}
                className="rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium tracking-[-0.3px] text-[#353535] transition-all cursor-pointer"
              >
                Começar Agora
              </button>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group inline-flex items-center gap-3.5 text-[15px] font-medium text-[#FAFAFA] hover:text-[#EDD78E] transition-colors cursor-pointer"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF5A]/60 bg-white/10 text-[#FAFAFA] transition-transform group-hover:scale-105 group-hover:border-[#D4AF5A]">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </span>
                <span>Saiba Mais</span>
              </button>
            </motion.div>
          </div>

          {/* Bottom Split Row */}
          <div className="mt-16 lg:mt-24 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            {/* Left: Rating + Avatars */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-[#D4AF5A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-[14px] text-[#B9B9B9]">Avaliação 5.0</span>
              </div>
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  <img
                    src="/images/team-1.jpg"
                    alt="Cliente Bond"
                    className="h-11 w-11 rounded-full border-2 border-[#001429] object-cover"
                  />
                  <img
                    src="/images/team-2.jpg"
                    alt="Cliente Bond"
                    className="h-11 w-11 rounded-full border-2 border-[#001429] object-cover"
                  />
                  <img
                    src="/images/team-3.jpg"
                    alt="Cliente Bond"
                    className="h-11 w-11 rounded-full border-2 border-[#001429] object-cover"
                  />
                </div>
                <Link
                  href="/contato"
                  className="ml-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF5A] bg-gold-gradient text-[#001429] transition-transform hover:scale-105"
                  aria-label="Falar com especialista"
                >
                  <Plus className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Right: 2 Stacked Metrics */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-[36px] lg:text-[42px] font-normal leading-none text-[#FAFAFA] min-w-[125px]">
                  1.200+
                </span>
                <span className="text-[11px] uppercase tracking-[2.5px] leading-[1.4] text-[#929292]">
                  FAMÍLIAS
                  <br />
                  ATENDIDAS
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display text-[36px] lg:text-[42px] font-normal leading-none text-[#FAFAFA] min-w-[125px]">
                  99.8%
                </span>
                <span className="text-[11px] uppercase tracking-[2.5px] leading-[1.4] text-[#929292]">
                  APROVAÇÃO
                  <br />
                  GARANTIDA
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          2. KEY FEATURES 3-CARD SHOWCASE
      ========================================================= */}
      <section className="relative -mt-[60px] py-16 lg:py-24 overflow-hidden">
        {/* Sweeping golden light arc behind the 3 cards */}
        <img
          src="/images/ref/Background-Graphics-2.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1840px] max-w-none opacity-90 select-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1340px] px-6 lg:px-12"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8 items-center">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
            <Link
              href="/vanuatu"
              className="group relative overflow-hidden min-h-[250px] flex flex-col justify-between rounded-[24px] border border-white/[0.1] bg-gradient-to-br from-white/[0.07] via-[#001429]/45 to-[#001429]/65 p-8 lg:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF5A]/50"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 h-32 w-44 rounded-full bg-[#D4AF5A]/15 blur-2xl"
              />
              <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border border-white/10 bg-[#001429] text-[#D4AF5A] transition-transform group-hover:scale-105">
                <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="6" width="26" height="20" rx="2.5" />
                  <path d="M3 7l11 9-11 9" />
                  <path d="M14 16h15" />
                  <circle cx="8" cy="16" r="2" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-[30px] font-normal leading-[1.3] text-[#FAFAFA] group-hover:text-[#D4AF5A] transition-colors">
                  Vanuatu
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#B9B9B9]">
                  Cidadania rápida e isenção fiscal em um dos programas mais ágeis do mundo.
                </p>
              </div>
            </Link>
            </motion.div>

            {/* Card 2 (Elevated Center) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
            <Link
              href="/turquia"
              className="group relative overflow-hidden min-h-[250px] flex flex-col justify-between rounded-[24px] border border-[#D4AF5A]/25 bg-gradient-to-br from-white/[0.08] via-[#001429]/45 to-[#001429]/65 p-8 lg:p-10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.14)] lg:-translate-y-[62px] transition-all duration-300 hover:lg:-translate-y-[70px] hover:border-[#D4AF5A]/60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-32 w-48 rounded-full bg-[#D4AF5A]/15 blur-2xl"
              />
              <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border border-white/10 bg-[#001429] text-[#D4AF5A] transition-transform group-hover:scale-105">
                <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="6" width="26" height="20" rx="2.5" />
                  <path d="M16.5 11.5a5 5 0 1 0 0 9 4 4 0 1 1 0-9z" />
                  <polygon points="21.5,14 22.2,15.4 23.7,15.6 22.6,16.6 22.9,18.1 21.5,17.4 20.1,18.1 20.4,16.6 19.3,15.6 20.8,15.4" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-[30px] font-normal leading-[1.3] text-[#FAFAFA] group-hover:text-[#D4AF5A] transition-colors">
                  Turquia
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#B9B9B9]">
                  Passaporte estratégico entre Europa e Ásia através de investimento imobiliário.
                </p>
              </div>
            </Link>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
            <Link
              href="/sao-tome-principe"
              className="group relative overflow-hidden min-h-[250px] flex flex-col justify-between rounded-[24px] border border-white/[0.1] bg-gradient-to-br from-white/[0.07] via-[#001429]/45 to-[#001429]/65 p-8 lg:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF5A]/50"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-32 w-44 rounded-full bg-[#D4AF5A]/15 blur-2xl"
              />
              <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border border-white/10 bg-[#001429] text-[#D4AF5A] transition-transform group-hover:scale-105">
                <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="6" width="26" height="20" rx="2.5" />
                  <path d="M3 7l9 9-9 9" />
                  <path d="M8 12h21" />
                  <path d="M8 20h21" />
                  <circle cx="16.5" cy="16" r="1.2" />
                  <circle cx="23" cy="16" r="1.2" />
                </svg>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-[30px] font-normal leading-[1.3] text-[#FAFAFA] group-hover:text-[#D4AF5A] transition-colors">
                  São Tomé e Príncipe
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#B9B9B9]">
                  Mobilidade internacional e segurança patrimonial em uma nação de língua portuguesa.
                </p>
              </div>
            </Link>
            </motion.div>
          </div>

          <p className="-mt-[10px] text-center font-display text-[15px] uppercase tracking-[5px] text-gold-gradient">
            Segundo Passaporte
          </p>
        </motion.div>
      </section>

      {/* =========================================================
          3. WHO WE ARE
      ========================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Top Row */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start mb-14">
            <div className="lg:col-span-4 flex items-center gap-4 lg:pt-3">
              <span className="font-display text-[15px] uppercase tracking-[5px] text-gold-gradient">
                QUEM SOMOS
              </span>
              <span className="h-px w-16 bg-gold-gradient" />
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.2] text-[#FAFAFA]">
                A assessoria que blinda seu futuro internacional.
              </h2>
            </div>
          </div>

          {/* 3-Column Body */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: 4 Stats */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <p className="text-[12px] uppercase tracking-[3px] text-[#929292]">FAMÍLIAS ATENDIDAS</p>
                <p className="mt-1 font-display text-[36px] font-normal text-[#FAFAFA]">1.200+</p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[3px] text-[#929292]">PAÍSES SEM VISTO</p>
                <p className="mt-1 font-display text-[36px] font-normal text-[#FAFAFA]">150+</p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[3px] text-[#929292]">TAXA DE APROVAÇÃO</p>
                <p className="mt-1 font-display text-[36px] font-normal text-[#FAFAFA]">99.8%</p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[3px] text-[#929292]">ANOS DE EXPERIÊNCIA</p>
                <p className="mt-1 font-display text-[36px] font-normal text-[#FAFAFA]">15+</p>
              </div>
            </div>

            {/* Center Column: Media */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:-ml-[70px]"
            >
              <div className="group overflow-hidden rounded-[24px] border border-white/[0.08]">
                <img
                  src="/images/who-we-are.webp"
                  alt="Assessoria Bond & Partners"
                  className="h-[420px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Right Column: Copy & CTA */}
            <div className="lg:col-span-4 space-y-6">
              <p className="font-display text-[22px] lg:text-[24px] font-normal leading-[1.35] text-[#FAFAFA]">
                Fundada por especialistas em direito internacional e estruturação patrimonial, nossa consultoria conecta brasileiros aos melhores programas de cidadania.
              </p>
              <p className="text-[16px] leading-[1.55] text-[#B9B9B9]">
                Liberdade geográfica é um ativo estratégico. Nossa missão é garantir que você e sua família tenham mobilidade e segurança em qualquer cenário.
              </p>
              <div className="pt-4 flex items-center justify-between">
                <Link
                  href="/quem-somos"
                  className="rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium text-[#353535] transition-all"
                >
                  Saiba Mais
                </Link>
                <span className="font-display text-[13px] uppercase tracking-[4px] text-[#929292]">
                  PROTEGER
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. GLOBAL OPPORTUNITIES BANNER
      ========================================================= */}
      <section className="py-12 lg:py-16">
        <div className="w-full px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08]">
            <img
              src="/images/hero-business.jpg"
              alt="Bond & Partners Brasil"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative bg-black/75 px-8 py-16 lg:px-16 lg:py-24 text-center">
              <h2 className="mx-auto max-w-4xl font-display text-[32px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.2] text-[#FAFAFA]">
                Desbloqueie oportunidades globais com a Bond and Partners
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-[1.55] text-[#B9B9B9]">
                Na economia global de hoje, atuar no mercado offshore é fundamental para o crescimento. Na Bond and Partners, ajudamos empresas de todos os tamanhos a expandir além das fronteiras. Conheça os benefícios:
              </p>

              <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col items-center text-center">
                  <span className="flex h-[63px] w-[63px] items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                    <Landmark className="h-[39px] w-[39px]" strokeWidth={1.25} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-normal text-[#FAFAFA]">
                    Otimização fiscal
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#B9B9B9]">
                    Mais eficiência com uma segunda cidadania
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <span className="flex h-[63px] w-[63px] items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                    <Lock className="h-[39px] w-[39px]" strokeWidth={1.25} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-normal text-[#FAFAFA]">
                    Proteção patrimonial
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#B9B9B9]">
                    Proteja seus ativos contra disputas jurídicas
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <span className="flex h-[63px] w-[63px] items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                    <Globe className="h-[39px] w-[39px]" strokeWidth={1.25} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-normal text-[#FAFAFA]">
                    Alcance global
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#B9B9B9]">
                    Expanda seus negócios internacionalmente.
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <span className="flex h-[63px] w-[63px] items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                    <FileCheck className="h-[39px] w-[39px]" strokeWidth={1.25} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-normal text-[#FAFAFA]">
                    Regulamentações flexíveis
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#B9B9B9]">
                    Aproveite ambientes regulatórios mais flexíveis.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/contato"
                  className="rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium text-[#353535] transition-all"
                >
                  Torne-se um cliente
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. WHY CHOOSE US
      ========================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Top Split Header */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-14">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-[15px] uppercase tracking-[5px] text-gold-gradient">
                  POR QUE NOS ESCOLHER
                </span>
                <span className="h-px w-16 bg-gold-gradient" />
              </div>
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.2] text-[#FAFAFA]">
                A diferença que garante sua cidadania
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.55] text-[#B9B9B9]">
                Nem toda assessoria entrega o mesmo nível de rigor. Veja o que torna a Bond &amp; Partners referência para investidores brasileiros:
              </p>
            </div>
          </div>

          {/* 2-Column Content */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Photo + Progress Bars */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="overflow-hidden rounded-[24px] border border-white/[0.08]">
                <img
                  src="/images/why-choose-us-clean.jpg"
                  alt="Consultoria Internacional"
                  className="h-[300px] w-full object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[14px] text-[#FAFAFA] mb-2">
                    <span>Segurança Jurídica &amp; Compliance</span>
                    <span className="text-gold-gradient">100%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#2F2F2F] overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gold-gradient" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[14px] text-[#FAFAFA] mb-2">
                    <span>Agilidade na Aprovação</span>
                    <span className="text-gold-gradient">95%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#2F2F2F] overflow-hidden">
                    <div className="h-full w-[95%] rounded-full bg-gold-gradient" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[14px] text-[#FAFAFA] mb-2">
                    <span>Sigilo &amp; Proteção Patrimonial</span>
                    <span className="text-gold-gradient">98%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#2F2F2F] overflow-hidden">
                    <div className="h-full w-[98%] rounded-full bg-gold-gradient" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 2x2 Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-5 2xl:p-8">
                <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 h-32 w-44 rounded-full bg-[#D4AF5A]/15 blur-2xl" />
                <div className="relative flex h-[53px] w-[53px] items-center justify-center rounded-full border border-[#D4AF5A]/40 text-[#D4AF5A]">
                  <FileCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 2xl:mt-8 font-display text-[20px] 2xl:text-[22px] font-normal text-[#FAFAFA]">
                  Due diligence rigorosa
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#B9B9B9]">
                  Análise prévia completa antes do protocolo oficial junto ao governo.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-5 2xl:p-8">
                <span aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-32 w-48 rounded-full bg-[#D4AF5A]/15 blur-2xl" />
                <div className="relative flex h-[53px] w-[53px] items-center justify-center rounded-full border border-[#D4AF5A]/40 text-[#D4AF5A]">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="mt-4 2xl:mt-8 font-display text-[20px] 2xl:text-[22px] font-normal text-[#FAFAFA]">
                  Velocidade com segurança
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#B9B9B9]">
                  Passaporte emitido em semanas ou poucos meses, sem burocracia.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-5 2xl:p-8">
                <span aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-32 w-48 rounded-full bg-[#D4AF5A]/15 blur-2xl" />
                <div className="relative flex h-[53px] w-[53px] items-center justify-center rounded-full border border-[#D4AF5A]/40 text-[#D4AF5A]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-4 2xl:mt-8 font-display text-[20px] 2xl:text-[22px] font-normal text-[#FAFAFA]">
                  Alcance global, suporte local
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#B9B9B9]">
                  Atendimento dedicado em português do início à entrega dos documentos.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626]/65 p-5 2xl:p-8">
                <span aria-hidden="true" className="pointer-events-none absolute -top-10 -left-10 h-32 w-44 rounded-full bg-[#D4AF5A]/15 blur-2xl" />
                <div className="relative flex h-[53px] w-[53px] items-center justify-center rounded-full border border-[#D4AF5A]/40 text-[#D4AF5A]">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="mt-4 2xl:mt-8 font-display text-[20px] 2xl:text-[22px] font-normal text-[#FAFAFA]">
                  Simples para toda a família
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#B9B9B9]">
                  Inclusão de cônjuge e dependentes em um único processo estruturado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. PRICING / PROGRAMS COMPARISON
      ========================================================= */}
      <section className="relative py-20 lg:py-28">
        {/* Golden wave glow behind lower half */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-24 -translate-x-1/2 h-[320px] w-[1000px] rounded-full opacity-15 blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, #D4AF5A 0%, transparent 70%)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1340px] px-6 lg:px-12"
        >
          <div className="text-center max-w-5xl mx-auto mb-16">
            <p className="font-display text-[15px] uppercase tracking-[5px] text-gold-gradient">
              · PROGRAMAS DE CIDADANIA ·
            </p>
            <h2 className="mt-4 font-display text-[36px] sm:text-[48px] font-normal leading-[1.2] text-[#FAFAFA]">
              Invista em um segundo passaporte com cidadania por investimento
            </h2>
            <p className="mt-6 text-[16px] leading-[1.6] text-[#B9B9B9]">
              A cidadania por investimento oferece uma rota legal e eficiente para um segundo passaporte, oferecendo mobilidade global, otimização fiscal, proteção de ativos e segurança a longo prazo. É uma solução comprovada para investidores e famílias que buscam liberdade além das fronteiras.
            </p>
            <p className="mt-4 pb-[20px] text-[16px] leading-[1.6] text-[#B9B9B9]">
              Na Bond and Partners, guiamos você pelos programas mais respeitados, incluindo Vanuatu, Turquia e Egito, com foco em rapidez, confidencialidade e estratégia personalizada.
            </p>
          </div>

          <div className="mt-[15px] grid grid-cols-1 gap-8 lg:grid-cols-3 items-center">
            {/* Card 1: Vanuatu */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#071626]/65 p-[22px] lg:p-[30px] lg:translate-y-[35px] transition-all duration-300 hover:-translate-y-2 hover:lg:translate-y-[27px] hover:border-[#D4AF5A]/50">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 40% at 82% 0%, rgba(212, 175, 90, 0.22) 0%, rgba(212, 175, 90, 0.06) 50%, transparent 80%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-6 h-px w-40 bg-gradient-to-l from-transparent via-[#D4AF5A]/80 to-transparent"
              />
              <div className="flex items-center gap-4">
                <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                  <svg viewBox="0 0 32 32" className="h-[30px] w-[30px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="6" width="26" height="20" rx="2.5" />
                    <path d="M3 7l11 9-11 9" />
                    <path d="M14 16h15" />
                    <circle cx="8" cy="16" r="2" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-[26px] font-normal text-[#FAFAFA]">Vanuatu</h3>
                  <p className="text-[14px] text-[#929292]">Cidadania mais rápida do mundo</p>
                </div>
              </div>

              <div className="mt-8">
                <span className="font-display text-[25px] font-normal text-gold-gradient">USD </span>
                <span className="font-display text-[44px] font-normal text-gold-gradient">$130,000,00</span>
                <p className="-mt-[6px] text-[13px] text-[#FAFAFA]">em doações</p>
              </div>

              <Link
                href="/vanuatu"
                className="mt-7 block w-full rounded-full border border-[#D4AF5A] bg-gold-gradient py-2.5 text-center font-display text-[15px] font-medium text-[#353535] transition-all"
              >
                Explorar Vanuatu
              </Link>

              <div className="mt-8 rounded-[20px] bg-[#051120] p-6 border border-white/[0.05]">
                <p className="font-display text-[15px] text-[#FAFAFA] mb-4">Benefícios</p>
                <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Aprovação em 45 a 60 dias</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Acesso a 98 países sem visto</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Zero exigência de residência</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Isenção de impostos globais</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Inclusão familiar</li>
                </ul>
              </div>
            </div>

            {/* Card 2: Turquia (Elevated Center) */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF5A]/40 bg-[#071626]/65 p-[22px] lg:p-[30px] lg:-translate-y-[31px] shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:lg:-translate-y-[39px] hover:border-[#D4AF5A]/60">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 40% at 82% 0%, rgba(212, 175, 90, 0.25) 0%, rgba(212, 175, 90, 0.08) 50%, transparent 80%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-6 h-px w-44 bg-gradient-to-l from-transparent via-[#D4AF5A]/90 to-transparent"
              />
              <div className="flex items-center gap-4">
                <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#D4AF5A]/20 text-[#D4AF5A]">
                  <svg viewBox="0 0 32 32" className="h-[30px] w-[30px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="6" width="26" height="20" rx="2.5" />
                    <path d="M16.5 11.5a5 5 0 1 0 0 9 4 4 0 1 1 0-9z" />
                    <polygon points="21.5,14 22.2,15.4 23.7,15.6 22.6,16.6 22.9,18.1 21.5,17.4 20.1,18.1 20.4,16.6 19.3,15.6 20.8,15.4" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-[26px] font-normal text-[#FAFAFA]">Turquia</h3>
                  <p className="text-[14px] text-[#929292]">Melhor escolha para investidores</p>
                </div>
              </div>

              <div className="mt-8">
                <span className="font-display text-[25px] font-normal text-gold-gradient">USD </span>
                <span className="font-display text-[44px] font-normal text-gold-gradient">$400,000,00</span>
                <p className="-mt-[6px] text-[13px] text-[#FAFAFA]">em imóveis</p>
              </div>

              <Link
                href="/turquia"
                className="mt-7 block w-full rounded-full border border-[#D4AF5A] bg-gold-gradient py-2.5 text-center font-display text-[15px] font-medium text-[#353535] transition-all"
              >
                Explorar Turquia
              </Link>

              <div className="mt-8 rounded-[20px] bg-[#051120] p-6 border border-white/[0.05]">
                <p className="font-display text-[15px] text-[#FAFAFA] mb-4">Benefícios</p>
                <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Cidadania em 4 a 6 meses</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Acesso a 110+ países sem visto</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Elegível ao Visto E-2 (EUA)</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Ativo imobiliário valorizado</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Venda do imóvel após 3 anos</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Inclusão de cônjuge e filhos</li>
                </ul>
              </div>
            </div>

            {/* Card 3: São Tomé & Príncipe */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#071626]/65 p-[22px] lg:p-[30px] lg:translate-y-[35px] transition-all duration-300 hover:-translate-y-2 hover:lg:translate-y-[27px] hover:border-[#D4AF5A]/50">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 40% at 82% 0%, rgba(212, 175, 90, 0.22) 0%, rgba(212, 175, 90, 0.06) 50%, transparent 80%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-6 h-px w-40 bg-gradient-to-l from-transparent via-[#D4AF5A]/80 to-transparent"
              />
              <div className="flex items-center gap-4">
                <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
                  <svg viewBox="0 0 32 32" className="h-[30px] w-[30px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="6" width="26" height="20" rx="2.5" />
                    <path d="M3 7l9 9-9 9" />
                    <path d="M8 12h21" />
                    <path d="M8 20h21" />
                    <circle cx="16.5" cy="16" r="1.2" />
                    <circle cx="23" cy="16" r="1.2" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-[26px] font-normal text-[#FAFAFA]">São Tomé e Príncipe</h3>
                  <p className="text-[14px] text-[#929292]">Para famílias e planejamento</p>
                </div>
              </div>

              <div className="mt-8">
                <span className="font-display text-[25px] font-normal text-gold-gradient">USD </span>
                <span className="font-display text-[44px] font-normal text-gold-gradient">$100,000,00</span>
                <p className="-mt-[2px] text-[13px] text-[#FAFAFA]">investimento personalizado</p>
              </div>

              <Link
                href="/sao-tome-principe"
                className="mt-7 block w-full rounded-full border border-[#D4AF5A] bg-gold-gradient py-2.5 text-center font-display text-[15px] font-medium text-[#353535] transition-all"
              >
                Explorar Programa
              </Link>

              <div className="mt-8 rounded-[20px] bg-[#051120] p-6 border border-white/[0.05]">
                <p className="font-display text-[15px] text-[#FAFAFA] mb-4">Benefícios</p>
                <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Processo simplificado e em português</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Idioma oficial português</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Residência e cidadania estratégica</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Baixo custo de manutenção</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Acompanhamento jurídico integral</li>
                  <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[#D4AF5A]" /> Planejamento sucessório</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-[15px] text-[#B9B9B9]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF5A]/15 text-[#D4AF5A]">
              <Shield className="h-4 w-4" />
            </span>
            <span>100% Conformidade Legal e Transparência em Todo o Processo.</span>
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          7. MID-PAGE CTA BANNER
      ========================================================= */}
      <section className="py-16 lg:py-24">
        <div className="w-full px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF5A]/20 bg-[#071626] px-8 py-20 lg:px-16 lg:py-28 text-center">
            <img
              src="/images/second-passport-bg.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 select-none"
            />
            {/* Soft golden glows matching reference */}
            <div
              className="pointer-events-none absolute -top-16 right-1/4 h-44 w-72 rounded-full opacity-30 blur-[70px]"
              style={{ background: 'linear-gradient(135deg, #8E6D2F 0%, #D4AF5A 35%, #F0D78C 55%, #B89347 80%, #8E6D2F 100%)' }}
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-64 rounded-full opacity-25 blur-[70px]"
              style={{ background: 'linear-gradient(135deg, #8E6D2F 0%, #D4AF5A 35%, #F0D78C 55%, #B89347 80%, #8E6D2F 100%)' }}
            />

            {/* Symmetrical orbital icons (desktop) matching reference arc */}
            <span className="hidden lg:flex absolute top-[104px] left-[8%] xl:left-[10%] 2xl:left-[16%] min-[1800px]:left-[29%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Globe className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>
            <span className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-[5%] xl:left-[7%] 2xl:left-[13%] min-[1800px]:left-[26%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Building2 className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>
            <span className="hidden lg:flex absolute bottom-[104px] left-[9%] xl:left-[11%] 2xl:left-[17%] min-[1800px]:left-[30%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Lock className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>

            <span className="hidden lg:flex absolute top-[104px] right-[8%] xl:right-[10%] 2xl:right-[16%] min-[1800px]:right-[29%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Briefcase className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>
            <span className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-[5%] xl:right-[7%] 2xl:right-[13%] min-[1800px]:right-[26%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Shield className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>
            <span className="hidden lg:flex absolute bottom-[104px] right-[9%] xl:right-[11%] 2xl:right-[17%] min-[1800px]:right-[30%] h-[69px] w-[69px] items-center justify-center rounded-full border border-[#D4AF5A]/30 bg-[#071626] text-[#D4AF5A]">
              <Compass className="h-[33px] w-[33px]" strokeWidth={1.25} />
            </span>

            <div className="relative mx-auto max-w-4xl">
              <p className="font-display text-[14px] uppercase tracking-[5px] text-gold-gradient">
                — MOBILIDADE GLOBAL —
              </p>
              <h2 className="mt-4 font-display text-[44px] sm:text-[58px] lg:text-[68px] font-normal leading-[1.12] text-[#FAFAFA]">
                Pronto para conquistar <br className="hidden sm:inline" />
                seu segundo passaporte?
              </h2>
              <p className="mt-5 text-[18px] lg:text-[20px] leading-[1.55] text-[#B9B9B9]">
                Fale com nossos especialistas e receba um diagnóstico personalizado para o seu perfil patrimonial e familiar.
              </p>
              <div className="mt-9">
                <Link
                  href="/segundo-passaporte"
                  className="inline-block rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium text-[#353535] transition-all"
                >
                  Ver Programas &amp; Valores
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* =========================================================
          9. BLOG POSTS
      ========================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center mb-14">
            <div className="lg:col-span-4 flex items-center gap-4">
              <span className="font-display text-[15px] uppercase tracking-[5px] text-gold-gradient">
                BLOG &amp; INSIGHTS
              </span>
              <span className="h-px w-16 bg-gold-gradient" />
            </div>
            <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.2] text-[#FAFAFA]">
                Análises sobre cidadania e patrimônio global
              </h2>
              <Link
                href="/blog"
                className="shrink-0 rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium text-[#353535] transition-all"
              >
                Ver Todos
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[...cms.blogPosts]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 3)
              .map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#071626] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF5A]/40"
              >
                <div className="h-52 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between text-[12px] uppercase tracking-[2px]">
                      <span className="text-gold-gradient">{post.category}</span>
                      <span className="text-[#929292]">{post.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[20px] font-normal leading-[1.35] text-[#FAFAFA] group-hover:text-[#D4AF5A] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.55] text-[#B9B9B9] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[14px] font-medium text-gold-gradient">
                    Ler artigo →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          10. BOTTOM PRE-FOOTER CTA BANNER
      ========================================================= */}
      <section className="py-12 lg:py-20">
        <div className="w-full px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08]">
            <img
              src="/images/cta-offshore.webp"
              alt="Bond & Partners Brasil"
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 object-center min-[1800px]:object-[center_-400px]"
            />
            <div className="relative bg-gradient-to-r from-[#001429]/85 via-[#001429]/75 to-[#071626]/80 px-8 py-20 lg:px-16 lg:py-28 text-center">
              <h2 className="mx-auto max-w-4xl font-display text-[34px] sm:text-[58px] font-normal leading-[1.15] text-[#FAFAFA]">
                Esteja pronto para outra cidadania e viver no exterior!
              </h2>
              <p className="mx-auto mt-5 max-w-4xl text-[16px] leading-[1.55] text-[#B9B9B9]">
                Conecte-se hoje mesmo com nossos consultores privados e desbloqueie as vantagens estratégicas que definem a nova era da riqueza global. Desde uma segunda cidadania até uma nova residência ou um negócio offshore, entregamos o que os empreendedores e investidores de elite de hoje realmente precisam para se manterem à frente.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('open-cbi-modal'))}
                  className="rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[15px] font-medium text-[#353535] transition-all cursor-pointer"
                >
                  Começar Agora
                </button>
                <Link
                  href="/segundo-passaporte"
                  className="rounded-full border border-[#D4AF5A] bg-[#D4AF5A]/15 px-7 py-2.5 font-display text-[15px] font-medium text-[#FAFAFA] transition-all hover:bg-[#D4AF5A]/30"
                >
                  Ver Todos os Programas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Fechar vídeo"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/90 hover:text-[#D4AF5A]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full bg-black">
              <video
                src="/videos/apresentacao.mp4"
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
