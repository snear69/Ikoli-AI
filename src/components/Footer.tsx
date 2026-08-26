import React from 'react';
import { LogoIcon } from './LogoIcon';
import type { PageView } from '../types';
import { ArrowUpRight, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const handleNavClick = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-black/10 text-[#161616] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-black/10">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#161616] text-white flex items-center justify-center">
                <LogoIcon size={18} className="text-white" />
              </div>
              <span className="font-sans font-bold text-xl tracking-tight text-[#161616]">
                IKOLI
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D]"></span>
              <span className="text-[11px] font-mono font-medium text-[#666666] tracking-tight">
                SURVEILLANCE AI
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#666666] max-w-sm leading-relaxed">
              National Interoperable Skin NTD Surveillance & Intelligence Platform for Leprosy and Buruli Ulcer in Nigeria.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#888888]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Federal Ministry of Health & Social Welfare Custodianship</span>
            </div>
          </div>

          {/* Quick Links Columns (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Platform */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-[#888888] font-bold block">
                Platform
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-[#555555]">
                <li>
                  <button onClick={() => handleNavClick('home')} className="hover:text-[#DE322D] transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('data')} className="hover:text-[#DE322D] transition-colors flex items-center gap-1">
                    <span>Data Hub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('stories')} className="hover:text-[#DE322D] transition-colors">
                    Field Stories
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('about')} className="hover:text-[#DE322D] transition-colors">
                    Ikoli Whyte Tribute
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Clinical */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-[#888888] font-bold block">
                Clinical
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-[#555555]">
                <li>
                  <button onClick={() => handleNavClick('diseases')} className="hover:text-[#DE322D] transition-colors">
                    Leprosy (Hansen's)
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('diseases')} className="hover:text-[#DE322D] transition-colors">
                    Buruli Ulcer (IS2404)
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('diseases')} className="hover:text-[#DE322D] transition-colors">
                    WHO MDT Packs
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('diseases')} className="hover:text-[#DE322D] transition-colors">
                    Myth-Busting Guide
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Consortium & Trust */}
            <div className="space-y-3 col-span-2 sm:col-span-1">
              <span className="text-xs font-mono uppercase text-[#888888] font-bold block">
                Governance
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-[#555555]">
                <li>
                  <button onClick={() => handleNavClick('partners')} className="hover:text-[#DE322D] transition-colors">
                    Consortium
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('governance')} className="hover:text-[#DE322D] transition-colors">
                    Zero-PII Promise
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('governance')} className="hover:text-[#DE322D] transition-colors">
                    NDPA 2023 Charter
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('governance')} className="hover:text-[#DE322D] transition-colors">
                    OpenHIM / DHIS2
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888888]">
          <div>
            © 2026 Ikoli AI. RedAid Nigeria • Federal Ministry of Health and Social Welfare • Circles AI.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-[#DE322D] fill-current" /> for human dignity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
