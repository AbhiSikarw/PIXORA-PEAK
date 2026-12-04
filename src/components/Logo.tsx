import React, { useId } from 'react';

interface LogoProps {
  /**
   * 'dark' renders deep charcoal text for beige/parchment backgrounds.
   * 'light' renders warm ivory text for dark charcoal backgrounds.
   */
  variant?: 'dark' | 'light';
  showSubtext?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showSubtext = true,
  size = 'md',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const isLightText = variant === 'light';
  const primaryFill = isLightText ? '#F5EFE6' : '#1E1D1A';
  const accentFill = isLightText ? '#DDA96F' : '#A9743E';
  const secondaryFill = isLightText ? '#CBBBA4' : '#574E44';
  const badgeBg = isLightText ? '#24211C' : '#1B1916';

  const dimensions = {
    sm: { icon: 38, title: 'text-[17px] sm:text-[19px]', sub: 'text-[8.5px]' },
    md: { icon: 44, title: 'text-xl sm:text-[22px]', sub: 'text-[9.5px]' },
    lg: { icon: 50, title: 'text-2xl sm:text-[26px]', sub: 'text-[10.5px]' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Sculpted Metallic Gold & Ivory Geometric Peak Crest */}
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_10px_rgba(30,29,26,0.22)] transition-transform duration-300 group-hover:scale-[1.04]"
      >
        <defs>
          <linearGradient id={`goldGrad-${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9CA9B" />
            <stop offset="50%" stopColor="#C59156" />
            <stop offset="100%" stopColor="#8E6334" />
          </linearGradient>
          <linearGradient id={`ivoryGrad-${uid}`} x1="14" y1="16" x2="34" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBF7F0" />
            <stop offset="100%" stopColor="#DFD2BE" />
          </linearGradient>
        </defs>

        {/* Outer Crest */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={badgeBg}
          stroke={`url(#goldGrad-${uid})`}
          strokeWidth="1.75"
        />
        {/* Subtle inner architectural hairline frame */}
        <rect
          x="6.5"
          y="6.5"
          width="51"
          height="51"
          rx="12"
          stroke="#E9CA9B"
          strokeOpacity="0.14"
          strokeWidth="0.9"
        />

        {/* Sweeping Left Peak Ribbon (Pearlescent Ivory) */}
        <path
          d="M13.5 47.5L32 15.5L32 27.5L21.5 47.5H13.5Z"
          fill={`url(#ivoryGrad-${uid})`}
        />
        {/* Sweeping Right Peak Ribbon (Brushed Gold) */}
        <path
          d="M32 15.5L50.5 47.5H42.2L32 27.5V15.5Z"
          fill={`url(#goldGrad-${uid})`}
        />
        {/* Inner Secondary Ridge */}
        <path
          d="M25.5 47.5L32 36L38.5 47.5H34.2L32 43.2L29.8 47.5H25.5Z"
          fill="#E9CA9B"
          fillOpacity="0.45"
        />

        {/* Ascending Pixel Trail & Summit Spark */}
        <rect x="26.5" y="34" width="4.2" height="4.2" rx="0.9" fill={`url(#goldGrad-${uid})`} />
        <rect x="32.5" y="29" width="4.2" height="4.2" rx="0.9" fill={`url(#ivoryGrad-${uid})`} />
        <rect
          x="32"
          y="8.4"
          width="5.2"
          height="5.2"
          rx="1"
          transform="rotate(45 32 8.4)"
          fill={`url(#goldGrad-${uid})`}
        />
      </svg>

      {/* Luxury Unified Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[0.03em] uppercase ${dimensions.title}`}
          style={{ color: primaryFill }}
        >
          PIXORA<span style={{ color: accentFill }}>PEAK</span>
        </span>
        {showSubtext && (
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className="h-[1.5px] w-3.5 rounded-full"
              style={{ backgroundColor: accentFill }}
              aria-hidden="true"
            />
            <span
              className={`font-semibold tracking-[0.23em] uppercase ${dimensions.sub}`}
              style={{ color: secondaryFill }}
            >
              PRIVATE LIMITED
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
