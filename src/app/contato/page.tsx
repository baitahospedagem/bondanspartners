import { readCmsData } from '@/lib/cms';
import { CbiLeadForm } from '@/components/CbiLeadForm';
import { PageHero } from '@/components/PageHero';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function ContatoPage() {
  const cms = readCmsData();
  const c = cms.contactPage;

  return (
    <div>
      <PageHero
        title={c.title}
        eyebrow="ATENDIMENTO EXCLUSIVO"
        breadcrumbLabel="Contato"
        backgroundImage="/images/contato-hero.jpg"
        backgroundMode="photo"
      />
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-[80px] space-y-14">
        <p className="text-zinc-300 text-lg max-w-3xl">{c.subtitle}</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rua+204%2C+35%2C+Meia+Praia%2C+Itapema+-+SC%2C+88220-000"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#071626] border border-white/10 hover:border-[#D4AF5A]/50 rounded-2xl p-6 flex items-start gap-4 transition-colors"
          >
            <MapPin className="w-5 h-5 text-[#D4AF5A] shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-sm text-white">Endereço</h3>
              <p className="text-sm text-zinc-400 mt-1">Rua 204, 35, Meia Praia, Itapema - SC, 88220-000</p>
            </div>
          </a>
          <a
            href="https://wa.me/971525317420"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#071626] border border-white/10 hover:border-[#D4AF5A]/50 rounded-2xl p-6 flex items-start gap-4 transition-colors"
          >
            <Phone className="w-5 h-5 text-[#D4AF5A] shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-sm text-white">Telefone / WhatsApp</h3>
              <p className="text-sm text-zinc-400 mt-1">+971 52 531 7420</p>
            </div>
          </a>
          <a
            href="mailto:info@bondandpartners.com"
            className="bg-[#071626] border border-white/10 hover:border-[#D4AF5A]/50 rounded-2xl p-6 flex items-start gap-4 transition-colors"
          >
            <Mail className="w-5 h-5 text-[#D4AF5A] shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-sm text-white">E-mail</h3>
              <p className="text-sm text-zinc-400 mt-1">info@bondandpartners.com</p>
            </div>
          </a>
          <div className="bg-[#071626] border border-white/10 rounded-2xl p-6 flex items-start gap-4">
            <Clock className="w-5 h-5 text-[#D4AF5A] shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-sm text-white">Horário de Atendimento</h3>
              <p className="text-sm text-zinc-400 mt-1">{c.officeHours}</p>
            </div>
          </div>
          <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#071626] min-h-[220px] lg:min-h-0">
            <iframe
              title="Localização Bond & Partners — Itapema SC"
              src="https://maps.google.com/maps?q=Rua+204,+35,+Meia+Praia,+Itapema+-+SC,+88220-000&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-[#071626] p-6 sm:p-8">
            <CbiLeadForm />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
