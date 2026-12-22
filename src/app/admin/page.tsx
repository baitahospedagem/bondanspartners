'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Save,
  Upload,
  Plus,
  Trash2,
  LogOut,
  ExternalLink,
  CheckCircle2,
  FileText,
  Mail,
  Image as ImageIcon,
  Users,
  Globe,
  Briefcase,
  BookOpen,
  Phone,
  Inbox,
} from 'lucide-react';
import type { CmsData, CountryProgram, ArticleItem } from '@/lib/cms';

type TabKey =
  | 'hero'
  | 'team'
  | 'business'
  | 'countries'
  | 'cbi'
  | 'blog'
  | 'contact'
  | 'forms'
  | 'leads';

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState('admin@bondandpartners.com');
  const [password, setPassword] = useState('bond2025');
  const [loginError, setLoginError] = useState('');

  const [cms, setCms] = useState<CmsData | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('hero');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<'vanuatu' | 'turquia' | 'sao-tome-principe'>('vanuatu');

  useEffect(() => {
    const saved = sessionStorage.getItem('bond_admin_auth');
    if (saved === '1') setAuthed(true);
  }, []);

  useEffect(() => {
    if (!authed) return;
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => setCms(d))
      .catch(console.error);
  }, [authed]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@bondandpartners.com' && password === 'bond2025') {
      sessionStorage.setItem('bond_admin_auth', '1');
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Credenciais inválidas. Use admin@bondandpartners.com / bond2025');
    }
  };

  const handleSave = async () => {
    if (!cms) return;
    setSaving(true);
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cms),
      });
      if (res.ok) {
        showToast('Alterações salvas com sucesso!');
      } else {
        showToast('Erro ao salvar alterações.');
      }
    } finally {
      setSaving(false);
    }
  };

  const uploadFile = async (file: File): Promise<{ url: string; name: string } | null> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (data.ok) return { url: data.url, name: data.name };
    return null;
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#001429] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#071626] border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-[#D4AF5A]/15 border border-[#D4AF5A]/40 flex items-center justify-center text-[#D4AF5A]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Painel Administrativo</h1>
              <p className="text-xs text-zinc-400">Bond &amp; Partners Brasil</p>
            </div>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#001429] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D4AF5A]"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#001429] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D4AF5A]"
                required
              />
            </div>
            {loginError && <p className="text-xs text-red-400">{loginError}</p>}
            <button
              type="submit"
              className="w-full bg-gold-gradient hover:bg-[#ffb74d] text-black font-semibold py-2.5 rounded-lg transition"
            >
              Entrar no Painel
            </button>
          </form>
          <p className="mt-4 text-[11px] text-zinc-500 text-center">
            Acesso padrão: admin@bondandpartners.com / bond2025
          </p>
        </div>
      </div>
    );
  }

  if (!cms) {
    return (
      <div className="min-h-screen bg-[#001429] text-white flex items-center justify-center">
        <p className="text-zinc-400 text-sm">Carregando painel...</p>
      </div>
    );
  }

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'hero', label: 'Hero Slides', icon: <ImageIcon className="w-4 h-4" /> },
    { key: 'team', label: 'Nosso Time', icon: <Users className="w-4 h-4" /> },
    { key: 'business', label: 'Negócios', icon: <Briefcase className="w-4 h-4" /> },
    { key: 'countries', label: 'Países (CBI)', icon: <Globe className="w-4 h-4" /> },
    { key: 'cbi', label: 'CBI Insights', icon: <BookOpen className="w-4 h-4" /> },
    { key: 'blog', label: 'Blog', icon: <FileText className="w-4 h-4" /> },
    { key: 'contact', label: 'Contato', icon: <Phone className="w-4 h-4" /> },
    { key: 'forms', label: 'Formulários & PDF', icon: <Mail className="w-4 h-4" /> },
    { key: 'leads', label: `Leads (${cms.leads?.length || 0})`, icon: <Inbox className="w-4 h-4" /> },
  ];

  const updateCountry = (patch: Partial<CountryProgram>) => {
    setCms({
      ...cms,
      countries: {
        ...cms.countries,
        [selectedCountry]: {
          ...cms.countries[selectedCountry],
          ...patch,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#001429] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#121212]/95 backdrop-blur border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/images/icon-logo.png" alt="Bond & Partners" className="w-8 h-8 rounded" />
          <div>
            <h1 className="font-semibold text-base">Painel Administrativo — Bond &amp; Partners</h1>
            <p className="text-xs text-zinc-400">Edite conteúdos, slides da Hero, PDFs e e-mails dos formulários</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:border-[#D4AF5A] text-zinc-300 hover:text-white transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Ver Site
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-gold-gradient hover:bg-[#ffb74d] text-black transition disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> {saving ? 'Salvando...' : 'Salvar Alterações'}
          </button>
          <button
            onClick={() => {
              sessionStorage.removeItem('bond_admin_auth');
              setAuthed(false);
            }}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                activeTab === t.key
                  ? 'bg-gold-gradient text-black'
                  : 'bg-[#071626] text-zinc-300 hover:bg-white/5 border border-white/5'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <main className="lg:col-span-9 bg-[#071626] border border-white/10 rounded-2xl p-6 space-y-6">
          {/* HERO SLIDES */}
          {activeTab === 'hero' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Slides da Hero (Página Inicial)</h2>
                  <p className="text-xs text-zinc-400">Altere imagens, títulos, textos e links dos botões.</p>
                </div>
                <button
                  onClick={() =>
                    setCms({
                      ...cms,
                      heroSlides: [
                        ...cms.heroSlides,
                        {
                          id: `slide-${Date.now()}`,
                          badge: 'Novo Destaque',
                          title: 'Título do Novo Slide',
                          subtitle: 'Descrição estratégica para o público brasileiro.',
                          image: '/images/hero-passport.jpg',
                          primaryBtnText: 'Saiba Mais',
                          primaryBtnLink: '/segundo-passaporte',
                          secondaryBtnText: 'Contato',
                          secondaryBtnLink: '/contato',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/15 px-3 py-2 rounded-lg"
                >
                  <Plus className="w-4 h-4" /> Adicionar Slide
                </button>
              </div>

              {cms.heroSlides.map((slide, idx) => (
                <div key={slide.id} className="p-5 rounded-xl bg-[#001429] border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#D4AF5A]">Slide #{idx + 1}</span>
                    {cms.heroSlides.length > 1 && (
                      <button
                        onClick={() =>
                          setCms({
                            ...cms,
                            heroSlides: cms.heroSlides.filter((s) => s.id !== slide.id),
                          })
                        }
                        className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remover
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Badge</label>
                      <input
                        value={slide.badge}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, badge: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">URL da Imagem (ou Upload)</label>
                      <div className="flex gap-2">
                        <input
                          value={slide.image}
                          onChange={(e) => {
                            const next = [...cms.heroSlides];
                            next[idx] = { ...slide, image: e.target.value };
                            setCms({ ...cms, heroSlides: next });
                          }}
                          className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                        <label className="cursor-pointer bg-white/10 hover:bg-white/15 px-3 py-2 rounded-lg text-xs flex items-center gap-1 shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const up = await uploadFile(f);
                              if (up) {
                                const next = [...cms.heroSlides];
                                next[idx] = { ...slide, image: up.url };
                                setCms({ ...cms, heroSlides: next });
                                showToast('Imagem enviada!');
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs text-zinc-400 mb-1">Título</label>
                      <input
                        value={slide.title}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, title: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs text-zinc-400 mb-1">Subtítulo</label>
                      <textarea
                        rows={2}
                        value={slide.subtitle}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, subtitle: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Texto Botão Primário</label>
                      <input
                        value={slide.primaryBtnText}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, primaryBtnText: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Link Botão Primário</label>
                      <input
                        value={slide.primaryBtnLink}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, primaryBtnLink: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Texto Botão Secundário</label>
                      <input
                        value={slide.secondaryBtnText}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, secondaryBtnText: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Link Botão Secundário</label>
                      <input
                        value={slide.secondaryBtnLink}
                        onChange={(e) => {
                          const next = [...cms.heroSlides];
                          next[idx] = { ...slide, secondaryBtnLink: e.target.value };
                          setCms({ ...cms, heroSlides: next });
                        }}
                        className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TEAM */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Nosso Time</h2>
                <button
                  onClick={() =>
                    setCms({
                      ...cms,
                      teamPage: {
                        ...cms.teamPage,
                        members: [
                          ...cms.teamPage.members,
                          {
                            id: `t-${Date.now()}`,
                            name: 'Novo Membro',
                            role: 'Especialista',
                            bio: 'Descrição do profissional.',
                            image: '/images/team-1.jpg',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/15 px-3 py-2 rounded-lg"
                >
                  <Plus className="w-4 h-4" /> Adicionar Membro
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Título da Página</label>
                  <input
                    value={cms.teamPage.title}
                    onChange={(e) => setCms({ ...cms, teamPage: { ...cms.teamPage, title: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Subtítulo</label>
                  <textarea
                    rows={2}
                    value={cms.teamPage.subtitle}
                    onChange={(e) => setCms({ ...cms, teamPage: { ...cms.teamPage, subtitle: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </div>
              {cms.teamPage.members.map((m, idx) => (
                <div key={m.id} className="p-4 rounded-xl bg-[#001429] border border-white/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[#D4AF5A] font-semibold">{m.name}</span>
                    <button
                      onClick={() =>
                        setCms({
                          ...cms,
                          teamPage: {
                            ...cms.teamPage,
                            members: cms.teamPage.members.filter((x) => x.id !== m.id),
                          },
                        })
                      }
                      className="text-xs text-red-400"
                    >
                      Remover
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      placeholder="Nome"
                      value={m.name}
                      onChange={(e) => {
                        const next = [...cms.teamPage.members];
                        next[idx] = { ...m, name: e.target.value };
                        setCms({ ...cms, teamPage: { ...cms.teamPage, members: next } });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Cargo"
                      value={m.role}
                      onChange={(e) => {
                        const next = [...cms.teamPage.members];
                        next[idx] = { ...m, role: e.target.value };
                        setCms({ ...cms, teamPage: { ...cms.teamPage, members: next } });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="URL da Foto"
                      value={m.image}
                      onChange={(e) => {
                        const next = [...cms.teamPage.members];
                        next[idx] = { ...m, image: e.target.value };
                        setCms({ ...cms, teamPage: { ...cms.teamPage, members: next } });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm md:col-span-2"
                    />
                    <textarea
                      rows={2}
                      placeholder="Biografia"
                      value={m.bio}
                      onChange={(e) => {
                        const next = [...cms.teamPage.members];
                        next[idx] = { ...m, bio: e.target.value };
                        setCms({ ...cms, teamPage: { ...cms.teamPage, members: next } });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm md:col-span-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* BUSINESS SETUP */}
          {activeTab === 'business' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Negócios (Business Setup)</h2>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Título</label>
                <input
                  value={cms.businessSetupPage.title}
                  onChange={(e) =>
                    setCms({ ...cms, businessSetupPage: { ...cms.businessSetupPage, title: e.target.value } })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Subtítulo</label>
                <textarea
                  rows={2}
                  value={cms.businessSetupPage.subtitle}
                  onChange={(e) =>
                    setCms({ ...cms, businessSetupPage: { ...cms.businessSetupPage, subtitle: e.target.value } })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Introdução</label>
                <textarea
                  rows={3}
                  value={cms.businessSetupPage.intro}
                  onChange={(e) =>
                    setCms({ ...cms, businessSetupPage: { ...cms.businessSetupPage, intro: e.target.value } })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {/* COUNTRIES */}
          {activeTab === 'countries' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Páginas de Países (CBI)</h2>
                <div className="flex gap-2">
                  {(['vanuatu', 'turquia', 'sao-tome-principe'] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCountry(c)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        selectedCountry === c ? 'bg-gold-gradient text-black' : 'bg-[#001429] text-zinc-300'
                      }`}
                    >
                      {cms.countries[c].name}
                    </button>
                  ))}
                </div>
              </div>
              {(() => {
                const c = cms.countries[selectedCountry];
                return (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Título</label>
                        <input
                          value={c.title}
                          onChange={(e) => updateCountry({ title: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Investimento Mínimo</label>
                        <input
                          value={c.investmentFrom}
                          onChange={(e) => updateCountry({ investmentFrom: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Prazo de Processamento</label>
                        <input
                          value={c.processingTime}
                          onChange={(e) => updateCountry({ processingTime: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Acesso sem Visto</label>
                        <input
                          value={c.visaFreeCount}
                          onChange={(e) => updateCountry({ visaFreeCount: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Subtítulo</label>
                      <textarea
                        rows={2}
                        value={c.subtitle}
                        onChange={(e) => updateCountry({ subtitle: e.target.value })}
                        className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Visão Geral</label>
                      <textarea
                        rows={5}
                        value={c.overview}
                        onChange={(e) => updateCountry({ overview: e.target.value })}
                        className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Imagem de Capa (URL)</label>
                        <input
                          value={c.heroImage}
                          onChange={(e) => updateCountry({ heroImage: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Imagem da Visão Geral (URL)</label>
                        <input
                          value={c.overviewImage || ''}
                          onChange={(e) => updateCountry({ overviewImage: e.target.value })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Benefícios (1 por linha)</label>
                        <textarea
                          rows={5}
                          value={c.benefits.join('\n')}
                          onChange={(e) => updateCountry({ benefits: e.target.value.split('\n').filter(Boolean) })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Requisitos (1 por linha)</label>
                        <textarea
                          rows={5}
                          value={c.requirements.join('\n')}
                          onChange={(e) => updateCountry({ requirements: e.target.value.split('\n').filter(Boolean) })}
                          className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-3 pt-2 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs text-zinc-400">FAQ (Perguntas Frequentes)</label>
                        <button
                          type="button"
                          onClick={() =>
                            updateCountry({
                              faqs: [...(c.faqs || []), { question: '', answer: '' }],
                            })
                          }
                          className="text-xs px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#D4AF5A] cursor-pointer"
                        >
                          + Adicionar Pergunta
                        </button>
                      </div>
                      {(c.faqs || []).map((faq, idx) => (
                        <div key={idx} className="bg-[#001429] border border-white/10 rounded-lg p-3 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              placeholder="Pergunta"
                              value={faq.question}
                              onChange={(e) => {
                                const next = [...(c.faqs || [])];
                                next[idx] = { ...next[idx], question: e.target.value };
                                updateCountry({ faqs: next });
                              }}
                              className="flex-1 bg-[#071626] border border-white/10 rounded-lg px-3 py-1.5 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = (c.faqs || []).filter((_, i) => i !== idx);
                                updateCountry({ faqs: next });
                              }}
                              className="text-xs text-red-400 hover:text-red-300 px-2 py-1 cursor-pointer"
                            >
                              Remover
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            placeholder="Resposta"
                            value={faq.answer}
                            onChange={(e) => {
                              const next = [...(c.faqs || [])];
                              next[idx] = { ...next[idx], answer: e.target.value };
                              updateCountry({ faqs: next });
                            }}
                            className="w-full bg-[#071626] border border-white/10 rounded-lg px-3 py-1.5 text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* CBI INSIGHTS & BLOG */}
          {(activeTab === 'cbi' || activeTab === 'blog') && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  {activeTab === 'cbi' ? 'Artigos — CBI Insights' : 'Posts do Blog'}
                </h2>
                <button
                  onClick={() => {
                    const list = activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts;
                    const newItem: ArticleItem = {
                      slug: `artigo-${Date.now()}`,
                      title: 'Novo Artigo',
                      excerpt: 'Resumo do artigo...',
                      content: 'Conteúdo completo do artigo...',
                      image: '/images/insight-1.jpg',
                      date: new Date().toISOString().slice(0, 10),
                      category: 'Geral',
                      readTime: '4 min',
                    };
                    if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: [newItem, ...list] });
                    else setCms({ ...cms, blogPosts: [newItem, ...list] });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/15 px-3 py-2 rounded-lg"
                >
                  <Plus className="w-4 h-4" /> Adicionar
                </button>
              </div>
              {(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts).map((art, idx) => (
                <div key={art.slug} className="p-4 rounded-xl bg-[#001429] border border-white/10 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      value={art.title}
                      onChange={(e) => {
                        const list = [...(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts)];
                        list[idx] = { ...art, title: e.target.value };
                        if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: list });
                        else setCms({ ...cms, blogPosts: list });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm md:col-span-2"
                    />
                    <input
                      value={art.category}
                      onChange={(e) => {
                        const list = [...(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts)];
                        list[idx] = { ...art, category: e.target.value };
                        if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: list });
                        else setCms({ ...cms, blogPosts: list });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                    />
                    <input
                      value={art.date}
                      onChange={(e) => {
                        const list = [...(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts)];
                        list[idx] = { ...art, date: e.target.value };
                        if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: list });
                        else setCms({ ...cms, blogPosts: list });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={art.excerpt}
                      onChange={(e) => {
                        const list = [...(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts)];
                        list[idx] = { ...art, excerpt: e.target.value };
                        if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: list });
                        else setCms({ ...cms, blogPosts: list });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm md:col-span-2"
                    />
                    <textarea
                      rows={4}
                      value={art.content}
                      onChange={(e) => {
                        const list = [...(activeTab === 'cbi' ? cms.cbiInsights : cms.blogPosts)];
                        list[idx] = { ...art, content: e.target.value };
                        if (activeTab === 'cbi') setCms({ ...cms, cbiInsights: list });
                        else setCms({ ...cms, blogPosts: list });
                      }}
                      className="bg-[#071626] border border-white/10 rounded-lg px-3 py-2 text-sm md:col-span-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CONTACT */}
          {activeTab === 'contact' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Página de Contato</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">E-mail de Contato</label>
                  <input
                    value={cms.contactPage.email}
                    onChange={(e) => setCms({ ...cms, contactPage: { ...cms.contactPage, email: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Telefone</label>
                  <input
                    value={cms.contactPage.phone}
                    onChange={(e) => setCms({ ...cms, contactPage: { ...cms.contactPage, phone: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">WhatsApp (somente números)</label>
                  <input
                    value={cms.contactPage.whatsapp}
                    onChange={(e) => setCms({ ...cms, contactPage: { ...cms.contactPage, whatsapp: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Horário de Atendimento</label>
                  <input
                    value={cms.contactPage.officeHours}
                    onChange={(e) =>
                      setCms({ ...cms, contactPage: { ...cms.contactPage, officeHours: e.target.value } })
                    }
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-zinc-400 mb-1">Endereço</label>
                  <input
                    value={cms.contactPage.address}
                    onChange={(e) => setCms({ ...cms, contactPage: { ...cms.contactPage, address: e.target.value } })}
                    className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* FORMS & PDF */}
          {activeTab === 'forms' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold">Configuração de Formulários &amp; Anexo PDF</h2>
                <p className="text-xs text-zinc-400">
                  Aplica-se a todos os formulários do site (Home, Países, Negócios e Contato).
                </p>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">E-mail de Destino dos Leads</label>
                <input
                  type="email"
                  value={cms.formSettings.destinationEmail}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      formSettings: { ...cms.formSettings, destinationEmail: e.target.value },
                    })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Anexar PDF (enviado automaticamente)</label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 bg-gold-gradient text-black font-semibold text-xs px-4 py-2.5 rounded-lg">
                    <Upload className="w-4 h-4" /> Fazer Upload de PDF
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const up = await uploadFile(f);
                        if (up) {
                          setCms({
                            ...cms,
                            formSettings: {
                              ...cms.formSettings,
                              attachedPdfName: up.name,
                              attachedPdfUrl: up.url,
                            },
                          });
                          showToast('PDF anexado com sucesso!');
                        }
                      }}
                    />
                  </label>
                  <span className="text-xs text-zinc-300">
                    Atual: <strong>{cms.formSettings.attachedPdfName || 'Nenhum PDF'}</strong>
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Assunto da Resposta Automática</label>
                <input
                  value={cms.formSettings.autoReplySubject}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      formSettings: { ...cms.formSettings, autoReplySubject: e.target.value },
                    })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Mensagem da Resposta Automática</label>
                <textarea
                  rows={3}
                  value={cms.formSettings.autoReplyMessage}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      formSettings: { ...cms.formSettings, autoReplyMessage: e.target.value },
                    })
                  }
                  className="w-full bg-[#001429] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {/* LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Leads Recebidos</h2>
              {cms.leads.length === 0 ? (
                <p className="text-sm text-zinc-400">Nenhum formulário enviado ainda.</p>
              ) : (
                <div className="space-y-3">
                  {cms.leads.map((l) => (
                    <div key={l.id} className="p-4 rounded-xl bg-[#001429] border border-white/10 text-sm space-y-1">
                      <div className="flex justify-between">
                        <strong className="text-[#D4AF5A]">{l.name}</strong>
                        <span className="text-xs text-zinc-500">{new Date(l.createdAt).toLocaleString('pt-BR')}</span>
                      </div>
                      <p className="text-xs text-zinc-300">
                        {l.email} • {l.phone} • Interesse: {l.interest} • Página: {l.sourcePage}
                      </p>
                      {l.message && <p className="text-xs text-zinc-400 pt-1">{l.message}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
