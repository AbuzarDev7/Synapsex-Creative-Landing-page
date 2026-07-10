import React from 'react';
import { motion } from 'framer-motion';

export const MetricsSection: React.FC = () => {
  const metrics = [
    { value: '2.4ms', label: 'Synaptic Latency' },
    { value: '99.7%', label: 'Signal Accuracy' },
    { value: '140B', label: 'Neural Parameters' },
  ];

  return (
    <section className="relative w-full min-h-[100dvh] bg-black overflow-hidden flex items-center justify-center">
      <video
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 pt-32 pb-32 px-6 max-w-6xl w-full">
        <motion.h3
          className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
        >
          Performance Metrics
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <h2 className="text-white text-[clamp(48px,10vw,96px)] font-light tracking-[-0.04em] leading-none">
                {metric.value}
              </h2>
              <p className="text-white/40 text-[13px] sm:text-[15px] mt-4 tracking-wide">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
