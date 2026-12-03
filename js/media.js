import { el, css, words, on, buttonStyle } from './ui.js';
import { nearViewport, prepareImage, saveBandwidth } from './media-loading.js';
import site from '../config/site.js';

export function youtubeId(value) {
  if (/^[a-zA-Z0-9_-]{11}$/.test(value || '')) return value;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    let id;
    if (host === 'youtu.be') id = url.pathname.split('/')[1];
    else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      const parts = url.pathname.split('/');
      id = ['embed', 'shorts', 'live'].includes(parts[1]) ? parts[2] : url.searchParams.get('v');
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id || '') ? id : null;
  } catch { return null; }
}

export function renderVideo(parent, item, c) {
  const id = youtubeId(item.url || item.src);
  if (!id) { words(c.error, 'p', parent, 'viewer-error'); return; }
  const holder = el('div', 'youtube-holder', parent);
  css(holder, { 'aspect-ratio': c.aspectRatio, background: c.backgroundColor, border: `${c.borderWidth}px solid ${c.borderColor}`, 'border-radius': `${c.borderRadius}px` });
  let loaded = false;
  function load(autoplay) {
    if (loaded) return;
    loaded = true;
    holder.replaceChildren();
    const frame = el('iframe', 'youtube-frame', holder);
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(c.player)) if (value != null) params.set(key, String(value));
    params.set('autoplay', autoplay ? '1' : '0');
    if (Number(c.player.loop) === 1) params.set('playlist', id);
    frame.src = `https://${c.privacyEnhanced ? 'www.youtube-nocookie.com' : 'www.youtube.com'}/embed/${id}?${params}`;
    frame.title = item.title?.text || 'YouTube video';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
  }
  if (c.clickToLoad && on(c.button)) {
    const poster = el('img', 'video-poster', holder);
    prepareImage(poster, item.poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
    poster.alt = '';
    const play = el('button', 'button video-play', holder);
    play.type = 'button'; play.setAttribute('aria-label', `${c.play.text || 'Play video'}: ${item.title?.text || 'YouTube video'}`);
    words(c.play, 'span', play); buttonStyle(play, c.button);
    play.addEventListener('click', () => load(true));
  } else nearViewport(holder, () => load(false));
  const link = words(c.watch, 'a', parent, 'video-watch');
  if (link) { link.href = `https://www.youtube.com/watch?v=${id}`; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
}

export function renderMarmoset(parent, item, c) {
  const holder = el('div', 'model-viewer marmoset-holder', parent);
  css(holder, { background: c.backgroundColor, border: `${c.borderWidth}px solid ${c.borderColor}`, 'border-radius': `${c.borderRadius}px`, height: c.height, 'min-height': `${c.minHeight}px` });
  if (!item.src) { words(c.empty, 'p', holder, 'viewer-loading'); return; }
  if (!/\.mview(?:[?#]|$)/i.test(item.src)) { words(c.error, 'p', holder, 'viewer-error'); return; }
  const loading = words(c.loading, 'p', holder, 'viewer-loading');
  nearViewport(holder, () => {
    const options = { ...c.marmoset };
    if (saveBandwidth()) options.autoStart = false;
    for (const key of ['scriptURL', 'thumbnailURL', 'hostURL', 'hostImage', 'dataLocale']) {
      if (options[key]) options[key] = new URL(options[key], document.baseURI).href;
    }
    const payload = { src: new URL(item.src, document.baseURI).href, options, background: c.backgroundColor, error: c.error, loading: c.loading, fontFamily: site.theme.fontFamily, fonts: site.theme.fonts };
    const frame = el('iframe', 'marmoset-frame', holder);
    frame.title = item.title?.text || 'Marmoset 3D viewer';
    frame.allow = 'fullscreen'; frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `marmoset.html#${encodeURIComponent(JSON.stringify(payload))}`;
    frame.addEventListener('load', () => loading?.remove(), { once: true });
  });
}
