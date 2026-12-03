import { text, surface, label } from './helpers.js';

export default {
  enabled: true,
  minHeight: 'calc(100svh - var(--nav-height))',
  surface: surface({
    background: [
      'radial-gradient(ellipse 135% 165% at 2% -55%, transparent 67%, #7653b033 72%, #b294ed66 75%, #9c81df22 78%, transparent 82%), radial-gradient(ellipse 145% 154% at 90% 173%, transparent 66%, #745bbd66 71%, #bba3ef6b 73%, transparent 77%), linear-gradient(116deg, #191323, #3e2c58 48%, #322748 73%, #171420)',
    ],
  }),
  textGroup: {
    enabled: true,
    gap: '0.65rem',
    first: text('Sameer S', { ...label, fontSize: 'clamp(1rem, 1.8vw, 1.6rem)', letterSpacing: '0.34em' }),
    second: text('Portfolio', { fontSize: 'clamp(4rem, 12.5vw, 12.5rem)', fontWeight: 500, lineHeight: 1, letterSpacing: '-0.065em' }),
  },
  cornerNote: text('2D / 3D - Character Artist', { ...label, fontSize: '0.875rem', color: '#eee7ff' }),
  scrollCue: { ...text('Explore the work', { ...label, fontSize: '0.875rem' }), enabled: true, target: 'projects' },
  socials: {
    enabled: true,
    gap: 10,
    size: 44,
    iconSize: 20,
    iconColor: '#f5f0e8',
    backgroundColor: '#1b1724b3',
    borderColor: '#ffffff42',
    borderWidth: 1,
    borderRadius: 10,
    hoverBackground: '#dfef91',
    hoverColor: '#18151f',
    items: [
      { enabled: true, label: 'ArtStation', icon: 'artstation', href: 'https://www.artstation.com/sameer2007' },
      { enabled: true, label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/sameer.s_2xx7/?hl=en' },
      { enabled: true, label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/sameer-s-197066374/' },
    ],
  },
};
