import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import skholarImg from '../assets/projects/skholar.png';
import tpsImg from '../assets/projects/tps.jpg';
import syntaxImg from '../assets/projects/syntax.png';

const Projects = () => {
  const projects = [
    {
      title: 'Skholar',
      category: 'Education Platform',
      image: skholarImg,
      forClient: 'Education startup',
      problem: 'Students searching for study resources online could not find the platform.',
      whatIDid: 'Restructured the site architecture, built the core infrastructure, and fixed technical SEO.',
      result: 'Ranks #1 on Google for its core study keywords with organic student traffic.',
      tags: ['Web', 'SEO', 'Infrastructure'],
      website: 'https://skholar.site',
    },
    {
      title: 'Syntax',
      category: 'Learning App',
      image: syntaxImg,
      forClient: 'EdTech founder',
      problem: 'Students learned syntax in theory but struggled to apply it to real engineering work.',
      whatIDid: 'Built a structured, project-based learning app focused on practical developer skills.',
      result: 'Learners progress from fundamentals to shipping real projects.',
      tags: ['Web App', 'UI/UX', 'Next.js'],
      website: 'https://learnsyntax.app',
    },
    {
      title: 'The Problem Solvers',
      category: 'Product Studio',
      image: tpsImg,
      forClient: 'Early-stage founders',
      problem: 'Founders had product ideas without a clear technical path from concept to launch.',
      whatIDid: 'Created a studio delivery framework taking ideas from scoping to production.',
      result: '3+ digital products launched and running in production.',
      tags: ['Strategy', 'Systems', 'Launch'],
      website: 'https://theproblemsolvers.site',
    },
  ];

  return (
    <section id="projects" className="section-padding bg-[var(--surface-subtle)]/50 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs text-[var(--accent)] mb-3">Case studies</p>
          <h2 className="editorial-title mb-4">Shipped work</h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            Products architected and launched with founders—from first scope to live users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="surface-card overflow-hidden flex flex-col"
            >
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-[16/10] block overflow-hidden bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)]"
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </a>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-subtle)] mb-2">
                  <span>{project.category}</span>
                  <span className="font-mono">{project.forClient}</span>
                </div>

                <h3 className="text-xl font-semibold text-[var(--text-main)] mb-4">
                  {project.title}
                </h3>

                <div className="space-y-3 text-sm flex-1">
                  <div>
                    <p className="text-xs font-medium text-[var(--text-subtle)] mb-0.5">Challenge</p>
                    <p className="text-[var(--text-muted)] leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-subtle)] mb-0.5">Work</p>
                    <p className="text-[var(--text-muted)] leading-relaxed">{project.whatIDid}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-0.5">Outcome</p>
                    <p className="text-[var(--text-main)] font-medium leading-relaxed">{project.result}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-[var(--text-subtle)] bg-[var(--surface-subtle)] px-2 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium text-[var(--accent)] hover:underline shrink-0"
                  >
                    <span>Visit</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
