import { useEffect } from 'react';
import { Contact } from './components/Contact.jsx';
import { Experience } from './components/Experience.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Projects } from './components/Projects.jsx';
import { Skills } from './components/Skills.jsx';
import { Testimonials } from './components/Testimonials.jsx';
import { profile } from './data/profile.js';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
    window.localStorage.removeItem('portfolio-theme');
  }, []);

  return (
    <div className="min-h-screen text-ink">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <footer className="border-t border-ink/10 bg-white/35 py-6 text-center text-sm font-semibold text-smoke backdrop-blur">
        (c) 2026 {profile.name}. Built with React, Vite, and Tailwind CSS.
      </footer>
    </div>
  );
}
