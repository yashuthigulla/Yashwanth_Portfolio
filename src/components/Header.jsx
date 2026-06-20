import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';
const navItems = ['Skills', 'Experience', 'Projects', 'Contact'];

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
            <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a className="btn-primary h-11 w-11 shrink-0 px-0 sm:w-auto sm:px-5" href="#contact" aria-label="Contact">
            <Icon name="mail" className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
