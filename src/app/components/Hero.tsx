import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { scrollToSection } from './Utils';
import { useState, useEffect } from 'react';

export function Hero() {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowScrollIndicator(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleButtonClick = (section: string) => {
    setShowScrollIndicator(false);
    scrollToSection(section);
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-16 md:py-24 relative">
      <div className="max-w-4xl w-full">
        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-lg text-slate-600">
                Hi, my name is
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-blue-600 pb-4">
                James Carnegie
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-slate-700">
              Software Engineer
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
            <span className="font-medium text-slate-700">
              B.S. Computer Science
            </span>
            <span className="text-slate-300">|</span>
            <span>University of Central Florida</span>
            <span className="text-slate-300">|</span>
            <span>Class of 2028</span>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            I'm a student, studying and trying to prepare for my future in machine learning and systems engineering.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2 cursor-pointer" onClick={() => handleButtonClick('experience')}>
              View My Work
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="cursor-pointer" onClick={() => handleButtonClick('about')}>
              Get In Touch
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 transition-opacity duration-300 ${
        showScrollIndicator ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <div className="size-6 rounded-full border-2 border-slate-300 flex items-center justify-center">
          <div className="size-1.5 rounded-full bg-slate-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}