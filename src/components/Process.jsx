import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'I listen',
      desc: 'You explain your idea or problem in plain language—no technical jargon needed. I ask the questions that clarify what actually needs to be built.',
    },
    {
      number: '02',
      title: 'I plan',
      desc: 'We break the product into a clear scope, pick the right stack, and decide what ships first before a single line of code is written.',
    },
    {
      number: '03',
      title: 'I build',
      desc: 'I turn the plan into working software with regular check-ins, clean code, and thorough testing before launch.',
    },
  ];

  return (
    <section id="process" className="section-padding bg-[var(--surface-subtle)]/50 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs text-[var(--accent)] mb-3">Process</p>
              <h2 className="editorial-title mb-4">How I work</h2>
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                Straightforward, collaborative, and transparent. You don&apos;t need to know the tech—you just need to see steady progress.
              </p>
            </div>

            <div className="surface-card p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-[var(--text-main)] mb-2">
                Have an idea?
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-5 leading-relaxed">
                You don&apos;t need a finished spec. Bring the problem and we&apos;ll map out the first version together.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--accent)] hover:underline"
              >
                <span>Let&apos;s talk</span>
                <FiArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="surface-card p-5 sm:p-6 flex flex-col sm:flex-row gap-3 sm:gap-6 items-start"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[var(--accent)] pt-0.5 shrink-0">
                  {step.number}
                </span>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--text-main)] mb-1.5">
                    {step.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
