import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';
import { SectionHeader } from './SectionHeader.jsx';

const featuredProjectCount = 3;

function getProjectRequestHref(title) {
  const subject = encodeURIComponent(`Project discussion: ${title}`);
  const body = encodeURIComponent(`Hi Yashwanth,\n\nI would like to discuss your ${title} project.\n\n`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const hasMoreProjects = projects.length > featuredProjectCount;
  const visibleProjects =
    filter === 'All'
      ? showAllProjects
        ? projects
        : projects.slice(0, featuredProjectCount)
      : projects.filter((project) => project.category === filter);
  const gridClass = filter === 'All' ? 'md:grid-cols-2 xl:grid-cols-3' : 'justify-center sm:grid-cols-[minmax(280px,440px)]';

  return (
    <section id="projects" className="section-tight reveal-up delay-200">
      <div className="container-shell">
        <SectionHeader
          title="Featured Projects"
          copy="A simple view of the work I have built across web, mobile, backend, and Python projects."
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

        <div className={`grid items-stretch gap-4 ${gridClass}`}>
          {visibleProjects.map((project) => (
            <article className="project-card spotlight-surface group" key={project.slug}>
              <div className={`project-visual bg-gradient-to-br ${project.thumbnail}`}>
                <div className="absolute inset-0 bg-ink/15" />
                <span className="project-badge">{project.category}</span>
                <Icon name={project.icon} className="absolute bottom-4 right-4 h-10 w-10 text-white/75 transition duration-200 group-hover:scale-105 group-hover:text-white" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-2xl font-extrabold leading-tight text-ink">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-smoke">{project.description}</p>

                <div className="project-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={`mt-auto grid gap-2 pt-4 ${project.liveLink ? 'grid-cols-[1fr_42px_42px]' : 'grid-cols-[1fr_42px]'}`}>
                  <a className="btn-primary px-3" href={getProjectRequestHref(project.title)}>
                    <Icon name="mail" className="h-4 w-4" />
                    Discuss
                  </a>
                  {project.liveLink && (
                    <a className="icon-button" href={project.liveLink} target="_blank" rel="noreferrer" aria-label={`${project.title} live link`}>
                      <Icon name="external" />
                    </a>
                  )}
                  <a className="icon-button" href={project.githubLink} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
                    <Icon name="github" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filter === 'All' && hasMoreProjects && (
          <div className="mt-6 flex justify-center">
            <button className="btn-secondary" type="button" onClick={() => setShowAllProjects((current) => !current)}>
              <Icon name="arrow" className={`h-4 w-4 transition duration-200 ${showAllProjects ? '-rotate-90' : 'rotate-90'}`} />
              {showAllProjects ? 'Show Featured Projects' : 'View All Projects'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
