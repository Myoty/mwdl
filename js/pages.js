/* ==========================================================================
   MY WIFE IS THE DARK LORD — page renderers
   Each page has a function on window.Pages keyed by <body data-page="…">.
   Spoiler-gated content is never written into the DOM below the visitor's
   chosen level, so alt text, captions and mobile layouts can't leak it.
   ========================================================================== */
(() => {
  'use strict';
  const D = window.MWDL;
  const S = window.Site;
  const { State, esc, $, $$, pic, orn, ORN, corners, charById } = S;
  const app = () => $('#app');
  const lvl = () => State.spoiler;
  const launchScenarios = D.scenarios.filter((s) => s.available);
  const listedScenarios = [...D.scenarios].sort((a, b) => Number(b.available) - Number(a.available));
  const LEVEL_NAME = (l) => D.spoilerLevels[l].name;

  /* ---------- Shared data views ---------- */
  function roster() {
    return D.characters.filter((c) => !c.formOnly && (c.legend ? lvl() === 0 : true));
  }
  function forms(c) { return (c.appearances || []).filter((a) => a.spoiler <= lvl()); }
  function charName(id) {
    const c = charById(id); if (!c) return id;
    return c.legend && lvl() >= 1 ? `${c.name} (${charById(c.owner).name})` : c.name;
  }
  function groupsVisible() { return D.groups.filter((g) => !(g.publicOnly && lvl() > 0) && roster().some((c) => c.group === g.id)); }
  function raiseBtn(to, label) { return `<button type="button" data-raise="${to}">${esc(label || 'Show spoilers: ' + LEVEL_NAME(to))}</button>`; }
  function wireRaise(root) { $$('[data-raise]', root).forEach((b) => b.addEventListener('click', () => { State.setSpoiler(Number(b.dataset.raise)); S.toast('Seal set to: ' + LEVEL_NAME(Number(b.dataset.raise))); })); }

  function phead({ eyebrow, title, lead, img, dark, particles = 'motes', orns = [] }) {
    const floats = orns.map(([src, pos, sp]) => `<div class="float-orn" style="${pos}" data-parallax="${sp || 0.12}">${pic(src, '', { contain: true, ratio: '1/1', label: src.split('/').pop() })}</div>`).join('');
    return `<header class="phead ${dark ? 'sec--dark' : ''}">${floats}
      ${img ? pic(img, '', { cls: 'phead-bg', eager: true, label: img.split('/').pop() }) : ''}
      <canvas data-particles="${particles}" data-density=".8"></canvas>
      <div class="wrap">
        <div class="eyebrow rv">${esc(eyebrow)}</div>
        <h1 class="rv" style="--d:.1s">${title}</h1>
        ${orn(dark ? 'dark' : 'divider')}
        ${lead ? `<p class="lead rv" style="--d:.25s">${lead}</p>` : ''}
      </div>
    </header>`;
  }

  function scenCard(s, href) {
    const sel = false;
    return `<article class="scen scen--${s.id} rv ${sel ? 'selected' : ''}" style="--d:${s.id === 'ever' ? '.15s' : '0s'}" id="card-${s.id}">
      ${pic(s.img, s.alt, { cls: 'scen-bg', label: s.img.split('/').pop() })}
      <canvas data-particles="${s.id === 'hollow' ? 'ash' : 'petals'}" data-density=".6"></canvas>
      <div class="scen-body">
        <div class="numeral" aria-hidden="true">${s.numeral}</div>
        <div class="when">${s.available ? 'Available at launch' : 'Coming Soon'} · ${esc(s.when)}</div>
        <h3>${esc(s.title)}</h3>
        <p class="tagline">${esc(s.tagline)}</p>
        <p class="q">${esc(s.question)}</p>
        <div class="btn-row" style="justify-content:flex-start">
          <a class="btn btn--light" href="${href}">${s.available ? 'Read more' : 'Preview'}</a>
          ${s.available ? S.playLink(s.id, 'Begin here', 'btn btn--light') : ''}
        </div>
      </div>
    </article>`;
  }

  function memorial() {
    const g = D.locations.find((l) => l.id === 'graveyard');
    const sc = 'ever';
    const img = sc ? g.variantImg[sc] : g.img;
    const stones = Array.from({ length: 84 }, (_, i) => `<i style="transition-delay:${(i * 0.035).toFixed(2)}s"></i>`).join('');
    return `<section class="memorial" aria-labelledby="mem-h">
      ${pic(img, g.alt, { cls: 'mem-bg', label: img.split('/').pop() })}
      <div class="wrap narrow">
        <div class="eyebrow rv" style="color:#cfc8bb">The Graveyard of the Fallen</div>
        <h2 id="mem-h" class="rv">The graves are real.</h2>
        <p class="lead rv">${esc(g.text)}</p>
        ${sc ? `<p class="rv">${esc(g.variant[sc])}</p>` : ''}
        <div class="stones" aria-hidden="true">${stones}</div>
        <p class="fine rv">Every one of these graves belongs to a person.</p>
      </div>
    </section>`;
  }

  /* ======================================================================
     HOME
     ====================================================================== */
  function home() {
    const split = (txt, base) => { let i = 0; return txt.split(' ').map((w) => `<span class="wd">${[...w].map((ch) => `<span class="ch" style="--i:${i++};--base:${base}ms">${esc(ch)}</span>`).join('')}</span>`).join(' '); };
    const work = D.locations.find((l) => l.id === 'workshop');
    const bed = D.locations.find((l) => l.id === 'bedroom');
    const grave = D.locations.find((l) => l.id === 'graveyard');
    const cast = roster().filter((c) => !c.player);
    const mq = (hidden) => cast.map((c) => {
      const a = forms(c)[0];
      return `<a class="mq-item" href="characters.html#${c.id}"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}>
        ${pic(a.img, hidden ? '' : a.alt, { ratio: '3/4', label: a.img.split('/').pop() })}
        <b>${esc(c.name)}</b><span>${esc(c.occupation)}</span></a>`;
    }).join('');

    app().innerHTML = `
    <section class="hero intro" id="hero" aria-labelledby="title">
      <div class="hero-light"></div><div class="hero-dark"></div>
      <div class="hero-seam" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="76" y1="0" x2="62" y2="100" vector-effect="non-scaling-stroke"/></svg></div>
      <canvas data-particles="petals" data-xmax=".55" data-density="1"></canvas>
      <canvas data-particles="embers" data-xmin=".48" data-density="1"></canvas>
      ${pic('assets/key/hero-mia.png', 'Mia in ivory and gold, smiling warmly, holding white flowers.', { cls: 'hero-fig hero-mia', contain: true, eager: true })}
      ${pic('assets/key/hero-mendax.png', 'The towering silhouette of Mendax the Tortured, crowned and chained, with crimson eyes burning.', { cls: 'hero-fig hero-mendax', contain: true, eager: true })}
      <div class="hero-content">
        <h1 class="title" id="title" aria-label="My Wife is the Dark Lord">
          <span class="t1" aria-hidden="true">${split('My Wife is', 300)}</span>
          <span class="t2 dark-type" aria-hidden="true">${split('the Dark Lord', 1100)}</span>
        </h1>
        <div class="hero-copy" id="heroCopy">
          <p>You saved the kingdom.</p>
          <p>You defeated the Dark Lord.</p>
          <p>You married Mia, the healer who fought beside you.</p>
          <p>You lived happily ever after.</p>
          <p class="gap">Then you found a door she had never mentioned.</p>
          <p class="final">“Darling? Are you in there?”</p>
        </div>
        <div class="hero-cta btn-row" id="heroCta">
          <a class="btn" href="scenarios.html">Start here</a>
          <a class="btn" href="characters.html">Meet the cast</a>
        </div>
      </div>
      <a class="scroll-cue" href="#premise">The happy ending</a>
      <button class="hero-skip" id="heroSkip" type="button">Skip intro</button>
    </section>

    <section class="dusk" id="premise" aria-labelledby="premise-h">
      <div class="wrap dusk-grid">
        <div class="ring-stage rv rv-s">
          <span class="crown-shadow" aria-hidden="true">${ORN.crownShadow}</span>
          ${pic('assets/ornaments/royal-marriage.png', 'Two gold wedding rings resting on ivory silk beside a white flower, a royal seal and a burgundy ribbon, casting a faint crown-shaped shadow.', { contain: true })}
          <span class="rings-svg" aria-hidden="true">${ORN.rings}</span>
        </div>
        <div class="premise-lines">
          <div class="eyebrow rv">The story begins where the fairy tale ends</div>
          <h2 id="premise-h" class="rv">Your story begins <em>after the victory.</em></h2>
          <p class="rv drop">You led the rebellion that defeated Mendax the Tortured, took the throne and built a life with Mia. Years later, the capital has put up new streets where the old ones burned. There are mornings when the two of you have nowhere more important to be than at breakfast.</p>
          <p class="rv">The first scene begins in a room you didn’t know existed. There are costumes on the racks and sketches of armour you remember from the war. Before you’ve decided what to touch, you hear Mia calling from the next room.</p>
        </div>
      </div>
    </section>

    <section class="sec sec--dark" aria-labelledby="truth-h">
      <canvas class="sec-canvas" data-particles="motes" data-density=".6"></canvas>
      <div class="wrap">
        <div class="center"><div class="eyebrow rv" id="truth-h">At the threshold</div></div>
        <p class="quote" data-lit>${'You recognise the armour. You recognise the voice outside the door.'.split(' ').map((w) => `<span class="w">${esc(w)}</span>`).join(' ')}</p>
        ${orn('dark')}
        <p class="lead center narrow rv">You decide how the scene goes from here. Ask Mia what the room is for, keep looking, or leave before she finds you. The opening gives you a reason to doubt. It doesn’t tell you what to believe.</p>
      </div>
    </section>

    <section class="sec sec--dark" aria-labelledby="rooms-h" style="background:var(--abyss-lo)">
      <div class="wrap">
        <div class="sec-head"><div class="eyebrow rv">Explore the kingdom</div><h2 id="rooms-h" class="rv">A marriage, a locked door and a city at peace</h2></div>
        <div class="triptych">
          <a class="room rv" href="kingdom.html#bedroom" style="--d:0s">
            <div class="arch">${pic(bed.img, bed.alt, { label: bed.img.split('/').pop() })}
              <div class="room-label"><b>Life at the palace</b><span>The Royal Bedroom</span></div></div>
            <p>Two cups, books on both sides of the bed and a fire somebody keeps lit.</p>
          </a>
          ${lvl() >= 2 ? `
          <a class="room rv" href="chronicle.html#workshop" style="--d:.15s">
            <div class="arch">${pic(work.img, work.alt, { label: work.img.split('/').pop() })}
              <div class="room-label"><b>Behind the seal</b><span>The Concealed Workshop</span></div></div>
            <p>The private workshop, its projects and the evidence it may hold.</p>
          </a>` : `
          <a class="room room--locked rv" href="chronicle.html" style="--d:.15s" aria-label="A locked door. Sealed at ${esc(LEVEL_NAME(2))}.">
            <div class="arch"><div class="lock">${ORN.lock}</div>
              <div class="room-label"><b>Behind the seal</b><span>A Locked Door</span></div></div>
            <p>Contains major story spoilers. Save this door for after you’ve played.</p>
          </a>`}
          <a class="room room--quiet rv" href="kingdom.html#graveyard" style="--d:.3s">
            <div class="arch">${pic(grave.img, grave.alt, { label: grave.img.split('/').pop() })}
              <div class="room-label"><b>Remembering the fallen</b><span>The Graveyard of the Fallen</span></div></div>
            <p>Families leave flowers, ribbons and toys for the people who never came home.</p>
          </a>
        </div>
        <p class="center note rv" style="margin-top:3rem">The cast and public kingdom pages are safe to browse before playing.</p>
      </div>
    </section>

    <section class="sec" aria-labelledby="scen-h">
      <div class="float-orn" style="right:4%;top:6%" data-parallax=".15">${pic('assets/ornaments/white-flower.png', '', { contain: true, ratio: '1/1' })}</div>
      <div class="wrap">
        <div class="sec-head"><div class="eyebrow rv">Starting scenarios</div><h2 id="scen-h" class="rv">Where you begin</h2>
          <p class="lead rv">Start years after the war in Happily Ever After. A Hero’s Hollow Victory returns to the days after Mendax fell and is coming soon.</p></div>
        <div class="scen-grid">${listedScenarios.map((s) => scenCard(s, 'scenarios.html#' + s.id)).join('')}</div>
      </div>
    </section>

    <section class="sec sec--tight" aria-labelledby="cast-h" style="padding-top:0">
      <div class="wrap"><div class="sec-head"><div class="eyebrow rv">The court</div><h2 id="cast-h" class="rv">Friends, witnesses and old enemies</h2>
        <p class="lead rv">Meet the friends who fought beside you, the people who run the palace and the former enemy who might tell a different story about the war.</p></div></div>
      <div class="marquee rv"><div class="marquee-track">${mq(false)}${mq(true)}</div></div>
      <div class="btn-row" style="margin-top:2.5rem"><a class="btn" href="characters.html">The full cast</a></div>
    </section>

    ${memorial()}

    <section class="sec sec--burgundy cta-band" aria-labelledby="cta-h">
      <canvas class="sec-canvas" data-particles="embers" data-density=".5"></canvas>
      <div class="wrap narrow">
        <div class="eyebrow rv">After the ending</div>
        <h2 id="cta-h" class="rv">Is happily ever after <span class="dark-type">still possible?</span></h2>
        <p class="lead rv">You can ask for an explanation, take the evidence to someone you trust or decide you need time before you do either. What happens to the marriage and what happens to the crown don’t have to be the same decision.</p>
        <div class="btn-row rv">${S.playLink('main', 'Begin the story', 'btn btn--light')}<a class="btn btn--light" href="scenarios.html">Read the play guide</a></div>
      </div>
    </section>`;

    // Intro sequence
    const hero = $('#hero'), lines = $$('#heroCopy p'), cta = $('#heroCta'), skip = $('#heroSkip');
    const t2 = $('.title .t2');
    const timers = [];
    const finish = () => { timers.forEach(clearTimeout); hero.classList.remove('intro'); lines.forEach((p) => p.classList.add('on')); cta.classList.add('on'); $$('.title .ch').forEach((c) => { c.style.animationDelay = '0ms'; c.style.animationDuration = '1ms'; }); t2.classList.add('flicker'); skip.remove(); S.store.set('introSeen', true); };
    if (S.still()) finish();
    else {
      const fast = S.store.get('introSeen', false) ? 0.45 : 1;
      timers.push(setTimeout(() => hero.classList.remove('intro'), 200 * fast));
      lines.forEach((p, i) => timers.push(setTimeout(() => p.classList.add('on'), (2300 + i * (i >= 4 ? 1300 : 850)) * fast)));
      timers.push(setTimeout(() => { cta.classList.add('on'); t2.classList.add('flicker'); skip.remove(); S.store.set('introSeen', true); }, (2300 + 5 * 1300 + 400) * fast));
      skip.addEventListener('click', finish);
    }
    // Mouse parallax on hero figures
    if (!S.still()) {
      const figs = $$('.hero-fig', hero);
      hero.addEventListener('pointermove', (e) => {
        const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
        figs.forEach((f, i) => { f.style.transform = `translate(${x * (i ? -22 : 16)}px, ${y * (i ? -10 : 8)}px)`; });
      });
    }
    S.sparkles(hero);
  }

  /* ======================================================================
     SCENARIOS
     ====================================================================== */
  function scenarios() {
    const sec = (s, i) => `
      <section class="sec ${s.id === 'hollow' ? 'sec--burgundy' : 'sec--wood'}" id="${s.id}" aria-labelledby="h-${s.id}">
        <canvas class="sec-canvas" data-particles="${s.id === 'hollow' ? 'ash' : 'petals'}" data-density=".7"></canvas>
        <div class="wrap scen-detail ${i ? 'flip' : ''}">
          <div class="scen-art rv ${i ? 'rv-r' : 'rv-l'}">
            <span class="big-num" aria-hidden="true">${s.numeral}</span>
            ${pic(s.img, s.alt, { ratio: '16/9', label: s.img.split('/').pop() })}
          </div>
          <div>
            <div class="eyebrow rv">${s.available ? 'Available at launch' : 'Coming Soon'} · ${esc(s.when)}</div>
            <h2 id="h-${s.id}" class="rv ${s.id === 'hollow' ? 'dark-type' : ''}">${esc(s.title)}</h2>
            <p class="lead rv"><em>${esc(s.tagline)}</em></p>
            <ul class="rv" style="padding-left:1.1rem">${s.situation.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
            <p class="rv" style="font-family:var(--f-display);font-size:1.45rem;font-weight:600;color:var(--gold-hi)">${esc(s.question)}</p>
            <p class="rv"><b style="font-family:var(--f-display);letter-spacing:.2em;text-transform:uppercase;font-size:.78rem;color:var(--gold)">${s.available ? 'Your first move' : 'Where it begins'}</b><br>${esc(s.reveal)}</p>
            <div class="rv" style="display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0 1.6rem">${s.themes.map((t) => `<span class="tag" style="color:var(--gold-hi)">${esc(t)}</span>`).join('')}</div>
            <div class="btn-row rv" style="justify-content:flex-start">
              ${s.available ? S.playLink(s.id, 'Play this scenario', 'btn btn--light') : ''}
            </div>
          </div>
        </div>
      </section>`;
    app().innerHTML = `
      ${phead({ eyebrow: 'Start here', title: 'After the <span class="gild">happy ending</span>', orns: [['assets/ornaments/burgundy-ribbon.png', 'left:4%;top:28%', .15], ['assets/ornaments/hourglass.png', 'right:5%;top:34%', .1]], lead: 'Happily Ever After is the launch scenario. You play the ruler who defeated Mendax. Mia is already your wife, and the first move in the workshop is yours.' })}
      ${listedScenarios.map(sec).join('')}
      <section class="sec" aria-labelledby="guide-h">
        <div class="wrap narrow">
          <div class="sec-head"><div class="eyebrow rv">Play guide</div><h2 id="guide-h" class="rv">Make the ruler yours</h2></div>
          <div class="frame rv">${corners()}
            <h3>Your first post</h3>
            <p>Share your name, pronouns, adult age, species and anything the story should know about your appearance or history. A royal title, a fighting style or a memory from before the war are optional. You can leave details for later.</p>
            <h3>Start in the workshop</h3>
            <p>Try examining one object before Mia arrives, answering her from the doorway, or slipping out and asking an old companion what they remember. These are examples, not a choice menu.</p>
            <h3>Steer the roleplay</h3>
            <ul><li><code>/OOC</code> gives the narrator out-of-character directions.</li><li><code>/debug</code> asks it to correct a continuity problem.</li><li><code>/antiimpersonation</code> tells it to undo an action or feeling it assigned you.</li></ul>
          </div>
          <p class="note center rv" style="margin-top:2rem">A Hero’s Hollow Victory is planned for a later update. You don’t need it to play this story.</p>
          <div class="btn-row rv">${S.playLink('ever', 'Play on OOC', 'btn')}<a class="btn" href="characters.html">Browse public profiles</a></div>
        </div>
      </section>`;

  }

  /* ======================================================================
     CHARACTERS
     ====================================================================== */
  let charFilter = 'all';
  function characters() {
    const gs = groupsVisible();
    if (!gs.some((g) => g.id === charFilter)) charFilter = 'all';
    const card = (c, i) => {
      const fs = forms(c); const a = fs[0];
      const multi = fs.length > 1 ? `<span class="multi" aria-hidden="true">${fs.map((f) => `<i class="${['mendax', 'lilith'].includes(f.key) ? 'm-dark' : f.key === 'verity' ? 'm-true' : ''}"></i>`).join('')}</span>` : '';
      const art = c.player
        ? `<figure class="pic" style="--ratio:3/4"><div class="you-portrait">${ORN.crownEmpty}<span class="q">Your face. Your story.</span></div></figure>`
        : pic(a.img, a.alt, { ratio: '3/4', label: a.img.split('/').pop() });
      return `<button class="ccard tilt rv" style="--d:${(i % 6) * 0.06}s" data-open="${c.id}" data-theme="${esc(c.theme || '')}" aria-label="${esc(c.name)}, ${esc(c.occupation)}. Open profile">
        <div class="cframe">${art}<span class="shine"></span>${multi}</div>
        <div class="cmeta"><div class="cname">${esc(c.name)}</div><div class="crole">${esc(c.occupation)}</div><div class="cspec">${esc(c.species)}</div></div>
      </button>`;
    };
    app().innerHTML = `
      ${phead({ eyebrow: 'Dramatis personae', title: 'The Court <span class="gild">& Its Shadows</span>', orns: [['assets/ornaments/ledger-quill.png', 'left:4%;top:30%', .14], ['assets/ornaments/healing-staff.png', 'right:4%;top:24%', .1]], lead: 'Meet thirteen people whose lives changed in the war. Browse by affiliation to see who knows the palace, who fought beside you and who might remember a different war. Public profiles are safe before playing.' })}
      <section class="sec" style="padding-top:1rem">
        <div class="wrap">
          <div class="chips rv" role="group" aria-label="Filter by affiliation" style="margin-bottom:3rem">
            <button class="chip" data-f="all" aria-pressed="${charFilter === 'all'}">Everyone</button>
            ${gs.map((g) => `<button class="chip" data-f="${g.id}" aria-pressed="${charFilter === g.id}">${esc(g.name)}</button>`).join('')}
          </div>
          <div id="groups">
            ${gs.filter((g) => charFilter === 'all' || g.id === charFilter).map((g) => `
              <section class="group" aria-labelledby="g-${g.id}">
                <div class="group-head rv"><h2 id="g-${g.id}">${esc(g.name)}</h2><p>${esc(g.blurb)}</p></div>
                <div class="cgrid">${roster().filter((c) => c.group === g.id).map(card).join('')}</div>
              </section>`).join('')}
          </div>
          ${lvl() === 0 ? `<div class="locked-note rv" style="margin-top:1rem"><span>Additional profile notes contain major story spoilers.</span>${raiseBtn(1, 'Crack the seal')}</div>` : ''}
        </div>
      </section>`;
    $$('[data-f]').forEach((b) => b.addEventListener('click', () => { charFilter = b.dataset.f; characters(); S.enhance(app()); }));
    $$('[data-open]').forEach((b) => b.addEventListener('click', () => profile(b.dataset.open)));
    wireRaise(app());
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash && charById(hash) && roster().some((c) => c.id === hash)) setTimeout(() => profile(hash), 300);
  }

  const THEME_PARTICLES = { mia: 'petals', mendax: 'embers', demi: 'violet', lilith: 'embers', verity: 'charms' };

  function profile(id, formKey) {
    let c = charById(id); if (!c) return;
    if (c.legend && lvl() >= 1) { formKey = c.id; c = charById(c.owner); }
    const fs = forms(c);
    let cur = fs.find((f) => f.key === formKey) || fs[0];
    const dlg = S.openDialog(`<div class="dlg" role="document"><button class="dlg-x" data-close aria-label="Close profile">×</button>
      <div class="dlg-art" id="dArt"></div><div class="dlg-body" id="dBody"></div></div>`);
    const box = $('.dlg', dlg);
    dlg.setAttribute('aria-label', c.name + ' profile');
    history.replaceState(null, '', '#' + c.id);
    dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname));

    const artLayer = (f) => {
      if (c.player) return `<div class="art-layer"><div class="you-portrait" style="background:none">${ORN.crownEmpty}<span class="q">Your face. Your story.</span></div></div>`;
      return `<div class="art-layer">${pic(f.img, f.alt, { contain: true, eager: true, label: f.img.split('/').pop() })}</div>`;
    };
    const drawArt = (animate, origin) => {
      const art = $('#dArt', dlg);
      const theme = cur && (cur.theme || c.theme);
      const canvas = `<canvas data-particles="${THEME_PARTICLES[theme] || 'motes'}" data-density=".7"></canvas>`;
      const scale = c.id === 'demi' && fs.length > 1;
      if (!animate) {
        art.innerHTML = artLayer(cur) + canvas + `<div class="art-caption">${esc(cur ? cur.label : 'You')}</div>` + (scale ? scaleCmp() : '');
      } else {
        $$('canvas, .art-caption', art).forEach((n) => n.remove());
        const old = $$('.art-layer', art); old.forEach((o) => o.classList.add('leaving'));
        art.insertAdjacentHTML('beforeend', artLayer(cur));
        const nl = art.lastElementChild; nl.classList.add('entering');
        if (origin) { nl.style.setProperty('--cx', origin.x + '%'); nl.style.setProperty('--cy', origin.y + '%'); }
        nl.getBoundingClientRect(); requestAnimationFrame(() => nl.classList.remove('entering'));
        setTimeout(() => old.forEach((o) => o.remove()), S.still() ? 0 : 1000);
        art.insertAdjacentHTML('beforeend', canvas + `<div class="art-caption">${esc(cur.label)}</div>`);
        const sc = $('.scale-cmp', art); if (sc) art.appendChild(sc);
      }
      S.enhance(art);
    };
    const scaleCmp = () => {
      const demi = fs.find((f) => f.key === 'demi'), lil = fs.find((f) => f.key === 'lilith');
      const max = lil.heightCm + 25; // horns
      return `<div class="scale-cmp" id="scaleCmp" aria-label="Height comparison: Demi about 160 centimetres in boots, Lilith about 190 centimetres plus horns.">
        <div class="lines" aria-hidden="true"></div>
        <div class="stage">
          <div class="who" style="height:${(demi.heightCm / max) * 100}%">${pic(demi.img, '', { contain: true, label: 'demi.png' })}<span>Demi · ~5′3″ in boots</span></div>
          <div class="who" style="height:100%">${pic(lil.img, '', { contain: true, label: 'lilith.png' })}<span>Lilith · ~190 cm + horns</span></div>
        </div></div>`;
    };

    const drawBody = () => {
      const form = cur && cur.key !== c.id ? charById(cur.key) : null; // e.g. Mendax record when viewing Mia's construct
      const shown = form || c;
      const theme = (cur && cur.theme) || c.theme || '';
      box.className = 'dlg' + (theme ? ' th-' + theme : '');
      const rels = (c.relationships || []).filter((r) => r.spoiler <= lvl());
      const secs = (c.secrets || []).filter((s) => s.level <= lvl());
      const hiddenSecs = (c.secrets || []).length - secs.length + (c.relationships || []).filter((r) => r.spoiler > lvl()).length + ((c.appearances || []).length - fs.length);
      const facts = [
        ['Species', form ? (cur.isConstruct ? 'None. An artificial construct' : shown.species) : c.species],
        ['Occupation', shown.occupation], ['Formerly', shown.former], ['Age', shown.age], ['Height', c.heightNote && !form ? c.heightNote : (cur && cur.key === 'lilith' ? 'About 190 cm, excluding horns' : '')],
        ['What they know at the start', lvl() >= 1 ? c.knows : '']
      ].filter(([, v]) => v);
      $('#dBody', dlg).innerHTML = `
        <div class="eyebrow">${esc(shown.affiliation)}</div>
        <h2>${esc(cur ? cur.label : c.name)}</h2>
        <div class="role">${esc(shown.occupation)}${shown.former && shown.former !== 'Unrecorded' ? ' · formerly ' + esc(shown.former) : ''}</div>
        ${fs.length > 1 ? `<div class="id-switch" role="group" aria-label="Identities">${fs.map((f) => `<button type="button" data-form="${f.key}" aria-pressed="${f.key === cur.key}"><i></i>${esc(f.label)}</button>`).join('')}
          ${c.id === 'demi' ? `<button type="button" data-scale aria-pressed="false">Compare heights</button>` : ''}</div>` : ''}
        ${cur && cur.isConstruct ? `<p class="construct-note">Mendax is not a second personality and was never alive. He was a construct, built and voiced by ${lvl() >= 2 ? 'Verity' : esc(c.name)}.</p>` : ''}
        ${cur && cur.isTrueSelf ? `<p class="construct-note">Verity is not a hidden personality. Mia is the healer she played using a physical disguise. Mendax was the puppet she operated remotely.</p>` : ''}
        ${form && form.id === 'lilith' ? `<p class="construct-note">Lilith is not a separate person. Demi transformed her body with magic. The costume doesn’t change when the spell drops.</p>` : ''}
        <div class="facts">${facts.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
        <p class="lead" style="color:inherit">${esc(shown.intro)}</p>
        ${shown.personality && shown.personality.length ? `<div class="dlg-section"><h3>Temperament</h3><div class="traits">${shown.personality.map((p) => `<span>${esc(p)}</span>`).join('')}</div></div>` : ''}
        <div class="dlg-section"><h3>${c.player ? 'Your part' : 'You and them'}</h3><p>${esc(shown.playerNote)}</p></div>
        <div class="dlg-section"><h3>Significance</h3><p>${esc(shown.significance)}</p></div>
        ${rels.length ? `<div class="dlg-section"><h3>Bonds</h3>${rels.map((r) => { const o = charById(r.with); const oa = forms(o)[0]; return `<button class="rel" type="button" data-goto="${o.id}">${pic(oa.img, '', { ratio: '1/1', label: '' })}<div><b>${esc(o.name)}${r.spoiler ? ' <span class="tag tag--secret">Secret</span>' : ''}</b><span>${esc(r.text)}</span></div></button>`; }).join('')}</div>` : ''}
        ${secs.length ? `<div class="dlg-section"><h3>Beneath the surface</h3>${secs.map((s) => `<div class="secret"><span class="tag tag--secret">${s.level === 2 ? 'Revelation' : 'Secret'}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('')}</div>` : ''}
        ${hiddenSecs > 0 && lvl() < 2 ? `<div class="locked-note"><span>${hiddenSecs === 1 ? 'One entry remains' : hiddenSecs + ' entries remain'} under seal.</span>${raiseBtn(lvl() + 1)}</div>` : ''}`;
      $$('[data-form]', dlg).forEach((b) => b.addEventListener('click', (e) => {
        if (b.dataset.form === cur.key) return;
        cur = fs.find((f) => f.key === b.dataset.form);
        const r = $('#dArt', dlg).getBoundingClientRect(), br = b.getBoundingClientRect();
        const origin = window.innerWidth > 900 ? { x: 100, y: Math.max(0, Math.min(100, ((br.top - r.top) / r.height) * 100)) } : { x: 50, y: 100 };
        drawBody(); drawArt(true, origin);
        const sc = $('#scaleCmp', dlg); if (sc) sc.classList.remove('on');
        $('[data-form="' + cur.key + '"]', dlg).focus();
      }));
      const sb = $('[data-scale]', dlg);
      sb && sb.addEventListener('click', () => { const on = $('#scaleCmp', dlg).classList.toggle('on'); sb.setAttribute('aria-pressed', String(on)); });
      $$('[data-goto]', dlg).forEach((b) => b.addEventListener('click', () => { dlg.close(); setTimeout(() => profile(b.dataset.goto), 50); }));
      $$('[data-raise]', dlg).forEach((b) => b.addEventListener('click', () => { const to = Number(b.dataset.raise); dlg.close(); State.setSpoiler(to); S.toast('Seal set to: ' + LEVEL_NAME(to)); setTimeout(() => profile(c.id, cur && cur.key), 120); }));
      S.enhance($('#dBody', dlg));
    };
    drawBody(); drawArt(false);
  }

  /* ======================================================================
     KINGDOM & LOCATIONS
     ====================================================================== */
  function kingdom() {
    const sc = 'ever';
    const locs = D.locations;
    const groups = [...new Set(locs.map((l) => l.group))];
    const locCard = (l, i) => {
      if (l.spoiler > lvl()) {
        return `<div class="loc loc--sealed rv" style="--d:${(i % 3) * 0.08}s"><figure class="pic" style="--ratio:16/9"></figure>
          <div class="sealed">${ORN.lock}<div><b>${l.id === 'workshop' ? 'A Locked Door' : 'A Sealed Place'}</b><span>Revealed at ${esc(LEVEL_NAME(l.spoiler))}</span></div></div></div>`;
      }
      const img = sc && l.variantImg ? l.variantImg[sc] : l.img;
      return `<button class="loc rv" id="${l.id}" style="--d:${(i % 3) * 0.08}s" data-loc="${l.id}" aria-label="${esc(l.name)}. Open">
        ${pic(img, l.alt, { ratio: '16/9', label: img.split('/').pop() })}
        ${l.spoiler ? `<span class="tag tag--secret">${l.spoiler === 2 ? 'Revelation' : 'Secret'}</span>` : ''}
        <div class="loc-cap"><b>${esc(l.name)}</b><span>${esc(l.group)}</span></div></button>`;
    };
    app().innerHTML = `
      ${phead({ eyebrow: 'The realm', title: 'A Kingdom <span class="gild">Worth Saving</span>', orns: [['assets/ornaments/royal-seal.png', 'right:5%;top:30%', .12]], lead: 'See the kingdom as it stands at the opening: years into reconstruction, with new opportunities and old grievances that still matter.', img: 'assets/locations/capital.jpg', particles: 'petals' })}
      <section class="sec" style="padding-top:2rem">
        <div class="wrap two-col">
          <div>
            <div class="eyebrow rv">After the Dark Lord</div>
            <h2 class="rv">What changed after the war</h2>
            <p class="rv drop">Under the former king, wealth and standing favoured humans and elves. Many other families lived with exclusion, poor access to care and deaths that scarcely entered the public record.</p>
            <p class="rv">Years into your reign, repaired buildings and a busy market speak to real recovery. People once shut out have more room to build a life. That progress hasn’t reached everyone, and not everyone who fought the old order stood on your side.</p>
          </div>
          <div class="frame rv rv-r">${corners()}
            ${pic('assets/locations/capital.jpg', 'A wide view of the prosperous, rebuilt capital under a clear sky.', { ratio: '16/9' })}
            <p class="note" style="margin:1rem 0 0">${esc((sc ? D.locations[0].variant[sc] : 'The Kingdom at Peace. The peace is genuine.'))}</p>
          </div>
        </div>
      </section>

      <section class="sec" style="padding-top:0" aria-labelledby="sp-h">
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">Peoples of the realm</div><h2 id="sp-h" class="rv">Who lives here</h2>
            <p class="lead rv">Humans, elves, beastkin, dwarves, dragonkin and kobolds all take part in ordinary civil life, and they fought on both sides of the war.</p></div>
          <div class="species-grid">${D.species.map((s, i) => `<div class="sp rv" style="--d:${(i % 4) * 0.07}s"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p><small>In the cast: ${esc(s.example)}</small></div>`).join('')}</div>
        </div>
      </section>

      <section class="sec sec--wood" aria-labelledby="in-h">
        <canvas class="sec-canvas" data-particles="motes" data-density=".6"></canvas>
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">The restored order</div><h2 id="in-h" class="rv">Who holds the kingdom together</h2>
            <p class="lead rv">The old party serves in offices that answer different questions. For a threat to a witness, start with the Guard. For a question about the law or succession, talk to the Chancellor.</p></div>
          <div class="inst-list rv">${D.institutions.map((x) => `<div><b>${esc(x.name)}</b><span>${esc(x.holder)}</span></div>`).join('')}</div>
        </div>
      </section>

      <section class="sec" aria-labelledby="loc-h">
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">Places</div><h2 id="loc-h" class="rv">Where the story lives</h2></div>
          ${groups.map((g) => `<div class="loc-group"><h3 class="rv">${esc(g)}</h3><div class="loc-grid">${locs.filter((l) => l.group === g).map(locCard).join('')}</div></div>`).join('')}
        </div>
      </section>
      ${memorial()}`;

    $$('[data-loc]').forEach((b) => b.addEventListener('click', () => location_(b.dataset.loc)));
    const hash = location.hash.slice(1);
    const hl = hash && locs.find((l) => l.id === hash && l.spoiler <= lvl());
    if (hl) setTimeout(() => { const el = $('#' + hl.id); el && el.scrollIntoView({ block: 'center' }); location_(hl.id); }, 350);
  }

  function location_(id) {
    const l = D.locations.find((x) => x.id === id); if (!l || l.spoiler > lvl()) return;
    const sc = 'ever';
    const img = sc && l.variantImg ? l.variantImg[sc] : l.img;
    const quiet = l.mood === 'quiet';
    const who = (l.chars || []).filter((cid) => { const c = charById(cid); return c && (!c.legend || true); }).map(charName);
    const variants = l.variant ? (sc ? [[sc, l.variant[sc]]] : Object.entries(l.variant)) : [];
    const label = { hollow: 'A Hero’s Hollow Victory', ever: 'Happily Ever After' };
    S.openDialog(`<div class="lbox ${quiet ? 'quiet' : ''} dk">
      <button class="dlg-x" data-close aria-label="Close">×</button>
      ${pic(img, l.alt, { ratio: '16/9', eager: true, label: img.split('/').pop() })}
      <div class="lbox-body">
        <div>
          <div class="eyebrow">${esc(l.group)}</div>
          <h2>${esc(l.name)}</h2>
          <p class="lead" style="color:#d6ccbc">${esc(l.text)}</p>
          ${variants.map(([k, v]) => `<div class="variant"><b>${esc(label[k])}</b>${esc(v)}</div>`).join('')}
          ${quiet ? `<p class="quiet-note">This is not a haunted place. The losses here were real people, and the place should be remembered that way.</p>` : ''}
        </div>
        <div>
          ${who.length ? `<div class="eyebrow">Associated characters</div><div class="who-here">${who.map((n) => `<span>${esc(n)}</span>`).join('')}</div>` : ''}
          ${l.thematic ? `<div class="variant" style="margin-top:1.4rem"><b>One of three rooms</b>${esc({ gained: 'The life you built together.', how: 'Where the work was done.', paid: 'Where the kingdom remembers its losses.' }[l.thematic])}</div>` : ''}
        </div>
      </div></div>`, '');
  }

  /* ======================================================================
     CHRONICLE — the Hidden History
     ====================================================================== */
  function chronicle() {
    if (lvl() === 0) {
      app().innerHTML = `
        <section class="sec--dark gate">
          <canvas class="sec-canvas" data-particles="embers" data-density=".7"></canvas>
          <div class="wrap">
            <div class="eyebrow rv">Confidential</div>
            <h1 class="rv dark-type" style="color:var(--ivory-hi)">The Hidden History</h1>
            <p class="warn rv">This page contains major spoilers beyond the title and opening scene. If you’d rather discover what happened in play, leave the seal intact.</p>
            <div class="letter rv rv-s" id="letter">
              <div class="env"></div><div class="flap"></div>
              <button class="seal" id="breakSeal" aria-label="Break the seal and reveal the hidden history">${ORN.seal}</button>
            </div>
            <p class="note rv">Click the seal to break it. You can mend it again from the seal in the header whenever you like.</p>
          </div>
        </section>`;
      $('#breakSeal').addEventListener('click', () => {
        $('#letter').classList.add('broken');
        setTimeout(() => { State.setSpoiler(1); S.toast('The seal cracks. Secrets revealed.'); window.scrollTo(0, 0); }, S.still() ? 0 : 1500);
      });
      return;
    }
    const mia = charById('mia'), demi = charById('demi');
    const unaware = ['alexa', 'orchidea', 'lilianna', 'hayden', 'cinzia', 'kailynn', 'rosalia', 'eizan', 'euridice', 'kael'];
    const work = D.locations.find((l) => l.id === 'workshop');
    const truth = lvl() >= 2;
    const pairs = [
      truth
        ? { a: mia.appearances[2], b: mia.appearances[0], c: mia.appearances[1], title: 'The Woman, the Heroine and the Villain', text: 'Verity played two roles during the war. As Mia, she wore a wig and coloured contacts, trained her voice and healed real patients. As Mendax, she operated a construct she had built. The two roles needed different tools, but both answered to her.' }
        : { a: mia.appearances[0], b: mia.appearances[1], title: 'The Healer and the Dark Lord', text: 'The same woman stood at both ends of the war. Mia healed the party with real magic, and Mendax, a colossal empty construct, spoke only the words she gave him. He was never a second personality. He was her creation.' },
      { a: demi.appearances[0], b: demi.appearances[1], title: 'The Steward and the Grand Vizier', text: 'Demi is petite, with small rounded horns. Lilith towered at around 190 cm with horns built to frighten. Demi’s body was transformed by magic; her towering robes and sceptre were not. She took the role willingly and was responsible for making the regime work.' }
    ];
    app().innerHTML = `
      ${phead({ eyebrow: LEVEL_NAME(lvl()), title: '<span class="dark-type">The Hidden History</span>', orns: [['assets/ornaments/dark-crown.png', 'right:6%;top:26%', .14], ['assets/ornaments/rusted-chain.png', 'left:3%;top:20%', .1]], lead: 'What the kingdom does not know, and what almost nobody at court suspects.', dark: true, particles: 'embers' })}

      <section class="sec sec--dark" style="padding-top:2rem" aria-labelledby="id-h">
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">${truth ? 'Two people, five faces' : 'Two people, four faces'}</div><h2 id="id-h" class="rv">${truth ? 'The people behind the roles' : 'Who stood behind the throne'}</h2></div>
          ${pairs.map((p, i) => `
            <div class="two-col" style="margin-bottom:4rem">
              <div class="rv ${i ? 'rv-r' : 'rv-l'}" style="display:grid;grid-template-columns:repeat(${p.c ? 3 : 2},1fr);gap:1rem;align-items:end;${i ? 'order:2' : ''}">
                <div style="${p.a.heightCm ? 'width:' + Math.round((p.a.heightCm / (p.b.heightCm + 25)) * 100) + '%;justify-self:center' : ''}">${pic(p.a.img, p.a.alt, { ratio: '3/4', contain: true, label: p.a.img.split('/').pop() })}<p class="note center" style="margin-top:.5rem">${esc(p.a.label)}</p></div>
                <div>${pic(p.b.img, p.b.alt, { ratio: '3/4', contain: true, label: p.b.img.split('/').pop() })}<p class="note center" style="margin-top:.5rem">${esc(p.b.label)}</p></div>
                ${p.c ? `<div>${pic(p.c.img, p.c.alt, { ratio: '3/4', contain: true, label: p.c.img.split('/').pop() })}<p class="note center" style="margin-top:.5rem">${esc(p.c.label)}</p></div>` : ''}
              </div>
              <div class="rv"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><a class="btn btn--light" href="characters.html#${i ? 'demi' : 'mia'}">Open profile</a></div>
            </div>`).join('')}
        </div>
      </section>

      <section class="sec sec--plum" aria-labelledby="rh-h">
        <canvas class="sec-canvas" data-particles="roses" data-density=".9"></canvas>
        <div class="wrap narrow">
          <div class="sec-head"><div class="eyebrow rv">From the rehearsal room</div><h2 id="rh-h" class="rv">The visionary and the pragmatist</h2></div>
          <div class="frame rv" id="script">${corners()}
            ${[[truth ? 'Verity' : 'Mia', 'I was thinking your entrance could involve enchanted rose petals that turn black as they touch the ground.'], ['Demi', 'That’s excruciating.'], [truth ? 'Verity' : 'Mia', 'So no?'], ['Demi', '…They should turn black before they touch the ground. Otherwise nobody will see it.']]
              .map(([w, t], i) => `<p class="rv" style="--d:${0.3 + i * 0.9}s"><b style="font-family:var(--f-display);letter-spacing:.2em;text-transform:uppercase;font-size:.8rem;color:${w !== 'Demi' ? 'var(--gold-hi)' : 'var(--silver)'}">${w}</b><br><span style="font-family:var(--f-display);font-size:1.35rem">${esc(t)}</span></p>`).join('')}
          </div>
          <p class="note center rv" style="margin-top:1.4rem">They took the performance seriously. The people who lived through the war paid for that work.</p>
        </div>
      </section>

      <section class="sec sec--dark" aria-labelledby="tl-h">
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">The chronicle</div><h2 id="tl-h" class="rv">How the happy ending was written</h2></div>
          <div class="timeline">
            ${D.chronicle.map((e) => (lvl() >= 2 && e.l2 ? Object.assign({}, e, e.l2) : e)).map((e) => e.level <= lvl()
              ? `<article class="tl-item"><span class="dot" aria-hidden="true"></span><div class="era">${esc(e.era)}</div><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></article>`
              : `<article class="tl-item sealed"><span class="dot" aria-hidden="true"></span><div class="era">${esc(e.era)}</div><h3>A sealed entry</h3><p>Revealed at ${esc(LEVEL_NAME(e.level))}.</p></article>`).join('')}
          </div>
        </div>
      </section>

      <section class="sec sec--burgundy" aria-labelledby="kn-h">
        <div class="wrap">
          <div class="sec-head"><div class="eyebrow rv">The ledger of knowing</div><h2 id="kn-h" class="rv">Who knows what</h2>
            <p class="lead rv">This is who knows about the deception when play begins. A person may know a great deal about the war without knowing who was behind it. Who learns more depends on what happens in your story.</p></div>
          <div class="ledger">
            <div class="rv"><h3>The whole truth</h3><ul><li>${truth ? 'Verity<small>She wrote it, and played the lead.</small>' : 'Mia<small>She wrote it.</small>'}</li><li>Demi<small>She made it work.</small></li></ul></div>
            <div class="rv" style="--d:.1s"><h3>A piece of it</h3><ul><li>Cheyanne<small>Knows Mendax was a construct, but not who controlled him or why.</small></li></ul></div>
            <div class="rv" style="--d:.2s"><h3>Unaware of the deception</h3><ul>${unaware.map((id) => `<li>${esc(charById(id).name)}</li>`).join('')}</ul></div>
          </div>
        </div>
      </section>

      <section class="sec sec--dark" id="workshop" aria-labelledby="ws-h">
        <canvas class="sec-canvas" data-particles="embers" data-density=".5"></canvas>
        <div class="wrap">
          ${lvl() >= 2 ? `
            <div class="sec-head"><div class="eyebrow rv">${esc(LEVEL_NAME(2))}</div><h2 id="ws-h" class="rv">The Concealed Workshop</h2></div>
            <div class="workshop">
              <div class="rv rv-l">${pic('assets/cg/behind-the-dark-lord.jpg', 'In a cluttered secret workshop, Verity, plum-haired and in her wine-coloured coat, stands small and awkwardly cheerful beside the colossal inactive armour of Mendax.', { ratio: '16/9' })}</div>
              <div class="rv rv-r"><p class="drop">${esc(work.text)}</p><p>A pale blonde wig rests on a wig stand near a cream healer’s robe and rehearsal notes. The idle control equipment and armour designs are a different trail of evidence. Finding them in a room off your apartments gives you a place to begin; it doesn’t prove who gave every order.</p></div>
            </div>
            <div class="rv" style="margin-top:2.5rem">${pic(work.img, work.alt, { ratio: '16/9' })}</div>
            ${orn('dark')}
            <p class="lead center narrow rv">The life you shared and the lives lost in the war can both inform what you decide to do next.</p>`
          : `<div class="center"><div class="eyebrow rv">${esc(LEVEL_NAME(2))}</div><h2 id="ws-h" class="rv">A Locked Door</h2>
              <p class="lead narrow rv">Open this section for full spoilers about the workshop, what it was used for and how it relates to the war.</p>
              <div class="rv room--locked" style="width:110px;margin:1.5rem auto;color:var(--gold)">${ORN.lock}</div>
              <div class="btn-row rv"><button class="btn btn--light" data-raise="2">Break the seal completely</button></div></div>`}
        </div>
      </section>`;
    wireRaise(app());
    $$('.btn[data-raise]').forEach((b) => b.addEventListener('click', () => setTimeout(() => { const w = $('#workshop'); w && w.scrollIntoView(); }, 60)));
  }

  /* ======================================================================
     GALLERY
     ====================================================================== */
  let galFilter = 'all';
  const KINDS = [['all', 'Everything'], ['promo', 'Key Art'], ['cg', 'Event CGs'], ['character', 'Characters'], ['emotion', 'Expressions'], ['location', 'Places'], ['chibi', 'Chibi'], ['webtoon', 'Webtoon']];
  function galleryItems() {
    const items = [];
    const seen = new Map();
    D.characters.forEach((c) => (c.appearances || []).forEach((a) => {
      const spoiler = c.legend ? 0 : a.spoiler;
      if (seen.has(a.img)) { const it = seen.get(a.img); it.spoiler = Math.min(it.spoiler, spoiler); return; }
      const it = { src: a.img, kind: 'character', ratio: '3/4', spoiler, title: a.label, alt: a.alt, contain: true };
      seen.set(a.img, it); items.push(it);
    }));
    D.locations.forEach((l) => {
      if (l.variantImg) Object.entries(l.variantImg).filter(([k]) => launchScenarios.some((s) => s.id === k)).forEach(([k, src]) => items.push({ src, kind: 'location', ratio: '16/9', spoiler: l.spoiler, title: `${l.name} (${k === 'hollow' ? 'just after the war' : 'years later'})`, alt: l.alt }));
      else items.push({ src: l.img, kind: 'location', ratio: '16/9', spoiler: l.spoiler, title: l.name, alt: l.alt });
    });
    return D.gallery.concat(items);
  }
  function gallery() {
    const all = galleryItems();
    const vis = all.filter((g) => g.spoiler <= lvl());
    const list = vis.filter((g) => galFilter === 'all' || g.kind === galFilter);
    const hidden = all.length - vis.length;
    app().innerHTML = `
      ${phead({ eyebrow: 'The gallery', title: 'Illuminations', orns: [['assets/ornaments/gilt-frame.png', 'left:5%;top:30%', .12]], lead: 'Portraits, places and moments from the story. Some images stay sealed until you choose to see them.' })}
      <section class="sec" style="padding-top:1rem">
        <div class="wrap">
          <div class="chips rv" role="group" aria-label="Filter images" style="margin-bottom:2.5rem">
            ${KINDS.filter(([k]) => k === 'all' || vis.some((g) => g.kind === k)).map(([k, n]) => `<button class="chip" data-g="${k}" aria-pressed="${galFilter === k}">${n}</button>`).join('')}
          </div>
          <div class="masonry">${list.map((g, i) => `<button class="g-item rv ${g.contain ? 'contain' : ''}" style="--d:${(i % 6) * 0.05}s" data-gi="${i}" aria-label="View ${esc(g.title)}">
            ${pic(g.src, g.alt, { ratio: g.ratio, label: g.src.split('/').pop() })}
            <div class="g-cap"><b>${esc(g.title)}</b>${g.spoiler ? `<span class="tag tag--secret">${g.spoiler === 2 ? 'Revelation' : 'Secret'}</span>` : ''}</div></button>`).join('')}</div>
          ${hidden ? `<p class="hidden-count rv">${hidden} more ${hidden === 1 ? 'image is' : 'images are'} sealed. <button class="chip" data-raise="${lvl() + 1}" style="margin-left:.5rem">Reveal: ${esc(LEVEL_NAME(lvl() + 1))}</button></p>` : ''}
        </div>
      </section>`;
    $$('[data-g]').forEach((b) => b.addEventListener('click', () => { galFilter = b.dataset.g; gallery(); S.enhance(app()); }));
    $$('[data-gi]').forEach((b) => b.addEventListener('click', () => viewer(list, Number(b.dataset.gi))));
    wireRaise(app());
  }
  function viewer(list, i) {
    const dlg = S.openDialog(`<div class="g-view dk"><button class="dlg-x" data-close aria-label="Close" style="--t-acc:var(--gold);--t-bg:var(--abyss);--t-fg:var(--ivory)">×</button>
      <div class="stage" id="gStage"></div>
      <button class="g-nav prev" aria-label="Previous image">‹</button><button class="g-nav next" aria-label="Next image">›</button>
      <div class="g-meta"><b id="gTitle"></b><span id="gCount" class="note"></span></div></div>`);
    const show = () => {
      const g = list[i];
      $('#gStage', dlg).innerHTML = pic(g.src, g.alt, { ratio: g.ratio, contain: true, eager: true, label: g.src.split('/').pop() });
      $('#gTitle', dlg).textContent = g.title; $('#gCount', dlg).textContent = `${i + 1} / ${list.length}`;
      S.enhance(dlg);
    };
    const go = (d) => { i = (i + d + list.length) % list.length; show(); };
    $('.prev', dlg).addEventListener('click', () => go(-1)); $('.next', dlg).addEventListener('click', () => go(1));
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    show();
  }

  /* ---------- Re-render on preference changes ---------- */
  const PAGES = { home, scenarios, characters, kingdom, chronicle, gallery };
  State.on(() => {
    const fn = PAGES[document.body.dataset.page]; if (!fn) return;
    const y = window.scrollY;
    $$('dialog.modal[open]').forEach((d) => d.close());
    if (document.body.dataset.page === 'home') { // keep the intro from replaying
      S.store.set('introSeen', true);
    }
    fn(); S.enhance(app());
    if (document.body.dataset.page === 'home') { const h = $('#heroSkip'); h && h.click(); }
    window.scrollTo(0, y);
  });

  window.Pages = PAGES;
})();
