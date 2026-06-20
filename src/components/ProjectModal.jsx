import { Icon } from './Icons.jsx';

export function ProjectModal({ project, onClose, email }) {
  if (!project) return null;

  const requestHref = `mailto:${email}?subject=Request%20for%20${encodeURIComponent(project.title)}&body=Hi%20Yashwanth,%0A%0AI%20am%20interested%20in%20a%20project%20like%20${encodeURIComponent(project.title)}.%20Can%20we%20discuss%20the%20details?`;
  const isExternalLiveLink = project.liveLink.startsWith('http');

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/75 p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={onClose}
    >
      <article
        className="max-h-[calc(100vh-2rem)] w-full max-w-5xl overflow-hidden rounded-[10px] border border-white/70 bg-paper shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className={`min-h-56 bg-gradient-to-br ${project.thumbnail} relative overflow-hidden`}>
            <div className="absolute inset-5 rounded-lg border border-white/25" />
            <Icon name={project.icon} className="absolute bottom-7 right-7 h-16 w-16 text-white/75" />
          </div>
          <div className="relative p-7">
            <button className="icon-button absolute right-5 top-5" type="button" onClick={onClose} aria-label="Close modal">
              <Icon name="close" />
            </button>
            <p className="eyebrow text-teal">{project.category}</p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-extrabold leading-[0.96] text-ink md:text-6xl">
              {project.title}
            </h2>
          </div>
        </div>
        <div className="max-h-[45vh] overflow-auto p-7">
          <p className="max-w-4xl text-base leading-8 text-smoke">{project.description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-white/70 bg-white/60 p-4 shadow-lift">
                <strong className="block text-xl font-black text-ink">{metric.value}</strong>
                <span className="mt-1 block text-xs font-bold text-smoke">{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span className="chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary" href={requestHref}>
              <Icon name="mail" className="h-4 w-4" />
              Request This Project
            </a>
            <a className="btn-secondary" href={project.githubLink} target="_blank" rel="noreferrer">
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
            <a
              className="btn-secondary"
              href={project.liveLink}
              target={isExternalLiveLink ? '_blank' : undefined}
              rel={isExternalLiveLink ? 'noreferrer' : undefined}
              onClick={!isExternalLiveLink ? onClose : undefined}
            >
              <Icon name="external" className="h-4 w-4" />
              Open Project
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
