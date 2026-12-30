interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/Dynamic_Arabic_Delivery_Logo__1__41413e63.png';

/**
 * Displays the attached Tarish Arabic delivery logo (1774x887, 2:1 horizontal).
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md ${
        variant === 'dark' ? 'bg-white px-2.5 py-1' : ''
      } ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="شعار طارش لخدمات التوصيل"
        referrerPolicy="no-referrer"
        className="block h-12 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[210px]"
      />
    </span>
  );
}
