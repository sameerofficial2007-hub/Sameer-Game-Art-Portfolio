import defaults from '../config/project-page.js';
import projects from '../config/project-data.js';
import { el, on, words, paint, css, gradient, icon } from './ui.js';
import { prepareImage } from './media-loading.js';
import { renderMarmoset, renderVideo } from './media.js';

export function merge(base, overrides = {}) {
  const result = { ...base };
  for (const [key, value] of Object.entries(overrides)) {
    result[key] = value && typeof value === 'object' && !Array.isArray(value) ? merge(base?.[key] || {}, value) : value;
  }
  return result;
}

export async function renderProject(main, site) {
  const project = projects.find(p => on(p) && p.detailAvailable !== false && p.id === new URLSearchParams(location.search).get('id'));
  if (!project) {
    const empty = el('section', 'section not-found', main);
    words(defaults.notFound.title, 'h1', empty);
    words(defaults.notFound.description, 'p', empty);
    const back = words(defaults.back, 'a', empty, 'back-link'); if (back) back.href = 'index.html#projects';
    return;
  }
  const c = merge(defaults, project.page);
  if (!on(c)) return;
  document.title = `${project.name} — ${site.metadata.title.split(' — ')[0]}`;
  document.querySelector('meta[name="description"]').content = project.description;
  const collection = project.kind === 'collection';
  if (collection) document.body.classList.add('collection-page');
  if (on(c.intro)) {
    const intro = el('section', 'project-intro', main);
    css(intro, { '--left-width': `${c.intro.leftPercent}%`, 'min-height': collection ? null : c.intro.minHeight });
    const left = el('div', 'project-intro-copy surface', intro); paint(left, c.intro.left);
    if (project.metadata) words({ ...c.intro.eyebrow, text: project.metadata, ...project.introEyebrow }, 'p', left);
    words({ ...c.intro.title, text: project.name, ...project.introTitle }, 'h1', left);
    words({ ...c.intro.description, text: project.description, ...project.introDescription }, 'p', left);
    if (project.contribution) words({ ...c.intro.description, text: project.contribution }, 'p', left);
    if (project.genre) words({ ...c.intro.metadata, text: `Genre · ${project.genre}`, ...project.introMetadata }, 'p', left);
    if (project.gameUrl) {
      const link = el('a', 'project-play-link', left);
      link.href = project.gameUrl;
      link.textContent = 'Play on itch.io';
      link.setAttribute('aria-label', `Play ${project.name} on itch.io`);
    }
    const right = el('div', 'project-intro-art surface', intro);
    if (project.heroImage) {
      right.classList.add('illustrated-hero', project.id);
      right.classList.toggle('cover-as-intro', !project.gameplay && !project.artwork);
    }
    paint(right, merge(c.intro.right, { image: { src: c.intro.right.image.src || project.heroImage, alt: c.intro.right.image.alt || project.artwork?.alt || project.gameplay?.alt || project.thumbnail?.alt || '', fit: 'contain' } }));
    if (on(c.intro.separator)) {
      const blend = el('div', 'intro-blend', right);
      css(blend, { width: c.intro.separator.width, background: gradient(c.intro.separator.background, c.intro.separator.backgroundAngle), opacity: c.intro.separator.opacity });
    }
  }
  const categories = (project.categories || []).filter(on);
  const categorized = on(c.categoryNav);
  const groupId = (category, sub) => `category-${category}${sub ? '-' + sub : ''}`;
  if (categorized && categories.length && on(c.content)) {
    const nav = el('nav', 'project-category-nav', main);
    nav.setAttribute('aria-label', 'Project categories');
    nav.style.setProperty('--category-alignment', c.categoryNav.alignLeft ? 'flex-start' : 'center');
    const menus = new Map();
    const closeMenus = () => menus.forEach(close => close(false));
    nav.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') closeMenus(); });
    document.addEventListener('pointerdown', event => { if (!nav.contains(event.target)) closeMenus(); });
    css(nav, { background: gradient(c.categoryNav.background, c.categoryNav.backgroundAngle), border: `${c.categoryNav.borderWidth}px solid ${c.categoryNav.borderColor}`, padding: c.categoryNav.padding, gap: c.categoryNav.gap, '--active-color': c.categoryNav.activeColor, '--submenu-bg': c.categoryNav.submenuBackground });
    for (const category of categories) {
      const group = el('div', 'category-group', nav);
      // Also close the previous submenu when entering a category with no children.
      group.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        closeMenus();
        menus.get(group)?.(true);
      });
      const a = words({ ...c.categoryNav.text, ...category.label }, 'a', group); if (a) a.href = `#${groupId(category.id)}`;
      const children = (category.subcategories || []).filter(on);
      if (children.length) {
        const toggle = el('button', 'submenu-toggle', group);
        toggle.type = 'button'; toggle.setAttribute('aria-label', `Subcategories of ${category.label.text}`); toggle.setAttribute('aria-expanded', 'false');
        if (on(c.categoryNav.arrow)) toggle.append(icon('chevron', c.categoryNav.arrow.size, c.categoryNav.arrow.color));
        else toggle.classList.add('visually-hidden');
        const sub = el('div', 'category-submenu', group); sub.id = `submenu-${category.id}`; sub.hidden = true; toggle.setAttribute('aria-controls', sub.id);
        for (const child of children) {
          const childLink = words({ ...c.categoryNav.submenuText, ...child.label }, 'a', sub);
          if (childLink) { childLink.href = `#${groupId(category.id, child.id)}`; childLink.addEventListener('click', () => setOpen(false)); }
        }
        function setOpen(open) {
          if (open) menus.forEach((close, other) => { if (other !== group) close(false); });
          sub.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
        }
        menus.set(group, setOpen);
        if (!on(c.categoryNav.arrow)) group.addEventListener('focusin', () => setOpen(true));
        toggle.addEventListener('click', () => setOpen(sub.hidden));
        group.addEventListener('focusout', e => { if (!group.contains(e.relatedTarget)) setOpen(false); });
        group.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); toggle.focus(); setOpen(false); } });
      }
    }
    new ResizeObserver(() => document.documentElement.style.setProperty('--project-nav-height', `${nav.offsetHeight}px`)).observe(nav);
    document.documentElement.classList.add('project-document');
  }
  if (!on(c.content)) return;
  const content = el('div', 'project-content', main);
  css(content, { background: gradient(c.content.background, c.content.backgroundAngle), padding: c.content.padding });
  const inside = el('div', 'project-content-inner', content);
  css(inside, { 'max-width': c.content.maxWidth, gap: c.content.gap });
  const media = (project.media || []).filter(on);
  const rendered = new Set();
  function items(parent, predicate) {
    for (const item of media.filter(predicate)) { renderMedia(parent, item, c.content); rendered.add(item.id); }
  }
  if (categorized) {
    for (const category of categories) {
      const group = el('section', 'media-category', inside); group.id = groupId(category.id);
      words({ ...c.content.categoryTitle, ...category.label, ...category.title }, 'h2', group);
      items(group, item => item.category === category.id && !item.subcategory);
      for (const child of (category.subcategories || []).filter(on)) {
        const sub = el('section', 'media-subcategory', group); sub.id = groupId(category.id, child.id);
        words({ ...c.content.subcategoryTitle, ...child.label, ...child.title }, 'h3', sub);
        items(sub, item => item.category === category.id && item.subcategory === child.id);
      }
    }
    // Keep ungrouped media visible even if its category was removed/disabled.
    items(inside, item => !rendered.has(item.id));
  } else items(inside, () => true);
}

function renderMedia(parent, item, defaults) {
  const figure = el('figure', 'media-item', parent); figure.id = `media-${item.id}`;
  if (item.title) words({ ...defaults.mediaTitle, ...item.title }, 'h4', figure, 'media-title');
  if (item.type === 'image') {
    const c = merge(defaults.image, item.image);
    if (on(c)) {
      const image = el('img', 'project-media-image', figure); prepareImage(image, item.src); image.alt = item.alt || '';
      css(image, { 'border-radius': `${c.borderRadius}px`, border: `${c.borderWidth}px solid ${c.borderColor}`, 'object-fit': c.fit, 'object-position': c.position || 'center', 'max-height': c.maxHeight, 'aspect-ratio': c.aspectRatio });
    }
  } else if (item.type === 'model') {
    const c = merge(defaults.viewer, item.viewer);
    if (on(c)) renderMarmoset(figure, item, c);
  } else if (item.type === 'video') {
    const c = merge(defaults.video, item.video);
    if (on(c)) renderVideo(figure, item, c);
  } else if (item.type === 'sketchfab' && /^[a-zA-Z0-9]{32}$/.test(item.modelId || '')) {
    const frame = el('iframe', 'sketchfab-viewer', figure);
    frame.src = `https://sketchfab.com/models/${item.modelId}/embed`;
    frame.title = item.title?.text || 'Interactive 3D model'; frame.loading = 'lazy'; frame.allow = 'autoplay; fullscreen; xr-spatial-tracking'; frame.allowFullscreen = true;
  }
  if (item.caption) words({ ...defaults.caption, ...item.caption }, 'figcaption', figure);
}
