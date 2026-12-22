'use client';

import React from 'react';
import type { CountryProgram } from '@/lib/cms';
import { CheckCircle2, Clock, Globe2, Wallet, FileCheck2, Send } from 'lucide-react';

export function CountryPageView({ country }: { country: CountryProgram }) {
  return (
    <div className="pb-24">
      <section className="relative pt-[136px] pb-24 border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${country.heroImage})` }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#D4AF5A] font-semibold">
            Cidadania por Investimento
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-normal leading-[1.12] text-[#FAFAFA] max-w-3xl">{country.title}</h1>
          <p className="text-lg text-zinc-300 max-w-2xl">{country.subtitle}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-3xl">
            <div className="bg-[#071626]/90 border border-white/10 rounded-xl p-4">
              <Wallet className="w-5 h-5 text-[#D4AF5A] mb-2" />
              <div className="text-xs text-zinc-400">Investimento</div>
              <div className="text-sm font-semibold text-white">{country.investmentFrom}</div>
            </div>
            <div className="bg-[#071626]/90 border border-white/10 rounded-xl p-4">
              <Clock className="w-5 h-5 text-[#D4AF5A] mb-2" />
              <div className="text-xs text-zinc-400">Prazo Médio</div>
              <div className="text-sm font-semibold text-white">{country.processingTime}</div>
            </div>
            <div className="bg-[#071626]/90 border border-white/10 rounded-xl p-4">
              <Globe2 className="w-5 h-5 text-[#D4AF5A] mb-2" />
              <div className="text-xs text-zinc-400">Mobilidade</div>
              <div className="text-sm font-semibold text-white">{country.visaFreeCount}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-16 space-y-16">
        <div>
          <div className={country.overviewImage ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch' : 'space-y-4'}>
            <div className={country.overviewImage ? 'lg:col-span-8 space-y-4' : 'space-y-4'}>
              <h2 className="text-2xl font-serif font-bold">Visão Geral do Programa</h2>
              <div className="space-y-4">
                {country.overview
                  .split('\n\n')
                  .map((b) => b.trim())
                  .filter(Boolean)
                  .map((block, idx) => {
                    const isHeading = !block.endsWith('.') && block.length < 80 && !block.startsWith('•');
                    if (isHeading) {
                      return (
                        <h5 key={idx} className="text-lg font-semibold text-white pt-2">
                          {block}
                        </h5>
                      );
                    }
                    if (block.startsWith('•')) {
                      const items = block
                        .split('\n')
                        .map((l) => l.replace(/^•\s*/, '').trim())
                        .filter(Boolean);
                      return (
                        <ul key={idx} className="list-disc pl-5 space-y-2 text-zinc-300 leading-relaxed">
                          {items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={idx} className="text-zinc-300 leading-relaxed">
                        {block}
                      </p>
                    );
                  })}
              </div>
            </div>
            {country.overviewImage && (
              <div className="lg:col-span-4 h-full">
                <img
                  src={country.overviewImage}
                  alt={country.name}
                  className="w-full h-72 lg:h-full object-cover rounded-2xl"
                />
              </div>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${country.requirements.length > 0 ? 'md:grid-cols-2' : ''} gap-8`}>
          <div className="bg-[#071626] border border-white/10 rounded-2xl p-8 space-y-4">
            <h3 className="text-xl font-semibold text-[#D4AF5A]">Principais Benefícios</h3>
            <ul className={`space-y-3 ${country.requirements.length === 0 ? 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 space-y-0' : ''}`}>
              {country.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {country.requirements.length > 0 && (
            <div className="bg-[#071626] border border-white/10 rounded-2xl p-8 space-y-4">
              <h3 className="text-xl font-semibold text-[#D4AF5A]">Requisitos Principais</h3>
              <ul className="space-y-3">
                {country.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-zinc-300">
                    <FileCheck2 className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {country.pricingTable && country.pricingTable.rows.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">
              {country.pricingTable.title || 'Tabela de preços em USD:'}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#071626]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.03] text-[#D4AF5A]">
                  <tr>
                    {country.pricingTable.headers.map((h, i) => (
                      <th key={i} className="px-6 py-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-zinc-300">
                  {country.pricingTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.02]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-6 py-4 ${cIdx === row.length - 1 ? 'font-semibold text-white' : ''}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {country.bannerSection && (
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-cover bg-center bg-fixed px-8 py-20 text-center"
            style={{ backgroundImage: `url(${country.bannerSection.backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-[#071626]/75" />
            <div className="relative z-10 mx-auto max-w-2xl space-y-6">
              <h3 className="text-3xl font-display font-normal text-white">
                {country.bannerSection.title}
              </h3>
              {country.bannerSection.subtitle && (
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {country.bannerSection.subtitle}
                </p>
              )}
              {country.bannerSection.items && country.bannerSection.items.length > 0 && (
                <ul className="list-disc pl-5 text-left space-y-2 text-sm text-zinc-100">
                  {country.bannerSection.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-2xl font-serif font-bold">Etapas do Processo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.processSteps.map((s) => (
              <div key={s.step} className="bg-[#071626] border border-white/10 rounded-2xl p-6 space-y-2">
                <span className="text-xs font-bold text-[#D4AF5A]">ETAPA {s.step}</span>
                <h4 className="font-semibold text-white">{s.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {country.faqs && country.faqs.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#D4AF5A] font-semibold">
                Perguntas Comuns
              </span>
              <h3 className="text-3xl font-serif font-semibold text-white">
                Perguntas mais populares.
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Encontre respostas para as perguntas mais frequentes sobre o programa{' '}
                {country.slug === 'turquia'
                  ? 'Cidadania Turca por Investimento'
                  : `de Cidadania por Investimento de ${country.name}`}
                .
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
              {country.faqs.map((faq, idx) => (
                <details key={idx} className="group py-5" open={idx === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white">
                    <span>{faq.question}</span>
                    <span className="text-[#D4AF5A] transition-transform group-open:rotate-180">▾</span>
                  </summary>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-cbi-modal'))}
            className="w-full rounded-xl bg-gold-gradient py-4 px-6 font-display text-base font-semibold text-[#1A1A1A] flex items-center justify-center gap-2 transition hover:brightness-110 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Solicitar Análise para {country.name}
          </button>
        </div>
      </div>
    </div>
  );
}
