'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, CheckCircle2 } from 'lucide-react';

const COUNTRIES = [
  'Afeganistão', 'África do Sul', 'Albânia', 'Alemanha', 'Andorra', 'Angola', 'Antígua e Barbuda',
  'Arábia Saudita', 'Argélia', 'Argentina', 'Armênia', 'Austrália', 'Áustria', 'Azerbaijão',
  'Bahamas', 'Bahrein', 'Bangladesh', 'Barbados', 'Bélgica', 'Belize', 'Benin', 'Bielorrússia',
  'Bolívia', 'Bósnia e Herzegovina', 'Botsuana', 'Brasil', 'Brunei', 'Bulgária', 'Burkina Faso',
  'Burundi', 'Butão', 'Cabo Verde', 'Camarões', 'Camboja', 'Canadá', 'Catar', 'Cazaquistão',
  'Chade', 'Chile', 'China', 'Chipre', 'Colômbia', 'Comores', 'Congo', 'Coreia do Norte',
  'Coreia do Sul', 'Costa do Marfim', 'Costa Rica', 'Croácia', 'Cuba', 'Dinamarca', 'Djibuti',
  'Dominica', 'Egito', 'El Salvador', 'Emirados Árabes Unidos', 'Equador', 'Eritreia', 'Eslováquia',
  'Eslovênia', 'Espanha', 'Estados Unidos', 'Estônia', 'Eswatini', 'Etiópia', 'Fiji', 'Filipinas',
  'Finlândia', 'França', 'Gabão', 'Gâmbia', 'Gana', 'Geórgia', 'Granada', 'Grécia', 'Guatemala',
  'Guiana', 'Guiné', 'Guiné Equatorial', 'Guiné-Bissau', 'Haiti', 'Honduras', 'Hungria', 'Iêmen',
  'Ilhas Marshall', 'Ilhas Salomão', 'Índia', 'Indonésia', 'Irã', 'Iraque', 'Irlanda', 'Islândia',
  'Israel', 'Itália', 'Jamaica', 'Japão', 'Jordânia', 'Kiribati', 'Kuwait', 'Laos', 'Lesoto',
  'Letônia', 'Líbano', 'Libéria', 'Líbia', 'Liechtenstein', 'Lituânia', 'Luxemburgo', 'Macedônia do Norte',
  'Madagascar', 'Malásia', 'Malawi', 'Maldivas', 'Mali', 'Malta', 'Marrocos', 'Maurício',
  'Mauritânia', 'México', 'Mianmar', 'Micronésia', 'Moçambique', 'Moldávia', 'Mônaco', 'Mongólia',
  'Montenegro', 'Namíbia', 'Nauru', 'Nepal', 'Nicarágua', 'Níger', 'Nigéria', 'Noruega',
  'Nova Zelândia', 'Omã', 'Países Baixos', 'Palau', 'Panamá', 'Papua-Nova Guiné', 'Paquistão',
  'Paraguai', 'Peru', 'Polônia', 'Portugal', 'Quênia', 'Quirguistão', 'Reino Unido',
  'República Centro-Africana', 'República Democrática do Congo', 'República Dominicana', 'República Tcheca',
  'Romênia', 'Ruanda', 'Rússia', 'Samoa', 'San Marino', 'Santa Lúcia', 'São Cristóvão e Neves',
  'São Tomé e Príncipe', 'São Vicente e Granadinas', 'Seicheles', 'Senegal', 'Serra Leoa', 'Sérvia',
  'Singapura', 'Síria', 'Somália', 'Sri Lanka', 'Sudão', 'Sudão do Sul', 'Suécia', 'Suíça',
  'Suriname', 'Tailândia', 'Taiwan', 'Tajiquistão', 'Tanzânia', 'Timor-Leste', 'Togo', 'Tonga',
  'Trinidad e Tobago', 'Tunísia', 'Turcomenistão', 'Turquia', 'Tuvalu', 'Ucrânia', 'Uganda',
  'Uruguai', 'Uzbequistão', 'Vanuatu', 'Vaticano', 'Venezuela', 'Vietnã', 'Zâmbia', 'Zimbábue',
];

export function CbiLeadForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthCountry, setBirthCountry] = useState('Brasil');
  const [citizenship, setCitizenship] = useState('Vanuatu');
  const [familyStructure, setFamilyStructure] = useState('Individual');
  const [message, setMessage] = useState('');
  const [consentContact, setConsentContact] = useState(false);
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const fullMessage = `País de nascimento: ${birthCountry} | Estrutura familiar: ${familyStructure}${
        message ? ` | Mensagem: ${message}` : ''
      }`;
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          interest: citizenship,
          message: fullMessage,
          sourcePage: '/segundo-passaporte',
        }),
      });
      if (!res.ok) throw new Error('Erro ao enviar solicitação');
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-[#071626]/80 p-8 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
        <h3 className="font-display text-2xl font-normal text-white">Solicitação enviada!</h3>
        <p className="text-sm text-zinc-300">
          Após você enviar sua solicitação, nossa Equipe Comercial de Consultores de Cidadania entrará em contato pessoalmente com você em até 24 a 48 horas para orientá-lo nos próximos passos.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs text-zinc-400 hover:text-white underline mt-2"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-display text-[26px] sm:text-[32px] font-normal text-white mb-2">
        Descubra o programa ideal para seu perfil
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">Nome completo *</label>
          <input
            type="text"
            required
            placeholder="Seu nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-[#D4AF5A]"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">Endereço de e-mail *</label>
          <input
            type="email"
            required
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-[#D4AF5A]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">Número de telefone / WhatsApp *</label>
          <input
            type="tel"
            required
            placeholder="+55 (11) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-[#D4AF5A]"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">País de nascimento</label>
          <select
            value={birthCountry}
            onChange={(e) => setBirthCountry(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
          >
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">Qual cidadania você tem interesse:</label>
          <select
            value={citizenship}
            onChange={(e) => setCitizenship(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
          >
            <option value="Vanuatu">Vanuatu</option>
            <option value="Turquia">Turquia</option>
            <option value="São Tomé & Príncipe">São Tomé &amp; Príncipe</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-zinc-300 mb-1.5">Estrutura familiar</label>
          <select
            value={familyStructure}
            onChange={(e) => setFamilyStructure(e.target.value)}
            className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF5A]"
          >
            <option value="Individual">Individual</option>
            <option value="Casal">Casal</option>
            <option value="Casal mais 1">Casal mais 1</option>
            <option value="Casal mais 2">Casal mais 2</option>
            <option value="Casal mais 3">Casal mais 3</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-300 mb-1.5">Mensagem</label>
        <textarea
          rows={3}
          placeholder="Conte-nos brevemente sobre seus objetivos..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg bg-[#001429]/80 border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-[#D4AF5A]"
        />
      </div>

      <div className="space-y-2.5 text-xs text-zinc-300">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={consentContact}
            onChange={(e) => setConsentContact(e.target.checked)}
            className="mt-0.5 accent-[#D4AF5A]"
          />
          <span>Permito que a Bond and Partners me contatem sobre minha consulta.</span>
        </label>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={consentPrivacy}
            onChange={(e) => setConsentPrivacy(e.target.checked)}
            className="mt-0.5 accent-[#D4AF5A]"
          />
          <span>
            Confirmo que li e aceitei a{' '}
            <Link href="/politica-de-privacidade" className="text-[#EDD78E] underline hover:text-white">
              Política de Privacidade
            </Link>{' '}
            e a Declaração de Consentimento Explícito, e que meus dados pessoais podem ser processados para fins de contato.
          </span>
        </label>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-black font-semibold text-sm py-3.5 rounded-lg hover:brightness-110 transition disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        {loading ? 'Enviando...' : 'Enviar Solicitação'}
      </button>

      <p className="text-[11px] leading-relaxed text-zinc-400">
        Após você enviar sua solicitação, nossa Equipe Comercial de Consultores de Cidadania entrará em contato pessoalmente com você em até 24 a 48 horas para orientá-lo nos próximos passos.
      </p>
    </form>
  );
}
