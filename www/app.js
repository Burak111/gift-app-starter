// Gift App engine. You normally don't need to edit this file:
// all content and labels come from config.js.
(() => {
  // ---------- Config: fill in {to}/{from} everywhere, apply theme ----------
  const RAW = window.GIFT_CONFIG;
  const names = RAW.names || {};
  const fill = (v) => {
    if (typeof v === 'string') return v.replace(/\{(to|from)\}/g, (_, k) => names[k] ?? '');
    if (Array.isArray(v)) return v.map(fill);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
    return v;
  };
  const C = fill(RAW);
  const S = C.screens;
  const U = C.ui || {};
  const LOCALE = C.locale || 'en';
  const T = C.theme || {};
  const rootStyle = document.documentElement.style;
  const themeVars = { accent: '--accent', accent2: '--accent2', bg1: '--bg1', bg2: '--bg2', text: '--fg', muted: '--muted' };
  Object.entries(themeVars).forEach(([k, css]) => { if (T[k]) rootStyle.setProperty(css, T[k]); });
  document.documentElement.lang = LOCALE;

  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const backBtn = document.getElementById('back');
  const nextBtn = document.getElementById('next');
  backBtn.textContent = U.back;
  nextBtn.textContent = U.next;

  const KEY = 'gift-step';
  const WRONG_KEY = 'gift-wrong';
  let idx = 0;
  let audio = null;
  let timers = [];
  let stream = null;   // open camera stream

  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (s, vars) => String(s ?? '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const isLetter = (ch) => /\p{L}|\p{N}/u.test(ch);
  const save = () => { try { localStorage.setItem(KEY, String(idx)); } catch (e) {} };
  const load = () => { try { return parseInt(localStorage.getItem(KEY) || '0', 10) || 0; } catch (e) { return 0; } };

  function stopAudio() { if (audio) { audio.pause(); audio = null; } }

  function audioButton(src) {
    if (!src) return '';
    return `<button class="audio-btn" data-src="${esc(src)}">${esc(U.playAudio)}</button>`;
  }
  function wireAudio() {
    const b = app.querySelector('.audio-btn');
    if (!b) return;
    const a = new Audio(b.dataset.src);
    a.onerror = () => { b.remove(); };          // hide the button if the file is missing
    a.onended = () => { b.classList.remove('playing'); b.textContent = U.playAgain; };
    b.onclick = () => {
      if (a.paused) { stopAudio(); audio = a; a.play(); b.classList.add('playing'); b.textContent = U.pauseAudio; }
      else { a.pause(); b.classList.remove('playing'); b.textContent = U.resumeAudio; }
    };
    a.load();
  }

  function photo(src) {
    return `<img class="heart-photo" src="${esc(src)}" alt="" onerror="this.outerHTML='<div class=&quot;heart-photo&quot;></div>'">`;
  }

  function hearts(n = 14) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement('div');
      h.className = 'floating';
      h.textContent = ['❤️', '💕', '💗', '💖'][i % 4];
      h.style.left = Math.random() * 95 + 'vw';
      h.style.animationDuration = 5 + Math.random() * 5 + 's';
      h.style.animationDelay = Math.random() * 3 + 's';
      h.style.fontSize = 16 + Math.random() * 18 + 'px';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 14000);
    }
  }

  function setNav({ show = true, back = true, next = true, nextLabel = U.next, nextEnabled = true } = {}) {
    nav.classList.toggle('hidden', !show);
    backBtn.classList.toggle('invisible', !back);
    nextBtn.classList.toggle('invisible', !next);
    nextBtn.textContent = nextLabel;
    nextBtn.disabled = !nextEnabled;
  }

  // ---------- Screen renderers (one per screen `type`) ----------
  const R = {
    splash(s) {
      app.innerHTML = `<div class="screen">${photo(s.photo)}<h1 style="margin-top:28px">${esc(s.title)}</h1>
        <div class="tap-hint">${esc(U.tapToStart)}</div></div>`;
      setNav({ show: false });
      hearts();
      app.querySelector('.screen').onclick = () => go(1);
    },
    message(s) {
      app.innerHTML = `<div class="screen"><div class="card">
        ${s.emoji ? `<div class="emoji">${esc(s.emoji)}</div>` : ''}
        ${s.title ? `<h2>${esc(s.title)}</h2>` : ''}<p>${esc(s.text)}</p>${audioButton(s.audio)}</div></div>`;
      wireAudio();
      setNav();
    },
    task(s) {
      app.innerHTML = `<div class="screen"><div class="card">
        <div class="label">${esc(U.task)} ${esc(s.number ?? '')}</div><div class="emoji">💝</div>
        <p>${esc(s.text)}</p>${audioButton(s.audio)}</div></div>`;
      wireAudio();
      setNav({ nextLabel: U.done });
    },
    code(s) {
      app.innerHTML = `<div class="screen"><div class="card">
        <div class="label">${esc(U.task)} ${esc(s.number ?? '')}</div><div class="emoji">🔐</div>
        <p>${esc(s.text)}</p>
        <input class="code-input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${esc(U.typeHere)}">
        <div class="hint"></div></div></div>`;
      const inp = app.querySelector('.code-input');
      const hint = app.querySelector('.hint');
      const norm = (t) => t.toLocaleLowerCase(LOCALE).replace(/\s+/g, ' ').trim();
      let tries = 0;
      setNav({ nextLabel: U.check });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && nextBtn.onclickOverride) { inp.blur(); nextBtn.onclickOverride(); } });
      nextBtn.onclickOverride = () => {
        if (norm(inp.value) === norm(s.answer)) {
          inp.classList.add('ok'); hint.textContent = U.correct;
          nextBtn.onclickOverride = null; later(() => go(idx + 1), 900);
        } else {
          inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
          tries++; hint.textContent = tries >= 2 && s.hint ? s.hint : U.tryAgain;
        }
      };
    },
    quiz(s) {
      const total = S.filter((x) => x.type === 'quiz').length;
      const no = S.slice(0, idx + 1).filter((x) => x.type === 'quiz').length;
      const isChoice = s.kind === 'choice';
      app.innerHTML = `<div class="screen"><div class="card quiz">
        <div class="label">${esc(fmt(U.quizLabel, { no, total }))}</div>
        <p class="question">${esc(s.question)}</p>
        ${isChoice
          ? `<div class="options">${s.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`
          : s.pattern
            ? `<div class="slots-wrap"><div class="slots">${s.pattern.split(' ').map((w) => `<span class="word">${[...w].map((ch) =>
                isLetter(ch) ? '<span class="slot"></span>' : `<span class="fixed">${esc(ch)}</span>`).join('')}</span>`).join('')}</div>
                <input class="slot-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"></div>
                <div class="slot-tip">${esc(U.tapSlots)}</div>`
            : `<input class="code-input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${esc(U.typeAnswer)}">`}
        <div class="hint"></div></div></div>`;
      const hint = app.querySelector('.hint');
      const inp = app.querySelector('.code-input');
      const norm = (t) => String(t).toLocaleLowerCase(LOCALE).replace(/[.,!?'’"]/g, ' ').replace(/\s+/g, ' ').trim();
      const wrongMsgs = s.wrong || U.wrongDefaults || [U.tryAgain];
      let tries = 0;

      const check = (val) => {
        if (s.kind === 'number') {
          const v = norm(val);
          if ((s.acceptWords || []).some((w) => v.includes(norm(w)))) return true;
          const n = parseFloat(v.replace(',', '.'));
          return !isNaN(n) && n > s.min;
        }
        if (s.kind === 'text') return (s.answers || []).some((a) => norm(val).includes(norm(a)));
        return Number(val) === s.correct;
      };
      const wrongText = (val) => {
        if (s.kind === 'number') {
          const n = parseFloat(String(val).replace(',', '.'));
          if (!isNaN(n) && s.lowMsg) return fmt(s.lowMsg, { n });
        }
        return wrongMsgs[(tries - 1) % wrongMsgs.length];
      };
      const done = () => {
        hint.textContent = s.rightMsg || U.correct;
        nextBtn.onclickOverride = null; nextBtn.disabled = true;
        later(() => go(idx + 1), 1300);
      };
      const fail = (val) => {
        tries++;
        try { localStorage.setItem(WRONG_KEY, String((parseInt(localStorage.getItem(WRONG_KEY) || '0', 10) || 0) + 1)); } catch (e) {}
        hint.textContent = tries >= (s.hintAfter || (isChoice ? 2 : 3)) && s.hint ? s.hint : wrongText(val);
      };

      if (s.pattern) {
        // Hangman style: letters appear on the underlines as you type
        const slotInp = app.querySelector('.slot-input');
        const slots = [...app.querySelectorAll('.slot')];
        const target = [...s.pattern].filter(isLetter);
        const lang = s.lang || LOCALE;
        const loose = (c) => c.toLocaleLowerCase(LOCALE).replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');
        const paint = () => {
          const v = [...slotInp.value].filter(isLetter).slice(0, slots.length);
          slotInp.value = v.join('');
          const tip = app.querySelector('.slot-tip');
          if (tip) tip.style.visibility = v.length ? 'hidden' : '';
          slots.forEach((el, i) => {
            el.textContent = !v[i] ? '' : (loose(v[i]) === loose(target[i]) ? target[i] : v[i]).toLocaleUpperCase(lang);
            el.classList.toggle('cur', i === v.length && document.activeElement === slotInp);
            el.classList.remove('miss');
          });
          return v;
        };
        const submit = () => {
          const v = paint();
          if (v.length < slots.length) { hint.textContent = fmt(U.lettersLeft, { n: slots.length - v.length }); return; }
          if (v.every((c, i) => loose(c) === loose(target[i]))) {
            slots.forEach((el, i) => { el.classList.add('hit'); el.textContent = target[i].toLocaleUpperCase(lang); });
            slotInp.blur(); done();
          } else {
            v.forEach((c, i) => { if (loose(c) !== loose(target[i])) slots[i].classList.add('miss'); });
            const box = app.querySelector('.slots');
            box.classList.remove('bad'); void box.offsetWidth; box.classList.add('bad');
            fail('');
          }
        };
        slotInp.addEventListener('input', () => {
          const v = paint();
          if (v.length === slots.length) later(submit, 350);
        });
        slotInp.addEventListener('focus', paint);
        slotInp.addEventListener('blur', paint);
        slotInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
        setNav({ nextLabel: U.answer });
        nextBtn.onclickOverride = submit;
      } else if (isChoice) {
        setNav({ next: false });
        app.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
          if (check(b.dataset.i)) {
            b.classList.add('right');
            app.querySelectorAll('.opt').forEach((x) => (x.disabled = true));
            done();
          } else {
            b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad', 'wrong');
            b.disabled = true;
            fail(b.dataset.i);
          }
        }));
      } else {
        setNav({ nextLabel: U.answer });
        if (s.kind === 'number') inp.setAttribute('inputmode', 'text');
        nextBtn.onclickOverride = () => {
          if (!inp.value.trim()) return;
          if (check(inp.value)) { inp.classList.remove('bad'); inp.classList.add('ok'); inp.blur(); done(); }
          else { inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad'); fail(inp.value); }
        };
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && nextBtn.onclickOverride) nextBtn.onclickOverride(); });
      }
    },
    quizResult(s) {
      let wrong = 0;
      try { wrong = parseInt(localStorage.getItem(WRONG_KEY) || '0', 10) || 0; } catch (e) {}
      app.innerHTML = `<div class="screen"><div class="card">
        <div class="emoji">🎓</div><h2>${esc(s.title)}</h2>
        <p>${esc(U.score)} <b>100 / 100</b></p>
        <p class="small">${esc(fmt(wrong ? s.textWrong : s.textPerfect, { n: wrong }))}</p></div></div>`;
      hearts(16);
      setNav();
    },
    selfie(s) {
      app.innerHTML = `<div class="screen"><div class="card selfie">
        <div class="label">${esc(U.finalTask)}</div><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>
        <div class="cam"><video playsinline autoplay muted></video><img alt="" hidden><div class="count"></div><div class="flash"></div></div>
        <button class="shoot">${esc(U.shoot)}</button><div class="hint"></div></div></div>`;
      const video = app.querySelector('video');
      const img = app.querySelector('.cam img');
      const count = app.querySelector('.count');
      const flash = app.querySelector('.flash');
      const shoot = app.querySelector('.shoot');
      const hint = app.querySelector('.hint');
      let shots = 0;
      setNav({ nextEnabled: false });

      const startCam = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
          video.srcObject = stream;
          video.hidden = false; img.hidden = true;
          shoot.disabled = false; shoot.textContent = U.shoot;
        } catch (e) {
          hint.textContent = U.cameraError;
          shoot.hidden = true; nextBtn.disabled = false;
        }
      };

      const capture = async () => {
        const w = video.videoWidth, h = video.videoHeight;
        if (!w) return;
        const c = document.createElement('canvas');
        const bar = Math.round(h * 0.11);
        c.width = w; c.height = h + bar;
        const g = c.getContext('2d');
        g.save(); g.translate(w, 0); g.scale(-1, 1); g.drawImage(video, 0, 0, w, h); g.restore();   // mirror like a selfie
        g.fillStyle = '#fff'; g.fillRect(0, h, w, bar);
        g.fillStyle = T.accent || '#d94a72'; g.textAlign = 'center'; g.textBaseline = 'middle';
        const d = new Date();
        const text = `${s.caption || ''}  ·  ${d.toLocaleDateString(LOCALE)}`;
        let fs = Math.round(bar * 0.36);
        do { g.font = `600 ${fs}px sans-serif`; fs--; } while (g.measureText(text).width > w * 0.92 && fs > 8);   // shrink to fit
        g.fillText(text, w / 2, h + bar / 2);
        const url = c.toDataURL('image/jpeg', 0.9);
        img.src = url; img.hidden = false; video.hidden = true;
        if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
        shots++;
        shoot.disabled = false;
        if (s.retryText && shots === 1) {
          // The first photo is saved too, but we playfully ask for another one
          shoot.textContent = U.retakeForced;
          hint.textContent = s.retryText;
        } else {
          shoot.textContent = U.retake;
          hint.textContent = s.afterText || U.niceShot;
          nextBtn.disabled = false;
        }
        try {
          if (P && P.Filesystem) {
            const name = `selfie-${d.toISOString().slice(0, 19).replace(/[:T]/g, '-')}.jpg`;
            const folder = (C.photoFolder || 'GiftApp').replace(/[\\/:*?"<>|]/g, '_');
            await P.Filesystem.writeFile({ path: `${folder}/${name}`, data: url.split(',')[1], directory: 'DOCUMENTS', recursive: true });
          }
        } catch (e) { console.warn('could not save selfie', e); }
      };

      shoot.onclick = () => {
        if (!img.hidden) { startCam(); hint.textContent = ''; return; }   // retake
        shoot.disabled = true;
        let n = 3;
        count.textContent = n;
        const tick = () => {
          n--;
          if (n > 0) { count.textContent = n; later(tick, 800); return; }
          count.textContent = '';
          flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on');
          capture();
        };
        later(tick, 800);
      };
      startCam();
    },
    progress(s) {
      // Fills up from where the previous progress heart stopped
      const prevS = S.slice(0, idx).reverse().find((x) => x.type === 'progress');
      const from = prevS ? prevS.percent : 0, to = s.percent;
      const dur = s.duration || 2800;
      app.innerHTML = `<div class="screen">
        <div class="progress-heart"><div class="fill" style="height:${from}%;transition:none"></div><div class="pct">${from}%</div></div>
        <h2>${esc(s.title || U.progressTitle)}</h2><p>${esc(s.text)}</p></div>`;
      const fillEl = app.querySelector('.fill'), pct = app.querySelector('.pct');
      setNav({ nextEnabled: !s.auto });
      later(() => {
        fillEl.style.transition = `height ${dur}ms cubic-bezier(.4,0,.2,1)`;
        fillEl.style.height = to + '%';
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          pct.textContent = Math.round(from + (to - from) * e) + '%';
          if (k < 1 && pct.isConnected) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 500);
      if (to >= 80) later(() => hearts(10), 500 + dur);
      if (s.auto) later(() => go(idx + 1), 500 + dur + s.auto);
    },
    fakeAlert(s) {
      document.body.classList.add('system');
      const st = C.alertStyle === 'pixel' ? 'pixel' : 'samsung';
      app.innerHTML = `<div class="sys-blank"></div>`;
      setNav({ show: false });
      later(() => {
        app.innerHTML = `<div class="sys-blank"></div><div class="scrim"></div>
          <div class="dlg-${st}">${st === 'pixel' ? '<div class="icon">⚠</div>' : ''}
            <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
            <div class="btns"><button class="cancel">${esc(s.cancel)}</button><span class="sep"></span><button class="ok">${esc(s.ok)}</button></div>
          </div>`;
        // Both buttons continue to the update screen, so it never feels "broken"
        app.querySelector('.cancel').onclick = () => go(idx + 1);
        app.querySelector('.ok').onclick = () => go(idx + 1);
      }, 700);
    },
    fakeUpdate(s) {
      document.body.classList.add('system');
      setNav({ show: false });
      app.innerHTML = `<div class="settings">
          <div class="bar">←</div>
          <div class="bigtitle">${esc(U.updateTitle)}</div>
          <div class="panel" id="panel"><h4>${esc(s.checking)}</h4><div class="linear"></div></div>
        </div>`;
      const panel = app.querySelector('#panel');
      later(() => {
        panel.innerHTML = `<div class="warn">⚠</div><h4>${esc(s.failTitle)}</h4><p>${esc(s.failText)}</p>`;
      }, 4200);
      later(() => {
        if (s.wink) panel.insertAdjacentHTML('beforeend', `<p class="wink">${esc(s.wink)}</p>`);
      }, 6400);
      later(() => {
        panel.insertAdjacentHTML('beforeend', `<div class="continue"><div class="spinner"></div>${esc(s.continueText)}</div>`);
      }, 8400);
      later(() => go(idx + 1), 11500);
    },
    clue(s) {
      document.body.classList.add('retro');
      app.innerHTML = `<div class="screen"><div class="retro-box">
        <div class="titlebar">${esc(s.title)}</div><p>${esc(s.text)}</p>
        <div class="place">${esc(s.place)}</div>
        <div class="retro-btns"><button class="r-back">${esc(U.back)}</button><button class="r-close">${esc(U.close)}</button></div></div></div>`;
      setNav({ show: false });
      app.querySelector('.r-back').onclick = backFromClue;
      app.querySelector('.r-close').onclick = closeApp;
    },
    reward() {
      const r = C.reward;
      app.innerHTML = `<div class="screen">${photo(r.photo)}<h2 style="margin-top:24px">${esc(r.title)}</h2>
        <p>${esc(r.text)}</p>${audioButton(r.audio)}</div>`;
      wireAudio();
      setNav({ show: false });
      hearts(24);
      later(() => hearts(24), 6000);
    },
  };

  function render() {
    timers.forEach(clearTimeout); timers = [];
    stopAudio();
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
    nextBtn.onclickOverride = null;
    document.body.classList.remove('system', 'retro');
    document.querySelectorAll('.floating').forEach((h) => h.remove());
    const s = S[idx];
    (R[s.type] || R.message)(s);
    backBtn.disabled = idx <= 1;
  }

  function go(i) {
    idx = Math.max(0, Math.min(S.length - 1, i));
    save();
    render();
  }

  backBtn.onclick = () => { if (idx > 1) go(idx - 1); };
  nextBtn.onclick = () => (nextBtn.onclickOverride ? nextBtn.onclickOverride() : go(idx + 1));

  // Back from the last screen returns to the screen before the fake alert
  // (skipping screens that advance by themselves)
  function realBefore(i) {
    let j = i - 1;
    while (j > 1 && (['fakeAlert', 'fakeUpdate'].includes(S[j].type) || (S[j].type === 'progress' && S[j].auto))) j--;
    return j;
  }
  function backFromClue() { go(realBefore(idx)); }
  function closeApp() {
    try { if (P && P.App) { P.App.exitApp(); return; } } catch (e) {}
    window.close();
  }

  // Android hardware back button = Back button
  const P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App) {
    P.App.addListener('backButton', () => {
      if (resumeOpen) { closeApp(); return; }
      const t = S[idx].type;
      if (t === 'clue') { backFromClue(); return; }
      if (t === 'fakeUpdate') return;                 // a few seconds long, moves on by itself
      if (t === 'fakeAlert' || (t === 'progress' && S[idx].auto)) { go(realBefore(idx)); return; }
      if (idx > 1) go(idx - 1); else closeApp();
    });
  }

  // When reopened: continue where they left off, or start over?
  let resumeOpen = false;
  function askResume(saved) {
    resumeOpen = true;
    setNav({ show: false });
    app.innerHTML = `<div class="screen"><div class="card">
      <div class="emoji">💕</div><h2>${esc(U.welcomeBack)}</h2>
      <p>${esc(U.resumeQuestion)}</p>
      <div class="resume-btns"><button class="primary r-cont">${esc(U.resumeContinue)}</button>
      <button class="r-restart">${esc(U.resumeRestart)}</button></div></div></div>`;
    app.querySelector('.r-cont').onclick = () => { resumeOpen = false; go(saved); };
    app.querySelector('.r-restart').onclick = () => {
      resumeOpen = false;
      try { localStorage.removeItem(WRONG_KEY); } catch (e) {}
      go(0);
    };
  }

  async function start() {
    // Preview helpers for editing in a browser:
    //   index.html?step=5   -> jump straight to screen 5
    //   index.html?reward   -> show the "new phone" reward screen
    const q = new URLSearchParams(location.search);
    if (q.has('reward') && C.reward) { R.reward(); return; }
    if (q.has('step')) { go(parseInt(q.get('step'), 10) || 0); return; }

    // New phone? If the Android version is high enough, show the reward directly
    let ver = 0;
    try {
      if (P && P.Device) { const info = await P.Device.getInfo(); ver = parseFloat(info.osVersion) || 0; }
    } catch (e) {}
    if (C.reward && C.rewardMinAndroid > 0 && ver >= C.rewardMinAndroid) {
      document.body.dataset.android = ver;
      timers.forEach(clearTimeout); R.reward(); return;
    }
    let saved = Math.min(load(), S.length - 1);
    while (saved > 1 && ['fakeUpdate', 'fakeAlert'].includes(S[saved].type)) saved--;   // never resume mid-prank
    while (saved > 1 && S[saved].type === 'progress' && S[saved].auto) saved--;
    if (saved > 1) askResume(saved);
    else { idx = 0; render(); }
  }
  start();
})();
