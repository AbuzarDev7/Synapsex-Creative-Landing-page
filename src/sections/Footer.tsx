import React from 'react';
import { SynapseXLogo } from '../components/SynapseXLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-black overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Left: video */}
        <div className="relative h-[300px] md:h-auto md:flex-1 overflow-hidden">
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4"
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        {/* Right: content */}
        <div className="flex flex-col justify-between p-10 sm:p-16 md:flex-1">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <SynapseXLogo className="w-[18px] h-[18px] text-white/70" />
              <span className="text-[15px] font-medium text-white/70 tracking-tight">SynapseX</span>
            </div>
            <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
              The next evolution of human-machine interaction. Built for those who refuse to be limited by biology alone.
            </p>
          </div>
          <p className="text-white/25 text-[12px] mt-12">
            &copy; 2026 SynapseX Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
