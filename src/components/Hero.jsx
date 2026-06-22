import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';
import { HeroPhoto } from './HeroPhoto.jsx';
import { TextType } from './TextType.jsx';

const metrics = [
  { value: '5+', label: 'Responsive web apps' },
  { value: '2', label: 'Mobile app builds' },
  { value: '10+', label: 'Reusable UI screens' },
  { value: '25%', label: 'API improvement' },
];

const profileCards = [
  ['Primary stack', 'React, React Native, FastAPI, JavaScript, TypeScript'],
  ['Backend focus', 'Python, REST APIs, JWT Authentication, MySQL'],
  ['Best fit','SDE roles, frontend engineering, and API-driven web applications'],
];

const heroRoles = ['Web Developer','Mobile App Developer', 'Frontend Developer', 'Software Developer'];

export function Hero() {
  return (
    <section id="home" className="container-shell grid min-h-[calc(100vh-72px)] gap-8 py-8 lg:grid-cols-[1fr_0.92fr] lg:items-center">
      <div className="reveal-up space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-teal shadow-lift backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-teal" />
          {profile.location}
        </div>
        <div>
          <h1 className="animated-gradient-text max-w-4xl font-display text-[clamp(3rem,8.6vw,7.2rem)] font-extrabold leading-[0.9]">
            {profile.name}
          </h1>
          <TextType
            as="p"
            text={heroRoles}
            typingSpeed={70}
            deletingSpeed={34}
            pauseDuration={1450}
            className="mt-5 min-h-[2rem] text-xl font-black text-copper md:min-h-[2.25rem] md:text-2xl"
            cursorClassName="text-plum"
            aria-label={`${profile.role}: ${heroRoles.join(', ')}`}
          />
          <p className="mt-5 max-w-2xl text-lg leading-8 text-smoke">{profile.statement}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          {profileCards.map(([label, value]) => (
            <div className="premium-card spotlight-surface p-3 sm:p-4" key={label}>
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-teal">{label}</p>
              <p className="mt-2 text-sm font-extrabold leading-6 text-ink">{value}</p>
            </div>
          ))}
        </div>
        <div className="hero-actions">
          <a className="btn-primary" href="#projects">
            <Icon name="layers" className="h-4 w-4" />
            View Projects
          </a>
          <a className="btn-secondary" href={`mailto:${profile.email}`}>
            <Icon name="mail" className="h-4 w-4" />
            Contact Me
          </a>
          <a className="btn-secondary" href={profile.resume.url} target="_blank" rel="noreferrer">
            <Icon name="file" className="h-4 w-4" />
            {profile.resume.label}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {metrics.map((metric) => (
            <div className="premium-card spotlight-surface p-3 sm:p-4" key={metric.label}>
              <strong className="block text-xl font-black text-ink sm:text-2xl">{metric.value}</strong>
              <span className="mt-1 block text-[11px] font-bold leading-5 text-smoke sm:text-xs">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
      <HeroPhoto />
    </section>
  );
}
