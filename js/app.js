/* ════════════════════════════════════════════════════════════
   گوڵزاری نزاکان — app.js
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const DATA = window.GULZAR_DATA;
  const ICON = window.gicon;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const K = { theme: 'gulzar:theme', size: 'gulzar:size', favs: 'gulzar:favs' };

  /* ---------- Arabic-Indic digits ---------- */
  const AR_D = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const toAr = (n) => String(n).replace(/\d/g, d => AR_D[d]);

  /* ---------- escape / normalize ---------- */
  const esc = (s) => (s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  function norm(s) {
    return (s || '')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[يىﻯﻰ]/g, 'ی')
      .replace(/ة/g, 'ه')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200d]/g, '')
      .replace(/\s+/g, ' ')
      .trim().toLowerCase();
  }

  /* ---------- flat index ---------- */
  const INDEX = [];
  DATA.collections.forEach(c => {
    c.sections.forEach(sec => {
      sec.items.forEach((item, i) => {
        const id = sec.id + '#' + i;
        const rec = { id, collId: c.id, collTitle: c.title, secId: sec.id, secTitle: sec.title, secIdx: i,
          type: item.kind === 'adab' ? 'adab' : 'dua', item };
        rec.searchText = rec.type === 'adab'
          ? norm([item.title, item.text, item.explain, (item.list || []).join(' ')].join(' '))
          : norm([item.label, item.arabic, item.meaning].join(' '));
        INDEX.push(rec);
      });
    });
  });
  const byId = Object.fromEntries(INDEX.map(r => [r.id, r]));
  const collById = Object.fromEntries(DATA.collections.map(c => [c.id, c]));
  const secById = {};
  DATA.collections.forEach(c => c.sections.forEach(s => { secById[s.id] = { sec: s, coll: c }; }));

  /* ---------- favorites ---------- */
  let FAVS = new Set(LS.get(K.favs, []));
  const isFav = (id) => FAVS.has(id);
  function toggleFav(id) {
    if (FAVS.has(id)) FAVS.delete(id); else FAVS.add(id);
    LS.set(K.favs, Array.from(FAVS));
    updateFavBadge();
  }
  function updateFavBadge() {
    const b = $('#favBadge'); if (!b) return;
    const n = FAVS.size; b.textContent = n ? toAr(n) : '';
    b.style.display = n ? 'flex' : 'none';
  }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const meta = $('#themeColor'); if (meta) meta.setAttribute('content', t === 'dark' ? '#0a1a0e' : '#1a4a2e');
    LS.set(K.theme, t);
    $$('.theme-opt').forEach(b => b.classList.toggle('active', b.dataset.theme === t));
  }
  const currentTheme = () => document.documentElement.getAttribute('data-theme') || 'light';

  /* ---------- font size ---------- */
  const SCALE = { 1: 0.88, 2: 1, 3: 1.16, 4: 1.34 };
  function applySize(n) {
    document.documentElement.style.setProperty('--dua-scale', SCALE[n] || 1);
    LS.set(K.size, n);
    $$('.size-btn').forEach(b => b.classList.toggle('active', +b.dataset.size === n));
  }

  /* ---------- wake lock ---------- */
  let wakeLock = null, wantWake = false;
  async function acquireWake() {
    wantWake = true;
    if (!('wakeLock' in navigator)) return;
    try { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } catch {}
  }
  function releaseWake() { wantWake = false; if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; } }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wantWake && !wakeLock) acquireWake(); });

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg, icon = 'check') {
    const t = $('#toast'); t.innerHTML = ICON(icon) + '<span>' + esc(msg) + '</span>';
    t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- copy / share ---------- */
  function duaPlainText(rec) {
    const it = rec.item;
    if (rec.type === 'adab') {
      let s = it.title + '\n';
      if (it.text) s += '\n' + it.text;
      if (it.explain) s += '\n\nواتا: ' + it.explain;
      if (it.list) s += '\n' + it.list.map(x => '• ' + x).join('\n');
      return s.trim() + '\n\n— گوڵزاری نزاکان';
    }
    let s = '';
    if (it.label) s += it.label + '\n\n';
    s += it.arabic + '\n\nمانا: ' + it.meaning;
    return s + '\n\n— گوڵزاری نزاکان';
  }
  async function copyDua(rec) {
    const text = duaPlainText(rec);
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove();
    }
    toast('کۆپی کرا', 'copy');
  }
  async function shareDua(rec) {
    const text = duaPlainText(rec);
    if (navigator.share) { try { await navigator.share({ title: 'گوڵزاری نزاکان', text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copyDua(rec);
  }

  /* ---------- highlight ---------- */
  function highlight(text, q) {
    if (!q) return esc(text);
    const nq = norm(q); if (!nq) return esc(text);
    const raw = text, lower = norm(raw);
    const idx = lower.indexOf(nq); if (idx < 0) return esc(text);
    let startRaw = -1, endRaw = -1;
    for (let i = 0; i < raw.length; i++) {
      const nb = norm(raw.slice(0, i + 1));
      if (startRaw < 0 && nb.length > idx) startRaw = i;
      if (nb.length >= idx + nq.length) { endRaw = i + 1; break; }
    }
    if (startRaw < 0) return esc(text);
    if (endRaw < 0) endRaw = raw.length;
    return esc(raw.slice(0, startRaw)) + '<mark>' + esc(raw.slice(startRaw, endRaw)) + '</mark>' + esc(raw.slice(endRaw));
  }

  /* ════════════ CARD RENDERERS ════════════ */
  function duaCardHTML(rec, displayNum, opts = {}) {
    if (rec.type === 'adab') return adabHTML(rec, opts);
    const it = rec.item, q = opts.q || '';
    const fav = isFav(rec.id) ? ' fav-on' : '';
    const favIcon = isFav(rec.id) ? 'heart-fill' : 'heart-line';
    const gift = it.isGift ? ' gift' : '';
    const top = it.isGift
      ? `<div class="gift-crest">❖ ✦ ❖</div>`
      : `<div class="dua-top"><div class="dua-num">${toAr(displayNum)}</div>` +
        `<div class="dua-label">${it.label ? highlight(it.label, q) : ''}</div>` +
        `<span class="dua-tag">دُعَاء</span></div>`;
    const path = opts.showPath
      ? `<div class="result-path">${ICON('pathmark')}<span class="rp" data-goto="s/${rec.secId}">${esc(rec.collTitle)} › ${esc(rec.secTitle)}</span></div>` : '';
    const arabic = `<div class="dua-arabic">${highlight(it.arabic, q)}</div>`;
    const giftRule = it.isGift ? `<div class="gift-rule"></div>` : '';
    const meaning = `<div class="dua-meaning"><span class="m-label">وەرگێڕانی کوردی</span><div>${highlight(it.meaning, q)}</div></div>`;
    const actions = `<div class="dua-actions">
        <button class="act-btn${fav}" data-fav="${rec.id}">${ICON(favIcon)}<span>دڵخواز</span></button>
        <button class="act-btn" data-copy="${rec.id}">${ICON('copy')}<span>کۆپی</span></button>
        <button class="act-btn" data-share="${rec.id}">${ICON('share')}<span>هاوبەش</span></button>
      </div>`;
    return `<article class="dua-card${gift}" data-card="${rec.id}">${path}${top}${arabic}${giftRule}${meaning}${actions}</article>`;
  }

  function adabHTML(rec, opts = {}) {
    const it = rec.item, q = opts.q || '';
    const fav = isFav(rec.id) ? ' fav-on' : '';
    const favIcon = isFav(rec.id) ? 'heart-fill' : 'heart-line';
    let body;
    if (it.list) {
      body = `<ul class="adab-list">` + it.list.map(x => `<li><span class="b">◈</span><span>${highlight(x, q)}</span></li>`).join('') + `</ul>`;
    } else {
      body = (it.text ? `<div class="adab-text">${highlight(it.text, q)}</div>` : '') +
        (it.explain ? `<div class="adab-explain"><span class="adab-wata">واتا</span><div>${highlight(it.explain, q)}</div></div>` : '');
    }
    const path = opts.showPath
      ? `<div class="result-path" style="padding:12px 18px 0">${ICON('pathmark')}<span class="rp" data-goto="s/${rec.secId}">${esc(rec.collTitle)} › ${esc(rec.secTitle)}</span></div>` : '';
    const open = opts.open ? ' open' : '';
    return `<div class="adab-item${open}" data-card="${rec.id}">${path}
      <div class="adab-head" data-adab-toggle><span class="adab-dot"></span><div class="adab-title">${highlight(it.title, q)}</div><span class="adab-arrow">${ICON('chevron')}</span></div>
      <div class="adab-body"><div class="adab-body-inner">${body}
        <div class="dua-actions" style="padding-top:14px">
          <button class="act-btn${fav}" data-fav="${rec.id}">${ICON(favIcon)}<span>دڵخواز</span></button>
          <button class="act-btn" data-copy="${rec.id}">${ICON('copy')}<span>کۆپی</span></button>
          <button class="act-btn" data-share="${rec.id}">${ICON('share')}<span>هاوبەش</span></button>
        </div></div></div></div>`;
  }

  /* ════════════ VIEWS ════════════ */
  const app = $('#app');

  function viewLibrary() {
    const cards = DATA.collections.map(c => {
      const nDua = c.sections.reduce((n, s) => n + s.items.length, 0);
      return `<button class="col-card" data-goto="c/${c.id}">
        <div class="col-emblem">${ICON(c.emblem)}</div>
        <div class="col-title">${esc(c.title)}</div>
        <div class="col-sub">${esc(c.subtitle)}</div>
        <div class="col-meta"><span class="pill">${toAr(c.sections.length)} بەش</span><span class="pill">${toAr(nDua)} بڕگە</span></div>
      </button>`;
    }).join('');
    app.innerHTML = `<div class="view">
      <header class="hero">
        <div class="hero-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <div class="hero-divider"></div>
        <h1>گوڵزاری نزاکان</h1>
        <div class="hero-ayah">وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ</div>
      </header>
      <div class="ornament"><span>✦ کۆکراوەی نزا و دوعاکان ✦</span></div>
      <div class="collections">${cards}</div>
      <footer class="site-footer">
        <span class="f-ayah">وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ</span>
        <p class="f-trans">پەروەردگارتان فەرموویەتی: تەنها لە من بپارێنەوە و داوا لە من بکەن، منیش دوعا و پاڕانەوەتان گیڕا دەکەم و وەڵامتان دەدەمەوە.</p>
        <div class="f-mark">گوڵزاری نزاکان</div>
      </footer>
    </div>`;
    teardownList(); releaseWake();
  }

  function viewCollection(collId) {
    const c = collById[collId]; if (!c) return go('');
    const cards = c.sections.map(sec => `
      <button class="section-card" data-goto="s/${sec.id}">
        <div class="section-card-inner">
          <div class="section-icon">${ICON(sec.icon)}</div>
          <div class="section-title">${esc(sec.title)}</div>
          <div class="section-sub">${esc(sec.subtitle || '')}</div>
          <div class="section-count">${toAr(sec.items.length)}</div>
        </div>
      </button>`).join('');
    app.innerHTML = `<div class="view">
      <div class="crumbs">
        <button data-goto="">${ICON('library')}<span style="margin-right:5px">کتێبخانە</span></button>
        <span class="sep">›</span><span class="current">${esc(c.title)}</span>
      </div>
      <header class="hero">
        <div class="hero-bismillah">${esc(c.title)}</div>
        <div class="hero-divider"></div>
        <div class="hero-ayah">${esc(c.subtitle)}</div>
      </header>
      <div class="ornament"><span>✦ بەشەکان ✦</span></div>
      <div class="sections-grid">${cards}</div>
    </div>`;
    teardownList(); releaseWake();
  }

  function viewSection(secId) {
    const node = secById[secId]; if (!node) return go('');
    const { sec, coll } = node;
    const isAdab = sec.type === 'adab';
    let n = 0;
    const cards = sec.items.map((item, i) => {
      const rec = byId[sec.id + '#' + i];
      if (rec.type === 'dua') n++;
      return duaCardHTML(rec, n);
    }).join('');
    app.innerHTML = `<div class="view">
      <div class="crumbs">
        <button data-goto="">کتێبخانە</button><span class="sep">›</span>
        <button data-goto="c/${coll.id}">${esc(coll.title)}</button><span class="sep">›</span>
        <span class="current">${esc(sec.title)}</span>
      </div>
      <button class="btn-back" data-goto="c/${coll.id}">${ICON('back')}<span>گەڕانەوە بۆ ${esc(coll.title)}</span></button>
      <header class="section-head">
        <div class="label">${esc(coll.title)}</div>
        <h2>${esc(sec.longTitle || sec.title)}</h2>
        <p>${esc(sec.subtitle || '')} — ${toAr(sec.items.length)} ${isAdab ? 'بنەما' : 'دوعا'}</p>
      </header>
      <div class="dua-list">${cards}</div>
    </div>`;
    setupList(); acquireWake();
  }

  function viewFavorites() {
    const recs = INDEX.filter(r => FAVS.has(r.id));
    let inner;
    if (!recs.length) {
      inner = `<div class="empty">
        <div class="empty-emblem">${ICON('heart-line')}</div>
        <h3>هیچ دڵخوازێک نییە</h3>
        <p>دوعاکانی پەسەندت بە دوگمەی ❤ زیاد بکە تا لێرە کۆیان بکەیتەوە و بە ئاسانی بیانخوێنیتەوە.</p>
      </div>`;
    } else {
      let n = 0;
      inner = `<div class="dua-list">` + recs.map(rec => {
        if (rec.type === 'dua') n++;
        return duaCardHTML(rec, n, { showPath: true, open: rec.type === 'adab' });
      }).join('') + `</div>`;
    }
    app.innerHTML = `<div class="view">
      <div class="crumbs"><button data-goto="">${ICON('library')}<span style="margin-right:5px">کتێبخانە</span></button><span class="sep">›</span><span class="current">دڵخوازەکان</span></div>
      <header class="section-head"><div class="label">گوڵزاری نزاکان</div><h2>دڵخوازەکان</h2><p>${toAr(recs.length)} بڕگەی پاشەکەوتکراو</p></header>
      ${inner}
    </div>`;
    setupList(); releaseWake();
  }

  let searchTimer;
  function syncSearchUI(q) {
    const wrap = $('#searchWrap'), input = $('#searchInput'), btn = $('#btnSearch'), clr = $('#searchClear');
    if (!wrap) return;
    wrap.classList.add('open'); if (btn) btn.classList.add('active');
    if (input && input.value !== q) input.value = q;
    if (clr) clr.classList.toggle('show', !!q);
  }
  function viewSearch(q) {
    q = (q || '').trim();
    syncSearchUI(q);
    const nq = norm(q);
    let inner;
    if (nq.length < 1) {
      inner = `<div class="empty"><div class="empty-emblem">${ICON('search')}</div><h3>گەڕان لە هەموو دوعاکان</h3><p>وشەیەک بنووسە بە عەرەبی یان کوردی — لە هەرسێ کۆکراوەکەدا دەگەڕێین.</p></div>`;
      app.innerHTML = `<div class="view"><div class="crumbs"><button data-goto="">${ICON('library')}<span style="margin-right:5px">کتێبخانە</span></button><span class="sep">›</span><span class="current">گەڕان</span></div>${inner}</div>`;
      teardownList(); releaseWake(); return;
    }
    const results = INDEX.filter(r => r.searchText.indexOf(nq) >= 0);
    if (!results.length) {
      inner = `<div class="empty"><div class="empty-emblem">${ICON('search')}</div><h3>هیچ ئەنجامێک نەدۆزرایەوە</h3><p>هیچ دوعایەک بۆ «${esc(q)}» نەدۆزرایەوە. وشەیەکی تر تاقی بکەرەوە.</p></div>`;
    } else {
      let n = 0;
      inner = `<div class="dua-list">` + results.slice(0, 200).map(rec => {
        if (rec.type === 'dua') n++;
        return duaCardHTML(rec, n, { q, showPath: true, open: rec.type === 'adab' });
      }).join('') + `</div>`;
    }
    app.innerHTML = `<div class="view">
      <div class="crumbs"><button data-goto="">${ICON('library')}<span style="margin-right:5px">کتێبخانە</span></button><span class="sep">›</span><span class="current">گەڕان</span></div>
      <header class="section-head"><div class="label">گەڕان</div><h2>«${esc(q)}»</h2><p>${toAr(results.length)} ئەنجام</p></header>
      ${inner}
    </div>`;
    setupList(); releaseWake();
  }

  /* ════════════ LIST OBSERVERS (progress + position) ════════════ */
  let io = null;
  function teardownList() {
    if (io) { io.disconnect(); io = null; }
    $('#posInd').classList.remove('show');
    $('#scrollProgress').style.width = '0';
  }
  function setupList() {
    teardownList();
    const cards = $$('.dua-card, .adab-item');
    const posInd = $('#posInd');
    if (cards.length > 1) {
      posInd.classList.add('show');
      const total = cards.length;
      const visible = new Map();
      io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) visible.set(e.target, e.intersectionRatio); else visible.delete(e.target); });
        let best = null, bestR = -1, bestIdx = 0;
        cards.forEach((c, i) => { const r = visible.get(c); if (r != null && r > bestR) { bestR = r; best = c; bestIdx = i; } });
        if (best) posInd.innerHTML = toAr(bestIdx + 1) + ' / ' + toAr(total);
      }, { threshold: [0, .25, .5, .75, 1], rootMargin: '-45% 0px -45% 0px' });
      cards.forEach(c => io.observe(c));
      posInd.innerHTML = toAr(1) + ' / ' + toAr(total);
    } else {
      posInd.classList.remove('show');
    }
  }
  function updateProgress() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    $('#scrollProgress').style.width = (p * 100) + '%';
    $('#scrollTop').classList.toggle('show', (h.scrollTop || 0) > 500);
  }

  /* ════════════ ROUTER ════════════ */
  function go(route) { location.hash = '#/' + route; }
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, '');
    return h;
  }
  function render() {
    const h = parseHash();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (h === '' ) return viewLibrary();
    if (h === 'favorites') return viewFavorites();
    if (h.startsWith('search/')) return viewSearch(decodeURIComponent(h.slice(7)));
    if (h === 'search') return viewSearch('');
    if (h.startsWith('c/')) return viewCollection(h.slice(2));
    if (h.startsWith('s/')) return viewSection(h.slice(2));
    return viewLibrary();
  }

  /* ════════════ EVENT DELEGATION ════════════ */
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-goto],[data-fav],[data-copy],[data-share],[data-adab-toggle]');
    if (!t) return;
    if (t.hasAttribute('data-goto')) { ev.preventDefault(); go(t.getAttribute('data-goto')); return; }
    if (t.hasAttribute('data-adab-toggle')) { t.closest('.adab-item').classList.toggle('open'); return; }
    const id = t.getAttribute('data-fav') || t.getAttribute('data-copy') || t.getAttribute('data-share');
    const rec = byId[id]; if (!rec) return;
    if (t.hasAttribute('data-fav')) {
      toggleFav(id);
      const on = isFav(id);
      $$(`[data-fav="${CSS.escape(id)}"]`).forEach(btn => {
        btn.classList.toggle('fav-on', on);
        btn.querySelector('svg').outerHTML = ICON(on ? 'heart-fill' : 'heart-line');
      });
      toast(on ? 'زیادکرا بۆ دڵخوازەکان' : 'لابرا لە دڵخوازەکان', on ? 'heart-fill' : 'heart-line');
    } else if (t.hasAttribute('data-copy')) { copyDua(rec); flash(t); }
    else if (t.hasAttribute('data-share')) { shareDua(rec); }
  });
  function flash(btn) { btn.classList.add('copied'); setTimeout(() => btn.classList.remove('copied'), 1400); }

  /* ════════════ HEADER / SEARCH UI ════════════ */
  function initHeader() {
    $('#brand').addEventListener('click', () => go(''));
    $('#btnFav').addEventListener('click', () => go('favorites'));
    const searchWrap = $('#searchWrap'), searchInput = $('#searchInput'), btnSearch = $('#btnSearch'), clearBtn = $('#searchClear');
    btnSearch.addEventListener('click', () => {
      const open = searchWrap.classList.toggle('open');
      btnSearch.classList.toggle('active', open);
      if (open) { setTimeout(() => searchInput.focus(), 80); }
    });
    searchInput.addEventListener('input', () => {
      const v = searchInput.value;
      clearBtn.classList.toggle('show', v.length > 0);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        if (v.trim()) location.replace('#/search/' + encodeURIComponent(v.trim()));
        else if (parseHash().startsWith('search')) location.replace('#/search');
      }, 220);
    });
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (searchInput.value.trim()) go('search/' + encodeURIComponent(searchInput.value.trim())); } });
    clearBtn.addEventListener('click', () => { searchInput.value = ''; clearBtn.classList.remove('show'); searchInput.focus(); if (parseHash().startsWith('search')) location.replace('#/search'); });
  }

  /* ════════════ SETTINGS SHEET ════════════ */
  function initSheet() {
    const sheet = $('#sheet'), backdrop = $('#backdrop');
    const open = () => { sheet.classList.add('show'); backdrop.classList.add('show'); };
    const close = () => { sheet.classList.remove('show'); backdrop.classList.remove('show'); };
    $('#fab').addEventListener('click', open);
    $('#sheetClose').addEventListener('click', close);
    backdrop.addEventListener('click', close);
    $$('.size-btn').forEach(b => b.addEventListener('click', () => applySize(+b.dataset.size)));
    $$('.theme-opt').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.theme)));
  }

  /* ════════════ SCROLL ════════════ */
  function initScroll() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(() => { updateProgress(); ticking = false; }); ticking = true; }
    }, { passive: true });
    $('#scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ════════════ INSTALL (A2HS) ════════════ */
  function initInstall() {
    const banner = $('#installBanner');
    let deferred = null;
    const dismissed = LS.get('gulzar:installDismissed', false);
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault(); deferred = e;
      if (!dismissed) banner.classList.add('show');
    });
    $('#installBtn').addEventListener('click', async () => {
      banner.classList.remove('show');
      if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch {} deferred = null; }
    });
    $('#installClose').addEventListener('click', () => { banner.classList.remove('show'); LS.set('gulzar:installDismissed', true); });
    window.addEventListener('appinstalled', () => { banner.classList.remove('show'); toast('دامەزرا — سوپاس!', 'check'); });

    // iOS hint (no beforeinstallprompt on iOS Safari)
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (isIOS && !standalone && !dismissed) {
      $('#installText').innerHTML = '<b>نزاکان دابمەزرێنە</b><span>«Share» ← «Add to Home Screen»</span>';
      $('#installBtn').style.display = 'none';
      setTimeout(() => banner.classList.add('show'), 1500);
    }
  }

  /* ════════════ INIT ════════════ */
  function init() {
    applyTheme(LS.get(K.theme, 'light'));
    applySize(LS.get(K.size, 2));
    updateFavBadge();
    initHeader(); initSheet(); initScroll(); initInstall();
    window.addEventListener('hashchange', render);
    render();
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
