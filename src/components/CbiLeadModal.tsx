'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CbiLeadForm } from './CbiLeadForm';

export function CbiLeadModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('open-cbi-modal', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-cbi-modal', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#D4AF5A]/25 bg-[#071626] shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#001429]/80 text-[#FAFAFA] hover:border-[#D4AF5A]/60 hover:text-[#EDD78E] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src="/images/newsletter-beach.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left select-none"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071626]/30 via-[#071626]/85 to-[#071626]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-6 lg:col-span-7 p-6 sm:p-10 lg:p-12">
            <CbiLeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}
