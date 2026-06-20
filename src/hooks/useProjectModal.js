import { useEffect, useMemo, useState } from 'react';
import { projects } from '../data/projects.js';

function findProjectByHash() {
  const slug = window.location.hash.replace('#', '');
  return projects.some((project) => project.slug === slug) ? slug : null;
}

export function useProjectModal() {
  const [activeSlug, setActiveSlug] = useState(null);
  const activeProject = useMemo(() => projects.find((project) => project.slug === activeSlug), [activeSlug]);

  useEffect(() => {
    const openFromHash = () => setActiveSlug(findProjectByHash());
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const openProject = (slug) => {
    setActiveSlug(slug);
    window.history.pushState(null, '', `#${slug}`);
  };

  const closeProject = () => {
    setActiveSlug(null);
    if (findProjectByHash()) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    const handleEscape = (event) => {
      if (event.key === 'Escape' && activeProject) closeProject();
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [activeProject]);

  return { activeProject, openProject, closeProject };
}
