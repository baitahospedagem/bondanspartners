'use client';

import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Mail, Phone } from 'lucide-react';

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Newsletter Subscriber',
          email: email.trim(),
          phone: phone.trim(),
          interest: 'Newsletter',
          message: 'Inscrito via popup da Home',
          sourcePage: 'Newsletter Popup',
        }),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-[#D4AF5A]/30 bg-[#071626] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background image covering the whole popup, family visible on the left */}
        <img
          src="/images/newsletter-beach.jpg"
          alt="Família na praia"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001429]/15 via-[#001429]/75 to-[#001429]/95"
        />

        {/* Close button */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#001429]/70 text-zinc-300 transition hover:border-[#D4AF5A] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative p-7 sm:p-10 md:ml-auto md:w-[54%]">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#D4AF5A]" />
              <h3 className="font-display text-[26px] font-normal text-[#FAFAFA]">
                Inscrição confirmada!
              </h3>
              <p className="text-sm text-zinc-300">
                Você passará a receber em primeira mão nossas análises sobre segundo passaporte e investimentos internacionais.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full border border-[#D4AF5A] bg-gold-gradient px-7 py-2.5 font-display text-[14px] font-medium text-[#353535]"
              >
                Continuar no site
              </button>
            </div>
          ) : (
            <>
              <p className="font-display text-[12px] uppercase tracking-[4px] text-gold-gradient">
                — NEWSLETTER EXCLUSIVA —
              </p>
              <h2 className="mt-2 font-display text-[28px] sm:text-[32px] font-normal leading-[1.18] text-[#FAFAFA]">
                Quanto vale a sua liberdade?
              </h2>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-zinc-300">
                Inscreva-se na nossa newsletter e fique por dentro das novidades sobre segundo passaporte e investimentos.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF5A]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Seu melhor e-mail *"
                    className="w-full rounded-xl border border-white/15 bg-[#001429]/85 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#D4AF5A] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF5A]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Telefone / WhatsApp (opcional)"
                    className="w-full rounded-xl border border-white/15 bg-[#001429]/85 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#D4AF5A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full border border-[#D4AF5A] bg-gold-gradient py-3 font-display text-[15px] font-medium text-[#353535] disabled:opacity-50"
                >
                  {loading ? 'Enviando...' : 'Quero Receber Novidades'}
                </button>
              </form>

              <p className="mt-3 text-center text-[11px] text-zinc-400">
                100% confidencial. Sem spam, apenas conteúdos estratégicos.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
