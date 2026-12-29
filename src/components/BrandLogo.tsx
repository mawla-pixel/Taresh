interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/Al_tarish_logo_no_bg_742751c9.png';

/**
 * Displays the attached Al Tarish Express PNG logo with tight vertical cropping
 * so the 2000x2000 canvas renders cleanly without empty transparent margins.
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center overflow-hidden rounded-md shrink-0 ${
        variant === 'dark' ? 'bg-white px-2.5 py-1' : ''
      } ${className}`}
    >
      <span className="relative block h-11 w-[132px] overflow-hidden sm:h-12 sm:w-[144px]">
        <img
          src={LOGO_SRC}
          alt="Al Tarish Express Delivery Services logo"
          referrerPolicy="no-referrer"
          className="absolute left-1/2 top-1/2 h-[250%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
        />
      </span>
    </span>
  );
}
