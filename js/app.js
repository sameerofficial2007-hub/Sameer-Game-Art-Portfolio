import site from '../config/site.js';
import home from '../config/home.js';
import about from '../config/about.js';
import projects from '../config/projects.js';
import contact from '../config/contact.js';
import { el, on, css, words, paint, icon, iconList, gradient } from './ui.js';

const app = document.querySelector('#app');
const isProject = document.body.dataset.page === 'project' || new URLSearchParams(location.search).has('id');
const theme = site.theme;
document.documentElement.lang = site.metadata.language;
document.title = site.metadata.title;
document.querySelector('meta[name="description"]').content = site.metadata.description;
css(document.documentElement, { '--font': theme.fontFamily, '--text': theme.textColor, '--muted': theme.mutedColor, '--accent': theme.accentColor, '--bg': theme.backgroundColor, '--border': theme.borderColor, '--focus': theme.focusColor, '--max-width': theme.maxWidth, '--page-pad': theme.pagePadding, '--section-pad': theme.sectionPadding, '--nav-height': on(site.navigation) ? `${site.navigation.height}px` : '0px', '--duration': `${on(theme.motion) ? theme.motion.duration : 0}ms`, 'scroll-behavior': theme.smoothScroll ? 'smooth' : 'auto' });
for (const font of (theme.fonts || []).filter(on)) {
  const face = new FontFace(font.family, `url("${font.src}")`, { weight: font.weight || '400', style: font.style || 'normal', display: 'swap' });
  document.fonts.add(face); face.load().catch(() => {});
}
if (site.enabled !== false) {
  const skip = words(site.accessibility.skipLink, 'a', app, 'skip-link');
  if (skip) skip.href = '#main';
  renderNav();
  const main = el('main', '', app); main.id = 'main'; main.tabIndex = -1;
  if (isProject) {
    const { renderProject } = await import('./project-page.js');
    await renderProject(main, site);
  } else {
    if (on(home)) renderHome(main);
    const { renderAbout, renderProjects, renderContact } = await import('./sections.js');
    renderAbout(main, about);
    renderProjects(main);
    renderContact(main);
  }
  renderFooter();
  // Restore deep links after sections have been rendered by ES modules.
  if (location.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' }));
}
function renderNav() {
  const c = site.navigation;
  if (!on(c)) return;
  const nav = el('header', 'topbar', app);
  css(el('div', 'nav-background', nav), { background: c.background, opacity: c.opacity, 'backdrop-filter': `blur(${c.blur}px)` });
  if (on(c.border)) nav.style.borderBottom = `${c.border.width}px solid ${c.border.color}`;
  const inner = el('div', 'nav-inner', nav);
  const links = el('nav', 'nav-links', inner); links.setAttribute('aria-label', 'Main navigation'); links.style.gap = c.gap;
  for (const item of c.links.filter(on)) {
    const sections = { home, about, projects, contact };
    if (sections[item.target] && !on(sections[item.target])) continue;
    if (item.target === 'projects' && on(projects.filter)) {
      renderProjectsMenu(links, item);
      continue;
    }
    const a = words(item.label, 'a', links);
    if (a) a.href = `${isProject ? 'index.html' : ''}#${item.target}`;
  }
  if (on(c.name)) {
    const brand = el('a', 'brand', inner); brand.href = c.name.href;
    if (on(c.mark)) { const mark = el('span', 'brand-mark', brand); mark.textContent = c.mark.text; css(mark, { color: c.mark.color, 'font-size': `${c.mark.size}px` }); }
    words(c.name, 'span', brand);
  }
}
function renderProjectsMenu(parent, item) {
  const group = el('div', 'projects-menu', parent);
  const homePath = isProject ? 'index.html' : location.pathname;
  const link = words(item.label, 'a', group);
  link.href = homePath + '#projects';
  const toggle = el('button', 'projects-menu-toggle', group);
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Project types');
  toggle.setAttribute('aria-controls', 'project-types-menu');
  toggle.append(icon('chevron', 17));
  const menu = el('div', 'project-types-menu', group);
  menu.id = 'project-types-menu';
  for (const category of projects.filter.categories.filter(on)) {
    const option = words(category.label, 'a', menu);
    option.href = homePath + '?type=' + encodeURIComponent(category.id) + '#projects';
  }
  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  setOpen(false);
  link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') setOpen(true);
  });
  group.addEventListener('pointerleave', () => {
    if (!menu.contains(document.activeElement)) setOpen(false);
  });
  toggle.addEventListener('click', () => setOpen(menu.hidden));
  group.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget)) setOpen(false);
  });
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!group.contains(event.target)) setOpen(false);
  });
}

function renderHome(main) {
  const s = el('section', 'hero surface', main); s.id = 'home'; s.style.minHeight = home.minHeight;
  paint(s, home.surface);
  words(home.cornerNote, 'p', s, 'hero-corner');
  if (on(home.textGroup)) {
    const center = el('div', 'hero-center', s); center.style.gap = home.textGroup.gap;
    words(home.textGroup.first, on(home.textGroup.second) ? 'p' : 'h1', center);
    words(home.textGroup.second, 'h1', center);
  }
  const bottom = el('div', 'hero-bottom', s);
  iconList(home.socials, bottom);
  const targetConfig = { home, about, projects, contact }[home.scrollCue.target];
  const cue = (!targetConfig || on(targetConfig)) ? words(home.scrollCue, 'a', bottom, 'scroll-cue') : null;
  if (cue) cue.href = `#${home.scrollCue.target}`;
  const email = el('a', 'hero-email', bottom);
  email.textContent = contact.form.recipient;
  email.href = 'mailto:' + contact.form.recipient;
}
function renderFooter() {
  const c = site.footer; if (!on(c)) return;
  const f = el('footer', 'footer', app); f.style.background = gradient(c.background, c.backgroundAngle); f.style.paddingBlock = c.padding;
  if (on(c.border)) f.style.borderTop = `${c.border.width}px solid ${c.border.color}`;
  words({ ...c.copyright, text: c.copyright.text.replace('{year}', new Date().getFullYear()) }, 'p', f);
  words(c.note, 'p', f);
  const a = words(c.backToTop, 'a', f); if (a) a.href = '#main';
}
