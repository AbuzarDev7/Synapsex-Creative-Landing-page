import React from 'react';
import { motion } from 'framer-motion';

interface SquashHamburgerProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}

export const SquashHamburger: React.FC<SquashHamburgerProps> = ({ isOpen, onClick, className = '' }) => {
  const springConfig = { type: 'spring' as const, stiffness: 300, damping: 20 };

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col justify-center items-center ${className}`}
      aria-label="Toggle menu"
    >
      <div className="relative w-[15px] h-[10px] sm:w-[18px] sm:h-[12px] flex items-center justify-center">
        {/* Top bar */}
        <motion.span
          className="absolute w-full bg-white block h-[1.2px] sm:h-[1.5px]"
          initial={false}
          animate={isOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
          transition={springConfig}
        />
        {/* Middle bar */}
        <motion.span
          className="absolute w-full bg-white block h-[1.2px] sm:h-[1.5px]"
          initial={false}
          animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1, y: 0 }}
          transition={springConfig}
        />
        {/* Bottom bar */}
        <motion.span
          className="absolute w-full bg-white block h-[1.2px] sm:h-[1.5px]"
          initial={false}
          animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
          transition={springConfig}
        />
      </div>
    </button>
  );
};
