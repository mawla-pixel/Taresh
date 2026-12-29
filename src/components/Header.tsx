import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { buildWhatsAppUrl, COMPANY_PHONE_DISPLAY } from '../utils/contact';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl('السلام عليكم طارش لخدمات التوصيل، أود الاستفسار عن خدماتكم.');

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4DD] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          aria-label={SITE_CONTENT.companyFullName}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Navigation Links */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 md:flex">
          {SITE_CONTENT.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[15px] font-semibold text-[#2C2C29] transition-colors duration-150 hover:text-[#141414] hover:underline hover:underline-offset-8"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D4CA2B] px-4 py-2 text-sm font-bold text-[#141414] transition-colors duration-150 hover:bg-[#E2D836] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums" dir="ltr">
              {COMPANY_PHONE_DISPLAY}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4DD] text-[#141414] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="قائمة الهاتف"
          className="border-t border-[#E4E4DD] bg-white px-5 pb-5 pt-2 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EFEFEA]">
            {SITE_CONTENT.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#141414]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4CA2B] px-4 py-2.5 text-sm font-bold text-[#141414]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>واتساب {COMPANY_PHONE_DISPLAY}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
