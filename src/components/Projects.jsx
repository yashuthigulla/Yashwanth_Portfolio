import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import { Icon } from './Icons.jsx';
import { SectionHeader } from './SectionHeader.jsx';

export function Projects({ onProjectOpen }) {
  const [filter, setFilter] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  const gridClass = filter === 'All' ? 'md:grid-cols-2 xl:grid-cols-3' : 'justify-center sm:grid-cols-[minmax(280px,440px)]';
  const handleContactClick = (event) => {
    event.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', '#contact');
  };

  return (
    <section id="projects" className="section-tight reveal-up delay-200">
      <div className="container-shell">
        <SectionHeader
          title="Selected Project Work"
          copy="A practical portfolio of web, mobile, backend, and Python work built with clear product thinking and reliable implementation details."
          action={
            <div className="flex flex-wrap gap-2 md:justify-end">
              {categories.map((category) => (
                <button className={`filter-chip ${filter === category ? 'is-active' : ''}`} type="button" onClick={() => setFilter(category)} key={category}>
                  {category}
                </button>
              ))}
            </div>
          }
        />
        <div className={`grid items-stretch gap-5 ${gridClass}`}>
          {visibleProjects.map((project) => (
            <article className="project-card group" key={project.slug}>
              <div className={`relative min-h-36 overflow-hidden rounded-t-[10px] bg-gradient-to-br sm:min-h-40 ${project.thumbnail}`}>
                <div className="absolute inset-4 rounded-lg border border-white/25" />
                <Icon name={project.icon} className="absolute bottom-5 right-5 h-12 w-12 text-white/75 transition duration-200 group-hover:scale-110 group-hover:text-white" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="eyebrow text-teal">{project.category}</span>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-smoke">{project.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {project.metrics.map((metric) => (
                    <div className="rounded-lg border border-white/70 bg-white/55 p-3 shadow-lift" key={metric.label}>
                      <strong className="block text-sm font-black text-ink">{metric.value}</strong>
                      <span className="mt-1 block text-[10px] font-bold leading-4 text-smoke">{metric.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto grid grid-cols-[1fr_44px_44px] gap-2 pt-5">
                  <button className="btn-primary" type="button" onClick={() => onProjectOpen(project.slug)}>
                    Details
                  </button>
                  <a className="icon-button" href={project.liveLink} target={project.liveLink.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={`${project.title} live link`}>
                    <Icon name="external" />
                  </a>
                  <a className="icon-button" href={project.githubLink} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
                    <Icon name="github" />
                  </a>
                </div>
              </div>
            </article>
          ))}
          {filter === 'All' && (
            <article className="premium-card group flex min-h-[500px] flex-col justify-between overflow-hidden p-6">
              <div>
                <p className="eyebrow text-teal">Next Collaboration</p>
                <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink">Ready to discuss a project?</h3>
                <p className="mt-4 text-sm leading-7 text-smoke">
                  I can turn a requirement into a responsive interface, API-connected workflow, or backend prototype that is easy to review and extend.
                </p>
                <div className="mt-5 grid gap-3">
                  {['Responsive React UI', 'REST API integration', 'Backend-ready data flow'].map((item, index) => (
                    <div className="flex items-center gap-3 rounded-lg border border-white/70 bg-white/55 p-3 shadow-lift" key={item}>
                      <span className="grid h-7 w-7 place-items-center rounded-md bg-teal/10 text-xs font-black text-teal">{index + 1}</span>
                      <span className="text-sm font-bold text-smoke">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <a className="btn-secondary mt-6" href="#contact" onClick={handleContactClick}>
                <Icon name="external" className="h-4 w-4" />
                Start a Conversation
              </a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
