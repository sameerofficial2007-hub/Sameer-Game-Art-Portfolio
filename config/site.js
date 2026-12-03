import { text, label } from './helpers.js';

export default {
  enabled: true,
  metadata: {
    title: 'Sameer S — 2D / 3D Character Artist',
    description: 'Character art, concept art, and 3D asset texturing by Sameer S.',
    language: 'en',
  },
  theme: {
    // CHANGE THIS ONE VALUE to change the inherited font across the entire site.
    fontFamily: '"Space Grotesk", sans-serif',
    // Bundled font; add more entries here to load your own local fonts.
    fonts: [{ enabled: true, family: 'Space Grotesk', src: 'assets/fonts/space-grotesk-latin.woff2', weight: '300 700', style: 'normal' }],
    textColor: '#f7f4ff',
    mutedColor: '#bcb5c8',
    accentColor: '#dfef91',
    backgroundColor: '#18151f',
    borderColor: '#ffffff24',
    focusColor: '#eee9ff',
    maxWidth: '1500px',
    pagePadding: 'clamp(1.25rem, 4.5vw, 5rem)',
    sectionPadding: 'clamp(3.5rem, 7vw, 7rem)',
    smoothScroll: true,
    motion: { enabled: true, duration: 320 },
  },
  accessibility: { skipLink: text('Skip to content') },
  navigation: {
    enabled: true,
    height: 82,
    background: '#18151f',
    opacity: 0.96, // background opacity only; text stays opaque
    blur: 12,
    border: { enabled: true, color: '#ffffff1f', width: 1 },
    gap: 'clamp(1rem, 3vw, 3rem)',
    links: [
      { enabled: true, target: 'about', label: text('About', { fontSize: '0.875rem', fontWeight: 500 }) },
      { enabled: true, target: 'contact', label: text('Contact', { fontSize: '0.875rem', fontWeight: 500 }) },
      { enabled: true, target: 'projects', label: text('Projects', { fontSize: '0.875rem', fontWeight: 500 }) },
    ],
    name: { ...text('Sameer S', { fontWeight: 600, letterSpacing: '0.16em', fontSize: '0.95rem' }), href: 'index.html' },
    mark: { enabled: true, text: 'S', color: '#dfef91', size: 28 },
  },
  footer: {
    enabled: true,
    background: ['#14111b'],
    backgroundAngle: 90,
    padding: '1.7rem',
    border: { enabled: true, color: '#ffffff1f', width: 1 },
    copyright: text('© {year} Sameer S. All rights reserved.', { fontSize: '0.875rem', color: '#bcb5c8' }),
    backToTop: { ...text('Back to top', label), enabled: true },
  },
};
