import { profile } from '../data/profile.js';

export function HeroPhoto() {
  return (
    <figure className="premium-card hero-photo-shell reveal-up delay-100 relative mx-auto w-full max-w-[430px] overflow-hidden p-4 lg:mx-0 lg:justify-self-end md:p-5">
      <div className="hero-photo-glow hero-photo-glow-one" />
      <div className="hero-photo-glow hero-photo-glow-two" />

      <div className="relative rounded-[26px] border border-white/80 bg-white/55 p-2 shadow-lift backdrop-blur">
        <div className="hero-photo-frame">
          <img
            src="/images/yashwanth-photo.jpeg"
            alt={`${profile.name} portrait`}
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      <figcaption className="relative mt-4 rounded-2xl border border-white/75 bg-white/80 p-4 shadow-lift backdrop-blur">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink">Available for opportunities</p>
        {/* <p className="mt-2 text-lg font-black text-ink">React + Frontend + Software</p> */}
        <p className="mt-1 text-sm font-semibold leading-6 text-smoke">Software development roles, React/frontend projects, API integration work, and full-stack web application development.</p>
      </figcaption>
    </figure>
  );
}
