import React from 'react';
import { motion } from 'framer-motion';

export const ArchitectureSection: React.FC = () => {
  const layers = [
    { label: 'Layer 1', name: 'Capture' },
    { label: 'Layer 2', name: 'Process' },
    { label: 'Layer 3', name: 'Interface' },
  ];

  return (
    <section className="relative w-full min-h-[100dvh] bg-black flex flex-col items-center justify-center px-6 py-32">
      <div className="max-w-3xl w-full text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
        >
          <h4 className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-8">
            Architecture
          </h4>
          <h2 className="text-white font-light text-[clamp(28px,6vw,56px)] leading-[1.15] tracking-[-0.02em] mb-10">
            Three layers. Zero friction.
          </h2>
          <p className="text-white/45 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto">
            Sensor layer captures raw bioelectric signals. Processing layer isolates intent. Interface layer delivers structured output to any connected system.
          </p>
        </motion.div>

        <motion.div
          className="mt-20 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          {layers.map((layer, i) => (
            <div
              key={i}
              className="max-w-md w-full h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6 bg-white/5 backdrop-blur-sm"
            >
              <span className="text-white/30 text-[12px] tracking-[0.15em] uppercase">{layer.label}</span>
              <span className="text-white text-[16px] sm:text-[18px] font-light">{layer.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
