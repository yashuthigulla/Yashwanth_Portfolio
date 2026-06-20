import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';
import { HeroVisual } from './HeroVisual.jsx';

const metrics = [
  { value: '5+', label: 'Responsive web apps' },
  { value: '2', label: 'Mobile app builds' },
  { value: '10+', label: 'Reusable UI screens' },
  { value: '25%', label: 'API improvement' },
];

const profileCards = [
  ['Primary stack', 'React, React Native, FastAPI'],
  ['Backend focus', 'Python, DSA, REST APIs, MySQL'],
  ['Best fit', 'SDE roles, UI builds, API work'],
];

export function Hero() {
  return (
    <section id="home" className="container-shell grid min-h-[calc(100vh-72px)] gap-8 py-10 lg:grid-cols-[1fr_0.92fr] lg:items-center">
      <div className="reveal-up space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-teal shadow-lift backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-teal" />
          {profile.location}
        </div>
        <div>
          <h1 className="max-w-4xl font-display text-[clamp(3rem,8.6vw,7.2rem)] font-extrabold leading-[0.9] text-ink">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl font-black text-copper md:text-2xl">{profile.role}</p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-smoke">{profile.statement}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {profileCards.map(([label, value]) => (
            <div className="premium-card p-4" key={label}>
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-teal">{label}</p>
              <p className="mt-2 text-sm font-extrabold leading-6 text-ink">{value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="btn-primary" href="#projects">
            <Icon name="layers" className="h-4 w-4" />
            View Projects
          </a>
          <a className="btn-secondary" href={`mailto:${profile.email}`}>
            <Icon name="mail" className="h-4 w-4" />
            Contact Me
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div className="premium-card p-4" key={metric.label}>
              <strong className="block text-2xl font-black text-ink">{metric.value}</strong>
              <span className="mt-1 block text-xs font-bold leading-5 text-smoke">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
      <HeroVisual />
    </section>
  );
}
