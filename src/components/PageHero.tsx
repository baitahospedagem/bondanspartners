import React from 'react';
import Link from 'next/link';
import { Globe } from 'lucide-react';

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: {
    label: string;
    href: string;
  };
  backgroundImage?: string;
  backgroundMode?: 'map' | 'photo';
  titleClassName?: string;
  contentClassName?: string;
}

export function PageHero({
  title,
  eyebrow = 'BOND & PARTNERS',
  breadcrumbLabel,
  parentBreadcrumb,
  backgroundImage = '/images/ref/map-background.png',
  backgroundMode = 'map',
  titleClassName = 'text-[42px] sm:text-[54px] lg:text-[62px]',
  contentClassName = 'max-w-3xl',
}: PageHeroProps) {
  return (
    <section className="pt-[96px] pb-10">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#071626] px-6 py-20 sm:py-24 lg:py-28 text-center">
          {/* Subtle Gold Corner Glows */}
          <div className="pointer-events-none absolute -top-24 right-1/4 h-56 w-80 rounded-full bg-[#D4AF5A]/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-64 rounded-full bg-[#D4AF5A]/20 blur-[80px]" />

          {/* Background Image */}
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className={
              backgroundMode === 'photo'
                ? 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 select-none'
                : 'pointer-events-none absolute inset-0 m-auto h-full w-auto max-w-none object-contain opacity-30 select-none'
            }
          />

          <div className={`relative z-10 mx-auto ${contentClassName}`}>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-8 sm:w-12 bg-[#D4AF5A]/60" />
              <p className="font-display text-[12px] sm:text-[13px] uppercase tracking-[4px] text-gold-gradient">
                {eyebrow}
              </p>
              <span className="h-px w-8 sm:w-12 bg-[#D4AF5A]/60" />
            </div>

            <h1 className={`mt-4 font-display ${titleClassName} font-normal leading-[1.12] text-[#FAFAFA]`}>
              {title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[14px] text-[#B9B9B9]">
              <Link href="/" className="hover:text-[#EDD78E] transition-colors">
                Home
              </Link>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#D4AF5A]/15 text-[#D4AF5A]">
                <Globe className="h-3.5 w-3.5" />
              </span>
              {parentBreadcrumb && (
                <>
                  <Link href={parentBreadcrumb.href} className="hover:text-[#EDD78E] transition-colors">
                    {parentBreadcrumb.label}
                  </Link>
                  <span className="text-[#D4AF5A]/60">/</span>
                </>
              )}
              <span className="text-[#FAFAFA]">{breadcrumbLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
