/* Put audio files in assets/music/ and add tracks here.
   Example: { title: 'Your track title', src: 'assets/music/your-track.mp3' } */
(() => {
  'use strict';
  const tracks = [
    // Add soundtrack tracks here in playback order.
  ];
  const key = 'mwdl:soundtrack';
  const load = () => {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  };
  document.addEventListener('DOMContentLoaded', () => {
    const prefs = load();
    const host = document.createElement('details');
    host.className = 'mwdl-music';
    host.innerHTML = `
      <summary aria-label="Soundtrack" title="Open soundtrack player">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>
        </svg>
      </summary>
      <div class="mwdl-music-panel">
        <h2>Soundtrack</h2>
        <p class="mwdl-music-empty">No tracks are available yet.</p>
        <div class="mwdl-music-controls" hidden>
          <label>Track <select aria-label="Soundtrack track"></select></label>
          <audio controls preload="none" aria-label="Soundtrack playback"></audio>
          <p class="mwdl-music-status" role="status"></p>
        </div>
      </div>`;
    document.body.append(host);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && host.open && host.contains(document.activeElement)) {
        host.open = false;
        host.querySelector('summary').focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (host.open && !host.contains(e.target)) host.open = false;
    });
    if (!tracks.length) return;

    const select = host.querySelector('select');
    const audio = host.querySelector('audio');
    const status = host.querySelector('[role="status"]');
    host.querySelector('.mwdl-music-empty').hidden = true;
    host.querySelector('.mwdl-music-controls').hidden = false;
    let current = Math.max(0, tracks.findIndex(t => t.src === prefs.track));
    audio.volume = typeof prefs.volume === 'number' && Number.isFinite(prefs.volume)
      ? Math.min(1, Math.max(0, prefs.volume)) : .45;
    audio.muted = prefs.muted === true;
    audio.loop = tracks.length === 1;
    tracks.forEach((t, i) => {
      const option = document.createElement('option');
      option.value = String(i);
      option.textContent = t.title;
      select.append(option);
    });
    function save() {
      try { localStorage.setItem(key, JSON.stringify({ track: tracks[current].src, volume: audio.volume, muted: audio.muted })); } catch {}
    }
    function setTrack(i, keepPlaying = false) {
      current = i;
      select.value = String(i);
      status.textContent = '';
      audio.src = tracks[i].src;
      save();
      if (keepPlaying) {
        audio.play().catch((error) => {
          if (error.name !== 'AbortError' && current === i) status.textContent = 'Could not start this track. Press Play or choose another.';
        });
      }
    }
    select.addEventListener('change', () => setTrack(Number(select.value), !audio.paused));
    audio.addEventListener('ended', () => setTrack((current + 1) % tracks.length, true));
    audio.addEventListener('volumechange', save);
    audio.addEventListener('playing', () => { status.textContent = ''; host.dataset.playing = 'true'; });
    audio.addEventListener('pause', () => { host.dataset.playing = 'false'; });
    audio.addEventListener('error', () => {
      status.textContent = 'This track is unavailable.';
      host.dataset.playing = 'false';
    });
    setTrack(current);
  }, { once: true });
})();
