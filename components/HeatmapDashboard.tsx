
import React, { useState } from 'react';
import { MapPlot } from '../types';
import { Info, Sprout, Wind, Map, Mountain, FlaskConical, DollarSign, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../lib/i18n';
import { FlickeringGrid } from './FlickeringGrid';

const HeatmapDashboard: React.FC = () => {
  const [selectedPlot, setSelectedPlot] = useState<MapPlot | null>(null);
  const [viewMode, setViewMode] = useState<'RISK' | 'REVENUE'>('RISK');
  const { t } = useLanguage();

  // Generate 36 plots with complex data
  const plots: MapPlot[] = Array.from({ length: 36 }).map((_, i) => {
    // Deterministic random for demo stability during re-renders if we memoized, 
    // but here we just let it re-gen.
    const isWater = [14, 15, 20, 21].includes(i); 
    const riskBase = (Math.sin(i) + 1) / 2; // Pseudo random
    const riskScore = isWater ? 0 : riskBase;
    
    // Environmental Factors
    const altitude = 400 + (Math.cos(i) + 1) * 400; // 400m to 1200m
    const isMountain = altitude > 800;
    const windSpeed = 2 + ((i * 3) % 8); // 2-10 m/s
    
    // Soil Data
    const nitrogen = 0.2 + ((i * 7) % 8) / 10;
    const phosphorus = 0.2 + ((i * 5) % 8) / 10;
    const potassium = 0.2 + ((i * 2) % 8) / 10;
    
    // Crop Economics Logic
    const potentialCrops = [
        { name: 'Хлопок (Std)', yieldPerHectare: 3.5, marketPricePerTon: 800, suitabilityScore: 0.8 },
        { name: 'Миндаль (Premium)', yieldPerHectare: 1.2, marketPricePerTon: 6000, suitabilityScore: isMountain ? 0.9 : 0.4 },
        { name: 'Пшеница', yieldPerHectare: 5, marketPricePerTon: 300, suitabilityScore: 0.7 },
        { name: 'Виноград', yieldPerHectare: 15, marketPricePerTon: 900, suitabilityScore: isMountain ? 0.95 : 0.6 }
    ].map(c => ({...c, totalRevenue: c.yieldPerHectare * c.marketPricePerTon}));

    // Budget Calculation Logic
    const baseBudget = 10000;
    const fertilizerCost = ( (1-nitrogen) + (1-phosphorus) + (1-potassium) ) * 2000; // more needed if soil is poor
    const logisticsCost = altitude > 800 ? 3000 : 500; // Expensive in mountains
    const irrigationCost = isWater ? 0 : (1 - riskScore) * 5000 + 2000;

    return {
      id: i + 1,
      riskScore: riskScore,
      moisture: isWater ? 100 : Math.floor((1 - riskScore) * 60 + 10),
      ndvi: isWater ? 0 : 0.2 + (1 - riskScore) * 0.6,
      altitude: Math.floor(altitude),
      windSpeed: Number(windSpeed.toFixed(1)),
      soil: {
          nitrogen,
          phosphorus,
          potassium,
          phLevel: 6.5,
          type: altitude > 900 ? 'Глинистая' : 'Чернозем'
      },
      potentialCrops,
      recommendedBudget: Math.floor(baseBudget + fertilizerCost + logisticsCost + irrigationCost),
      budgetBreakdown: {
          seeds: 2000,
          fertilizer: Math.floor(fertilizerCost),
          logistics: logisticsCost,
          irrigation: Math.floor(irrigationCost)
      }
    };
  });

  const getColor = (plot: MapPlot) => {
      if (viewMode === 'RISK') {
        if (plot.moisture === 100) return 'bg-blue-300/80';
        if (plot.riskScore < 0.3) return 'bg-[#228B22]/90'; 
        if (plot.riskScore < 0.6) return 'bg-[#FFDD2D]/90'; 
        return 'bg-red-500/90'; 
      } else {
         // Revenue Heatmap
         if (plot.moisture === 100) return 'bg-blue-300/80';
         const maxRev = Math.max(...plot.potentialCrops.map(c => c.totalRevenue));
         if (maxRev > 10000) return 'bg-emerald-500/90'; // High profit
         if (maxRev > 5000) return 'bg-emerald-300/90';
         return 'bg-gray-400/50'; // Low profit
      }
  };

  return (
    <section id="demo" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <FlickeringGrid 
            squareSize={4}
            gridGap={8}
            color="#228B22"
            maxOpacity={0.4}
            flickerChance={0.2}
        />
      </div>
      
      {/* Background Gradients for depth */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none z-0">
         <div className="absolute top-10 right-10 w-96 h-96 bg-[#228B22] rounded-full blur-[100px]"></div>
         <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-[#228B22] font-semibold tracking-wider uppercase text-sm bg-green-50 px-3 py-1 rounded-full border border-green-100">{t('demo.badge')}</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#121212]">
            {t('demo.title')}
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            {t('demo.desc')}
          </p>
        </div>

        <div className="flex flex-col xl:flex-row gap-8 items-start justify-center">
          
          {/* Map Grid Container */}
          <div className="relative group w-full max-w-[600px] xl:w-auto">
            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl border border-white/50 relative overflow-hidden">
                
                {/* Control Bar */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-2 p-1 bg-gray-200/50 rounded-xl">
                        <button 
                            onClick={() => setViewMode('RISK')}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'RISK' ? 'bg-white shadow text-[#228B22]' : 'text-gray-500'}`}
                        >
                            {t('demo.btn.risk')}
                        </button>
                        <button 
                            onClick={() => setViewMode('REVENUE')}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'REVENUE' ? 'bg-white shadow text-[#228B22]' : 'text-gray-500'}`}
                        >
                            {t('demo.btn.revenue')}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-6 gap-3 w-full max-w-[500px] aspect-square mx-auto relative z-10">
                  {plots.map((plot) => (
                    <motion.div
                      key={plot.id}
                      onClick={() => setSelectedPlot(plot)}
                      whileHover={{ scale: 1.05, zIndex: 10 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        w-full h-full rounded-xl cursor-pointer shadow-sm relative overflow-hidden transition-all duration-300
                        ${getColor(plot)}
                        ${selectedPlot?.id === plot.id ? 'ring-4 ring-[#121212] ring-offset-2' : 'hover:brightness-110'}
                      `}
                    >
                      {selectedPlot?.id === plot.id && (
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 flex justify-between items-center text-xs text-gray-400 font-medium">
                  <span className="flex items-center gap-1"><Map size={14}/> {viewMode === 'RISK' ? 'Satellite + Soil Data' : 'Market + Yield Data'}</span>
                  <span>{t('demo.plot.selected')}{selectedPlot?.id || '-'}</span>
                </div>
            </div>
          </div>

          {/* Analysis Panel (Smart Report) */}
          <div className="w-full xl:w-[500px] min-h-[600px]">
            <AnimatePresence mode="wait">
            {selectedPlot ? (
              <motion.div 
                key={selectedPlot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/90 backdrop-blur-md rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden h-full flex flex-col"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-gray-50 to-white/50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-[#121212]">{t('demo.passport')}{selectedPlot.id}</h3>
                    <div className="flex items-center gap-1 text-xs font-bold bg-gray-200 px-2 py-1 rounded">
                        <Mountain size={12}/> {selectedPlot.altitude}m
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><Wind size={12}/> {t('demo.wind')}: {selectedPlot.windSpeed} m/s</span>
                      <span className="flex items-center gap-1"><Layers size={12}/> {t('demo.soil')}: {selectedPlot.soil.type}</span>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="p-6 space-y-6 flex-1 overflow-y-auto max-h-[600px]">
                  
                  {/* 1. Soil Chemistry */}
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <h4 className="text-sm font-bold flex items-center gap-2 mb-3 text-gray-700">
                          <FlaskConical size={16} className="text-purple-500"/> {t('demo.chem')}
                      </h4>
                      <div className="space-y-3">
                          {/* Nitrogen */}
                          <div className="flex items-center gap-2 text-xs">
                              <span className="w-8 font-bold text-gray-500">N</span>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }} animate={{ width: `${selectedPlot.soil.nitrogen * 100}%` }} 
                                    className={`h-full ${selectedPlot.soil.nitrogen < 0.3 ? 'bg-red-400' : 'bg-green-400'}`} 
                                  />
                              </div>
                              <span className="w-8 text-right">{Math.round(selectedPlot.soil.nitrogen * 100)}%</span>
                          </div>
                          {/* Phosphorus */}
                          <div className="flex items-center gap-2 text-xs">
                              <span className="w-8 font-bold text-gray-500">P</span>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }} animate={{ width: `${selectedPlot.soil.phosphorus * 100}%` }} 
                                    className={`h-full ${selectedPlot.soil.phosphorus < 0.3 ? 'bg-red-400' : 'bg-green-400'}`} 
                                  />
                              </div>
                              <span className="w-8 text-right">{Math.round(selectedPlot.soil.phosphorus * 100)}%</span>
                          </div>
                          {/* Potassium */}
                          <div className="flex items-center gap-2 text-xs">
                              <span className="w-8 font-bold text-gray-500">K</span>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }} animate={{ width: `${selectedPlot.soil.potassium * 100}%` }} 
                                    className={`h-full ${selectedPlot.soil.potassium < 0.3 ? 'bg-red-400' : 'bg-green-400'}`} 
                                  />
                              </div>
                              <span className="w-8 text-right">{Math.round(selectedPlot.soil.potassium * 100)}%</span>
                          </div>
                      </div>
                  </div>

                  {/* 2. Potential Crops */}
                  <div>
                    <h4 className="text-sm font-bold flex items-center gap-2 mb-3 text-gray-700">
                        <Sprout size={16} className="text-[#228B22]"/> {t('demo.revenue')}
                    </h4>
                    <div className="space-y-2">
                        {selectedPlot.potentialCrops.sort((a,b) => b.totalRevenue - a.totalRevenue).slice(0, 3).map((crop, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                                <div>
                                    <div className="text-sm font-bold text-[#121212]">{crop.name}</div>
                                    <div className="text-[10px] text-gray-400">{t('demo.yield')}: {crop.yieldPerHectare} t/ha</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-[#228B22]">${crop.totalRevenue.toLocaleString()}</div>
                                    <div className="text-[10px] text-gray-400">ROI: {Math.round(crop.suitabilityScore * 100)}%</div>
                                </div>
                            </div>
                        ))}
                    </div>
                  </div>
                  
                  {/* 3. Smart Budget Breakdown */}
                  <div className="bg-[#121212] text-white p-5 rounded-2xl relative overflow-hidden">
                     <h4 className="text-[#32CD32] font-bold text-sm mb-4 flex items-center gap-2">
                        <DollarSign size={16}/> {t('demo.budget')}
                     </h4>
                     
                     <div className="space-y-2 text-xs text-gray-400 mb-4 border-b border-gray-700 pb-4">
                        <div className="flex justify-between">
                            <span>Irrigation:</span>
                            <span className="text-white">${selectedPlot.budgetBreakdown.irrigation}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className={`${selectedPlot.soil.nitrogen < 0.4 ? 'text-red-400' : ''}`}>Fertilizers:</span>
                            <span className="text-white">${selectedPlot.budgetBreakdown.fertilizer}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className={`${selectedPlot.altitude > 800 ? 'text-orange-400' : ''}`}>Logistics:</span>
                            <span className="text-white">${selectedPlot.budgetBreakdown.logistics}</span>
                        </div>
                     </div>

                     <div className="flex justify-between items-end">
                        <span className="text-sm font-medium opacity-80">{t('demo.limit')}:</span>
                        <span className="text-3xl font-bold text-white tracking-tight">
                           ${selectedPlot.recommendedBudget.toLocaleString()}
                        </span>
                     </div>
                  </div>

                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="h-full bg-white/50 backdrop-blur-sm rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <Info size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-500 mb-2">{t('demo.empty.title')}</h3>
                <p>{t('demo.empty.desc')}</p>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeatmapDashboard;
