import { Award, Clock, Lock, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { buildWhatsAppUrl, COMPANY_TEL_URL } from '../utils/contact';

const PILLAR_ICONS = {
  quality: Award,
  punctuality: Clock,
  safety: Lock,
} as const;

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl('السلام عليكم طارش لخدمات التوصيل، أود معرفة تفاصيل خدماتكم.');

  return (
    <section id="home" className="relative bg-white">
      {/* Full-bleed photographic Hero matching speedae.com */}
      <div className="relative min-h-[540px] w-full overflow-hidden bg-[#141414] sm:min-h-[600px] lg:min-h-[650px]">
        <img
          src={SITE_CONTENT.hero.imageSrc}
          alt={SITE_CONTENT.hero.imageAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] sm:object-left"
        />

        {/* Measured dark gradient scrim for crisp white Arabic text readability */}
        <div
          className="absolute inset-0 bg-[#111110]/60 sm:bg-transparent sm:bg-gradient-to-l sm:from-[#111110]/92 sm:via-[#111110]/72 sm:to-[#111110]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[540px] max-w-[1200px] items-center px-5 pb-28 pt-16 sm:min-h-[600px] sm:px-6 lg:min-h-[650px] lg:px-8">
          <div className="max-w-xl">
            <h1 className="text-[clamp(2.25rem,4.5vw,3.6rem)] font-extrabold leading-[1.2] tracking-tight text-white">
              {SITE_CONTENT.hero.heading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F0F0E8] sm:text-lg">
              {SITE_CONTENT.hero.description}
            </p>
            <div className="mt-8">
              <a
                href={COMPANY_TEL_URL}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#D4CA2B] px-8 py-3 text-base font-bold text-[#141414] shadow-md transition-colors duration-150 hover:bg-[#E2D836]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONTENT.hero.ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3 White Value Cards exactly matching speedae.com */}
      <div className="relative z-10 mx-auto -mt-16 max-w-[1140px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SITE_CONTENT.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS];
            return (
              <div
                key={pillar.id}
                className="rounded-lg border border-[#EAEAE2] bg-white px-7 py-9 text-center shadow-[0_12px_32px_-20px_rgba(20,20,20,0.28)]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#141414] text-[#D4CA2B]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#141414]">{pillar.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52524C]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dual Centered Action Buttons Row exactly matching speedae.com */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 pb-12">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] min-w-[170px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D4CA2B] px-7 py-2.5 text-[15px] font-bold text-[#141414] transition-colors duration-150 hover:bg-[#E2D836]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{SITE_CONTENT.quickButtons.services}</span>
          </a>
          <a
            href={COMPANY_TEL_URL}
            className="inline-flex min-h-[46px] min-w-[170px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#141414] px-7 py-2.5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#2A2A27]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{SITE_CONTENT.quickButtons.contact}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
