
import React from 'react';
import { useLanguage } from '../lib/i18n';
import { Book, Code, Terminal, Server } from 'lucide-react';

const Documentation: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#228B22]/10 rounded-lg">
                <Book className="text-[#228B22]" size={32} />
            </div>
            <h1 className="text-4xl font-bold text-[#121212]">{t('docs.title')}</h1>
        </div>
        
        <p className="text-gray-600 mb-12 text-lg leading-relaxed">
          {t('docs.intro')}
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
            {/* Integration Options */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                    <Server className="text-blue-600" size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-[#121212]">{t('docs.api.title')}</h2>
                <p className="text-gray-600 mb-4">
                   {t('docs.api.desc')}
                </p>
                <div className="bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "mode": "on-premise",
  "security": "bank-grade",
  "update_frequency": "realtime"
}`}</pre>
                </div>
            </div>

            {/* Methodology */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                    <Code className="text-green-600" size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-[#121212]">{t('docs.algo.title')}</h2>
                <p className="text-gray-600">
                    {t('docs.algo.desc')}
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Documentation;
