import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-color)]">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-12">
        <span className="w-8 h-[2px] bg-[#E86B2C]"></span>
        <h2 className="text-xs md:text-sm font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
          A LITTLE CONTEXT
        </h2>
        <div className="flex-1 h-[1px] bg-[var(--border-color)]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Headline */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-3xl sm:text-5xl font-heading font-bold text-[var(--text-primary)] leading-tight">
            Curiosity leads. Engineering follows.
          </h3>
          
          {/* Editorial Photo Accent */}
          <div className="relative w-48 h-48 rounded-xl overflow-hidden border border-[var(--border-color)] shadow-xs hidden sm:block">
            <img
              src={portfolioData.personal.portraitUrl}
              alt="Rudra Patel portrait detail"
              className="w-full h-full object-cover filter contrast-105"
            />
          </div>
        </div>

        {/* Right Description & Details */}
        <div className="lg:col-span-7 space-y-6 text-base md:text-lg text-[var(--text-secondary)] font-body leading-relaxed">
          <p>
            I am a software development student interested in building systems that connect technology with practical problems. My work spans application development, intelligent systems and the engineering decisions behind reliable digital products.
          </p>
          <p>
            Currently studying Computer Engineering at LDRP Institute of Technology and Research (Kadi Sarva Vishwavidyalaya), I focus on writing maintainable code, exploring machine learning integrations, and understanding how robust backend architecture enables seamless user experiences.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--border-color)]">
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider">Education</h4>
              <p className="text-sm text-[var(--text-secondary)]">
                B.Tech in Computer Engineering<br />
                LDRP-ITR / KSV University<br />
                2023 — 2027 (Expected)
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider">Focus Areas</h4>
              <p className="text-sm text-[var(--text-secondary)]">
                Full-Stack Development<br />
                AI & Intelligent Systems<br />
                Offline-First & Mobile Apps
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
