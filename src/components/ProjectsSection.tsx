import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData, Project } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-10 gap-4">
        <div className="flex items-center gap-4 flex-1">
          <span className="w-8 h-[2px] bg-[#E86B2C]"></span>
          <h2 className="text-xs md:text-sm font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            SELECTED WORK
          </h2>
          <div className="flex-1 h-[1px] bg-[var(--border-color)]"></div>
        </div>
        <button
          onClick={() => {
            const first = portfolioData.projects[0];
            if (first) onSelectProject(first);
          }}
          className="hidden sm:flex items-center gap-1.5 text-xs font-heading font-semibold text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors shrink-0"
        >
          <span>View All Projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {portfolioData.projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl overflow-hidden shadow-xs hover:border-[#E86B2C]/60 transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Project Image Preview */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
              <img
                src={project.previewImage}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
              />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-heading font-bold text-[var(--text-primary)] tracking-wide block">
                  {project.number} / <span className="text-[#E86B2C]">{project.title}</span>
                </span>
                <p className="text-xs font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  {project.category}
                </p>
                <p className="text-sm text-[var(--text-secondary)] font-body leading-relaxed pt-1">
                  {project.shortDesc}
                </p>
              </div>

              {/* View Project Link */}
              <div className="pt-4 border-t border-[var(--border-color)]/60 flex items-center justify-between text-xs font-heading font-bold text-[var(--text-primary)] group-hover:text-[#E86B2C]">
                <span>View Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
