import React, { useState, useEffect } from 'react';
import { LogoIcon } from './LogoIcon';
import type { PageView } from '../types';
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  onOpenAskModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  onOpenAskModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageView; label: string; count?: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'diseases', label: 'Diseases' },
    { id: 'stories', label: 'Stories', count: '03' },
    { id: 'data', label: 'Data Hub' },
    { id: 'partners', label: 'Partners' },
    { id: 'governance', label: 'Trust' },
  ];

  const handleNavClick = (page: PageView) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#F6F6F6]/90 backdrop-blur-md border-b border-black/10 py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 group text-left focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-[#161616] text-white flex items-center justify-center transition-transform group-hover:scale-105">
            <LogoIcon size={18} className="text-white" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-sans font-bold text-xl tracking-tight text-[#161616]">
              IKOLI
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D]"></span>
            <span className="text-[11px] font-mono font-medium text-[#666666] tracking-tight hidden sm:inline">
              SURVEILLANCE AI
            </span>
          </div>
        </button>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-black/10 shadow-sm">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#161616] text-white shadow-sm'
                    : 'text-[#555555] hover:text-[#161616] hover:bg-black/5'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className={`text-[10px] font-mono px-1 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-black/5 text-[#888888]'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {onOpenAskModal && (
            <button
              onClick={onOpenAskModal}
              title="Ask Ikoli AI"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white hover:bg-[#F0F0F0] border border-black/10 text-[#161616] text-xs font-mono px-3.5 py-2 rounded-full transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DE322D]" />
              <span>Ask Ikoli</span>
            </button>
          )}

          <button
            onClick={() => handleNavClick('data')}
            className="btn-pill-primary text-xs"
          >
            <span>Explore Data</span>
            <div className="btn-arrow-badge">
              <ArrowUpRight className="w-4 h-4 text-[#161616]" />
            </div>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#161616] hover:bg-black/5 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F6F6F6] border-b border-black/10 px-6 py-5 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#161616] text-white'
                      : 'text-[#333333] hover:bg-black/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <span className="text-xs font-mono opacity-60">[{item.count}]</span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-black/10 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('data')}
                className="w-full flex items-center justify-center gap-2 bg-[#DE322D] text-white py-3 rounded-xl text-sm font-semibold shadow-sm"
              >
                <span>Open Surveillance Dashboard</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
