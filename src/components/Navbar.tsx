import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SynapseXLogo } from './SynapseXLogo';
import { SquashHamburger } from './SquashHamburger';
import { ScrambleText } from './ScrambleText';

interface NavbarProps {
  entranceComplete: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ entranceComplete }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [hoveredDownload, setHoveredDownload] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const springConfig = { type: 'spring' as const, stiffness: 350, damping: 28 };

  const scrollToMetrics = () => {
    window.scrollTo({ top: window.innerHeight * 2, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const scrollToAbout = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full h-20 z-50 px-4 sm:px-6 md:px-8 flex items-center justify-between pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center gap-2 pointer-events-auto">
        <AnimatePresence>
          {(!menuOpen || !isMobile) && (
            <motion.div
              className="h-9 sm:h-12 bg-white/15 backdrop-blur-md rounded-[10px] sm:rounded-[14px] flex items-center justify-center cursor-pointer text-white overflow-hidden origin-left"
              style={{ paddingLeft: isMobile ? '14px' : '20px', paddingRight: isMobile ? '14px' : '20px' }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
              whileTap={{ scale: 0.98 }}
              initial={{ width: 0, opacity: 0, paddingLeft: 0, paddingRight: 0 }}
              animate={{ width: 'auto', opacity: 1, paddingLeft: isMobile ? 14 : 20, paddingRight: isMobile ? 14 : 20 }}
              exit={{ width: 0, opacity: 0, paddingLeft: 0, paddingRight: 0, margin: 0 }}
              transition={springConfig}
            >
              <div className="flex items-center gap-2">
                <SynapseXLogo className="w-[14px] h-[14px] sm:w-[18px] sm:h-[18px]" />
                <span className="text-[13px] sm:text-[16px] font-medium tracking-tight whitespace-nowrap">SynapseX</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="h-9 sm:h-12 rounded-[10px] sm:rounded-[14px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
          animate={{
            width: menuOpen ? (isMobile ? 'calc(100vw - 110px)' : 290) : (isMobile ? 36 : 48),
          }}
          transition={springConfig}
        >
          <div className="flex items-center w-full h-full pl-[2px] sm:pl-1.5">
            <div
              className={`flex items-center justify-center rounded-[8px] sm:rounded-[11px] cursor-pointer bg-white/10 hover:bg-white/20 transition-colors shrink-0 ${menuOpen ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-8 h-8 sm:w-11 sm:h-11'}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <SquashHamburger isOpen={menuOpen} onClick={() => {}} />
            </div>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="flex items-center gap-4 sm:gap-6 px-4 whitespace-nowrap"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <button
                    onMouseEnter={() => setHoveredLink('about')}
                    onMouseLeave={() => setHoveredLink(null)}
                    onClick={scrollToAbout}
                    className="text-[13px] sm:text-[16px] font-normal text-white/85 hover:text-white transition-colors"
                  >
                    <ScrambleText text="About" isHovered={hoveredLink === 'about'} />
                  </button>
                  <button
                    onMouseEnter={() => setHoveredLink('metrics')}
                    onMouseLeave={() => setHoveredLink(null)}
                    onClick={scrollToMetrics}
                    className="text-[13px] sm:text-[16px] font-normal text-white/85 hover:text-white transition-colors"
                  >
                    <ScrambleText text="Metrics" isHovered={hoveredLink === 'metrics'} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <motion.button
        className="h-9 sm:h-12 px-3.5 sm:px-6 bg-white rounded-full text-black flex items-center justify-center gap-2 cursor-pointer pointer-events-auto shrink-0"
        whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
        whileTap={{ scale: 0.97 }}
        onMouseEnter={() => setHoveredDownload(true)}
        onMouseLeave={() => setHoveredDownload(false)}
      >
        <i className="bi bi-apple text-[14px] sm:text-[16px]"></i>
        <span className="text-[13px] sm:text-[16px] font-medium hidden sm:block">
          <ScrambleText text="Download" isHovered={hoveredDownload} />
        </span>
        <span className="text-[13px] sm:text-[16px] font-medium sm:hidden">
          Download
        </span>
      </motion.button>
    </motion.nav>
  );
};
