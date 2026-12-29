import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT, type ServiceBlock } from '../data/content';
import { buildWhatsAppUrl, COMPANY_TEL_URL } from '../utils/contact';

function ServiceActionButton({ service }: { service: ServiceBlock }) {
  if (!service.ctaType || service.ctaType === 'none' || !service.ctaLabel) {
    return null;
  }

  if (service.ctaType === 'phone') {
    return (
      <div className="mt-6">
        <a
          href={COMPANY_TEL_URL}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#141414] px-6 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#2A2A27]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#D4CA2B]" aria-hidden="true" />
          <span className="tabular-nums" dir="ltr">
            {service.ctaLabel}
          </span>
        </a>
      </div>
    );
  }

  const whatsappHref = buildWhatsAppUrl(
    `السلام عليكم طارش لخدمات التوصيل، أود الاستفسار عن خدمة: ${service.title}`
  );

  return (
    <div className="mt-6">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D4CA2B] px-6 py-2.5 text-sm font-bold text-[#141414] transition-colors duration-150 hover:bg-[#E2D836]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{service.ctaLabel}</span>
      </a>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-white">
      {SITE_CONTENT.services.map((service, index) => {
        const isStriped = index % 2 === 1;
        const hasPhoto = Boolean(service.imageSrc);
        const hasEmirates = Boolean(service.emiratesList && service.emiratesList.length > 0);
        const isCenteredTextOnly = !hasPhoto && !hasEmirates;

        if (isCenteredTextOnly) {
          return (
            <div
              key={service.id}
              className={`py-14 sm:py-16 ${isStriped ? 'bg-[#F8F8F5]' : 'bg-white'}`}
            >
              <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
                <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-[#141414]">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-[1.85] text-[#4A4A44]">
                  {service.description}
                </p>
                <div className="flex justify-center">
                  <ServiceActionButton service={service} />
                </div>
              </div>
            </div>
          );
        }

        const photoOnLeft = service.mediaSide !== 'right';

        return (
          <div
            key={service.id}
            className={`py-14 sm:py-16 lg:py-20 ${isStriped ? 'bg-[#F8F8F5]' : 'bg-white'}`}
          >
            <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
              {/* Text Column */}
              <div
                className={`lg:col-span-6 ${photoOnLeft ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <h2 className="text-[clamp(1.65rem,3vw,2.25rem)] font-bold leading-snug text-[#141414]">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-[1.85] text-[#4A4A44]">
                  {service.description}
                </p>

                {hasEmirates && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-[#141414]">
                    {service.emiratesList!.map((city, i) => (
                      <span key={city} className="inline-flex items-center gap-2">
                        <span>{city}</span>
                        {i < service.emiratesList!.length - 1 && (
                          <span aria-hidden="true" className="text-[#ABA218]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                )}

                <ServiceActionButton service={service} />
              </div>

              {/* Photo or Coverage Visual Column */}
              <div
                className={`lg:col-span-6 ${photoOnLeft ? 'lg:order-2' : 'lg:order-1'}`}
              >
                {hasPhoto ? (
                  <figure>
                    <div className="overflow-hidden rounded-lg border border-[#E4E4DD] bg-[#141414]">
                      <img
                        src={service.imageSrc}
                        alt={service.imageAlt || service.title}
                        referrerPolicy="no-referrer"
                        className={`aspect-[4/3] w-full object-cover ${service.imagePosition || 'object-center'}`}
                      />
                    </div>
                    {service.imageCaption && (
                      <figcaption className="mt-2.5 text-center text-sm font-medium text-[#52524C]">
                        {service.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                ) : (
                  <div className="overflow-hidden rounded-lg border border-[#E4E4DD] bg-[#141414] p-7 text-white sm:p-9">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[#E2D836]">
                      <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>تغطية شاملة لجميع إمارات الدولة</span>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                      {service.emiratesList!.map((city) => (
                        <div
                          key={city}
                          className="rounded-md border border-white/15 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white"
                        >
                          {city}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
