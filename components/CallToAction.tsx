
import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const CallToAction: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-[#121212] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#228B22] opacity-10 blur-[128px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t('cta.title')} <br/> <span className="text-[#32CD32]">{t('cta.subtitle')}</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                {t('cta.desc')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                    href="https://t.me/fayzmotr" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-[#228B22] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#1a6b1a] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(34,139,34,0.4)] w-full sm:w-auto justify-center group"
                >
                    {t('cta.btn.contact')}
                    <ArrowRight className="group-hover:translate-x-1 transition-transform"/>
                </a>
                <a 
                    href="mailto:fayz.pos.uz@gmail.com"
                    className="bg-transparent border border-gray-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                    <Mail size={20} />
                    fayz.pos.uz@gmail.com
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
