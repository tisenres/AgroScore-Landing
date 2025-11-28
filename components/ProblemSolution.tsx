
import React from 'react';
import { ShieldCheck, Cpu, Sprout, Mountain, FlaskConical, TrendingUp } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const ProblemSolution: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-t-[3rem] -mt-10 relative z-20 pb-20">
      <section id="problem" className="py-20 container mx-auto px-4 md:px-8">
        <div className="mb-16">
          <span className="text-[#228B22] font-semibold tracking-wider uppercase text-sm">{t('problem.badge')}</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 text-[#121212]">
            {t('problem.title')} <br/> {t('problem.subtitle')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="t-card p-8 bg-gray-50 border border-transparent hover:border-red-200 transition-colors">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6">
              <FlaskConical size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('problem.card1.title')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('problem.card1.desc')}
            </p>
          </div>

          <div className="t-card p-8 bg-gray-50 border border-transparent hover:border-orange-200 transition-colors">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
              <Mountain size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('problem.card2.title')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('problem.card2.desc')}
            </p>
          </div>

          <div className="t-card p-8 bg-gray-50 border border-transparent hover:border-yellow-200 transition-colors">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 mb-6">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('problem.card3.title')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('problem.card3.desc')}
            </p>
          </div>
        </div>
      </section>

      <section id="solution" className="py-20 bg-[#121212] text-white rounded-[3rem] mx-4 md:mx-8">
        <div className="container mx-auto px-4 md:px-12">
          <div className="mb-16 md:w-2/3">
             <span className="text-[#32CD32] font-semibold tracking-wider uppercase text-sm">{t('solution.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6">
              {t('solution.title')}
            </h2>
            <p className="text-gray-400 text-lg">
              {t('solution.desc')}
            </p>
          </div>

          {/* Flowchart Visualization */}
          <div className="relative py-10">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
              
              {/* Step 1: Input Data */}
              <div className="w-full max-w-[280px] p-6 bg-[#2C2C2C] rounded-2xl border border-gray-700 relative">
                <div className="absolute -top-3 left-6 bg-[#32CD32] text-black text-xs font-bold px-2 py-1 rounded">INPUTS</div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div> {t('solution.input.npk')}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div> {t('solution.input.topo')}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div> {t('solution.input.market')}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div> {t('solution.input.drought')}
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block h-0.5 w-16 bg-gray-600 relative shrink-0">
                 <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-gray-600 rotate-45"></div>
              </div>
              <div className="lg:hidden w-0.5 h-12 bg-gray-600"></div>

              {/* Step 2: Engine */}
              <div className="w-full max-w-[280px] p-6 bg-[#228B22] rounded-2xl shadow-[0_0_30px_rgba(34,139,34,0.3)] text-center relative z-10">
                <Cpu className="w-10 h-10 mx-auto mb-3 text-white" />
                <h4 className="text-xl font-bold mb-1">AgroScore Engine</h4>
                <p className="text-xs text-green-100 opacity-80">LightGBM + Agronomy Rules</p>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-sm font-bold">Yield Prediction × Market Price</p>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block h-0.5 w-16 bg-gray-600 relative shrink-0">
                 <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-gray-600 rotate-45"></div>
              </div>
               <div className="lg:hidden w-0.5 h-12 bg-gray-600"></div>

              {/* Step 3: Result */}
              <div className="w-full max-w-[280px] p-6 bg-white text-black rounded-2xl relative">
                 <div className="absolute -top-3 right-6 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">OUTPUT</div>
                 <div className="flex items-start gap-3 mb-4">
                   <ShieldCheck className="text-[#228B22] shrink-0" />
                   <div>
                     <h4 className="font-bold text-sm">{t('solution.output.budget')}</h4>
                     <p className="text-xs text-gray-500">{t('solution.output.budget_desc')}</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <Sprout className="text-[#32CD32] shrink-0" />
                   <div>
                     <h4 className="font-bold text-sm">{t('solution.output.rec')}</h4>
                     <p className="text-xs text-gray-500">{t('solution.output.rec_desc')}</p>
                   </div>
                 </div>
              </div>

            </div>
          </div>
          
          <div className="mt-12 p-6 rounded-2xl bg-[#2C2C2C] border border-gray-700 max-w-4xl mx-auto">
            <h4 className="text-[#32CD32] font-bold mb-2 flex items-center gap-2">
              <span className="bg-[#32CD32] text-black text-xs px-2 py-0.5 rounded">XAI</span>
              {t('solution.xai.title')}
            </h4>
            <p className="text-gray-400 text-sm">
              <span className="italic text-white"> 
                {t('solution.xai.desc')}
              </span>
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ProblemSolution;
