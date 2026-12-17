import React from 'react';
import { X, Download, GraduationCap, Briefcase, Code, Mail, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadText = () => {
    const resumeText = `
RUDRA PATEL
Software Developer & Computer Engineering Student
Email: ${portfolioData.personal.email}
GitHub: ${portfolioData.personal.github}
LinkedIn: ${portfolioData.personal.linkedin}

--------------------------------------------------
SUMMARY
--------------------------------------------------
Software development student interested in building systems that connect technology with practical problems. Experience in full-stack web development, intelligent systems, and offline-first mobile utilities.

--------------------------------------------------
EDUCATION
--------------------------------------------------
B.Tech in Computer Engineering
LDRP Institute of Technology and Research / Kadi Sarva Vishwavidyalaya
Gandhinagar, Gujarat, India (2023 — 2027 Expected)

--------------------------------------------------
TECHNICAL SKILLS
--------------------------------------------------
Programming: Java, Python, JavaScript, TypeScript
Frontend: React, Next.js, HTML, CSS, Tailwind CSS
Backend: Node.js, REST APIs, Express
Database: MySQL, MongoDB, Firebase
Tools: Git, GitHub, Cursor, Linux
AI & Intelligent Systems: Machine Learning fundamentals, AI integration, Intelligent application development

--------------------------------------------------
SELECTED PROJECTS
--------------------------------------------------
1. SafeHer - AI Women's Safety Mobile Application
- Offline-first emergency support and smart route navigation.
- Built with React Native, TypeScript, Firebase, Node.js.

2. SmartHealth - Healthcare Management System
- Digital management system exploring intelligent forecasting and inventory workflows.
- Built with React, Node.js, Express, MongoDB, Python.

3. Disaster Rescue Management - IoT Mapping & Emergency Systems
- Technology-driven rescue coordination bringing survivor location and field units into one operational view.
- Built with React, Leaflet.js, Node.js, WebSockets.
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Rudra_Patel_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[var(--card-bg)]/95 backdrop-blur-md px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <div>
            <h3 className="text-xl font-heading font-bold text-[var(--text-primary)]">
              Rudra Patel — Curriculum Vitae
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">Computer Engineering Student & Software Developer</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 space-y-8 font-body text-sm text-[var(--text-secondary)]">
          
          {/* Contact summary */}
          <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-[var(--border-color)] text-xs text-[var(--text-primary)]">
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#E86B2C]" /> {portfolioData.personal.email}</span>
            <span className="flex items-center gap-1.5"><Github className="w-3.5 h-3.5 text-[#E86B2C]" /> RudraPatel-19</span>
            <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-[#E86B2C]" /> rudra-patel19</span>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#E86B2C]" />
              Education
            </h4>
            <div className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl space-y-1">
              <div className="flex justify-between items-center font-bold text-[var(--text-primary)]">
                <span>B.Tech in Computer Engineering</span>
                <span className="text-xs text-[#E86B2C]">2023 — 2027 (Expected)</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">LDRP Institute of Technology and Research / Kadi Sarva Vishwavidyalaya, Gandhinagar</p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-2">
              <Code className="w-4 h-4 text-[#E86B2C]" />
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {portfolioData.skills.map((s) => (
                <div key={s.title} className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg">
                  <span className="font-bold text-[var(--text-primary)] text-xs block mb-1">{s.title}</span>
                  <span className="text-xs text-[var(--text-secondary)]">{s.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Summary */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-[var(--text-primary)] uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#E86B2C]" />
              Selected Projects
            </h4>
            <div className="space-y-3">
              {portfolioData.projects.map((p) => (
                <div key={p.id} className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl space-y-1">
                  <span className="font-bold text-[var(--text-primary)] text-sm">{p.title} ({p.category})</span>
                  <p className="text-xs text-[var(--text-secondary)]">{p.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Download Button */}
          <div className="pt-6 border-t border-[var(--border-color)] flex justify-end">
            <button
              onClick={handleDownloadText}
              className="flex items-center gap-2 px-6 py-3 bg-[#E86B2C] text-white font-medium rounded-lg hover:bg-[#d05c22] transition-colors text-sm cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume Text File</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
