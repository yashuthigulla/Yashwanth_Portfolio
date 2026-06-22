const paths = {
  monitor: ['M4 5h16v11H4z', 'M8 21h8', 'M12 16v5'],
  mobile: ['M8 3h8v18H8z', 'M11 17h2'],
  database: ['M5 6c0-2 14-2 14 0s-14 2-14 0', 'M5 6v12c0 2 14 2 14 0V6', 'M5 12c0 2 14 2 14 0'],
  code: ['M9 18 3 12l6-6', 'M15 6l6 6-6 6'],
  keyboard: ['M3 6h18v12H3z', 'M7 10h.01M10 10h.01M13 10h.01M16 10h.01M7 14h10'],
  mic: ['M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3', 'M8 21h8'],
  layers: ['M12 3 3 8l9 5 9-5-9-5Z', 'M3 13l9 5 9-5', 'M3 17l9 5 9-5'],
  server: ['M4 5h16v5H4z', 'M4 14h16v5H4z', 'M8 7h.01M8 16h.01'],
  utensils: ['M4 3v8', 'M7 3v8', 'M5.5 3v18', 'M14 3v18', 'M14 3c3 0 5 2.5 5 6s-2 6-5 6'],
  spark: ['M12 2v6M12 16v6M2 12h6M16 12h6', 'm5 5 4 4M15 15l4 4M19 5l-4 4M9 15l-4 4'],
  mail: ['M4 6h16v12H4z', 'm4 7 8 6 8-6'],
  chat: ['M21 12a8 8 0 0 1-8 8H7l-4 3v-6a8 8 0 1 1 18-5Z', 'M8 10h8M8 14h5'],
  linkedin: ['M6 10v8', 'M10 18v-4a3 3 0 0 1 6 0v4', 'M6 6h.01', 'M3 3h18v18H3z'],
  github: [
    'M9 19c-4 1-4-2-6-2.5',
    'M15 22v-3.5c0-1-.1-1.4-.7-2 2.8-.3 5.7-1.4 5.7-6A4.6 4.6 0 0 0 18.7 7 4.2 4.2 0 0 0 18.5 4s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.5 3.7 5.5 4 5.5 4A4.2 4.2 0 0 0 5.3 7 4.6 4.6 0 0 0 4 10.5c0 4.6 2.9 5.7 5.7 6-.6.6-.7 1.2-.7 2V22',
  ],
  file: ['M7 3h7l5 5v13H7z', 'M14 3v5h5', 'M9 13h6', 'M9 17h6'],
  external: ['M7 17 17 7', 'M9 7h8v8', 'M5 5h6M5 5v14h14v-6'],
  arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
  check: ['m5 12 4 4L19 6'],
  close: ['M6 6l12 12M18 6 6 18'],
};

export function Icon({ name, className = 'h-5 w-5' }) {
  const iconPaths = paths[name] ?? paths.code;

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
