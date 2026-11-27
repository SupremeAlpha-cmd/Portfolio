import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Infrastructure & Mobile Lead',
      company: 'Skholar',
      period: '2024 – Present',
      description:
        'Architected the core platform infrastructure, improved search discovery to #1 Google rankings, and maintained a stable foundation for thousands of students.',
      impact: 'Infrastructure & Scale',
    },
    {
      title: 'Fullstack Web Developer',
      company: 'Syntax',
      period: '2024 – Present',
      description:
        'Built a project-based learning platform focused on real-world career readiness, pairing clean interfaces with practical engineering modules.',
      impact: 'Product Engineering',
    },
  ];

  return (
    <section id="experience" className="section-padding border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs text-[var(--accent)] mb-3">Experience</p>
          <h2 className="editorial-title mb-4">Work history</h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            Roles leading architecture, web platforms, and mobile delivery.
          </p>
        </div>

        <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs tabular-nums text-[var(--text-subtle)] mb-1">
                  {exp.period}
                </p>
                <p className="text-lg font-semibold text-[var(--text-main)]">{exp.company}</p>
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-xl font-semibold text-[var(--text-main)] mb-2">
                  {exp.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {exp.description}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right">
                <span className="inline-block font-mono text-xs text-[var(--text-subtle)] bg-[var(--surface-subtle)] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)]">
                  {exp.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
