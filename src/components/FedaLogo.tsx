import React from 'react';

interface FedaLogoProps {
  variant?: 'full' | 'icon' | 'horizontal' | 'monochrome-white' | 'monochrome-black' | 'favicon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  isDarkTheme?: boolean;
}

export const FedaLogo: React.FC<FedaLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  isDarkTheme = false
}) => {
  // Sizing maps
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const textTitleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  const textSubSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-[13px]',
    xl: 'text-base'
  };

  // Icon Badge Vector: Premium Geometric F shield + Open Book + Rising Flame/Leaf
  const IconVector = (
    <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <defs>
          <linearGradient id="fedaGradientPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D90429" />
            <stop offset="60%" stopColor="#C10324" />
            <stop offset="100%" stopColor="#9E021B" />
          </linearGradient>
          <linearGradient id="fedaGradientGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="50%" stopColor="#F4B400" />
            <stop offset="100%" stopColor="#E09F00" />
          </linearGradient>
          <linearGradient id="fedaGradientAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8533" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        {/* Shield Outer Hexagonal Path */}
        <path
          d="M50 6L88 24V54C88 74.5 71.8 91.5 50 96C28.2 91.5 12 74.5 12 54V24L50 6Z"
          fill="url(#fedaGradientPrimary)"
        />

        {/* Internal Gold Academic Laurel / Book Arch */}
        <path
          d="M50 20L74 32V52C74 66 63.8 77.8 50 81.5C36.2 77.8 26 66 26 52V32L50 20Z"
          fill="#111827"
          fillOpacity="0.25"
        />

        {/* Stylized Geometric "F" + Open Book Leaves */}
        {/* Left Book Wing / F Vertical Stem */}
        <path
          d="M34 35H46V72H34V35Z"
          fill="#FFFFFF"
        />
        {/* Top F Arm */}
        <path
          d="M46 35H68V45H46V35Z"
          fill="#FFFFFF"
        />
        {/* Middle F Arm */}
        <path
          d="M46 51H63V60H46V51Z"
          fill="url(#fedaGradientGold)"
        />

        {/* Rising Golden Flame / Leaf of Excellence (Accent) */}
        <path
          d="M66 26C66 26 73 34 73 41C73 45.4 69.4 49 65 49C60.6 49 57 45.4 57 41C57 34 66 26 66 26Z"
          fill="url(#fedaGradientAccent)"
        />
      </svg>
    </div>
  );

  // Favicon only
  if (variant === 'favicon') {
    return (
      <div className={`w-8 h-8 rounded-lg bg-[#D90429] flex items-center justify-center p-1 shadow-md ${className}`}>
        {IconVector}
      </div>
    );
  }

  // Icon only
  if (variant === 'icon') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{IconVector}</div>;
  }

  // Determine text color based on monochrome or theme
  let textColorClass = isDarkTheme ? 'text-white' : 'text-slate-900';
  let subtitleColorClass = isDarkTheme ? 'text-slate-400' : 'text-slate-600';

  if (variant === 'monochrome-white') {
    textColorClass = 'text-white';
    subtitleColorClass = 'text-white/80';
  } else if (variant === 'monochrome-black') {
    textColorClass = 'text-slate-950';
    subtitleColorClass = 'text-slate-700';
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {IconVector}
      <div className="flex flex-col justify-center leading-none">
        <div className={`font-black tracking-tight flex items-baseline gap-1 font-sans ${textTitleSizes[size]} ${textColorClass}`}>
          <span className="text-[#D90429]">FEDA</span>
          <span className="font-semibold tracking-wide text-xs md:text-sm uppercase text-[#F4B400] px-1.5 py-0.5 rounded bg-[#F4B400]/10 border border-[#F4B400]/20">
            BERRECHID
          </span>
        </div>
        <div className={`font-medium tracking-wider uppercase mt-1 ${textSubSizes[size]} ${subtitleColorClass}`}>
          Centre de Formation & Langues
        </div>
      </div>
    </div>
  );
};
