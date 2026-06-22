import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';
const navItems = [
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/75 backdrop-blur-xl">
      <nav className="container-shell flex h-[72px] min-w-0 items-center justify-between gap-4">
        <a className="flex min-w-0 items-center gap-3 font-black text-ink" href="#home">
          <span className="brand-mark grid h-11 w-11 place-items-center rounded-lg border border-teal/20 bg-white/80 font-display text-lg shadow-lift">
            YT
          </span>
          <span className="hidden sm:block">{profile.name}</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Icon name="linkedin" className="h-4 w-4" />
          </a>
          <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Icon name="github" className="h-4 w-4" />
          </a>
          <a className="btn-primary h-11 w-11 shrink-0 px-0 sm:w-auto sm:px-5" href="#contact" aria-label="Contact">
            <Icon name="mail" className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
