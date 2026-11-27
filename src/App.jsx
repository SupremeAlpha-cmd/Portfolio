import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Process from './components/Process';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Resume from './components/Resume';
import WhatsAppButton from './components/WhatsAppButton';

const PortfolioHome = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Process />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

const NotFound = () => (
  <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
    <p className="font-mono text-xs text-[var(--accent)] mb-3">404</p>
    <h1 className="font-display text-3xl font-semibold text-[var(--text-main)] mb-3">
      Page not found
    </h1>
    <p className="text-base text-[var(--text-muted)] mb-6 max-w-md">
      The link you followed doesn&apos;t exist on this site.
    </p>
    <Link to="/" className="btn-primary">
      Back to home
    </Link>
  </main>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-[var(--bg-main)] transition-colors duration-300">
          <Suspense fallback={<div className="h-screen w-full flex items-center justify-center text-sm text-[var(--text-muted)]">Loading…</div>}>
            <Routes>
              <Route path="/" element={<PortfolioHome />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
