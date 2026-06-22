export function SectionHeader({ title, copy, action }) {
  return (
    <div className="mb-5 flex flex-col gap-4 md:mb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="font-display text-4xl font-extrabold leading-none text-ink md:text-6xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-smoke">{copy}</p>
      </div>
      {action}
    </div>
  );
}
