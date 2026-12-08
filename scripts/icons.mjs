const paths = {
  identity: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M6 16c0-3 6-3 6 0m3-5h3m-3 4h3"/>',
  scan: '<path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4M2 12h20M8 7h8m-8 10h8"/>',
  chart: '<path d="M3 3v18h18M7 16v-3m5 3V9m5 7V5"/>',
  shield: '<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9z"/><path d="m9 12 2 2 4-4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 11l2 2 3-4"/>',
  pulse: '<path d="M2 12h4l3-7 4 14 3-7h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-11 6 2 2 4-5"/>',
  bank: '<path d="m3 9 9-6 9 6H3zm2 12h14M7 11v7m5-7v7m5-7v7"/>',
  finance: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/>',
  fintech: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4m-1-12-3 5h4l-2 4"/>',
  post: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  insurance: '<path d="M12 3c-5 0-9 3.6-9 8h18c0-4.4-4-8-9-8z"/><path d="M12 11v7a2 2 0 0 1-4 0"/>',
  payment: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bell: '<path d="M5 16h14l-2-4V9a5 5 0 0 0-10 0v3l-2 4zm5 3a2 2 0 0 0 4 0"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  link: '<path d="m10 13 4-4m-6 7-2 2a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m4-2 2-2a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  document: '<path d="M6 2h8l4 4v16H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  loop: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8m0-5v5h5m-5 5a8 8 0 0 0 14.3 4.9L20 16m0 5v-5h-5"/>',
  building: '<path d="M4 21V4.5L13 2v19M13 8l7 2.5V21M2.5 21h19M7.5 7h2M7.5 11h2M7.5 15h2M16 13.5h1.5M16 17h1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4 3.8-6 8-6s7.4 2 8 6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>'
};

export function icon(name, className = '') {
  if (!paths[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
