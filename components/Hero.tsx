
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/i18n';

// --- Background Component ---
function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    color: `rgba(15,23,42,${0.1 + i * 0.03})`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-slate-500 opacity-20"
        viewBox="0 0 696 316"
        fill="none"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// --- Magnet Button Component Logic ---
interface Particle {
    id: number;
    initialX: number;
    initialY: number;
}

const MagnetizeButton = ({ 
    children, 
    onClick, 
    className 
}: { 
    children?: React.ReactNode; 
    onClick?: () => void; 
    className?: string; 
}) => {
    const particleCount = 20;
    const [isHovered, setIsHovered] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);
    
    useEffect(() => {
        const newParticles = Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            // Increased radius for wider orbit
            initialX: (Math.random() - 0.5) * 300, 
            initialY: (Math.random() - 0.5) * 200,
        }));
        setParticles(newParticles);
    }, []);

    return (
        <button
            onClick={onClick}
            className={`relative touch-none group isolate ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Particles */}
            {particles.map((p, index) => (
                <motion.div
                    key={index}
                    className={`absolute w-1.5 h-1.5 rounded-full bg-[#32CD32] pointer-events-none z-0`}
                    initial={{ x: p.initialX, y: p.initialY, opacity: 0, scale: 0.5 }}
                    animate={isHovered ? {
                        x: 0,
                        y: 0,
                        opacity: 1,
                        scale: 1.2
                    } : {
                        // When unhovering, they fly to their initial large radius orbit positions
                        // We use a keyframe array to simulate the "orbiting" but the exit transition will be smooth to these points
                        x: [p.initialX, p.initialX * -1, p.initialY, p.initialX],
                        y: [p.initialY, p.initialY * -1, p.initialX, p.initialY],
                        opacity: [0.2, 0.6, 0.2],
                        scale: [0.8, 1.2, 0.8]
                    }}
                    transition={isHovered ? {
                        type: "spring",
                        stiffness: 100,
                        damping: 20, // More damping for smoother arrival
                        mass: 0.5
                    } : {
                        // Slower orbit speed (6-10s)
                        duration: 6 + Math.random() * 4,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        // The initial fly away effect is handled by the layout animation automatically interpolation 
                        // from 0,0 to the start of this keyframe sequence
                    }}
                    style={{
                        left: '50%',
                        top: '50%',
                    }}
                />
            ))}
            
            <span className="relative z-10 w-full flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
};


const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#F3F4F6]">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-sm mb-6 border border-gray-100">
              <span className="w-2 h-2 rounded-full bg-[#32CD32] animate-pulse"></span>
              <span className="text-xs font-semibold text-gray-600 tracking-wide uppercase">{t('hero.badge')}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 text-[#121212]">
              {t('hero.title')} <br/> <span className="text-[#228B22]">{t('hero.subtitle')}</span>.
            </h1>
            
            <p className="text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
              {t('hero.desc')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-stretch pl-4">
              <MagnetizeButton
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="t-btn bg-[#228B22] text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-green-900/20 hover:bg-[#1a6b1a] transition-all min-w-[220px]"
              >
                 {t('hero.btn.analyze')}
                 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </MagnetizeButton>

              <a 
                href="#problem"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="t-btn bg-white text-[#121212] border border-gray-200 px-8 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 min-w-[220px]"
              >
                {t('hero.btn.tech')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
