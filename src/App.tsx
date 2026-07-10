import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { CinematicTextSection } from './sections/CinematicTextSection';
import { MetricsSection } from './sections/MetricsSection';
import { TechnologySection } from './sections/TechnologySection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { Footer } from './sections/Footer';

function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);

  useEffect(() => {
    // Optional: initialize lenis smooth scroll
    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch (e) {
        // Lenis not available, skip
      }
    };
    initLenis();
  }, []);

  return (
    <div style={{ fontFamily: '"Space Mono", monospace' }} className="bg-black text-white">
      <Navbar entranceComplete={entranceComplete} />
      <HeroSection
        entranceComplete={entranceComplete}
        setEntranceComplete={setEntranceComplete}
      />
      <CinematicTextSection />
      <MetricsSection />
      <TechnologySection />
      <ArchitectureSection />
      <Footer />
    </div>
  );
}

export default App;
