import React from 'react';

interface KopdeskelLogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'horizontal';
  showSubtitle?: boolean;
  subtitleText?: string;
  lightText?: boolean;
}

export const KopdeskelLogo: React.FC<KopdeskelLogoProps> = ({
  className = "h-10",
  variant = "full",
  showSubtitle = true,
  subtitleText = "DERWATI - KOTA BANDUNG",
  lightText = false
}) => {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 100 80"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Flag Pole */}
        <line x1="48" y1="10" x2="48" y2="30" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        
        {/* Indonesian Flag */}
        <path d="M48 10 C 53 8, 57 12, 62 10 L 62 16 C 57 18, 53 14, 48 16 Z" fill="#D62828" />
        <path d="M48 16 C 53 14, 57 18, 62 16 L 62 22 C 57 24, 53 20, 48 22 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.5" />

        {/* House Outline */}
        <path
          d="M 12 50 L 48 24 L 58 24 L 58 54 H 90 V 62 H 12 V 50 Z"
          fill="#D62828"
        />
        
        {/* House Roof Overhang */}
        <path
          d="M 8 51 L 48 20 L 58 20 V 28 L 16 57 Z"
          fill="#B91C1C"
        />

        {/* Window (4 panes) */}
        <rect x="28" y="40" width="6" height="6" fill="#CBD5E1" rx="0.5" />
        <rect x="35" y="40" width="6" height="6" fill="#CBD5E1" rx="0.5" />
        <rect x="28" y="47" width="6" height="6" fill="#CBD5E1" rx="0.5" />
        <rect x="35" y="47" width="6" height="6" fill="#CBD5E1" rx="0.5" />
      </svg>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 210 80"
        className="h-full w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Flag Pole */}
        <line x1="44" y1="8" x2="44" y2="28" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        
        {/* Indonesian Waving Flag */}
        <path d="M44 8 C 49 6, 53 10, 58 8 L 58 14 C 53 16, 49 12, 44 14 Z" fill="#D62828" />
        <path d="M44 14 C 49 12, 53 16, 58 14 L 58 20 C 53 22, 49 18, 44 20 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.5" />

        {/* House Main Structure */}
        <path
          d="M 12 48 L 44 24 L 54 24 L 54 55 H 200 V 63 H 12 V 48 Z"
          fill="#D62828"
        />
        
        {/* Roof Shadow / Accent */}
        <path
          d="M 8 50 L 44 20 L 54 20 V 28 L 16 56 Z"
          fill="#B91C1C"
        />

        {/* Window - 4 Panes */}
        <rect x="25" y="38" width="6" height="6" fill="#D1D5DB" rx="0.5" />
        <rect x="32" y="38" width="6" height="6" fill="#D1D5DB" rx="0.5" />
        <rect x="25" y="45" width="6" height="6" fill="#D1D5DB" rx="0.5" />
        <rect x="32" y="45" width="6" height="6" fill="#D1D5DB" rx="0.5" />

        {/* Text: KOP DES KEL */}
        <text x="64" y="27" fill="#D62828" fontFamily="'Poppins', sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.5">
          KOP
        </text>
        <text x="64" y="40" fill="#D62828" fontFamily="'Poppins', sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.5">
          DES
        </text>
        <text x="64" y="53" fill="#D62828" fontFamily="'Poppins', sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.5">
          KEL
        </text>

        {/* Text: MERAH PUTIH */}
        <text
          x="122"
          y="52"
          fill={lightText ? "#FFFFFF" : "currentColor"}
          className={lightText ? "" : "text-slate-900 dark:text-white"}
          fontFamily="'Poppins', sans-serif"
          fontWeight="800"
          fontSize="9.5"
          letterSpacing="1.2"
        >
          MERAH PUTIH
        </text>
      </svg>

      {showSubtitle && (
        <div className="flex flex-col justify-center border-l border-slate-200 dark:border-slate-700 pl-2.5">
          <span className="text-[10px] font-black tracking-wider text-emerald-700 dark:text-emerald-400 uppercase leading-none">
            {subtitleText}
          </span>
          <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
            Koperasi Desa / Kelurahan
          </span>
        </div>
      )}
    </div>
  );
};
