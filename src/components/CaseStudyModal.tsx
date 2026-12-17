import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, AlertTriangle } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-y-auto flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-[var(--card-bg)]/95 backdrop-blur-md px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 bg-[#E86B2C]/10 text-[#E86B2C] text-xs font-bold rounded">
              PROJECT {project.number}
            </span>
            <h3 className="text-xl font-heading font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-10 space-y-8 font-body">
          
          {/* Category & Hero Image */}
          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-wider text-[#E86B2C] uppercase block">
              {project.category}
            </span>
            <p className="text-xl sm:text-2xl font-heading font-medium text-[var(--text-primary)] leading-snug">
              {project.shortDesc}
            </p>
            
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)]">
              <img
                src={project.previewImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 rounded-xl space-y-3">
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Problem Statement
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 rounded-xl space-y-3">
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Proposed Solution
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* My Contribution */}
          <div className="space-y-3 p-6 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)]">
              My Contribution & Engineering Role
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.contribution}
            </p>
          </div>

          {/* Technology Stack */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#E86B2C]" />
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-primary)] rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#E86B2C]" />
              Main Features & Showcase
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <div key={idx} className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg flex items-start gap-3 text-sm text-[var(--text-primary)]">
                  <span className="w-5 h-5 rounded-full bg-[#E86B2C]/10 text-[#E86B2C] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)]">
                Development Challenges
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.challenges}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)]">
                Current Implementation Status
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.status}
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="pt-6 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--border-color)]/50 transition-colors text-sm"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Repository</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#E86B2C] text-white font-medium rounded-lg hover:bg-[#d05c22] transition-colors text-sm"
              >
                <span>Live Demo / Source</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
