
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useLanguage } from '../lib/i18n';

const BusinessROI: React.FC = () => {
  const { t } = useLanguage();

  const dataNPL = [
    { month: 'M 1', Traditional: 12, PIAR: 12 },
    { month: 'M 2', Traditional: 13, PIAR: 11 },
    { month: 'M 3', Traditional: 15, PIAR: 9 },
    { month: 'M 4', Traditional: 18, PIAR: 7 },
    { month: 'M 5', Traditional: 22, PIAR: 5 },
    { month: 'M 6', Traditional: 25, PIAR: 4 },
  ];

  return (
    <section id="roi" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left: Content */}
          <div>
            <span className="text-[#32CD32] font-semibold tracking-wider uppercase text-sm">{t('roi.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 text-[#121212] mb-8">
              {t('roi.title')}
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-2">{t('roi.model.title')}</h3>
                <p className="text-gray-600 mb-4">{t('roi.model.desc')}</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#228B22] rounded-full mt-2"></div>
                    <p className="text-sm text-gray-600"><strong className="text-black">{t('roi.phase1')}</strong> {t('roi.phase1.desc')}</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#228B22] rounded-full mt-2"></div>
                    <p className="text-sm text-gray-600"><strong className="text-black">{t('roi.phase2')}</strong> {t('roi.phase2.desc')}</p>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-[#F2F2F2] rounded-2xl">
                <h4 className="font-bold text-lg mb-4">{t('roi.kpi.title')}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-3xl font-bold text-[#228B22]">-35%</p>
                    <p className="text-xs text-gray-500">{t('roi.kpi.opex')}</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#228B22]">300%</p>
                    <p className="text-xs text-gray-500">{t('roi.kpi.roi')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Charts */}
          <div className="t-card p-6 md:p-8 bg-white border border-gray-100 shadow-2xl">
            <h3 className="font-bold text-lg mb-6">{t('roi.chart.title')}</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataNPL}>
                  <defs>
                    <linearGradient id="colorTrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPiar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#228B22" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#228B22" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} unit="%" />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="Traditional" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorTrad)" 
                    name={t('roi.chart.trad')}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="PIAR" 
                    stroke="#228B22" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPiar)" 
                    name={t('roi.chart.piar')}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-gray-400 mt-4">
              {t('roi.chart.note')}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BusinessROI;
