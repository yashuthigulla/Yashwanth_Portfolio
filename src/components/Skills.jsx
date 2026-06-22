import { skillGroups } from '../data/profile.js';
import { Icon } from './Icons.jsx';
import { SectionHeader } from './SectionHeader.jsx';

export function Skills() {
  return (
    <section id="skills" className="section-tight reveal-up delay-100">
      <div className="container-shell">
        <SectionHeader
          title="Technical Capabilities"
          copy="A practical engineering stack covering full-stack web development, mobile UI, secure API design, relational databases, deployment tooling, and core software fundamentals."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group) => (
            <article className="premium-card group p-5" key={group.title}>
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-copper/10 text-copper transition group-hover:bg-copper group-hover:text-white">
                  <Icon name={group.icon} />
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-black text-teal">Skill</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-ink">{group.title}</h3>
              <p className="mt-3 min-h-24 text-sm leading-7 text-smoke">{group.copy}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
