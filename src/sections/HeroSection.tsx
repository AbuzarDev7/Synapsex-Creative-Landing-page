import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ScrambleIn } from '../components/ScrambleIn';

interface HeroSectionProps {
  setEntranceComplete: (val: boolean) => void;
  entranceComplete: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setEntranceComplete, entranceComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isSeeking, setIsSeeking] = useState(false);
  const targetTimeRef = useRef<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEntranceComplete(true);
    }, 800);
    return () => clearTimeout(timer);
  }, [setEntranceComplete]);

  // Video scrub logic
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleSeeked = () => {
      setIsSeeking(false);
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.05) {
        performSeek();
      }
    };

    const performSeek = () => {
      if (!isSeeking && video) {
        setIsSeeking(true);
        video.currentTime = targetTimeRef.current;
      }
    };

    video.addEventListener('seeked', handleSeeked);

    let lastMouseX = -1;
    const handleMouseMove = (e: MouseEvent) => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (lastMouseX === -1) {
        lastMouseX = e.clientX;
        return;
      }
      
      const deltaX = e.clientX - lastMouseX;
      lastMouseX = e.clientX;
      
      const sensitivity = 0.8;
      const deltaTime = (deltaX / window.innerWidth) * video.duration * sensitivity;
      
      let newTime = targetTimeRef.current + deltaTime;
      newTime = Math.max(0, Math.min(newTime, video.duration));
      
      targetTimeRef.current = newTime;
      performSeek();
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isSeeking]);

  return (
    <section className="relative w-full h-[100dvh] flex flex-col justify-end overflow-hidden px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12 bg-black">
      {/* Video Background */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        muted
        playsInline
      />

      {/* Dot grid overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-5"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      />

      {/* Large background watermark text */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" style={{ top: '50px' }}>
        <h2 
          className="font-['Anton_SC'] uppercase opacity-10"
          style={{
            fontSize: 'clamp(120px, 30vw, 521px)',
            letterSpacing: '-4px',
            background: 'radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          TRANSCENDENCE
        </h2>
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between w-full mt-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: entranceComplete ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-white font-light leading-[0.95] tracking-[-0.03em] text-[clamp(40px,10vw,100px)]">
            <ScrambleIn text="Brain" delay={200} triggered={entranceComplete} />
            <br />
            <ScrambleIn text="And Body" delay={500} triggered={entranceComplete} />
          </h1>
          <motion.p 
            className="max-w-sm text-[13px] sm:text-[15px] text-white/60 leading-relaxed"
            initial={{ y: 25, opacity: 0 }}
            animate={entranceComplete ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.215, 0.610, 0.355, 1.000] }}
          >
            Built at the intersection of neuroscience and artificial intelligence. SynapseX continuously maps neural pathways, cognitive load, and physiological states into a single adaptive intelligence layer.
          </motion.p>
        </div>

        <h1 className="text-white font-light leading-[0.95] tracking-[-0.03em] text-[clamp(40px,10vw,100px)] text-left md:text-right">
          <ScrambleIn text="One" delay={700} triggered={entranceComplete} />
          <br />
          <ScrambleIn text="Network" delay={1000} triggered={entranceComplete} />
        </h1>
      </motion.div>
    </section>
  );
};
