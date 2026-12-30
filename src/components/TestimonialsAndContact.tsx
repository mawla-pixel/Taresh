import { Instagram, MapPin, MessageCircle, Phone, Quote } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import {
  buildWhatsAppUrl,
  COMPANY_PHONE_DISPLAY,
  COMPANY_TEL_URL,
  INSTAGRAM_URL,
  MAPS_LOCATION_URL,
} from '../utils/contact';
import { BrandLogo } from './BrandLogo';

export function TestimonialsAndContact() {
  const whatsappHref = buildWhatsAppUrl('السلام عليكم طارش لخدمات التوصيل');

  return (
    <>
      {/* ماذا يقول عملاؤنا */}
      <section className="border-t border-[#E4E4DD] bg-[#F8F8F5] py-20 lg:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#6B6B62]">
              {SITE_CONTENT.testimonials.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#141414]">
              {SITE_CONTENT.testimonials.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_CONTENT.testimonials.items.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4E4DD] bg-white p-7"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#D4CA2B]" aria-hidden="true" />
                  <blockquote className="mt-4 text-[15px] leading-[1.8] text-[#2C2C29]">
                    “{review.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#EFEFEA] pt-4">
                  <p className="text-sm font-bold text-[#141414]">{review.name}</p>
                  <p className="mt-0.5 text-xs text-[#6B6B62]">{review.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* الموقع والتواصل السريع */}
      <section id="contact" className="border-t border-[#E4E4DD] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.6rem,2.8vw,2.15rem)] font-bold text-[#141414]">
            {SITE_CONTENT.contactSection.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#52524C]">
            {SITE_CONTENT.contactSection.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#128C46] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0E7339]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONTENT.contactSection.whatsappLabel}</span>
            </a>

            <a
              href={MAPS_LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#141414] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#2A2A27]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#D4CA2B]" aria-hidden="true" />
              <span>{SITE_CONTENT.contactSection.mapsLabel}</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#D4D4CC] bg-white px-6 py-2.5 text-sm font-bold text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#F8F8F5]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>إنستغرام</span>
              <span dir="ltr">@tarish.delivery</span>
            </a>

            <a
              href={COMPANY_TEL_URL}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#D4D4CC] bg-white px-6 py-2.5 text-sm font-bold text-[#141414] tabular-nums transition-colors hover:border-[#141414] hover:bg-[#F8F8F5]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span dir="ltr">{COMPANY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer matching speedae.com */}
      <footer className="border-t border-[#262624] bg-[#141414] text-white">
        <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <BrandLogo variant="dark" />
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#D8D8CE]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E2D836]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums" dir="ltr">
                  {COMPANY_PHONE_DISPLAY}
                </span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E2D836]"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span dir="ltr">@tarish.delivery</span>
              </a>
              <a
                href={MAPS_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E2D836]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>موقع الشركة</span>
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#A8A89E]">
            {SITE_CONTENT.footer.copyright}
          </p>
        </div>
      </footer>
    </>
  );
}
