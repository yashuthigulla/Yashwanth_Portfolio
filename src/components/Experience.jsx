import { experience } from '../data/profile.js';
import { Icon } from './Icons.jsx';
import { SectionHeader } from './SectionHeader.jsx';

export function Experience() {
  return (
    <section id="experience" className="section-tight reveal-up delay-200">
      <div className="container-shell">
        <SectionHeader title="Professional Experience" copy="Hands-on engineering experience across responsive frontend work, mobile applications, reusable components, and API integration." />
        <div className="grid gap-4">
          {experience.map((job) => (
            <article className="premium-card grid gap-5 p-6 lg:grid-cols-[260px_1fr]" key={job.company}>
              <div>
                <p className="eyebrow text-teal">{job.period}</p>
                <h3 className="mt-3 font-display text-3xl font-extrabold text-ink">{job.role}</h3>
                <p className="mt-2 font-black text-copper">{job.company}</p>
                <p className="mt-1 text-sm font-bold text-smoke">{job.location}</p>
              </div>
              <div>
                <p className="text-base leading-8 text-smoke">{job.summary}</p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {job.highlights.map((item) => (
                    <div className="flex gap-3 rounded-lg border border-white/70 bg-white/60 p-4 shadow-lift" key={item}>
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-teal" />
                      <p className="text-sm font-semibold leading-6 text-smoke">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
