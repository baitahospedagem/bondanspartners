'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, Shield, MapPin } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#001429] text-[#B9B9B9] pt-20 pb-12">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Upper Grid: 4 Columns */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center transition-transform duration-200 hover:scale-105">
              <img
                src="/images/logo-bond.webp"
                alt="Bond & Partners"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-[15px] leading-[1.6] text-[#929292]">
              Assessoria especializada para brasileiros em cidadania por investimento, segundo passaporte e estruturação internacional de negócios.
            </p>
          </div>

          {/* Col 2: Quick Link */}
          <div className="lg:col-span-3 lg:pl-[20px] space-y-4">
            <h4 className="font-display text-[16px] font-medium text-gold-gradient">Links Rápidos</h4>
            <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
              <li><Link href="/" className="hover:text-[#EDD78E] transition-colors">Home</Link></li>
              <li><Link href="/quem-somos" className="hover:text-[#EDD78E] transition-colors">Quem Somos</Link></li>
              <li><Link href="/segundo-passaporte" className="hover:text-[#EDD78E] transition-colors">Segundo Passaporte</Link></li>
              <li><Link href="/negocios" className="hover:text-[#EDD78E] transition-colors">Negócios Globais</Link></li>
              <li><Link href="/blog" className="hover:text-[#EDD78E] transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Col 3: Programas */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display text-[16px] font-medium text-gold-gradient">Programas</h4>
            <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
              <li><Link href="/vanuatu" className="hover:text-[#EDD78E] transition-colors">Vanuatu</Link></li>
              <li><Link href="/turquia" className="hover:text-[#EDD78E] transition-colors">Turquia</Link></li>
              <li><Link href="/sao-tome-principe" className="hover:text-[#EDD78E] transition-colors">São Tomé e Príncipe</Link></li>
            </ul>
          </div>

          {/* Col 4: Suporte */}
          <div className="lg:col-span-3 lg:justify-self-end space-y-4">
            <h4 className="font-display text-[16px] font-medium text-gold-gradient">Suporte</h4>
            <ul className="space-y-3 text-[14px] text-[#B9B9B9]">
              <li><Link href="/contato" className="hover:text-[#EDD78E] transition-colors">Contato</Link></li>
              <li>
                <a href="tel:+551130400000" className="inline-flex items-center gap-2 hover:text-[#EDD78E] transition-colors">
                  <Phone className="h-4 w-4 text-[#D4AF5A] shrink-0" />
                  <span>+55 (11) 3040-0000</span>
                </a>
              </li>
              <li>
                <a href="mailto:contato@bondpartners.com.br" className="inline-flex items-center gap-2 hover:text-[#EDD78E] transition-colors">
                  <Mail className="h-4 w-4 text-[#D4AF5A] shrink-0" />
                  <span>contato@bondpartners.com.br</span>
                </a>
              </li>
              <li><Link href="/politica-de-privacidade" className="hover:text-[#EDD78E] transition-colors">Política de Privacidade</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 text-[13px] text-[#929292]">
          <span>
            © Copyright 2027 - Bond And Partners - CNPJ 000000000000 - Feito com ♥ Baita Site -{' '}
            <a
              title="Criação de Sites"
              href="https://www.baitasite.com.br/"
              target="_blank"
              rel="noopener"
              className="hover:text-[#EDD78E] transition-colors"
            >
              Criação de Site
            </a>
          </span>
          <div className="hidden sm:block h-px flex-1 bg-[#2F2F2F]" />
          <span>Cidadania &amp; Mobilidade Global</span>
        </div>
      </div>
    </footer>
  );
}
