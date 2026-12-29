import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_PHONE_DISPLAY,
  COMPANY_TEL_URL,
} from '../utils/contact';

function SolidPhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

function WhatsAppBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.58-1.72a12.76 12.76 0 0 0 6.22 1.61h.01c7.07 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.72 12.72 0 0 0 16.01 3.2Zm0 23.33h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.57 10.57 0 0 1-1.62-5.55c0-5.87 4.78-10.64 10.65-10.64 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.11 7.52c0 5.87-4.78 10.53-10.64 10.53Zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.53-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/**
 * Stacked circular Call + WhatsApp floating buttons pinned at physical bottom-right,
 * matching the user's attached reference layout.
 */
export function FloatingWhatsApp() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'السلام عليكم طارش لخدمات التوصيل، أود الاستفسار عن طلب توصيل.'
  );

  return (
    <>
      {/* Stacked circular Call & WhatsApp buttons at physical bottom-right */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
        <a
          href={COMPANY_TEL_URL}
          data-testid="floating-call-btn"
          aria-label={`اتصل بنا ${COMPANY_PHONE_DISPLAY}`}
          title={`اتصل بنا ${COMPANY_PHONE_DISPLAY}`}
          className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#09E36F] text-white shadow-[0_6px_18px_-4px_rgba(9,227,111,0.55),0_2px_6px_rgba(0,0,0,0.18)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#08CC63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] sm:h-[58px] sm:w-[58px]"
        >
          <SolidPhoneIcon className="h-7 w-7" />
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="floating-whatsapp-btn"
          aria-label={`واتساب ${COMPANY_PHONE_DISPLAY}`}
          title={`واتساب ${COMPANY_PHONE_DISPLAY}`}
          className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_-4px_rgba(37,211,102,0.55),0_2px_6px_rgba(0,0,0,0.18)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] sm:h-[58px] sm:w-[58px]"
        >
          <WhatsAppBrandIcon className="h-8 w-8" />
        </a>
      </div>

      {/* Scroll to top button at physical bottom-left */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى الأعلى"
          className="fixed bottom-4 left-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4D4CC] bg-white text-[#141414] shadow-md transition-colors hover:bg-[#141414] hover:text-white sm:bottom-6 sm:left-6"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
