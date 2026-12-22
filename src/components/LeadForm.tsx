'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, FileDown } from 'lucide-react';

interface LeadFormProps {
  sourcePage: string;
  defaultInterest?: string;
  title?: string;
  bare?: boolean;
}

export function LeadForm({
  sourcePage,
  defaultInterest = 'Segundo Passaporte',
  title = 'Solicite uma Consultoria Confidencial',
  bare = false,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    autoReplyMessage: string;
    attachedPdfName?: string;
    attachedPdfUrl?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, interest, message, sourcePage }),
      });
      const data = await res.json();
      if (data.ok) {
        setResult({
          autoReplyMessage: data.autoReplyMessage,
          attachedPdfName: data.attachedPdfName,
          attachedPdfUrl: data.attachedPdfUrl,
        });
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="bg-[#071626] border border-emerald-500/30 rounded-2xl p-8 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
        <h3 className="text-xl font-semibold text-white">Solicitação Enviada!</h3>
        <p className="text-sm text-zinc-300">{result.autoReplyMessage}</p>
        {result.attachedPdfUrl && (
          <a
            href={result.attachedPdfUrl}
            download={result.attachedPdfName || 'material-bond-partners.pdf'}
            className="inline-flex items-center gap-2 bg-gold-gradient text-black font-semibold text-sm px-5 py-2.5 rounded-lg"
          >
            <FileDown className="w-4 h-4" /> Baixar {result.attachedPdfName || 'Material em PDF'}
          </a>
        )}
        <div>
          <button
            onClick={() => setResult(null)}
            className="text-xs text-zinc-400 hover:text-white underline mt-2"
          >
            Enviar outra mensagem
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        bare
          ? 'space-y-4'
          : 'bg-[#071626] border border-white/10 rounded-2xl p-6 md:p-8 space-y-4'
      }
    >
      <h3 className="font-display text-[26px] sm:text-[32px] font-normal text-white mb-2">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Seu nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-[#001429] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
        />
        <input
          type="email"
          required
          placeholder="Seu melhor e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-[#001429] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
        />
        <input
          type="tel"
          required
          placeholder="WhatsApp / Telefone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="bg-[#001429] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
        />
        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="bg-[#001429] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
        >
          <option value="Vanuatu">Cidadania — Vanuatu</option>
          <option value="Turquia">Cidadania — Turquia</option>
          <option value="São Tomé & Príncipe">Cidadania — São Tomé &amp; Príncipe</option>
          <option value="Negócios / Business Setup">Negócios / Business Setup</option>
          <option value="Segundo Passaporte">Segundo Passaporte (Geral)</option>
        </select>
      </div>
      <textarea
        rows={3}
        placeholder="Conte-nos brevemente sobre seus objetivos..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full bg-[#001429] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient hover:bg-[#ffb74d] text-black font-semibold py-3.5 rounded-xl transition disabled:opacity-50"
      >
        <Send className="w-4 h-4" /> {loading ? 'Enviando...' : 'Enviar Solicitação'}
      </button>
    </form>
  );
}
