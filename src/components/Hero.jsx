import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowDownRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import meImg from '../assets/ME.jpg';

const Hero = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 88;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      history.replaceState(null, '', href);
    }
  };

  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[var(--accent)]" aria-hidden="true" />
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Co-Founder &amp; CTO · The Problem Solvers
              </p>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.1] text-[var(--text-main)] mb-6">
              I design and build web and mobile products for early-stage founders
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed mb-4">
              From your first rough idea to a reliable product in users&apos; hands—clear architecture, steady execution, and zero guesswork.
            </p>
            <p className="text-sm text-[var(--text-subtle)] max-w-xl mb-8">
              Oreoluwa Ifedinma Chiazor (Javin-Ozel) · Based in Benin City, Nigeria
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="btn-primary group"
              >
                <span>Start a project</span>
                <FiArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="https://wa.me/2348114426150"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="surface-card p-3">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[var(--surface-subtle)]">
                <img
                  src={meImg}
                  alt="Oreoluwa Ifedinma Chiazor (Javin-Ozel)"
                  fetchpriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between gap-4 text-xs text-[var(--text-subtle)]">
                <span>&ldquo;I can do all things through Christ who strengthens me.&rdquo;</span>
                <span className="font-mono shrink-0">Phil. 4:13</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
