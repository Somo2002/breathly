import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg font-sans selection:bg-neon-lime selection:text-black">
      {/* Navigation - Minimal */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 md:py-8 flex justify-between items-center bg-gradient-to-b from-dark-bg/80 to-transparent backdrop-blur-sm">
        <div className="font-display font-black text-xs md:text-sm tracking-[0.2em] uppercase flex items-center gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-neon-lime rounded-full shadow-[0_0_8px_#BFFF00]"></div>
          <span className="text-white">BREATHLY</span>
        </div>
        <div className="flex-1" />

        <a 
          href="https://t.me/nofap65" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-neon-lime text-black px-4 md:px-6 py-2 rounded-full font-bold text-[9px] md:text-[10px] tracking-widest hover:scale-105 transition-transform active:scale-95 uppercase text-center inline-block"
        >
          START NOW
        </a>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 md:pt-40 pb-16 md:pb-20 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-8 md:space-y-10 z-10">
            <FadeIn>
              <div className="inline-block px-3 py-1 bg-neon-lime text-black font-accent font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em] mb-4">
                Guided Mindfulness & Meditation
              </div>
              <h1 className="font-display font-black text-6xl sm:text-7xl md:text-[120px] leading-[0.85] tracking-tighter uppercase">
                <span className="block text-white">
                  <a href="https://t.me/nofap65" target="_blank" rel="noopener noreferrer" className="hover:text-neon-lime transition-colors">BREATHLY.</a>
                </span>
                <span className="block text-neon-lime text-glow">RELAX.</span>
                <span className="block text-white">HEAL.</span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="max-w-md space-y-6 md:space-y-8">
                <p className="text-xs md:text-sm opacity-60 leading-relaxed font-medium">
                  Calm your mind. Reduce daily stress. Feel better through our high-frequency meditation architecture.
                </p>
                <a 
                  href="https://t.me/nofap65" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center md:justify-start gap-3 bg-transparent border-2 border-neon-lime text-neon-lime px-8 md:px-10 py-4 md:py-5 rounded-full font-black text-xs md:text-sm tracking-[0.3em] uppercase hover:bg-neon-lime hover:text-black transition-all"
                >
                  START MEDITATION
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -top-24 -left-24 w-64 md:w-96 h-64 md:h-96 bg-neon-lime/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-neon-lime/3 rounded-full blur-[100px] md:blur-[120px] pointer-events-none" />
      </section>

      {/* 3 Steps Section */}
      <section id="steps" className="py-20 md:py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* 3 Steps Section */}
          {["01", "02", "03"].map((step, idx) => {
            const items = [
              {
                title: "BREATHE",
                text: "Practice simple breathing routines daily designed to calm the nervous system instantly."
              },
              {
                title: "MEDITATE",
                text: "Follow curated sessions for inner focus led by world-class experts across all disciplines."
              },
              {
                title: "TRANSFORM",
                text: "Achieve a balanced state of being and build lasting mental resilience for modern life."
              }
            ];
            const item = items[idx];
            return (
              <div key={idx}>
                <FadeIn delay={idx * 0.1}>
                  <div className="space-y-4 group">
                    <div className="text-neon-lime font-accent font-bold text-xs uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                      {step}
                    </div>
                    <h3 className="font-display font-bold text-xs tracking-[0.2em] text-white uppercase">{item.title}</h3>
                    <p className="text-[11px] opacity-40 leading-relaxed group-hover:opacity-60 transition-opacity">{item.text}</p>
                  </div>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </section>



      {/* Final Section */}
      <section id="final" className="py-32 md:py-40 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-neon-lime/10 to-transparent -z-10" />
        <FadeIn>
          <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
            <h2 className="font-display font-black text-5xl sm:text-7xl md:text-[120px] leading-none text-white uppercase tracking-tighter">
              TAKE A <span className="text-neon-lime text-glow">DEEP BREATH</span>. <br />
              BEGIN TODAY.
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a 
                href="https://t.me/nofap65" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-3 bg-transparent border-2 border-neon-lime text-neon-lime px-8 md:px-12 py-5 md:py-6 rounded-full font-black text-lg md:text-xl tracking-[0.3em] uppercase hover:bg-neon-lime hover:text-black transition-all w-full md:w-auto"
              >
                START MEDITATION
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-2" />
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 md:gap-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-neon-lime rounded-full"></div>
            <div className="font-display font-black text-[10px] md:text-xs tracking-[0.3em] text-white">BREATHLY</div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-white/40 font-accent font-bold text-[8px] md:text-[9px] uppercase tracking-widest">
            <a href="#" className="hover:text-neon-lime transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neon-lime transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neon-lime transition-colors">Cookie Info</a>
          </div>
          <div className="text-white/20 text-[8px] md:text-[9px] font-bold tracking-widest uppercase">© 2026 BREATHLY CORP</div>
        </div>
      </footer>
    </div>
  );
}
