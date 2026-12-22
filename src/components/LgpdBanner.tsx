'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

export function LgpdBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bond_lgpd_consent');
      if (!raw) {
        setVisible(true);
        return;
      }
      const parsed = JSON.parse(raw);
      const savedAt = typeof parsed?.timestamp === 'number' ? parsed.timestamp : 0;
      if (Date.now() - savedAt >= SIX_HOURS_MS) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = (level: 'all' | 'essential') => {
    localStorage.setItem('bond_lgpd_consent', JSON.stringify({ level, timestamp: Date.now() }));
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-[#071626]/95 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-2xl">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#D4AF5A]/15 text-[#D4AF5A] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-semibold text-white">Privacidade &amp; Cookies (LGPD)</h4>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Utilizamos cookies para melhorar sua experiência e analisar o tráfego conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Saiba mais em nossa{' '}
              <Link href="/politica-de-privacidade" className="text-[#D4AF5A] underline">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => accept('all')}
              className="bg-gold-gradient hover:bg-[#ffb74d] text-black text-xs font-semibold px-4 py-2 rounded-lg transition"
            >
              Aceitar Todos
            </button>
            <button
              onClick={() => accept('essential')}
              className="bg-white/10 hover:bg-white/15 text-zinc-200 text-xs px-4 py-2 rounded-lg transition"
            >
              Apenas Essenciais
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
