/* E91 Labs glass kit v1.6.1 — see e91-glass.css.
   E91Glass.setLevel(v) / E91Glass.level() / E91Glass.LEVELS = glass strength setting.
   E91Glass.apply({ panel:[...], strong:[...], pill:[...], field:[...], primary:[...], drop:[...] })
   adds the classes now and to matching elements that appear later; drop gives the water-drop press. */
(function(){
  if (window.E91Glass) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const map = { panel: 'e91-glass', strong: 'e91-glass-strong', pill: 'e91-pill', field: 'e91-field', primary: 'e91-primary' };
  let cfg = { panel: [], strong: [], pill: [], field: [], primary: [], drop: [] };
  const tag = root => {
    for (const k in map) cfg[k].forEach(sel => { try { root.querySelectorAll(sel).forEach(el => el.classList.add(map[k])); if (root.matches && root.matches(sel)) root.classList.add(map[k]) } catch (e) { } });
    // card-like buttons (tall or multi-line) get a rounded rectangle, not a capsule
    document.querySelectorAll('.e91-pill').forEach(el => { const h = el.offsetHeight; if (h) el.classList.toggle('e91-tall', h > 54) });
  };
  let queued = false;
  const mo = new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; mo.disconnect(); tag(document); watch() }) });
  const watch = () => mo.observe(document.body, { childList: true, subtree: true });
  let held = null;
  document.addEventListener('pointerdown', e => {
    if (reduce.matches || !cfg.drop.length) return;
    const el = e.target.closest && e.target.closest(cfg.drop.join(',')); if (!el) return;
    el.classList.add('e91-dropable');
    const r = el.getBoundingClientRect(), d = Math.min(240, Math.max(56, Math.max(r.width, r.height) * 0.9));
    const s = document.createElement('span'); s.className = 'e91-drop hold';
    s.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;--d:${d}px`; el.appendChild(s);
    const k = r.width * r.height > 60000 ? 0.012 : 0.03;
    try { el.animate([{ transform: 'scale(1,1)' }, { transform: `scale(${1 + k},${1 - k})` }], { duration: 170, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'forwards' }) } catch (_) { }
    held = { el, s, k };
  }, { passive: true, capture: true });
  const release = () => {
    if (!held) return; const { el, s, k } = held; held = null;
    s.classList.replace('hold', 'out'); setTimeout(() => s.remove(), 600);
    try { el.animate([{ transform: `scale(${1 + k},${1 - k})` }, { transform: `scale(${1 - k * .6},${1 + k * .6})` }, { transform: `scale(${1 + k * .25},${1 - k * .25})` }, { transform: 'scale(1,1)' }], { duration: 520, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' }).finished.then(a => a.cancel()).catch(() => { }) } catch (_) { }
  };
  addEventListener('pointerup', release, { passive: true }); addEventListener('pointercancel', release, { passive: true });
  window.E91Glass = {
    apply(c) { for (const k in cfg) cfg[k] = cfg[k].concat(c[k] || []); const go = () => { tag(document); mo.disconnect(); watch() }; if (document.body) go(); else addEventListener('DOMContentLoaded', go) },
    /* glass strength: 5 steps, saved per app (key defaults to 'e91.glass') */
    LEVELS: [['clearer', '더 맑게', 'Clearer'], ['clear', '맑게', 'Clear'], ['base', '기본', 'Default'], ['deep', '진하게', 'Frosted'], ['solid', '불투명', 'Solid']],
    key: 'e91.glass',
    level() { try { return localStorage.getItem(this.key) || 'base' } catch (e) { return 'base' } },
    setLevel(v) { const r = document.documentElement; if (!this.LEVELS.some(l => l[0] === v)) v = 'base'; if (v === 'base') delete r.dataset.glass; else r.dataset.glass = v; try { localStorage.setItem(this.key, v) } catch (e) { } },
    /* stepper: E91Glass.stepper('ko'|'en') gives the markup; tap/drag/arrow keys set the level and fire
       document event 'e91glass' {detail:{level}} so the app can save it in its own settings too */
    /* background photo brightness (v1.4): five steps that thicken or thin the veil over the photo.
       CSS uses calc(<veil alpha> + var(--e91-d,0)); JS-drawn veils use E91Glass.dimVal(). Saved as 'e91.dim'. */
    DIM: [[-0.3, '밝게', 'Brighter', 0], [-0.15, '조금 밝게', 'Bright', 0], [0, '기본', 'Default', 0], [0, '조금 어둡게', 'Dim', 0.32], [0, '어둡게', 'Dark', 0.58]],
    dimIdx() { try { const v = +localStorage.getItem('e91.dim'); return v >= 0 && v <= 4 && localStorage.getItem('e91.dim') !== null ? v : 2 } catch (e) { return 2 } },
    dimVal() { return this.DIM[this.dimIdx()][0] },
    /* v1.5: darker steps lay clean black over the photo (--e91-k) instead of thickening the tinted veil, so it gets darker without going murky */
    dimK() { return this.DIM[this.dimIdx()][3] || 0 },
    setDim(i) { i = Math.max(0, Math.min(4, i | 0)); try { localStorage.setItem('e91.dim', i) } catch (e) { } const r = document.documentElement.style; r.setProperty('--e91-d', this.DIM[i][0]); r.setProperty('--e91-k', this.DIM[i][3] || 0); document.dispatchEvent(new CustomEvent('e91dim', { detail: { idx: i, val: this.DIM[i][0], k: this.DIM[i][3] || 0 } })) },
    stepper(lang, kind) { const dim = kind === 'dim', L = dim ? this.DIM : this.LEVELS; const cur = dim ? this.dimIdx() : this.LEVELS.findIndex(l => l[0] === this.level()); const i = cur < 0 ? 2 : cur, n = l => l[lang === 'en' ? 2 : 1];
      return `<div class="e91-step" data-kind="${dim ? 'dim' : 'glass'}" role="slider" tabindex="0" aria-label="${dim ? (lang === 'en' ? 'Photo brightness' : '배경 사진 밝기') : (lang === 'en' ? 'Glass' : '유리 투명도')}" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${i}" aria-valuetext="${n(L[i])}" data-names="${L.map(n).join('|')}" style="--e91-p:${i}"><i></i>${[0, 1, 2, 3, 4].map(k => `<s style="left:${10 + 20 * k}%"></s>`).join('')}<em></em><small>${n(L[i])}</small></div>` },
    /* background photo on/off (v1.3): html.e91-nophoto when off, saved as 'e91.photo'; each app's CSS decides what "off" looks like */
    photoOn() { try { return localStorage.getItem('e91.photo') !== 'off' } catch (e) { return true } },
    photo(on) { try { localStorage.setItem('e91.photo', on ? 'on' : 'off') } catch (e) { } document.documentElement.classList.toggle('e91-nophoto', !on) },
    version: 1.61
  };
  try { const d = localStorage.getItem('e91.dim'); if (d !== null && +d >= 0 && +d <= 4) { document.documentElement.style.setProperty('--e91-d', [-0.3, -0.15, 0, 0, 0][+d]); document.documentElement.style.setProperty('--e91-k', [0, 0, 0, 0.32, 0.58][+d]) } } catch (e) { }
  try { if (localStorage.getItem('e91.photo') === 'off') document.documentElement.classList.add('e91-nophoto') } catch (e) { }
  const stepSet = (el, i) => { const L = window.E91Glass.LEVELS; i = Math.max(0, Math.min(4, i)); if (+el.getAttribute('aria-valuenow') === i) return;
    const from = +el.getAttribute('aria-valuenow'), name = el.dataset.names.split('|')[i];
    el.style.setProperty('--e91-p', i); el.setAttribute('aria-valuenow', i); el.setAttribute('aria-valuetext', name); el.querySelector('small').textContent = name;
    const d = el.querySelector('em'), dir = i > from ? 1 : -1;
    if (d && !reduce.matches) try { d.animate([{ transform: 'scale(1,1)' }, { transform: `scale(1.32,.76) translateX(${dir * 2}px)`, offset: .3 }, { transform: 'scale(.86,1.16)', offset: .55 }, { transform: 'scale(1.07,.95)', offset: .78 }, { transform: 'scale(1,1)' }], { duration: 620, easing: 'ease-out' }) } catch (_) { }
    if (el.dataset.kind === 'dim') { window.E91Glass.setDim(i); return }
    window.E91Glass.setLevel(L[i][0]); document.dispatchEvent(new CustomEvent('e91glass', { detail: { level: L[i][0] } })) };
  const stepAt = (el, x) => { const r = el.getBoundingClientRect(); return Math.round(((x - r.left) / r.width) * 5 - .5) };
  /* v1.5 peek: while a stepper is held, the window around it clears. Brightness (dim) clears the whole window so the photo shows;
     glass strength (v1.5.1) fades only the content and keeps the window's glass, since the glass is what you are judging */
  const peekOn = el => { let b = el.parentElement; while (b && b !== document.body && getComputedStyle(b).position !== 'fixed') b = b.parentElement; if (!b || b === document.body) { b = el; while (b.parentElement && b.parentElement !== document.body) b = b.parentElement; if (b === el) return }
    const h = document.documentElement; clearTimeout(h._e91pk); b.classList.add('e91-peekbox'); el.classList.add('e91-peek-keep');
    for (const [x, y] of [[3, 3], [innerWidth - 3, innerHeight - 3]]) for (const s of document.elementsFromPoint(x, y)) { if (s === b || s.contains(b) || b.contains(s)) continue; if (!s.childElementCount && getComputedStyle(s).position === 'fixed' && s.offsetWidth >= innerWidth * .9 && s.offsetHeight >= innerHeight * .9) s.classList.add('e91-peekscrim') }
    h.dataset.peek = el.dataset.kind || 'glass'; h.classList.add('e91-peek') };
  const peekOff = () => { const h = document.documentElement; if (!h.classList.contains('e91-peek')) return; h.classList.remove('e91-peek');
    h._e91pk = setTimeout(() => document.querySelectorAll('.e91-peekbox,.e91-peek-keep,.e91-peekscrim').forEach(x => x.classList.remove('e91-peekbox', 'e91-peek-keep', 'e91-peekscrim')), 320) };
  /* v1.6.1 no long-press link menu: on touch screens, holding a link, button or picture no longer opens the browser's menu
     (copy link · download · open in Chrome). Text fields and anything marked .e91-ctx keep it; mouse right-click is untouched. */
  let lastPtr = '';
  addEventListener('pointerdown', e => { lastPtr = e.pointerType }, true);
  addEventListener('contextmenu', e => {
    const t = e.target; if (!(t instanceof Element)) return;
    const touch = lastPtr === 'touch' || lastPtr === 'pen' || e.pointerType === 'touch' || (!lastPtr && matchMedia('(pointer:coarse)').matches);
    if (!touch || t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"],.e91-ctx')) return;
    e.preventDefault()
  }, true);
  let drag = null, peekT = 0; // peek waits 160ms so a quick tap does not flash the window
  document.addEventListener('pointerdown', e => { const el = e.target.closest && e.target.closest('.e91-step'); if (!el) return; drag = el; el.classList.add('drag'); clearTimeout(peekT); peekT = setTimeout(() => { if (drag === el) peekOn(el) }, 160); stepSet(el, stepAt(el, e.clientX)); try { el.setPointerCapture(e.pointerId) } catch (_) { } e.stopPropagation() }, true);
  document.addEventListener('pointermove', e => { if (drag) stepSet(drag, stepAt(drag, e.clientX)) }, true);
  const endDrag = () => { if (drag) drag.classList.remove('drag'); drag = null; clearTimeout(peekT); peekOff() }; addEventListener('pointerup', endDrag, true); addEventListener('pointercancel', endDrag, true);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.e91-step')) e.stopPropagation() }, true);
  document.addEventListener('keydown', e => { const el = e.target.closest && e.target.closest('.e91-step'); if (!el) return; const i = +el.getAttribute('aria-valuenow');
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { stepSet(el, i + 1); e.preventDefault() } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { stepSet(el, i - 1); e.preventDefault() } });
  try { const v = localStorage.getItem('e91.glass'); if (v && v !== 'base') document.documentElement.dataset.glass = v } catch (e) { }
})();

E91Glass.apply({drop:['.btn','.tabs button','.copy','.lang','#lang','.menu']});
