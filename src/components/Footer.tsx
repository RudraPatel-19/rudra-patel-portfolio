import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Left Connect / Socials */}
        <div className="flex items-center gap-6">
          <span className="text-xs font-heading font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Let's connect
          </span>
          <div className="flex items-center gap-4">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              aria-label="Email"
              className="text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Closing Line matching reference image */}
        <div className="flex items-center gap-3 text-xs md:text-sm font-heading font-medium text-[var(--text-secondary)]">
          <span>Building a safer, smarter and kinder digital world.</span>
          <span className="w-2 h-2 rounded-full bg-[#E86B2C] inline-block"></span>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[var(--border-color)]/60 flex flex-col sm:flex-row justify-between items-center text-xs text-[var(--text-secondary)] font-heading">
        <span>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</span>
        <span>Software & Systems Developer Portfolio</span>
      </div>
    </footer>
  );
};
