
import React from 'react';
import { RoadmapItem } from '../types';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/i18n';

const Roadmap: React.FC = () => {
  const { t } = useLanguage();

  const roadmapData: RoadmapItem[] = [
    {
      phase: "MVP",
      duration: t('roadmap.mvp.dur'),
      title: t('roadmap.mvp.title'),
      description: t('roadmap.mvp.desc'),
      kpi: "Functional DFRS"
    },
    {
      phase: "Phase 1",
      duration: t('roadmap.ph1.dur'),
      title: t('roadmap.ph1.title'),
      description: t('roadmap.ph1.desc'),
      kpi: "ROI > 200%"
    },
    {
      phase: "Phase 2",
      duration: t('roadmap.ph2.dur'),
      title: t('roadmap.ph2.title'),
      description: t('roadmap.ph2.desc'),
      kpi: "-35% OpEx"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#121212]">{t('roadmap.title')}</h2>
          <p className="text-gray-500 mt-4">{t('roadmap.desc')}</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 md:translate-x-0"></div>

          <div className="space-y-12">
            {roadmapData.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-[#228B22] rounded-full border-4 border-white shadow -translate-x-1/2 md:translate-x-1/2 z-10"></div>

                {/* Content Side */}
                <div className="ml-12 md:ml-0 md:w-1/2 p-4">
                  <div className={`t-card p-6 relative group hover:shadow-xl transition-all duration-300 ${idx === 0 ? 'border-2 border-[#228B22]' : ''}`}>
                    {idx === 0 && (
                      <span className="absolute -top-3 right-4 bg-[#228B22] text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg shadow-green-900/20">
                        Active
                      </span>
                    )}
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">
                      {item.duration}
                    </span>
                    <h3 className="text-xl font-bold text-[#121212] mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                    <div className="bg-gray-50 px-3 py-2 rounded-lg inline-block border border-gray-100 group-hover:bg-[#228B22]/10 transition-colors">
                      <span className="text-[#228B22] font-bold text-sm">KPI: {item.kpi}</span>
                    </div>
                  </div>
                </div>

                {/* Empty Side for Desktop Layout */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
