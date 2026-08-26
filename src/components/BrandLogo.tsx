import React, { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  subtitleText?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  showText = true,
  className = '',
  subtitleText = 'Strategic Growth & Advisory'
}) => {
  const [imgError, setImgError] = useState(false);

  // Dimension mapping
  const sizeMap = {
    sm: { img: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]', badge: 'w-8 h-8 text-sm' },
    md: { img: 'w-10 h-10', text: 'text-lg', sub: 'text-[10px]', badge: 'w-10 h-10 text-base' },
    lg: { img: 'w-12 h-12', text: 'text-xl', sub: 'text-xs', badge: 'w-12 h-12 text-lg' },
    xl: { img: 'w-16 h-16', text: 'text-2xl', sub: 'text-xs', badge: 'w-16 h-16 text-xl' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Logo Graphic Container */}
      <div className={`relative flex items-center justify-center flex-shrink-0 ${currentSize.img}`}>
        {!imgError ? (
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900 border border-slate-700/80 p-0.5 shadow-md shadow-blue-500/10 group-hover:border-blue-500/50 transition-all duration-300">
            <img
              src="/1000103552-Picsart-BackgroundRemover.png"
              alt="SME Consultancy Logo"
              className="w-full h-full object-contain filter drop-shadow hover:scale-105 transition-transform duration-300"
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          /* High-Resolution SVG Fallback Crest */
          <div className={`${currentSize.badge} rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200`}>
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 tracking-tight">
                SME
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Brand Text Hierarchy */}
      {showText && (
        <div className="flex flex-col justify-center">
          <div className={`${currentSize.text} font-extrabold tracking-tight text-white flex items-center gap-1.5 font-sans leading-none`}>
            <span>SME</span>
            <span className="text-blue-400 font-light tracking-normal">CONSULTANCY</span>
          </div>
          {showSubtitle && (
            <span className={`${currentSize.sub} uppercase tracking-widest text-slate-400 font-mono-code font-medium mt-1 leading-none`}>
              {subtitleText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
