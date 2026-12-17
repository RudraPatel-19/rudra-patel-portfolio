import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Simulate successful message submission
    setStatus('success');
    setErrorMessage('');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-color)]">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-12">
        <span className="w-8 h-[2px] bg-[#E86B2C]"></span>
        <h2 className="text-xs md:text-sm font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
          CONTACT
        </h2>
        <div className="flex-1 h-[1px] bg-[var(--border-color)]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-3xl sm:text-5xl font-heading font-bold text-[var(--text-primary)] leading-tight">
            Have a project worth discussing?
          </h3>
          <p className="text-base md:text-lg text-[var(--text-secondary)] font-body leading-relaxed">
            I'm open to conversations around software development, collaborative projects and opportunities to build useful technology.
          </p>

          <div className="space-y-4 pt-4">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="flex items-center gap-3 text-sm font-medium text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <div className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)]">
                <Mail className="w-4 h-4 text-[#E86B2C]" />
              </div>
              <span>{portfolioData.personal.email}</span>
            </a>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm font-medium text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <div className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)]">
                <Github className="w-4 h-4 text-[#E86B2C]" />
              </div>
              <span>GitHub (RudraPatel-19)</span>
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm font-medium text-[var(--text-primary)] hover:text-[#E86B2C] transition-colors"
            >
              <div className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)]">
                <Linkedin className="w-4 h-4 text-[#E86B2C]" />
              </div>
              <span>LinkedIn (rudra-patel19)</span>
            </a>
          </div>

          <div className="pt-4">
            <button
              onClick={onOpenResume}
              className="px-6 py-3 bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium text-sm rounded-lg hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
            >
              Download Resume PDF
            </button>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-8 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-6">
            {status === 'success' && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-sm">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Thank you! Your message has been prepared successfully. I will get back to you soon.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-center gap-3 text-rose-700 dark:text-rose-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Your Name <span className="text-[#E86B2C]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[#E86B2C]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Your Email <span className="text-[#E86B2C]">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[#E86B2C]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Collaboration / Project inquiry"
                className="w-full px-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[#E86B2C]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-heading font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Message <span className="text-[#E86B2C]">*</span>
              </label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project or inquiry..."
                className="w-full px-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[#E86B2C] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#E86B2C] text-white font-medium rounded-lg hover:bg-[#d05c22] transition-colors shadow-sm cursor-pointer"
            >
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
