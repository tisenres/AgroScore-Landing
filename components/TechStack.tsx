
import React from 'react';
import { motion } from 'framer-motion';
import { Database, Zap, Brain, Globe2, Code, Server, Cpu, Satellite } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const TechStack: React.FC = () => {
  const { t } = useLanguage();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <span className="text-[#228B22] font-semibold tracking-wider uppercase text-sm bg-white border border-gray-200 px-3 py-1 rounded-full shadow-sm">
            {t('stack.badge')}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-[#121212]">
            {t('stack.title')}
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            {t('stack.desc')}
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Frontend Card */}
          <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#228B22]/30 transition-all duration-300 group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Code className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#121212] mb-2">{t('stack.frontend.title')}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              {t('stack.frontend.desc')}
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">React</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Tailwind</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Framer</span>
            </div>
          </motion.div>

          {/* Backend Card */}
          <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#228B22]/30 transition-all duration-300 group">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Server className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#121212] mb-2">{t('stack.backend.title')}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              {t('stack.backend.desc')}
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Python</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">FastAPI</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Pandas</span>
            </div>
          </motion.div>

          {/* AI Core Card */}
          <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#228B22]/30 transition-all duration-300 group">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Brain className="text-purple-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#121212] mb-2">{t('stack.ai.title')}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              {t('stack.ai.desc')}
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Gemini Pro</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">LightGBM</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">SHAP</span>
            </div>
          </motion.div>

           {/* Data Card */}
           <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#228B22]/30 transition-all duration-300 group">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Satellite className="text-orange-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#121212] mb-2">{t('stack.data.title')}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              {t('stack.data.desc')}
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">Sentinel-2</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">OpenMeteo</span>
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">JSON</span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
