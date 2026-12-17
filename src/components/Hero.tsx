import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onExploreWork: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenResume }) => {
  return (
    <section id="home" className="pt-24 sm:pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-[var(--text-secondary)] uppercase font-heading">
            <span>SOFTWARE DEVELOPER</span>
            <span>·</span>
            <span>INDIA</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-[var(--text-primary)] leading-[1.06]">
            I build software that solves real problems<span className="text-[#E86B2C]">.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl font-body leading-relaxed">
            Interested in software engineering, AI and building useful digital products for a better tomorrow.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onExploreWork}
              className="flex items-center gap-2 px-6 py-3.5 bg-[#E86B2C] text-white font-medium rounded-lg hover:bg-[#d05c22] transition-colors shadow-xs cursor-pointer group text-sm font-heading"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-6 py-3.5 bg-transparent border border-[var(--border-color)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer text-sm font-heading"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 text-[var(--text-secondary)]" />
            </button>
          </div>
        </div>

        {/* Right Column: Portrait & Orange Circle */}
        <div className="lg:col-span-5 relative flex justify-center items-center pt-6 lg:pt-0">
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] flex items-center justify-center">
            
            {/* Large Orange Circular Background Shape */}
            <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] bg-[#E86B2C] rounded-full bottom-2 right-2 z-0 opacity-95"></div>

            {/* Handwritten Annotation */}
            <div className="absolute -top-4 right-2 sm:right-0 z-20 bg-[var(--card-bg)] border border-[var(--border-color)] px-4 py-2 rounded-xl shadow-xs rotate-3">
              <p className="font-heading text-sm md:text-base font-semibold text-[var(--text-primary)] tracking-wide">
                Code. Create. Innovate.
              </p>
            </div>

            {/* Photograph Container */}
            <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-md">
              <img
                src={portfolioData.personal.portraitUrl}
                alt="Rudra Patel portrait"
                className="w-full h-full object-cover object-center filter contrast-105"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Date Label & Thin Divider */}
      <div className="mt-16 pt-6 border-t border-[var(--border-color)] flex items-center justify-between text-xs md:text-sm text-[var(--text-secondary)] font-medium font-heading">
        <span>SOFTWARE & SYSTEMS PORTFOLIO</span>
        <span>2026 — 2027</span>
      </div>
    </section>
  );
};
