/* ==========================================================================
   MY WIFE IS THE DARK LORD — shared site engine
   Header/footer, spoiler seal, scenario preference, particles, reveals,
   tilt, parallax, dialogs, image fallbacks. Pages live in pages.js.
   ========================================================================== */
(() => {
  'use strict';
  const D = window.MWDL;

  /* ---------- Storage (fails quietly where storage is unavailable) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mwdl:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mwdl:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => motionMQ.matches;
  if (still()) document.documentElement.classList.add('still');

  /* ---------- State ---------- */
  const clampLevel = (l) => Math.max(0, Math.min(2, Number(l) || 0));
  const State = {
    spoiler: clampLevel(store.get('spoiler', D.config.defaultSpoilerLevel)),
    scenario: store.get('scenario', null),
    _fns: [],
    on(fn) { this._fns.push(fn); },
    emit(what) { this._fns.forEach((fn) => fn(what)); },
    setSpoiler(l) { l = clampLevel(l); if (l === this.spoiler) return; this.spoiler = l; store.set('spoiler', l); this.emit('spoiler'); },
    setScenario(s) { if (s === this.scenario) return; this.scenario = s; store.set('scenario', s); this.emit('scenario'); }
  };

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const charById = (id) => D.characters.find((c) => c.id === id);

  /** Image with a styled placeholder fallback when the file doesn't exist yet. */
  function pic(src, alt, opts = {}) {
    const label = opts.label || src.split('/').pop();
    const cls = ['pic', opts.cls || '', opts.contain ? 'contain' : ''].join(' ').trim();
    const style = opts.ratio ? ` style="--ratio:${opts.ratio}"` : '';
    const lazy = opts.eager ? '' : ' loading="lazy"';
    const altAttr = alt === '' ? ' alt=""' : ` alt="${esc(alt)}"`;
    return `<figure class="${cls}"${style} data-label="${esc(label)}"><img src="${esc(src)}"${altAttr}${lazy} decoding="async"></figure>`;
  }
  // Mark failed images (capture phase catches <img> errors).
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.parentElement && t.parentElement.classList.contains('pic')) t.parentElement.classList.add('missing');
  }, true);
  function sweepImages(root) {
    $$('.pic > img', root).forEach((img) => { if (img.complete && img.naturalWidth === 0) img.parentElement.classList.add('missing'); });
  }

  /* ---------- Ornament SVGs ---------- */
  const ORN = {
    divider: `<svg viewBox="0 0 360 40" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
      <path class="draw" pathLength="1" d="M10 20 H140 M220 20 H350"/>
      <path class="draw" pathLength="1" d="M140 20 C150 6, 165 6, 170 20 C165 34, 150 34, 140 20 Z"/>
      <path class="draw" pathLength="1" d="M220 20 C210 6, 195 6, 190 20 C195 34, 210 34, 220 20 Z"/>
      <path class="draw" pathLength="1" d="M60 20 C70 10, 90 10, 100 20 M260 20 C270 10, 290 10, 300 20"/>
      <g class="pop"><path d="M180 8 L188 20 L180 32 L172 20 Z" fill="currentColor" stroke="none"/></g>
      <g class="pop"><circle cx="10" cy="20" r="2.4" fill="currentColor" stroke="none"/><circle cx="350" cy="20" r="2.4" fill="currentColor" stroke="none"/></g>
    </svg>`,
    dark: `<svg viewBox="0 0 360 40" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
      <path class="draw" pathLength="1" d="M10 20 H150 M210 20 H350"/>
      <path class="draw" pathLength="1" d="M150 20 L165 8 L170 20 L165 32 Z M210 20 L195 8 L190 20 L195 32 Z"/>
      <path class="draw" pathLength="1" d="M40 20 L48 12 L56 20 L48 28 Z M304 20 L312 12 L320 20 L312 28 Z"/>
      <g class="pop"><path d="M172 26 L172 14 L176 18 L180 8 L184 18 L188 14 L188 26 Z" fill="currentColor" stroke="none"/></g>
    </svg>`,
    corner: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1"><path d="M2 38 V10 Q2 2 10 2 H38"/><path d="M8 38 V14 Q8 8 14 8 H38" opacity=".55"/><circle cx="6" cy="6" r="2.5" fill="currentColor"/></svg>`,
    brand: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <circle cx="16" cy="25" r="9"/><circle cx="24" cy="25" r="9"/>
      <path d="M11 12 L11 5 L15.5 8.5 L20 2.5 L24.5 8.5 L29 5 L29 12 Z" fill="currentColor" stroke="none" opacity=".9"/>
    </svg>`,
    wax: `<svg class="wax" viewBox="0 0 40 40" aria-hidden="true">
      <circle class="base" cx="20" cy="20" r="17" fill="#792F43"/>
      <circle cx="20" cy="20" r="13" fill="none" stroke="rgba(255,240,220,.35)" stroke-width="1"/>
      <path d="M13 23 L13 15 L16.5 18 L20 12 L23.5 18 L27 15 L27 23 Z" fill="rgba(255,240,220,.65)"/>
      <path class="crack c1" d="M20 3 L18 12 L22 18 L19 26" stroke="#20212A" stroke-width="1.3" fill="none"/>
      <path class="crack c2" d="M37 18 L28 21 L24 28 L27 36" stroke="#20212A" stroke-width="1.3" fill="none"/>
    </svg>`,
    lock: `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 34 V22 a15 15 0 0 1 30 0 V34"/><rect x="6" y="34" width="48" height="40" rx="3"/><circle cx="30" cy="50" r="5"/><path d="M30 55 V64"/></svg>`,
    crownEmpty: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
      <circle cx="60" cy="64" r="44" stroke-dasharray="2 5"/>
      <path d="M30 70 L30 42 L45 54 L60 30 L75 54 L90 42 L90 70 Z"/><path d="M30 78 H90"/>
      <circle cx="60" cy="30" r="3" fill="currentColor"/><circle cx="30" cy="42" r="2.4" fill="currentColor"/><circle cx="90" cy="42" r="2.4" fill="currentColor"/>
    </svg>`,
    rings: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true">
      <defs><linearGradient id="rg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#D9C185"/><stop offset=".5" stop-color="#B69A59"/><stop offset="1" stop-color="#8C7440"/></linearGradient></defs>
      <circle cx="80" cy="110" r="42" stroke="url(#rg)" stroke-width="9"/><circle cx="120" cy="100" r="42" stroke="url(#rg)" stroke-width="9"/>
      <path d="M60 40 C70 25, 90 25, 100 38 C110 25, 130 25, 140 40" stroke="#E9E1D1" stroke-width="2" opacity=".8"/>
      <circle cx="100" cy="38" r="6" fill="#F4EEE2" stroke="none"/>
    </svg>`,
    crownShadow: `<svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path d="M10 80 L10 25 L45 50 L60 5 L82 42 L100 0 L118 42 L140 5 L155 50 L190 25 L190 80 Z" fill="currentColor"/></svg>`,
    seal: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g class="half h1"><path d="M50 4 A46 46 0 0 0 50 96 L46 70 L54 50 L44 30 Z" fill="#792F43"/></g>
      <g class="half h2"><path d="M50 4 A46 46 0 0 1 50 96 L46 70 L54 50 L44 30 Z" fill="#6a2839"/></g>
      <path d="M32 60 L32 42 L41 50 L50 34 L59 50 L68 42 L68 60 Z" fill="rgba(255,236,210,.55)" pointer-events="none"/>
    </svg>`
  };
  const orn = (name = 'divider', extra = '') => `<div class="orn rv ${extra}">${ORN[name]}</div>`;
  const corners = () => ['tl', 'tr', 'bl', 'br'].map((c) => `<span class="corner c-${c}" aria-hidden="true">${ORN.corner}</span>`).join('');

  /* ---------- Header ---------- */
  const NAV = [
    ['index.html', 'home', 'Home'],
    ['scenarios.html', 'scenarios', 'Start Here'],
    ['characters.html', 'characters', 'Characters'],
    ['kingdom.html', 'kingdom', 'The Kingdom'],
    ['chronicle.html', 'chronicle', 'Hidden History'],
    ['gallery.html', 'gallery', 'Gallery']
  ];
  const page = document.body.dataset.page;

  function renderHeader() {
    const host = $('#site-header'); if (!host) return;
    host.outerHTML = `
      <header class="hdr ${document.body.dataset.hdr === 'dark' ? 'on-dark' : ''}" id="hdr">
        <div class="hdr-inner">
          <a class="brand" href="index.html" aria-label="My Wife is the Dark Lord, home">${ORN.brand}
            <span class="brand-text">My Wife is <em>the Dark Lord</em></span></a>
          <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
          <nav class="nav" id="nav" aria-label="Main">
            ${NAV.map(([href, id, label]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
          </nav>
          <button class="seal-btn" id="sealBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="sealPanel">${ORN.wax}<span class="lbl"></span></button>
        </div>
      </header>
      <div class="seal-panel" id="sealPanel" role="dialog" aria-modal="false" aria-labelledby="sealTitle">
        <h2 id="sealTitle">How much do you want to know?</h2>
        <p class="fine">Public is safe before playing. Secrets and Revelation contain major spoilers. Your choice is remembered in this browser.</p>
        <div id="sealOpts"></div>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

    const hdr = $('#hdr');
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      hdr.classList.toggle('scrolled', y > 30);
      const menuOpen = document.body.classList.contains('menu-open');
      hdr.classList.toggle('hidden', !menuOpen && y > lastY && y > 400 && !$('#sealPanel').classList.contains('open'));
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    const menuBtn = $('#menuBtn');
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    const sealBtn = $('#sealBtn'), panel = $('#sealPanel');
    const setOpen = (open) => {
      panel.classList.toggle('open', open);
      sealBtn.setAttribute('aria-expanded', String(open));
      if (open) { const cur = $('.seal-opt[aria-pressed="true"]', panel); cur && cur.focus(); }
    };
    sealBtn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!panel.classList.contains('open')); });
    document.addEventListener('click', (e) => { if (panel.classList.contains('open') && !panel.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) { setOpen(false); sealBtn.focus(); } });

    const paintSeal = () => {
      const lv = D.spoilerLevels[State.spoiler];
      sealBtn.dataset.level = State.spoiler;
      $('.lbl', sealBtn).textContent = lv.short;
      sealBtn.setAttribute('aria-label', `Spoiler level: ${lv.name}. Change`);
      $('#sealOpts').innerHTML = D.spoilerLevels.map((l) => `
        <button class="seal-opt" data-l="${l.level}" aria-pressed="${l.level === State.spoiler}">
          <span class="pip" aria-hidden="true">${['I', 'II', 'III'][l.level]}</span>
          <span><b>${esc(l.name)}</b><span>${esc(l.desc)}</span></span>
        </button>`).join('');
      $$('.seal-opt', panel).forEach((b) => b.addEventListener('click', () => {
        const l = Number(b.dataset.l);
        State.setSpoiler(l);
        toast(l === 0 ? 'The seal is whole again.' : l === 1 ? 'The seal cracks. Secrets revealed.' : 'The seal is broken. Nothing is hidden.');
        setOpen(false); sealBtn.focus();
      }));
    };
    paintSeal();
    State.on((w) => { if (w === 'spoiler') paintSeal(); });
  }

  let toastT;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- Footer ---------- */
  function playLink(which = 'main', label = 'Begin the Story', cls = 'btn btn--solid') {
    const href = D.config.playLinks[which] || (which === 'ever' ? D.config.playLinks.main : which === 'main' ? D.config.playLinks.ever : '');
    return href
      ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`
      : `<a class="${cls}" role="link" aria-disabled="true" title="Play link coming soon">${esc(label)} · Soon</a>`;
  }
  function renderFooter() {
    const host = $('#site-footer'); if (!host) return;
    host.outerHTML = `
      <footer class="ftr">
        <canvas class="sec-canvas" data-particles="motes" data-density=".5"></canvas>
        <div class="wrap">
          <div class="ftr-grid">
            <div>
              <div class="ftr-title">My Wife is <span class="dark-type">the Dark Lord</span></div>
              <p>The companion chronicle to an interactive fantasy roleplay on OOC. You have already had your happy ending. This story is about what comes after it.</p>
              <p class="note" style="color:#8f877d">Content note: war, death, grief, manipulation and morally complicated romance.</p>
            </div>
            <div><h3>The Chronicle</h3><ul>${NAV.map(([h, , l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
            <div><h3>Begin</h3><p>Start with Happily Ever After, years into the peace.</p>${playLink('main', 'Play on OOC', 'btn btn--light')}</div>
          </div>
          <div class="fine"><span>Spoiler seals are reading preferences, not locks.</span><span>The playable cast is original and adult.</span></div>
        </div>
      </footer>`;
  }

  /* ---------- Reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  function reveals(root) {
    $$('.rv:not(.in), .stones:not(.in), .tl-item:not(.in)', root).forEach((el) => { if (io && !still()) io.observe(el); else el.classList.add('in'); });
  }

  /* ---------- Particles ---------- */
  const PALETTES = {
    petals: ['#FFFFFF', '#F7F1E4', '#F3E3DF', '#EADCC2'],
    embers: ['#B3263A', '#D9533F', '#E8894A', '#792F43'],
    motes: ['#D9C185', '#B69A59', '#F4EEE2'],
    ash: ['#8E8A86', '#B9B3AA', '#6E6A68'],
    violet: ['#A99CC0', '#D7CDE6', '#BFC2CA'],
    roses: ['#B3263A', '#9B2335', '#C2384D'],
    charms: ['#B9A3D6', '#8B3A55', '#D9C185', '#E2C7E8', '#6E4C7E']
  };
  class Field {
    constructor(cv) {
      this.cv = cv; this.ctx = cv.getContext('2d');
      this.mode = cv.dataset.particles; this.density = parseFloat(cv.dataset.density || '1');
      this.xmin = parseFloat(cv.dataset.xmin || '0'); this.xmax = parseFloat(cv.dataset.xmax || '1');
      this.colors = PALETTES[this.mode] || PALETTES.motes; this.ps = []; this.visible = true; this.t = 0;
      this.resize(); this.seed();
      this.ro = 'ResizeObserver' in window ? new ResizeObserver(() => { this.resize(); this.seed(); }) : null;
      this.ro && this.ro.observe(cv);
      if (io) { this.vo = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; }); this.vo.observe(cv); }
      if (still()) { this.draw(); return; }
      this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
    }
    resize() {
      const r = this.cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
      this.cv.width = this.w * dpr; this.cv.height = this.h * dpr; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    count() { const base = { petals: 26, roses: 22, charms: 24, embers: 46, motes: 40, ash: 30, violet: 30 }[this.mode] || 30; return Math.round(base * this.density * Math.min(2, (this.w * this.h) / (1280 * 800)) + 6); }
    make(initial) {
      const m = this.mode, x = (this.xmin + Math.random() * (this.xmax - this.xmin)) * this.w;
      const p = { x, c: this.colors[(Math.random() * this.colors.length) | 0], ph: Math.random() * 6.28, a: 0.4 + Math.random() * 0.6 };
      if (m === 'charms') Object.assign(p, { y: initial ? Math.random() * this.h : -20, s: 3 + Math.random() * 5, vy: 0.3 + Math.random() * 0.5, vx: (Math.random() - 0.5) * 0.4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.06, shape: (Math.random() * 3) | 0 });
      else if (m === 'petals' || m === 'roses') Object.assign(p, { y: initial ? Math.random() * this.h : -20, s: 5 + Math.random() * 7, vy: 0.35 + Math.random() * 0.55, vx: 0.15 + Math.random() * 0.35, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.03 });
      else if (m === 'embers') Object.assign(p, { y: initial ? Math.random() * this.h : this.h + 10, s: 0.8 + Math.random() * 2.2, vy: -(0.3 + Math.random() * 0.9), vx: (Math.random() - 0.5) * 0.3, life: 0 });
      else if (m === 'ash') Object.assign(p, { y: initial ? Math.random() * this.h : -10, s: 0.8 + Math.random() * 1.8, vy: 0.2 + Math.random() * 0.35, vx: 0.1 + Math.random() * 0.3 });
      else Object.assign(p, { y: Math.random() * this.h, s: 0.6 + Math.random() * 1.8, vy: -(0.05 + Math.random() * 0.2), vx: (Math.random() - 0.5) * 0.15 });
      return p;
    }
    seed() { this.ps = Array.from({ length: this.count() }, () => this.make(true)); }
    step() {
      const m = this.mode;
      this.ps.forEach((p, i) => {
        p.ph += 0.012;
        if (m === 'petals' || m === 'roses' || m === 'charms') { p.x += p.vx + Math.sin(p.ph) * 0.5; p.y += p.vy; p.rot += p.vr; if (p.y > this.h + 20 || p.x > this.w + 20) this.ps[i] = this.make(false); }
        else if (m === 'embers') { p.x += p.vx + Math.sin(p.ph * 2) * 0.25; p.y += p.vy; p.life++; if (p.y < -10) this.ps[i] = this.make(false); }
        else if (m === 'ash') { p.x += p.vx + Math.sin(p.ph) * 0.2; p.y += p.vy; if (p.y > this.h + 10) this.ps[i] = this.make(false); }
        else { p.x += p.vx + Math.sin(p.ph) * 0.1; p.y += p.vy; if (p.y < -5) { p.y = this.h + 5; } if (p.x < -5) p.x = this.w + 5; if (p.x > this.w + 5) p.x = -5; }
      });
    }
    draw() {
      const c = this.ctx, m = this.mode; c.clearRect(0, 0, this.w, this.h);
      this.ps.forEach((p) => {
        if (m === 'charms') {
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.globalAlpha = 0.8 * p.a; c.fillStyle = p.c; c.strokeStyle = p.c; c.lineWidth = 1.2;
          c.beginPath();
          if (p.shape === 0) { for (let k = 0; k < 10; k++) { const r = k % 2 ? p.s * 0.45 : p.s; const a = (k / 10) * Math.PI * 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); }
          else if (p.shape === 1) { c.moveTo(0, -p.s); c.lineTo(p.s * 0.6, 0); c.lineTo(0, p.s); c.lineTo(-p.s * 0.6, 0); c.closePath(); c.fill(); }
          else { c.arc(0, 0, p.s * 0.8, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(-p.s * 0.25, 0, 0.9, 0, 6.28); c.arc(p.s * 0.25, 0, 0.9, 0, 6.28); c.fill(); }
          c.restore();
        } else if (m === 'petals' || m === 'roses') {
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(Math.cos(p.ph * 1.6) * 0.6 + 0.4, 1);
          c.globalAlpha = 0.75 * p.a; c.fillStyle = p.c;
          c.beginPath(); c.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2); c.fill();
          if (m === 'roses') { // they turn black before they touch the ground
            const t = Math.min(1, Math.max(0, (p.y / this.h - 0.3) / 0.3));
            c.globalAlpha = t * 0.95; c.fillStyle = '#16141a'; c.beginPath(); c.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2); c.fill();
          }
          c.globalAlpha = 0.25 * p.a; c.fillStyle = '#B69A59'; c.beginPath(); c.ellipse(-p.s * 0.3, 0, p.s * 0.25, p.s * 0.12, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        } else {
          const tw = m === 'embers' ? 0.55 + Math.sin(p.ph * 6) * 0.45 : 0.5 + Math.sin(p.ph * 3) * 0.5;
          c.globalAlpha = Math.max(0, p.a * tw);
          if (m === 'embers' || m === 'motes' || m === 'violet') {
            const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s * 4);
            g.addColorStop(0, p.c); g.addColorStop(1, 'transparent');
            c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, p.s * 4, 0, Math.PI * 2); c.fill();
          }
          c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.s, 0, Math.PI * 2); c.fill();
        }
      });
      c.globalAlpha = 1;
    }
    loop() {
      if (!this.cv.isConnected) { this.ro && this.ro.disconnect(); this.vo && this.vo.disconnect(); return; }
      if (this.visible && !document.hidden) { this.step(); this.draw(); }
      requestAnimationFrame(this.loop);
    }
  }
  function particles(root) { $$('canvas[data-particles]:not([data-on])', root).forEach((cv) => { cv.dataset.on = '1'; new Field(cv); }); }

  /* ---------- Tilt cards ---------- */
  function tilt(root) {
    if (still() || !window.matchMedia('(hover: hover)').matches) return;
    $$('.tilt:not([data-tilt])', root).forEach((el) => {
      el.dataset.tilt = '1';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 9}deg) rotateX(${(0.5 - y) * 9}deg) translateY(-4px)`;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Scroll-linked effects: parallax, dusk, lit words, timeline ---------- */
  let scrollers = [];
  function scrollFx(root) {
    $$('[data-parallax]', root).forEach((el) => scrollers.push({ el, kind: 'px', speed: parseFloat(el.dataset.parallax) }));
    $$('.dusk', root).forEach((el) => scrollers.push({ el, kind: 'dusk' }));
    $$('.quote[data-lit]', root).forEach((el) => scrollers.push({ el, kind: 'lit', words: $$('.w', el) }));
    $$('.timeline', root).forEach((el) => scrollers.push({ el, kind: 'tl' }));
    tick();
  }
  let ticking = false;
  function tick() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false; const vh = window.innerHeight;
      scrollers = scrollers.filter((s) => s.el.isConnected);
      scrollers.forEach((s) => {
        const r = s.el.getBoundingClientRect();
        if (s.kind === 'px') { if (still()) return; const mid = r.top + r.height / 2 - vh / 2; s.el.style.translate = `0 ${(-mid * s.speed).toFixed(1)}px`; }
        else if (s.kind === 'dusk') { const p = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / (r.height * 0.75))); s.el.style.setProperty('--p', p.toFixed(3)); }
        else if (s.kind === 'lit') { const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6))); const n = Math.round(p * s.words.length); s.words.forEach((w, i) => w.classList.toggle('lit', i < n || still())); }
        else if (s.kind === 'tl') { const p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height)); s.el.style.setProperty('--prog', still() ? 1 : p.toFixed(3)); }
      });
    });
  }
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);

  /* ---------- Sparkle trail (hero only) ---------- */
  function sparkles(area) {
    if (!area || still() || !window.matchMedia('(hover: hover)').matches) return;
    let last = 0;
    area.addEventListener('pointermove', (e) => {
      const now = performance.now(); if (now - last < 45) return; last = now;
      const s = document.createElement('i'); s.className = 'sparkle';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.setProperty('--sx', (Math.random() - 0.5) * 40 + 'px'); s.style.setProperty('--sy', 10 + Math.random() * 30 + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 950);
    });
  }

  /* ---------- Dialogs ---------- */
  function openDialog(html, cls = '') {
    const prev = document.activeElement;
    const dlg = document.createElement('dialog');
    dlg.className = 'modal ' + cls; dlg.innerHTML = html;
    document.body.appendChild(dlg);
    const close = () => { dlg.close(); };
    dlg.addEventListener('close', () => { dlg.remove(); document.body.classList.remove('no-scroll'); prev && prev.focus && prev.focus(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    $$('[data-close]', dlg).forEach((b) => b.addEventListener('click', close));
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.classList.add('no-scroll');
    enhance(dlg);
    return dlg;
  }

  /* ---------- Enhance any freshly rendered region ---------- */
  function enhance(root = document) {
    sweepImages(root); reveals(root); particles(root); tilt(root); scrollFx(root);
  }

  /* ---------- Public API ---------- */
  window.Site = { State, store, esc, $, $$, pic, orn, ORN, corners, charById, toast, openDialog, enhance, playLink, sparkles, still };

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader(); renderFooter();
    const render = window.Pages && window.Pages[page];
    if (render) render();
    enhance(document);
  });
})();
