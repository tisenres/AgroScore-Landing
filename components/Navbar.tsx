
import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Sprout, Globe, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface NavbarProps {
    onNavigate: (view: 'landing') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate('landing');
    setIsMobileMenuOpen(false);
    
    // Slight delay to allow render back to landing before scrolling
    setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          const offset = 80; // Navbar height
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
    
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, 50);
  };

  const navLinks = [
    { name: t('nav.problem'), href: '#problem' },
    { name: t('nav.solution'), href: '#solution' },
    { name: t('nav.demo'), href: '#demo' },
    { name: t('nav.team'), href: '#team' },
    { name: t('nav.roi'), href: '#roi' },
  ];

  const cycleLang = () => {
    if (lang === 'RU') setLang('EN');
    else if (lang === 'EN') setLang('UZ');
    else setLang('RU');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => { onNavigate('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div className="relative w-10 h-10 flex items-center justify-center bg-[#228B22] rounded-xl shadow-lg shadow-green-600/20 transition-transform duration-300 group-hover:scale-105">
             <BrainCircuit className="text-white w-6 h-6" strokeWidth={2} />
             <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border-2 border-white">
                <Sprout className="w-3 h-3 text-[#228B22] fill-current" />
             </div>
          </div>
          <span className={`font-bold text-2xl tracking-tight flex items-center gap-1 text-[#121212]`}>
            AgroScore
            <span className="text-[#228B22]">AI</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-gray-600 hover:text-[#228B22] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#228B22] after:transition-all hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
           <button 
             onClick={cycleLang}
             className="text-sm font-medium text-gray-600 hover:text-black transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 min-w-[70px]"
           >
             <Globe size={16} />
             {lang}
           </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#121212]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col gap-4 border-t border-gray-100">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-4 mt-2 items-center justify-between">
             <button 
               onClick={cycleLang}
               className="flex items-center gap-2 font-medium"
             >
               <Globe size={20} /> {lang}
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
