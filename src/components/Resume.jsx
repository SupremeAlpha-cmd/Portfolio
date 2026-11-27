import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiExternalLink, FiPrinter } from 'react-icons/fi';

const Resume = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] transition-colors duration-300 py-12 px-4 sm:px-6 md:py-20">
      <div className="max-w-4xl mx-auto mb-8 flex flex-wrap justify-between items-center gap-4 no-print">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-150"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to portfolio</span>
        </Link>
        <button
          type="button"
          onClick={handlePrint}
          className="btn-primary text-sm"
        >
          <FiPrinter className="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article className="max-w-4xl mx-auto surface-card p-6 sm:p-10 md:p-12">
        <header className="border-b border-[var(--border-hairline)] pb-8 mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] tracking-tight mb-2">
            Oreoluwa Ifedinma Chiazor
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] mb-6">
            Mobile &amp; Web Developer · Javin-Ozel
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[var(--text-muted)]">
            <div className="space-y-2">
              <a href="mailto:robosapienc@gmail.com" className="flex items-center gap-2.5 hover:text-[var(--text-main)] transition-colors">
                <FiMail className="w-4 h-4 text-[var(--text-subtle)] shrink-0" />
                <span>robosapienc@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5">
                <FiPhone className="w-4 h-4 text-[var(--text-subtle)] shrink-0" />
                <span>+234 811 442 6150 / +234 913 777 4930</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMapPin className="w-4 h-4 text-[var(--text-subtle)] shrink-0" />
                <span>Benin City, Edo State, Nigeria</span>
              </div>
            </div>
            <div className="space-y-2 md:flex md:flex-col md:items-end">
              <a href="https://www.linkedin.com/in/oreoluwa-chiazor-663b16395/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--text-main)] transition-colors">
                <span>LinkedIn</span>
                <FiLinkedin className="w-4 h-4 text-[var(--text-subtle)]" />
              </a>
              <a href="https://github.com/SupremeAlpha-cmd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--text-main)] transition-colors">
                <span>GitHub</span>
                <FiGithub className="w-4 h-4 text-[var(--text-subtle)]" />
              </a>
              <a href="https://javin.vercel.app" className="flex items-center gap-2 hover:text-[var(--text-main)] transition-colors font-mono text-xs">
                <span>javin.vercel.app</span>
                <FiExternalLink className="w-3.5 h-3.5 text-[var(--text-subtle)]" />
              </a>
            </div>
          </div>
        </header>

        <section className="mb-10">
          <h2 className="font-mono text-xs text-[var(--accent)] mb-3">Summary</h2>
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            Mobile and web developer with 2+ years of experience building digital products from the ground up. Focused on startup architecture, turning business goals into working applications—including scaling Skholar to #1 Google Search rankings and building practical, project-based learning tools at Syntax.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-mono text-xs text-[var(--accent)] mb-5">Work experience</h2>
          <div className="space-y-8">
            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-main)]">Infrastructure &amp; Mobile Lead</h3>
                  <p className="text-sm text-[var(--text-subtle)]">Skholar</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">2024 – Present</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-muted)] list-disc pl-5">
                <li>Architected the core mobile and web infrastructure for a growing educational platform.</li>
                <li className="text-[var(--text-main)] font-medium">
                  Led technical SEO improvements that brought the platform to #1 on Google for primary study keywords.
                </li>
                <li>Managed end-to-end delivery across Flutter mobile and web clients.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-main)]">Fullstack Web Developer</h3>
                  <p className="text-sm text-[var(--text-subtle)]">Syntax (learnsyntax.app)</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--text-subtle)]">2024 – Present</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-muted)] list-disc pl-5">
                <li>Built a project-based learning platform bridging programming theory and practical career skills.</li>
                <li>Used Next.js and modern web patterns to ship a fast, responsive learning environment.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[var(--border-hairline)]">
          <section>
            <h2 className="font-mono text-xs text-[var(--accent)] mb-3">Education</h2>
            <h3 className="text-base font-semibold text-[var(--text-main)] mb-1">B.Sc. (Ed) in Computer Science</h3>
            <p className="text-sm text-[var(--text-muted)] mb-1">University of Benin (UNIBEN)</p>
            <p className="font-mono text-xs text-[var(--text-subtle)]">200 Level · Computer Science</p>
          </section>

          <section>
            <h2 className="font-mono text-xs text-[var(--accent)] mb-3">Focus areas</h2>
            <div className="flex flex-wrap gap-2">
              {['Mobile Dev', 'Web Dev', 'SEO', 'Cloud', 'UI/UX', 'Strategy', 'Agile'].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-lg text-xs font-mono text-[var(--text-main)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>

        <footer className="mt-10 pt-6 border-t border-[var(--border-hairline)] text-center">
          <p className="text-xs text-[var(--text-subtle)]">
            Good software isn&apos;t just about the stack—it&apos;s about the people who rely on it every day.
          </p>
        </footer>
      </article>
    </div>
  );
};

export default Resume;
