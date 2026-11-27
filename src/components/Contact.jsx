import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { FiSend, FiMail, FiPhone, FiMapPin, FiCheck } from 'react-icons/fi';

const Contact = () => {
  const [formKey, setFormKey] = useState(0);
  const [state, handleSubmit] = useForm('xzdopkrw');

  return (
    <section id="contact" className="section-padding bg-[var(--surface-subtle)]/50 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs text-[var(--accent)] mb-3">Contact</p>
              <h2 className="editorial-title mb-4">
                Got an idea and not sure where to start?
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                Send a short note about what you&apos;re building and I&apos;ll reply with next steps.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[var(--border-hairline)]">
              <a
                href="mailto:robosapienc@gmail.com"
                className="flex items-center gap-4 min-h-[44px] group"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-main)] shrink-0">
                  <FiMail className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-subtle)]">Email</p>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-main)] group-hover:text-[var(--accent)] transition-colors duration-150 truncate">
                    robosapienc@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/2348114426150"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 min-h-[44px] group"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-main)] shrink-0">
                  <FiPhone className="w-[18px] h-[18px]" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-subtle)]">WhatsApp</p>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-main)] group-hover:text-[var(--accent)] transition-colors duration-150">
                    +234 811 442 6150
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 min-h-[44px]">
                <div className="w-11 h-11 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-main)] shrink-0">
                  <FiMapPin className="w-[18px] h-[18px]" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-subtle)]">Location</p>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-main)]">
                    Benin City, Edo State, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card p-5 sm:p-8" key={formKey}>
              {state.succeeded ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <FiCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[var(--text-main)]">Message sent</h3>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md mx-auto">
                    Thanks for reaching out. I&apos;ll review your note and get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormKey((k) => k + 1)}
                    className="btn-secondary text-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-main)] border border-[var(--border-hairline)] text-base text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      placeholder="Jane Doe"
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-main)] border border-[var(--border-hairline)] text-base text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      placeholder="name@company.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                      What are you building?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-main)] border border-[var(--border-hairline)] text-base text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-y"
                      placeholder="Share your goals, timeline, or link to a brief"
                    />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-xs mt-1" />
                  </div>

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="btn-primary w-full"
                  >
                    <span>{state.submitting ? 'Sending…' : 'Send message'}</span>
                    <FiSend className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
