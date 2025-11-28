
import React from 'react';
import { useLanguage } from '../lib/i18n';

const PrivacyPolicy: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4 text-[#121212]">{t('privacy.title')}</h1>
        <p className="text-gray-500 mb-8">{t('privacy.last_updated')}</p>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-8">
          <div>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.intro')}
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mb-3 text-[#121212]">{t('privacy.section1.title')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section1.desc')}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3 text-[#121212]">{t('privacy.section2.title')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section2.desc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
