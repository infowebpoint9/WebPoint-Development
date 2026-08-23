import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
  variant?: 'color' | 'cream' | 'white' | 'dark';
  showText?: boolean;
  textClassName?: string;
  tagline?: boolean;
}

export const WebPointLogoIcon: React.FC<{
  size?: number | string;
  className?: string;
  variant?: 'color' | 'cream' | 'white' | 'dark';
}> = ({ size = 36, className = '', variant = 'color' }) => {
  // Brand red #C8242B, Cream #FCF4E1, Dark #171717
  let hexColor = '#C8242B';
  let innerCutoutColor = '#FAF8F2';

  if (variant === 'cream') {
    hexColor = '#FCF4E1';
    innerCutoutColor = '#C8242B';
  } else if (variant === 'white') {
    hexColor = '#FFFFFF';
    innerCutoutColor = '#171717';
  } else if (variant === 'dark') {
    hexColor = '#171717';
    innerCutoutColor = '#FCF4E1';
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 114"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 transition-transform duration-300 ${className}`}
      aria-label="WebPoint Development Logo"
    >
      {/* Outer Hexagon frame / Facets matching the exact uploaded WebPoint logo */}
      <g id="webpoint-hexagon-mark">
        {/* Top Roof / Apex facet */}
        <path
          d="M50 2L96 28.5L78 38.8L50 22.5L22 38.8L4 28.5L50 2Z"
          fill={hexColor}
        />
        {/* Left Wing Facet */}
        <path
          d="M4 33L20 42.2V73L4 82V33Z"
          fill={hexColor}
        />
        {/* Right Wing Facet */}
        <path
          d="M96 33V82L80 73V42.2L96 33Z"
          fill={hexColor}
        />
        {/* Left Bottom Chevron & Column Base */}
        <path
          d="M22 46.5L37 38V81L48 87.5V111L4 85.5V85.5L22 75.2V46.5Z"
          fill={hexColor}
        />
        {/* Right Bottom Chevron & Column Base */}
        <path
          d="M78 46.5V75.2L96 85.5L52 111V87.5L63 81V38L78 46.5Z"
          fill={hexColor}
        />
        {/* Central Rising Spine */}
        <path
          d="M50 28L60 33.8V75L50 81L40 75V33.8L50 28Z"
          fill={hexColor}
        />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 38,
  variant = 'color',
  showText = true,
  className = '',
  textClassName = '',
  tagline = false,
}) => {
  const isLightOnDark = variant === 'cream' || variant === 'white';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <WebPointLogoIcon size={size} variant={variant} />
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-baseline tracking-tight">
            <span
              className={`font-extrabold text-xl sm:text-2xl leading-none ${
                isLightOnDark ? 'text-[#FCF4E1]' : 'text-[#171717]'
              } ${textClassName}`}
            >
              Web<span className="text-[#C8242B]">Point</span>
            </span>
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase ${
              isLightOnDark ? 'text-[#FCF4E1]/80' : 'text-[#242424]/70'
            }`}
          >
            {tagline ? 'Shopify Agency' : 'Development'}
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
