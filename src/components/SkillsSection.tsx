import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code, Layout, Server, Database, Wrench, Cpu } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return <Code className="w-5 h-5 text-[#E86B2C]" />;
      case 1: return <Layout className="w-5 h-5 text-[#E86B2C]" />;
      case 2: return <Server className="w-5 h-5 text-[#E86B2C]" />;
      case 3: return <Database className="w-5 h-5 text-[#E86B2C]" />;
      case 4: return <Wrench className="w-5 h-5 text-[#E86B2C]" />;
      case 5: return <Cpu className="w-5 h-5 text-[#E86B2C]" />;
      default: return <Code className="w-5 h-5 text-[#E86B2C]" />;
    }
  };

  return (
    <section id="skills" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-color)]">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-12">
        <span className="w-8 h-[2px] bg-[#E86B2C]"></span>
        <h2 className="text-xs md:text-sm font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
          TECHNICAL SKILLS
        </h2>
        <div className="flex-1 h-[1px] bg-[var(--border-color)]"></div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <h3 className="text-3xl sm:text-5xl font-heading font-bold text-[var(--text-primary)]">
          Tools I work with.
        </h3>
        <p className="text-sm text-[var(--text-secondary)] max-w-md font-body">
          Carefully selected languages, frameworks, databases, and tooling used to build reliable and efficient digital systems.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.skills.map((group, idx) => (
          <div
            key={group.title}
            className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6 shadow-xs hover:border-[#E86B2C]/50 transition-colors flex flex-col justify-between"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border-color)]">
              {getCategoryIcon(idx)}
              <h4 className="font-heading font-bold text-sm tracking-wider text-[var(--text-primary)]">
                {group.title}
              </h4>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-primary)] rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
