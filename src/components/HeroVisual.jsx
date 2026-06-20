import { Icon } from './Icons.jsx';

const capabilityTiles = [
  ['React UI', 'layers', 'Reusable product screens'],
  ['Mobile', 'mobile', 'React Native flows'],
  ['Backend', 'server', 'FastAPI + MySQL'],
  ['Python DSA', 'code', 'Problem solving'],
];

export function HeroVisual() {
  return (
    <div className="premium-card reveal-up delay-100 relative overflow-hidden p-5 md:p-6">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(17,24,39,0.06),transparent_36%),linear-gradient(90deg,rgba(0,109,119,0.10),transparent_46%,rgba(179,90,50,0.10))]" />
      <div className="relative grid min-h-[430px] content-between gap-5 md:min-h-[500px]">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/70 bg-white/80 p-4 shadow-lift backdrop-blur">
            <p className="text-[11px] font-black uppercase tracking-[0.16em] text-teal">Current stack</p>
            <p className="mt-2 text-lg font-black text-ink">React + FastAPI</p>
          </div>
          <div className="rounded-xl border border-white/70 bg-white/80 p-4 shadow-lift backdrop-blur">
            <p className="text-[11px] font-black uppercase tracking-[0.16em] text-teal">Portfolio mode</p>
            <p className="mt-2 text-lg font-black text-ink">Client-ready</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/75 bg-white/85 p-5 shadow-lift backdrop-blur">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-teal">Portfolio Engine</p>
              <h3 className="mt-2 font-display text-3xl font-extrabold leading-none text-ink">UI + API + DSA</h3>
            </div>
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-ink via-plum to-teal text-white shadow-lift">
              <Icon name="spark" />
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-copper via-plum to-teal [animation:bar-flow_5s_ease-in-out_infinite]" />
          </div>
          <p className="mt-4 text-sm font-bold leading-7 text-smoke">
            Premium frontend, practical backend, and project links that can grow with your portfolio.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {capabilityTiles.map(([title, icon, copy]) => (
            <div className="rounded-xl border border-white/70 bg-white/75 p-4 shadow-lift backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white" key={title}>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-copper/10 text-copper">
                  <Icon name={icon} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-black text-ink">{title}</p>
                  <p className="mt-1 text-xs font-semibold text-smoke">{copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
