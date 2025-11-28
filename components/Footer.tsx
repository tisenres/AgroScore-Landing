
import React from 'react';
import { Shield, Sprout, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface FooterProps {
    onNavigate: (view: 'privacy' | 'docs') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#121212] text-white py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center bg-[#228B22] rounded-lg">
                <BrainCircuit className="text-white w-5 h-5" strokeWidth={2} />
            </div>
            <span className="font-bold text-xl tracking-tight">AgroScore <span className="text-[#228B22]">AI</span></span>
          </div>
          
          <div className="text-sm text-gray-400">
            {t('footer.rights')}
          </div>

          <div className="flex gap-6">
            <button onClick={() => { onNavigate('privacy'); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors text-sm">{t('footer.privacy')}</button>
            <button onClick={() => { onNavigate('docs'); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors text-sm">{t('footer.docs')}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
