
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import HeatmapDashboard from './components/HeatmapDashboard';
import TechStack from './components/TechStack';
import Team from './components/Team';
import Roadmap from './components/Roadmap';
import BusinessROI from './components/BusinessROI';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import Documentation from './components/Documentation';
import { LanguageProvider } from './lib/i18n';

type ViewState = 'landing' | 'privacy' | 'docs';

function App() {
  const [view, setView] = useState<ViewState>('landing');

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar onNavigate={(v) => setView(v)} />
        <main className="flex-grow">
          {view === 'landing' && (
            <>
              <Hero />
              <ProblemSolution />
              <HeatmapDashboard />
              <TechStack />
              <Team />
              <Roadmap />
              <BusinessROI />
              <CallToAction />
            </>
          )}
          {view === 'privacy' && <PrivacyPolicy />}
          {view === 'docs' && <Documentation />}
        </main>
        <Footer onNavigate={(v) => setView(v)} />
      </div>
    </LanguageProvider>
  );
}

export default App;
