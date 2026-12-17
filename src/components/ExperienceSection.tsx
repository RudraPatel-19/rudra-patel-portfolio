import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Briefcase } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-color)]">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-12">
        <span className="w-8 h-[2px] bg-[#E86B2C]"></span>
        <h2 className="text-xs md:text-sm font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
          EDUCATION & EXPERIENCE
        </h2>
        <div className="flex-1 h-[1px] bg-[var(--border-color)]"></div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <h3 className="text-3xl sm:text-5xl font-heading font-bold text-[var(--text-primary)]">
          Timeline & background.
        </h3>
        <p className="text-sm text-[var(--text-secondary)] max-w-md font-body">
          Academic foundation and practical development milestones shaping my engineering path.
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 md:pl-8 border-l-2 border-[var(--border-color)] space-y-12">
        {portfolioData.timeline.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node Icon */}
            <div className="absolute -left-[33px] md:-left-[41px] top-0 w-8 h-8 rounded-full bg-[var(--card-bg)] border-2 border-[var(--border-color)] flex items-center justify-center text-[#E86B2C] group-hover:border-[#E86B2C] transition-colors">
              {item.type === 'education' ? (
                <GraduationCap className="w-4 h-4" />
              ) : (
                <Briefcase className="w-4 h-4" />
              )}
            </div>

            {/* Content Box */}
            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6 shadow-xs hover:border-[#E86B2C]/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold tracking-wider text-[#E86B2C] uppercase">
                  {item.period}
                </span>
                <span className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-secondary)] px-2.5 py-1 rounded">
                  {item.location}
                </span>
              </div>

              <h4 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-1">
                {item.title}
              </h4>
              <p className="text-sm font-semibold text-[var(--text-secondary)] mb-4">
                {item.institutionOrCompany}
              </p>
              <p className="text-sm text-[var(--text-secondary)] font-body leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
