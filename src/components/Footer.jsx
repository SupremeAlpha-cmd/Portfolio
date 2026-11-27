import React from 'react';
import { FiGithub, FiLinkedin, FiInstagram, FiFacebook, FiArrowUp } from 'react-icons/fi';
import { SiX } from 'react-icons/si';

const Footer = () => {
  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com/SupremeAlpha-cmd', label: 'GitHub' },
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/oreoluwa-chiazor-663b16395/', label: 'LinkedIn' },
    { icon: SiX, url: 'https://x.com/OreoluwaChiazor', label: 'X' },
    { icon: FiInstagram, url: 'https://www.instagram.com/oreoluwaifedinma?igsh=MWhtcTI2eXZzaGdxMg==', label: 'Instagram' },
    { icon: FiFacebook, url: 'https://www.facebook.com/profile.php?id=61575762574824', label: 'Facebook' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 bg-[var(--bg-main)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 pb-12 border-b border-[var(--border-hairline)]">
          <div className="max-w-md space-y-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="font-display text-xl font-semibold tracking-tight text-[var(--text-main)] flex items-center gap-2"
            >
              <span>Javin-Ozel</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            </button>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Good software isn&apos;t just about the stack—it&apos;s about the people who rely on it every day.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5">
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-150"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-150"
            >
              <span>Back to top</span>
              <FiArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[var(--text-subtle)]">
          <span>© {new Date().getFullYear()} Oreoluwa Ifedinma Chiazor</span>
          <span className="font-mono">Philippians 4:13</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
