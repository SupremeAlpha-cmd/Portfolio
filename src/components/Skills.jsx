import React from 'react';
import { FiMonitor, FiSmartphone, FiZap, FiArrowRight } from 'react-icons/fi';

const Skills = () => {
  const services = [
    {
      id: '01',
      title: 'Idea to Product',
      description:
        "Don't know where to start? We begin here. I help you scope, structure, and ship your first working product—no technical background needed.",
      tags: ['Strategy', 'MVP', 'Planning'],
      icon: FiZap,
      featured: true,
    },
    {
      id: '02',
      title: 'Web Development',
      description:
        'Fast, reliable websites, web apps, and dashboards built with React and Next.js—engineered for search visibility and everyday use.',
      tags: ['React', 'Next.js', 'SEO'],
      icon: FiMonitor,
    },
    {
      id: '03',
      title: 'Mobile Apps',
      description:
        'Cross-platform Android and iOS apps built with Flutter that load quickly, work offline-first when needed, and feel native.',
      tags: ['Flutter', 'iOS', 'Android'],
      icon: FiSmartphone,
    },
  ];

  return (
    <section id="skills" className="section-padding border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs text-[var(--accent)] mb-3">Services</p>
          <h2 className="editorial-title mb-4">What I do</h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            Three ways I help you go from idea to a working product. Not sure which one fits? Start at 01.
          </p>
        </div>

        <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
              >
                <div className="lg:col-span-1">
                  <span className="font-mono text-sm tabular-nums text-[var(--text-subtle)]">
                    {service.id}
                  </span>
                </div>

                <div className="lg:col-span-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-main)] shrink-0">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold text-[var(--text-main)]">
                        {service.title}
                      </h3>
                      {service.featured && (
                        <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--accent)] border border-[var(--border-hairline)]">
                          Most requested
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-[var(--text-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent)] transition-colors duration-150"
                  >
                    <span>Get started</span>
                    <FiArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
