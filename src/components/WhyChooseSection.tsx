import { useState } from 'react';
import { ChevronDown, Clock, Headphones, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { buildWhatsAppUrl, COMPANY_PHONE_DISPLAY, COMPANY_TEL_URL } from '../utils/contact';

const APART_ICONS = {
  schedule: Clock,
  communication: Headphones,
  insurance: ShieldCheck,
} as const;

export function WhyChooseSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(SITE_CONTENT.faqs[0].id);
  const whatsappHref = buildWhatsAppUrl(
    'السلام عليكم طارش لخدمات التوصيل، أود الحصول على مزيد من المعلومات حول خدماتكم.'
  );

  return (
    <section id="about" className="border-t border-[#EAEAE2] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
        {/* من نحن / ما الذي يميزنا */}
        <div className="text-center">
          <p className="text-sm font-semibold text-[#6B6B62]">{SITE_CONTENT.apart.eyebrow}</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#141414]">
            {SITE_CONTENT.apart.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SITE_CONTENT.apart.items.map((item) => {
            const Icon = APART_ICONS[item.id as keyof typeof APART_ICONS];
            return (
              <div
                key={item.id}
                className="rounded-lg border border-[#E4E4DD] bg-[#F8F8F5] px-7 py-8 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4CA2B] text-[#141414]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#141414]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52524C]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 4-Item Interactive Accordion matching speedae.com */}
        <div className="mx-auto mt-14 max-w-3xl">
          <div className="divide-y divide-[#E4E4DD] overflow-hidden rounded-lg border border-[#E4E4DD] bg-white">
            {SITE_CONTENT.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-start text-[15px] font-bold text-[#141414] transition-colors hover:bg-[#F8F8F5] sm:text-base"
                  >
                    <span>{faq.title}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#52524C] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#141414]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="space-y-3 border-t border-[#EAEAE2] bg-[#FCFBF8] px-6 pb-6 pt-4 text-start text-sm leading-[1.85] text-[#4A4A44]"
                    >
                      {faq.blocks.map((block, blockIndex) => {
                        if (block.type === 'heading') {
                          return (
                            <h4
                              key={blockIndex}
                              className="pt-2 text-start text-[15px] font-bold text-[#141414]"
                            >
                              {block.text}
                            </h4>
                          );
                        }
                        if (block.type === 'subheading') {
                          return (
                            <h5
                              key={blockIndex}
                              className="pt-1 text-start text-sm font-bold text-[#141414]"
                            >
                              {block.text}
                            </h5>
                          );
                        }
                        if (block.type === 'list' && block.items) {
                          return (
                            <ul
                              key={blockIndex}
                              className="list-disc space-y-1.5 ps-5 text-[#4A4A44]"
                            >
                              {block.items.map((item, itemIndex) => (
                                <li key={itemIndex}>{item}</li>
                              ))}
                            </ul>
                          );
                        }
                        return <p key={blockIndex}>{block.text}</p>;
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Phone CTA Banner matching speedae.com */}
        <div className="mt-20 rounded-xl bg-[#141414] px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <a
            href={COMPANY_TEL_URL}
            aria-label={`اتصل على ${COMPANY_PHONE_DISPLAY}`}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D4CA2B] text-[#141414] transition-colors hover:bg-[#E2D836]"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
          </a>
          <h2 className="mx-auto mt-6 max-w-2xl text-[clamp(1.5rem,2.8vw,2.15rem)] font-bold leading-snug text-white">
            {SITE_CONTENT.ctaBanner.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.8] text-[#D8D8CE] sm:text-base">
            {SITE_CONTENT.ctaBanner.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D4CA2B] px-6 py-2.5 text-sm font-bold text-[#141414] transition-colors hover:bg-[#E2D836]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>تواصل عبر واتساب</span>
            </a>
            <a
              href={COMPANY_TEL_URL}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-bold text-white tabular-nums transition-colors hover:border-[#D4CA2B] hover:text-[#E2D836]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span dir="ltr">{COMPANY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
