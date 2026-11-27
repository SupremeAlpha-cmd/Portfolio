import React from 'react';

const About = () => {
  const stats = [
    { label: 'Years of engineering', val: '2+' },
    { label: 'Products shipped', val: '5+' },
    { label: 'Active startups', val: '2' },
  ];

  return (
    <section id="about" className="section-padding border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-mono text-xs text-[var(--accent)] mb-3">About</p>
              <h2 className="editorial-title mb-6">
                Technical leadership grounded in shipping real products
              </h2>
              <div className="space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                <p>
                  Most founders have a clear picture of the problem they want to solve, but no technical roadmap for getting there. That gap is where I work.
                </p>
                <p>
                  As Co-Founder and CTO of The Problem Solvers, I handle the architecture, engineering decisions, and day-to-day execution so products launch cleanly and hold up under real users.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-[var(--border-hairline)]">
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-main)] mb-2">
                  How I approach architecture
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Keep systems simple enough to ship fast, and structured enough that your team can keep building on them a year later.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-main)] mb-2">
                  Foundation
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Faith-centered work ethic, honest timelines, and taking ownership of every system I put my name on.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card p-6 sm:p-8 lg:sticky lg:top-24">
              <div className="divide-y divide-[var(--border-hairline)]">
                {stats.map((stat) => (
                  <div key={stat.label} className="py-5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <span className="text-sm text-[var(--text-muted)]">{stat.label}</span>
                    <span className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-main)]">
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-medium text-[var(--text-subtle)] mb-3">Currently building</p>
                <div className="flex flex-wrap gap-2">
                  {['Syntax', 'Skholar', 'The Problem Solvers'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-[var(--surface-subtle)] text-xs font-medium text-[var(--text-main)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
