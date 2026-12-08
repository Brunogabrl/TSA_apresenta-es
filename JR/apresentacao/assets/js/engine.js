/* Motor da apresentação: navegação, modos, filmes, áudio e controles. */
window.Deck = (function () {
  const $ = id => document.getElementById(id);
  const scenes = [];
  const CH = { 2: ['Capítulo 1', 'O contexto'], 4: ['Capítulo 2', 'A solução'], 5: ['Capítulo 3', 'O sistema em ação'], 11: ['Capítulo 4', 'A visão gerencial'] };
  const S = {
    i: -1, tl: null, el: null, mode: 'narrativa', auto: true, paused: false, busy: false,
    started: false, film: null, hold: null, token: 0, seen: {}, portrait: false, limit: Infinity, noHold: false, rm: matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  function add(s) { scenes.push(s); }

  /* ---------- layout ---------- */
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    const portrait = vh > vw * 1.15;
    const st = $('stage');
    const turned = portrait !== S.portrait;
    if (turned) { S.portrait = portrait; st.classList.toggle('portrait', portrait); }
    const W = portrait ? 1080 : 1920, H = portrait ? 1920 : 1080;
    st.style.transform = `translate(-50%,-50%) scale(${Math.min(vw / W, vh / H)})`;
    if (S.el) Kit.fit(S.el);
    if (turned && S.tl && !S.film) go(S.i, { quick: true, at: S.tl.time() }); // reconstrói no novo formato
    const small = Math.min(vw, vh) < 500;
    $('rotate-hint').hidden = !(portrait && small) || S.hintOff || !S.started;
  }

  /* ---------- etapas ----------
     Fonte única para navegação e indicador. Cada rótulo da linha do tempo abre
     uma etapa; a primeira começa em zero. O filme de uma cena é a etapa inicial. */
  const stepTimes = tl => [0, ...Object.values(tl.labels).filter(x => x > .01).sort((a, b) => a - b)];
  const stepEnd = (tl, k) => { const t = stepTimes(tl); return k + 1 < t.length ? t[k + 1] - .001 : tl.duration(); };
  const stepOf = tl => { const c = tl.time(); return stepTimes(tl).filter(x => x <= c + .0005).length - 1; };
  const hasFilm = () => !!scenes[S.i].film && !S.rm;
  const manual = () => S.mode === 'livre';

  /* No modo manual cada etapa roda até o fim e aguarda o apresentador. */
  function armLimit() { S.limit = manual() && S.tl ? stepEnd(S.tl, stepOf(S.tl)) : Infinity; }
  function guardStep(tl) {
    if (tl !== S.tl || tl.time() < S.limit || S.limit >= tl.duration()) return;
    const at = S.limit; S.limit = Infinity;
    tl.pause(at, false);
  }
  function playStep(k) {
    const tl = S.tl;
    tl.seek(stepTimes(tl)[k], false);
    armLimit();
    tl.play();
  }
  /* Jumps de estado final não passam pela parada de etapa. */
  function complete(tl) { S.limit = Infinity; tl.progress(1, false); tl.pause(); }

  let lastStep = '';
  function paintSteps() {
    const el = $('steps');
    if (!S.tl || S.i < 0) return;
    const base = hasFilm() ? 1 : 0, n = stepTimes(S.tl).length + base;
    const k = S.film ? 0 : stepOf(S.tl) + base;
    const done = !S.film && S.tl.progress() >= .999;
    const key = [S.i, n, k, done].join();
    if (key === lastStep) return;
    lastStep = key;
    if (el.children[0].children.length !== n) el.children[0].innerHTML = '<i></i>'.repeat(n);
    Array.from(el.children[0].children).forEach((d, i) => {
      d.className = i < k || (i === k && done) ? 'on' : i === k ? 'cur' : '';
    });
    const p = v => String(v).padStart(2, '0');
    $('steps-n').textContent = `${p(k + 1)} / ${p(n)}`;
    const left = n - k - 1;
    el.classList.toggle('last', left === 0);
    el.classList.toggle('final', S.i === scenes.length - 1);
    el.setAttribute('aria-label', left ? `Etapa ${k + 1} de ${n}. Faltam ${left} nesta cena.` : S.i === scenes.length - 1 ? 'Fim da apresentação.' : `Última etapa de ${n}. O próximo avanço muda de cena.`);
  }

  /* ---------- progresso ---------- */
  function paintProgress() {
    const bars = document.querySelectorAll('#progress u');
    bars.forEach((b, n) => {
      let p = n < S.i ? 1 : 0;
      if (n === S.i && S.tl) p = S.tl.duration() ? S.tl.time() / S.tl.duration() : 0;
      b.style.transform = `scaleX(${p})`;
    });
    paintSteps();
    requestAnimationFrame(paintProgress);
  }

  /* ---------- filme ---------- */
  function playFilm(name, onEnd) {
    const f = $('film'), v = $('film-video');
    let done = false, guard = null;
    const finish = () => {
      if (done) return; done = true;
      clearTimeout(guard);
      v.onended = v.onerror = null;
      S.film = null;
      gsap.to(f, { opacity: 0, duration: .55, ease: 'power2.inOut', onComplete() { f.hidden = true; v.pause(); v.removeAttribute('src'); v.load(); gsap.set(f, { opacity: 1 }); } });
      onEnd();
    };
    S.film = { finish, cancel() { done = true; clearTimeout(guard); v.onended = v.onerror = null; v.pause(); f.hidden = true; S.film = null; } };
    if (S.rm) { finish(); return; }
    f.hidden = false;
    gsap.set(f, { opacity: 1 });
    v.poster = `assets/video/${name}-poster.jpg`;
    const can = v.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    v.src = `assets/video/${name}.${can}`;
    let tried = false;
    v.onerror = () => {
      if (!tried && can === 'webm') { tried = true; v.src = `assets/video/${name}.mp4`; v.play().catch(finish); return; }
      finish();
    };
    v.onended = finish;
    // proteção: se não houver progresso, segue sem o filme
    guard = setTimeout(() => { if (v.currentTime < .05 && !S.paused) finish(); }, 4000);
    if (S.paused) return;
    v.play().catch(finish);
  }

  /* ---------- cartela de capítulo ---------- */
  function chapterCard(idx, then) {
    const c = CH[scenes[idx].n], el = $("chapter");
    if (!c || S.rm) return then();
    el.querySelector('.ch-num').textContent = c[0];
    el.querySelector('.ch-title').textContent = c[1];
    const tl = gsap.timeline({ onComplete: then });
    tl.set(el, { visibility: 'visible', clipPath: 'inset(0 100% 0 0)', opacity: 1 })
      .to(el, { clipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power3.inOut' })
      .fromTo(el.querySelector('.ch-num'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }, .3)
      .fromTo(el.querySelector('.ch-rule'), { scaleX: 0 }, { scaleX: 1, duration: .6, ease: 'power3.out' }, .4)
      .fromTo(el.querySelector('.ch-title'), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .42)
      .to({}, { duration: .85 });
  }
  function chapterOut() {
    const el = $('chapter');
    if (getComputedStyle(el).visibility === 'hidden') return;
    gsap.to(el, { clipPath: 'inset(0 0 0 100%)', duration: .55, ease: 'power3.inOut', onComplete() { gsap.set(el, { visibility: 'hidden' }); } });
  }

  /* ---------- navegação ---------- */
  function buildScene(idx) {
    const sc = scenes[idx];
    const el = document.createElement('section');
    el.className = 'scene s' + sc.n;
    el.setAttribute('aria-label', sc.title);
    $('scenes').appendChild(el);
    sc.mount(el);
    Kit.fit(el);
    const tl = gsap.timeline({ paused: true });
    sc.anim(tl, el, S);
    tl.eventCallback('onUpdate', () => guardStep(tl));
    tl.eventCallback('onComplete', () => { if (!S.noHold) armHold(sc); });
    return { el, tl };
  }

  function clearHold() { if (S.hold) { S.hold.kill(); S.hold = null; } }
  function armHold(sc) {
    clearHold();
    if (manual() || !S.auto || S.rm) return;
    S.hold = gsap.delayedCall(sc.hold || 6, () => next(true));
  }

  function setChrome(sc) {
    $('brand-chapter').textContent = sc.brand || '';
    document.body.classList.toggle('brand-off', !!sc.noBrand);
    $('hud-n').textContent = String(sc.n).padStart(2, '0') + ' / ' + String(scenes.length).padStart(2, '0');
    $('hud-title').textContent = sc.title;
    document.title = `${String(sc.n).padStart(2, '0')}. ${sc.title} | JR Ramos`;
    document.querySelectorAll('.idx-item').forEach((b, n) => b.classList.toggle('cur', n === S.i));
    document.querySelectorAll('#progress span').forEach((b, n) => b.classList.toggle('cur', n === S.i));
    Music.bed(sc.loud ? 1 : .6);
    try { history.replaceState(null, '', '#' + sc.n); } catch (e) { /* file:// restrito */ }
  }

  function go(idx, o = {}) {
    if (idx < 0 || idx >= scenes.length) return;
    const token = ++S.token;
    clearHold();
    if (S.film) S.film.cancel();
    const prev = { el: S.el, tl: S.tl };
    if (prev.tl) prev.tl.pause();
    const forward = idx > S.i;
    const sc = scenes[idx];
    const first = S.i < 0;
    S.i = idx;
    S.limit = Infinity;
    setChrome(sc);

    const enter = () => {
      if (token !== S.token) return;
      document.querySelectorAll('.scene').forEach(e => { if (e !== prev.el) e.remove(); });
      const { el, tl } = buildScene(idx);
      S.el = el; S.tl = tl;
      if (prev.el) {
        gsap.to(prev.el, { opacity: 0, x: forward ? -40 : 40, duration: .35, ease: 'power2.in', onComplete() { prev.tl && prev.tl.kill(); prev.el.remove(); } });
      }
      gsap.fromTo(el, { opacity: 0, x: first ? 0 : (forward ? 50 : -50) }, { opacity: 1, x: 0, duration: .55, delay: prev.el ? .2 : 0, ease: 'power3.out' });
      chapterOut();
      const begin = () => {
        if (token !== S.token) return;
        if (o.end) { S.noHold = true; complete(tl); S.noHold = false; return; }
        if (o.at) { tl.seek(o.at, false); if (manual()) tl.pause(); else tl.play(); return; }
        if (S.rm) { tl.seek(stepEnd(tl, 0), false); tl.pause(); return; }
        tl.seek(0, false); armLimit(); tl.play();
      };
      // O filme é etapa da cena e vale para os dois modos. Toca uma vez por sessão;
      // saltos pelo índice só o exibem na cena de abertura.
      const film = !S.rm && sc.film && forward && !o.end && !S.seen[sc.n] && (idx === 0 || !o.quick);
      if (film) { S.seen[sc.n] = 1; playFilm(sc.film, begin); } else begin();
    };

    if (forward && !o.quick && !o.end) chapterCard(idx, enter); else enter();
  }

  function next(auto) {
    if (S.film) { S.film.finish(); return; }
    clearHold();
    const tl = S.tl;
    if (!tl) return;
    if (auto) { if (S.i < scenes.length - 1) go(S.i + 1); return; }
    const k = stepOf(tl), n = stepTimes(tl).length;
    if (S.rm) {
      if (k + 1 < n) { tl.seek(stepEnd(tl, k + 1), false); return; }
      if (S.i < scenes.length - 1) go(S.i + 1);
      return;
    }
    if (k + 1 < n) { playStep(k + 1); return; }
    if (tl.time() < tl.duration() - .05) { complete(tl); armHold(scenes[S.i]); return; }
    if (S.i < scenes.length - 1) go(S.i + 1);
  }

  function prev() {
    if (S.film) {
      if (S.i > 0) { go(S.i - 1, { end: true }); return; }
      const v = $('film-video'); v.currentTime = 0; return;
    }
    clearHold();
    const tl = S.tl;
    if (!tl) return;
    const k = stepOf(tl);
    if (k > 0) {
      if (S.rm) tl.seek(stepEnd(tl, k - 1), false); else playStep(k - 1);
      return;
    }
    // da primeira etapa volta ao filme da cena, se houver, ou à cena anterior completa
    if (hasFilm()) { tl.pause(); tl.seek(0, false); playFilm(scenes[S.i].film, () => { tl.seek(0, false); armLimit(); tl.play(); }); return; }
    if (S.i > 0) go(S.i - 1, { end: true });
  }

  function togglePause(force) {
    S.paused = force !== undefined ? force : !S.paused;
    gsap.globalTimeline.paused(S.paused);
    document.body.classList.toggle('paused', S.paused);
    $('pause-flag').hidden = !S.paused;
    const b = $('b-play');
    b.querySelector('.fa').innerHTML = S.paused ? '&#xf04b;' : '&#xf04c;';
    b.setAttribute('aria-label', S.paused ? 'Retomar' : 'Pausar');
    const v = $('film-video');
    if (S.film) { if (S.paused) v.pause(); else v.play().catch(() => S.film && S.film.finish()); }
    document.querySelectorAll('.scene video').forEach(e => { if (S.paused) e.pause(); else e.play().catch(() => {}); });
    Music.duck(S.paused);
  }

  function setMode(m) {
    S.mode = m;
    $('b-mode').querySelector('span').textContent = m === 'narrativa' ? 'Narrativa' : (innerWidth <= 820 ? 'Livre' : 'Navegação livre');
    if (m === 'livre') clearHold();
    if (S.tl && !S.film) {
      armLimit();
      if (!manual() && S.tl.progress() < 1) S.tl.play();
    }
    setAuto(S.auto);
  }
  function setAuto(v) {
    S.auto = v;
    $('b-auto').setAttribute('aria-pressed', v && S.mode === 'narrativa');
    if (!v) clearHold();
    else if (S.tl && S.tl.progress() === 1) armHold(scenes[S.i]);
    document.body.classList.toggle('manual', manual());
  }

  function fullscreen() {
    const d = document.documentElement;
    const on = document.fullscreenElement || document.webkitFullscreenElement;
    if (on) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else {
      const r = d.requestFullscreen || d.webkitRequestFullscreen;
      if (r) { const p = r.call(d); if (p && p.catch) p.catch(() => {}); }
    }
  }
  function syncFull() {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
    $('b-full').querySelector('.fa').innerHTML = on ? '&#xf066;' : '&#xf065;';
  }

  function toggle(id, force) { const e = $(id); e.hidden = force !== undefined ? !force : !e.hidden; }
  const panelOpen = () => !$('index').hidden || !$('help').hidden;

  /* ---------- áudio ---------- */
  const Music = (function () {
    const a = $('music'); let on = false, vol = .35, bedK = .6, ducked = false, tm = null;
    const target = () => (on ? vol * vol * bedK * (ducked ? .3 : 1) : 0);
    function ramp() {
      clearInterval(tm);
      tm = setInterval(() => {
        const t = target(), d = t - a.volume;
        if (Math.abs(d) < .006) { a.volume = t; clearInterval(tm); if (!on) a.pause(); return; }
        a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(d) * Math.min(Math.abs(d), .012)));
      }, 40);
    }
    function paint() {
      $('vol').classList.toggle('off', !on);
      $('b-audio').querySelector('.fa').innerHTML = on ? '&#xf6a8;' : '&#xf6a9;';
    }
    return {
      set(v) {
        on = v; paint();
        if (on) { a.volume = 0; const p = a.play(); if (p) p.catch(() => { on = false; paint(); }); }
        ramp();
      },
      toggle() { this.set(!on); },
      vol(v) { vol = v; if (v > 0 && !on) this.set(true); else ramp(); },
      bed(k) { bedK = k; ramp(); },
      duck(d) { ducked = d; ramp(); },
      error() { on = false; paint(); $('b-audio').disabled = true; $('b-audio').title = 'Trilha indisponível'; }
    };
  })();

  /* ---------- entrada ---------- */
  function start(mode, idx) {
    const wantAudio = $('gate-audio').checked;
    S.started = true;
    setMode(mode);
    if (wantAudio) Music.set(true);
    const g = $('gate');
    gsap.to(g, { opacity: 0, duration: .5, ease: 'power2.inOut', onComplete() { g.hidden = true; g.style.display = 'none'; } });
    layout();
    go(idx, { quick: true });
    wake();
  }

  let idle;
  function wake() {
    document.body.classList.remove('hud-off');
    clearTimeout(idle);
    idle = setTimeout(() => { if (!panelOpen() && S.started) document.body.classList.add('hud-off'); }, 2800);
  }

  function boot() {
    // índice e progresso
    const grid = $('idx-grid'), prog = $('progress');
    scenes.forEach((s, n) => {
      const b = document.createElement('button');
      b.className = 'idx-item';
      b.innerHTML = `<i class="fa">${s.icon}</i><span><small>Cena ${String(s.n).padStart(2, '0')}</small><b>${s.title}</b></span>`;
      b.onclick = () => { toggle('index', false); go(n, { quick: true }); };
      grid.appendChild(b);
      const p = document.createElement('span');
      p.innerHTML = '<u></u>'; p.title = s.title;
      p.onclick = () => go(n, { quick: true });
      prog.appendChild(p);
    });

    $('start-narr').onclick = () => { start('narrativa', 0); try { fullscreen(); } catch (e) { /* opcional */ } };
    $('start-free').onclick = () => { start('livre', 0); try { fullscreen(); } catch (e) { /* opcional */ } };
    $('b-prev').onclick = prev; $('b-next').onclick = () => next();
    $('b-play').onclick = () => togglePause();
    $('b-mode').onclick = () => setMode(S.mode === 'narrativa' ? 'livre' : 'narrativa');
    $('b-auto').onclick = () => setAuto(!S.auto);
    $('b-index').onclick = () => toggle('index');
    $('idx-close').onclick = () => toggle('index', false);
    $('b-help').onclick = () => toggle('help');
    $('help-close').onclick = () => toggle('help', false);
    $('b-full').onclick = fullscreen;
    $('b-audio').onclick = () => Music.toggle();
    $('vol-range').oninput = e => Music.vol(e.target.value / 100);
    $('rotate-close').onclick = () => { S.hintOff = true; layout(); };
    $('music').addEventListener('error', () => Music.error());
    document.addEventListener('fullscreenchange', syncFull);
    document.addEventListener('webkitfullscreenchange', syncFull);
    addEventListener('resize', layout);
    ['mousemove', 'touchstart', 'keydown'].forEach(e => addEventListener(e, wake, { passive: true }));

    // toque: deslizar para navegar
    let tx = null;
    $('viewport').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    $('viewport').addEventListener('touchend', e => {
      if (tx === null) return;
      const d = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(d) > 60) { if (d < 0) next(); else prev(); }
    }, { passive: true });

    addEventListener('keydown', e => {
      if (!S.started) {
        if (e.key === 'Enter') { e.preventDefault(); $('start-narr').click(); }
        return;
      }
      if (e.target.matches && e.target.matches('input[type=range]') && /Arrow/.test(e.key)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      const shift = e.shiftKey;
      if (k === 'Escape') { toggle('index', false); toggle('help', false); return; }
      if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); shift ? go(Math.min(S.i + 1, scenes.length - 1), { quick: true }) : next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); shift ? go(Math.max(S.i - 1, 0), { quick: true }) : prev(); }
      else if (k === ' ') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); togglePause(); }
      else if (k === 'f' || k === 'F') fullscreen();
      else if (k === 'g' || k === 'G') toggle('index');
      else if (k === 'l' || k === 'L') $('b-mode').click();
      else if (k === 'a' || k === 'A') $('b-auto').click();
      else if (k === 'm' || k === 'M') Music.toggle();
      else if (k === 'Home') go(0, { quick: true });
      else if (k === 'End') go(scenes.length - 1, { quick: true });
      else if (k === '?') toggle('help');
    });

    layout();
    paintProgress();

    // link direto: index.html#6 abre a cena em navegação livre
    const h = parseInt(location.hash.slice(1), 10);
    if (h >= 1 && h <= scenes.length) { $('gate-audio').checked = false; start('livre', h - 1); }
  }

  return { add, boot, go, next, prev, togglePause, S, scenes, complete: () => S.tl && complete(S.tl), steps: () => S.tl ? stepTimes(S.tl) : [], fit: () => S.el && Kit.fit(S.el) };
})();
