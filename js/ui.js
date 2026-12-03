import { prepareImage } from './media-loading.js';
export const on = value => value != null && value.enabled !== false;
export const el = (tag, className, parent) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (parent) parent.append(node);
  return node;
};
export const css = (node, values = {}) => {
  for (const [key, value] of Object.entries(values)) {
    if (value != null) node.style.setProperty(key, String(value));
  }
  return node;
};
export function type(node, config = {}) {
  for (const key of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'wordSpacing', 'textTransform', 'textDecoration', 'textAlign', 'color', 'opacity']) {
    if (config[key] != null) node.style[key] = config[key];
  }
  return node;
}
export function words(config, tag = 'p', parent, className = '') {
  if (!on(config)) return null;
  const node = el(tag, className, parent);
  node.textContent = config.text ?? '';
  return type(node, config);
}
export function gradient(colors, angle = 135) {
  const list = Array.isArray(colors) ? colors.filter(Boolean) : [colors || 'transparent'];
  return list.length > 1 ? `linear-gradient(${angle}deg, ${list.join(', ')})` : list[0] || 'transparent';
}
export function paint(parent, config) {
  if (!on(config)) return;
  parent.style.background = gradient(config.background, config.backgroundAngle);
  if (on(config.image) && config.image.src) {
    const image = el('img', 'surface-image', parent);
    prepareImage(image, config.image.src, { hero: parent.classList.contains('hero') || parent.classList.contains('project-intro-art') });
    image.alt = config.image.alt || '';
    image.style.objectFit = config.image.fit || 'cover';
    image.style.objectPosition = config.image.position || 'center';
    image.style.opacity = config.image.opacity ?? 1;
    image.addEventListener('error', () => image.remove());
  }
  if (on(config.overlay)) {
    css(el('div', 'surface-overlay', parent), {
      background: gradient(config.overlay.background, config.overlay.backgroundAngle),
      opacity: config.overlay.opacity ?? 1,
    });
  }
}
const paths = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<path d="M5 9v11M5 4v.1M10 20V9m0 5c0-6 9-6 9 0v6"/>',
  artstation: '<path fill="#13aff0" stroke="none" d="m0 17.723l2.027 3.505h.001a2.42 2.42 0 0 0 2.164 1.333h13.457l-2.792-4.838zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.42 2.42 0 0 0-2.142-1.289H9.419L21.598 22.54l1.92-3.325c.378-.637.482-.919.482-1.467m-11.129-3.462L7.428 4.858l-5.444 9.428z"/>',
  blender: '<ellipse cx="14" cy="13" rx="7" ry="6"/><circle cx="14" cy="13" r="2.5"/><path d="m3 4 8 4M1 9h8M2 17l7-7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 5 10 8L22 5"/>',
};
export function icon(name, size = 20, color = 'currentColor') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', color);
  svg.setAttribute('stroke-width', '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  if (paths[name]) svg.innerHTML = paths[name];
  else {
    const letters = { photoshop: 'Ps', maya: 'M', zbrush: 'Z', substance: 'Pt', unreal: 'U' };
    const t = document.createElementNS(svg.namespaceURI, 'text');
    t.setAttribute('x', '12'); t.setAttribute('y', '17'); t.setAttribute('text-anchor', 'middle');
    t.setAttribute('fill', color); t.setAttribute('stroke', 'none'); t.setAttribute('font-size', '15'); t.setAttribute('font-weight', '600');
    t.textContent = letters[name] || String(name || '•').slice(0, 2);
    svg.append(t);
  }
  return svg;
}
export function iconList(config, parent) {
  if (!on(config)) return;
  const list = el('div', 'icon-list', parent);
  list.style.gap = `${config.gap ?? 10}px`;
  for (const item of (config.items || []).filter(on)) {
    const c = { ...config, ...item };
    const a = el(item.href ? 'a' : 'span', 'icon-tile', list);
    a.title = item.label;
    a.setAttribute('aria-label', item.label);
    if (item.href) {
      a.href = item.href;
      if (item.href.startsWith('https://')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    }
    css(a, { width: `${c.size}px`, height: `${c.size}px`, color: c.iconColor, background: c.backgroundColor, 'border-radius': `${c.borderRadius}px`, border: `${c.borderWidth}px solid ${c.borderColor}`, '--hover-bg': c.hoverBackground, '--hover-color': c.hoverColor });
    if (item.src) {
      const image = el('img', '', a); image.src = item.src; image.alt = ''; image.width = c.iconSize; image.height = c.iconSize;
    } else a.append(icon(item.icon, c.iconSize));
  }
  return list;
}
export function buttonStyle(node, config) {
  css(node, { background: config.backgroundColor, color: config.color, border: `${config.borderWidth ?? 1}px solid ${config.borderColor || 'transparent'}`, 'border-radius': `${config.borderRadius ?? 0}px`, padding: config.padding, '--hover-bg': config.hoverBackground, '--hover-color': config.hoverColor });
}
