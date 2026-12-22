'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Plus, Shield } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isProgramasActive =
    pathname.startsWith('/vanuatu') ||
    pathname.startsWith('/turquia') ||
    pathname.startsWith('/egito') ||
    pathname.startsWith('/sao-tome') ||
    pathname.startsWith('/segundo-passaporte/');

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full bg-transparent">
      <div className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center transition-transform duration-200 hover:scale-105">
          <img
            src="/images/logo-bond.webp"
            alt="Bond & Partners"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-[14px] font-normal text-[#929292]">
          <Link href="/" className={`hover:text-[#EDD78E] transition-colors ${pathname === '/' ? 'text-[#EDD78E]' : ''}`}>
            Home
          </Link>
          {/* Quem Somos Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('quem-somos')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/quem-somos"
              className={`flex items-center gap-1 hover:text-[#EDD78E] transition-colors py-2 ${pathname === '/quem-somos' ? 'text-[#EDD78E]' : ''}`}
            >
              <span>Quem Somos</span>
              <Plus className="h-3.5 w-3.5 text-[#D4AF5A]" />
            </Link>
            {openDropdown === 'quem-somos' && (
              <div className="absolute left-0 top-full w-56 rounded-2xl border border-white/10 bg-[#071626] p-2 shadow-2xl">
                <Link
                  href="/quem-somos"
                  className="block rounded-xl px-4 py-2.5 text-[14px] text-[#B9B9B9] hover:bg-white/5 hover:text-[#EDD78E]"
                >
                  Sobre Nós
                </Link>
                <Link
                  href="/quem-somos#nossa-equipe"
                  className="block rounded-xl px-4 py-2.5 text-[14px] text-[#B9B9B9] hover:bg-white/5 hover:text-[#EDD78E]"
                >
                  Nossa Equipe
                </Link>
              </div>
            )}
          </div>
          <Link href="/segundo-passaporte" className={`hover:text-[#EDD78E] transition-colors ${pathname === '/segundo-passaporte' ? 'text-[#EDD78E]' : ''}`}>
            Segundo Passaporte
          </Link>

          {/* Negócios Dropdown */}
          <Link href="/negocios" className={`hover:text-[#EDD78E] transition-colors ${pathname === '/negocios' ? 'text-[#EDD78E]' : ''}`}>
            Negócios
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('blog')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/blog"
              className={`flex items-center gap-1 hover:text-[#EDD78E] transition-colors py-2 ${pathname.startsWith('/blog') ? 'text-[#EDD78E]' : ''}`}
            >
              <span>Blog</span>
              <Plus className="h-3.5 w-3.5 text-[#D4AF5A]" />
            </Link>
            {openDropdown === 'blog' && (
              <div className="absolute left-0 top-full w-56 rounded-2xl border border-white/10 bg-[#071626] p-2 shadow-2xl">
                <Link
                  href="/blog?categoria=cbi-insights"
                  className="block rounded-xl px-4 py-2.5 text-[14px] text-[#B9B9B9] hover:bg-white/5 hover:text-[#EDD78E]"
                >
                  CBI Insights
                </Link>
              </div>
            )}
          </div>

          <Link href="/contato" className={`hover:text-[#EDD78E] transition-colors ${pathname === '/contato' ? 'text-[#EDD78E]' : ''}`}>
            Contato
          </Link>
        </nav>

        {/* Right: Pill CTA */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-cbi-modal'))}
            className="rounded-full border border-[#D4AF5A] bg-gold-gradient px-6 py-2 font-display text-[15px] font-medium tracking-[-0.3px] text-[#353535] transition-all cursor-pointer"
          >
            Começar Agora
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg p-2 text-[#FAFAFA] hover:bg-white/10"
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D0D0D] px-6 py-6 space-y-4">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#FAFAFA]">
            Home
          </Link>
          <Link href="/quem-somos" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Quem Somos
          </Link>
          <Link href="/quem-somos#nossa-equipe" onClick={() => setMobileOpen(false)} className="block pl-4 text-[14px] text-[#929292]">
            • Nossa Equipe
          </Link>
          <Link href="/segundo-passaporte" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Segundo Passaporte
          </Link>
          <Link href="/segundo-passaporte/vanuatu" onClick={() => setMobileOpen(false)} className="block pl-4 text-[14px] text-[#929292]">
            • Vanuatu
          </Link>
          <Link href="/segundo-passaporte/turquia" onClick={() => setMobileOpen(false)} className="block pl-4 text-[14px] text-[#929292]">
            • Turquia
          </Link>
          <Link href="/segundo-passaporte/sao-tome-principe" onClick={() => setMobileOpen(false)} className="block pl-4 text-[14px] text-[#929292]">
            • São Tomé &amp; Príncipe
          </Link>
          <Link href="/negocios" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Negócios Globais
          </Link>
          <Link href="/insights" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Insights CBI
          </Link>
          <Link href="/blog" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Blog
          </Link>
          <Link href="/contato" onClick={() => setMobileOpen(false)} className="block text-[15px] text-[#B9B9B9]">
            Contato
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              window.dispatchEvent(new Event('open-cbi-modal'));
            }}
            className="mt-4 inline-flex w-full justify-center rounded-full border border-[#D4AF5A] bg-gold-gradient px-6 py-3 font-display text-[16px] font-medium text-[#353535] cursor-pointer"
          >
            Começar Agora
          </button>
        </div>
      )}
    </header>
  );
}
