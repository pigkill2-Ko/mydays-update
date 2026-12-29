// 일기 단락, 달력의 사진 고르기
(() => {
const style = document.createElement('style');
style.textContent = `.mg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:6px 0}
.ptile{position:relative;aspect-ratio:1;padding:0;border:0;border-radius:8px;overflow:hidden;background:var(--c,#9bb) center/cover;min-width:0;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.ptile img{width:100%;height:100%;object-fit:cover;pointer-events:none;display:block}
.ptile.on{outline:4px solid #fee500;outline-offset:-4px}.ptile.del{outline:4px solid #c0392b;outline-offset:-4px;opacity:.7}
.ptile b{position:absolute;top:5px;right:5px;width:26px;height:26px;border-radius:50%;background:#fee500;color:#222;font-size:14px;line-height:26px}
.ptile.del b{background:#c0392b;color:#fff}
.ptile .ck{position:absolute;top:5px;right:5px;width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:#0005;color:#fff;font-size:14px;font-weight:700;line-height:24px;text-align:center}
.ptile .ck:after{content:"";position:absolute;inset:-8px}.ptile .ck.on{background:#fee500;border-color:#fee500;color:#222}
.ptile em{position:absolute;left:4px;top:4px;background:var(--acc);color:var(--on);border-radius:6px;font-size:12px;font-style:normal;padding:0 6px}
.mbar{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;margin:8px 0}.mbar button{font-size:13px;padding:7px 12px}
.mbar button.picking_,#good button.picking_{background:#fee500;border-color:#fee500;color:#222}
.mbar .red{background:#c0392b;border-color:#c0392b;color:#fff}`;
document.head.appendChild(style);

const fetchPhotos = async ids => {
  const got = [];
  for (const id of ids) {
    try { const s = await shrink(await (await fetch('/media/' + id + '?s=1280')).blob()); if (s) got.push({ ...s, id }); } catch (e) {}
  }
  if (got.length < ids.length) alert('사진 ' + (ids.length - got.length) + '장을 가져오지 못했어요');
  return got;
};
async function pin(k, ids) {
  const have = new Set((days[k]?.ph || []).map(p => p.id)), got = await fetchPhotos(ids.filter(i => !have.has(i)));
  if (got.length) { const old = days[k] || { ph: [] }; days[k] = { ...old, ph: old.ph.concat(got) }; save(k); }
}
const redraw = () => { const y = scrollY; render(); scrollTo(0, y); };
const bar = html => { const e = document.createElement('div'); e.className = 'mbar'; e.innerHTML = html; return e; };

// tap and long press on one tile
function press(el, tap, long) {
  let t, x, y, held = false;
  const stop = () => clearTimeout(t), fire = () => { stop(); if (!held) { held = true; long(); } };
  el.onpointerdown = e => { held = false; x = e.clientX; y = e.clientY; stop(); t = setTimeout(fire, 500); };
  el.onpointerup = el.onpointercancel = el.onpointerleave = stop;
  el.onpointermove = e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 10) stop(); };
  el.oncontextmenu = e => { e.preventDefault(); fire(); };
  el.onclick = e => { e.stopPropagation(); if (held) { held = false; return; } tap(); };
}

/* ---------- 추천 사진 ---------- */
const meters = (a, b) => Math.hypot(a.lat - b.lat, (a.lng - b.lng) * Math.cos(a.lat * Math.PI / 180)) * 111000;
const differ = (a, b) => { let n = 0; for (let i = 0; i < 16; i++) { let v = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (v) { n += v & 1; v >>= 1; } } return n; };
// list: {id,t,lat,lng,sharp,light,faces,smile,eyes,area,hash}
window.choosePhotos = function (list, n = 9) {
  if (!list.length) return [];
  const sorted = [...list].sort((a, b) => a.t - b.t), sharps = sorted.map(p => p.sharp).sort((a, b) => a - b);
  const top = sharps[Math.floor(sharps.length * .85)] || 1;
  for (const p of sorted) {
    const s = Math.min(1, p.sharp / top);
    let score = s + .5 * (1 - Math.min(1, Math.abs(p.light - 125) / 125));
    if (s < .15) score -= 1;                                   // shaken
    if (p.faces > 0) {
      score += .5 + .2 * p.smile + .3 * p.eyes + Math.min(.3, p.area * 3);
      if (p.eyes < .3) score -= .6;                            // eyes shut
    }
    p.score = score;
  }
  // a new moment after a pause or a move
  const moments = [];
  let prev, place;
  for (const p of sorted) {
    const moved = p.lat != null && place && meters(p, place) > 250;
    if (!prev || p.t - prev.t > 20 * 60000 || moved) moments.push([]);
    moments[moments.length - 1].push(p);
    if (p.lat != null) place = p;
    prev = p;
  }
  const best = l => l.reduce((a, b) => b.score > a.score ? b : a);
  const same = (a, b) => Math.abs(a.t - b.t) < 8000 || differ(a.hash, b.hash) <= 10;
  const chosen = [];
  if (moments.length >= n) {                                   // spread over the whole day
    for (let i = 0; i < n; i++) chosen.push(best(moments.slice(Math.floor(i * moments.length / n), Math.floor((i + 1) * moments.length / n)).flat()));
  } else {
    moments.forEach((m, i) => { m.forEach(p => p.m = i); chosen.push(best(m)); });
    const used = moments.map(() => 1);
    let rest = sorted.filter(p => !chosen.includes(p));
    while (chosen.length < n && rest.length) {
      rest = rest.filter(p => !chosen.some(c => same(c, p)));
      if (!rest.length) break;
      const p = rest.reduce((a, b) => b.score - .25 * used[b.m] > a.score - .25 * used[a.m] ? b : a);
      chosen.push(p); used[p.m]++; rest = rest.filter(x => x !== p);
    }
  }
  return chosen.sort((a, b) => a.t - b.t).map(p => p.id);
};

const rates = {}, waiting = {};
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
let S = { k: '', sel: new Set(), del: null };                  // del: a Set while removing
const touched = () => S.sel.size || S.del;
window.rated = function (k, list) {
  waiting[k] = list ? 0 : 2;                                   // 2: could not look, do not retry
  if (list) rates[k] = list;
  if (view == 'cal' && sel == k && !touched()) redraw();
};
function recommend(k, all) {
  const hidden = new Set(store('hide:' + k) || []), left = all.filter(i => !hidden.has(i));
  if (rates[k]) {
    const ids = choosePhotos(rates[k].filter(p => !hidden.has(p.id) && left.includes(p.id)));
    store('rec:' + k, { n: all.length, ids });
    return { ids, busy: false };
  }
  const c = store('rec:' + k);
  if (c && c.n == all.length) {
    const ids = c.ids.filter(i => left.includes(i));
    if (ids.length >= Math.min(9, left.length) - 2) return { ids, busy: false };
  }
  const can = !!(window.Android && Android.rate);
  if (can && !waiting[k]) { waiting[k] = 1; Android.rate(k); }
  const n = Math.min(9, left.length);
  return { ids: Array.from({ length: n }, (_, i) => left[Math.floor(i * left.length / n)]), busy: can && waiting[k] == 1 };
}

function tile(inner, mode, order) {
  const b = document.createElement('button');
  b.className = 'ptile' + (mode ? ' ' + mode : '');
  b.innerHTML = inner + (mode ? '<b>' + (mode == 'del' ? '✕' : order) + '</b>' : '');
  return b;
}
const flip = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
// the round check mark: choose without opening the photo
// photos already in the diary keep the first numbers; new choices continue after them
function check(b, id, kept = []) {
  const c = document.createElement('span'), at = [...kept, ...S.sel].indexOf(id);
  c.className = 'ck' + (at >= 0 ? ' on' : '');
  c.textContent = at >= 0 ? at + 1 : '';
  c.setAttribute('role', 'checkbox'); c.setAttribute('aria-label', '사진 고르기'); c.setAttribute('aria-checked', at >= 0);
  c.onclick = e => { e.stopPropagation(); if (kept.includes(id)) return; flip(S.sel, id); redraw(); };
  if (at >= 0) b.classList.add('on');
  b.appendChild(c);
}
// full screen, swipe left and right, with the same check mark
function big(ids, i, kept = []) {
  const sel = S.sel;
  picks = !kept.length ? sel : {                                // what the viewer's check mark reads and changes
    has: id => kept.includes(id) || sel.has(id), add: id => sel.add(id), delete: id => sel.delete(id),
    get size() { return kept.length + sel.size; },
    *[Symbol.iterator]() { yield* kept; yield* sel; }
  };
  viewer(ids.map(id => ({ src: '/media/' + id + '?s=2560', id, pick: id })), i);
}

function removeBar(count, remove, cover) {
  const e = bar((cover ? '<button>대표 사진</button>' : '') + '<button class="red">제거 ' + (count ? count + '장' : '') + '</button><button>취소</button>');
  const [ok, no] = [...e.children].slice(-2);
  if (cover) { const b = e.children[0]; b.disabled = count != 1; b.onclick = cover; }   // one picture can be the cover
  ok.disabled = !count; ok.onclick = remove; no.onclick = () => { S.del = null; redraw(); };
  return e;
}

// photos already in the diary: long press to choose several and remove them
function ownGrid(k, tap, extra) {
  const d = days[k], grid = document.createElement('div');
  grid.className = 'mg';
  d.ph.forEach((p, i) => {
    const b = tile(p.u ? '' : p.e || '', S.del && S.del.has(i) ? 'del' : '');
    b.setAttribute('style', bg(p));
    press(b, () => {
      if (S.del) { flip(S.del, i); if (!S.del.size) S.del = null; redraw(); }
      else if (S.cover) { S.cover = false; d.cover = i; save(k); redraw(); }   // the button was pressed first
      else tap(i);
    },
      () => { S.del = S.del || new Set(); S.del.add(i); redraw(); });
    grid.appendChild(b);
  });
  if (extra && !S.del) grid.appendChild(extra);
  return grid;
}
function removeOwn(k) {
  const d = days[k], cover = d.ph[d.cover || 0];
  d.ph = d.ph.filter((p, i) => !S.del.has(i));
  d.cover = Math.max(0, d.ph.indexOf(cover));
  S.del = null; save(k); redraw();
}

function calendarDay() {
  const h = $('#half');
  if (!h) return;
  const k = sel, d = days[k], has = !!(d && d.ph && d.ph.length), writing = !!(d && (d.text || d.title));
  // take out the older photo grid and buttons
  h.querySelectorAll('.g.th,.g.rp,#wr').forEach(e => e.remove());
  [...h.querySelectorAll('button')].filter(b => /^(그날 사진|그날 전체 사진 \d+장|일기 쓰기( · \d+장)?)$/.test(b.textContent.trim()) || b.getAttribute('onclick') == 'Android.askPhotos()').forEach(b => b.remove());
  h.querySelectorAll('p,div').forEach(e => { if (!e.textContent.trim() && !e.children.length) e.remove(); });
  if (!writing && !has) h.innerHTML = '<h2>' + sel + '</h2>';
  const box = document.createElement('div');
  box.id = 'dp';
  const title = h.querySelector('h2');
  (title && title.nextElementSibling && title.nextElementSibling.classList.contains('delrow') ? title.nextElementSibling : title).after(box);
  const j = window.Android && Android.photos ? PH(k) : 'null', all = j == 'null' ? null : JSON.parse(j);

  const buttons = (chosen) => {
    const n = chosen.length;
    const e = bar((d && d.ph && d.ph.length > 1 ? '<button data-a="cover"' + (S.cover ? ' class="picking_" aria-pressed="true"' : '') + '>대표 사진</button>' : '') +
      (n ? '<button data-a="clear">선택 해제</button>' : '') + '<button data-a="day">그날 사진</button>' + (n ? '<button data-a="only">사진만</button>' : '') + '<button class="p" data-a="write">일기 ' + (d && d.text ? '수정' : '쓰기') + '</button>');
    e.onclick = async ev => {
      const a = ev.target.dataset.a;
      if (a == 'clear') { S.sel.clear(); redraw(); }
      if (a == 'cover') { S.cover = !S.cover; redraw(); }
      if (a == 'day') go('dayadd', k);
      if (a == 'only') {                               // put the pictures on the day, no diary
        ev.target.disabled = true; ev.target.textContent = '가져오는 중';
        await pin(k, chosen); S.sel.clear();
        if (sel == k && view == 'cal') redraw();
      }
      if (a == 'write') {
        ev.target.disabled = true;
        if (n) { ev.target.textContent = '사진 가져오는 중'; await pin(k, chosen); S.sel.clear(); }
        if (sel == k && view == 'cal') go('edit', k);
      }
    };
    return e;
  };

  if (has) {
    box.appendChild(ownGrid(k, i => { const l = mine(days[k]), at = l.findIndex(x => x.cover == i); if (at >= 0) viewer(l, at, k); }));
    box.appendChild(S.del ? removeBar(S.del.size, () => removeOwn(k), () => {
      days[k].cover = [...S.del][0]; S.del = null; save(k); redraw();
    }) : buttons([]));
    return;
  }
  if (!all) {
    box.innerHTML = '<p>갤러리 접근을 허용하면 이 날 사진을 보여드려요.</p><button onclick="Android.askPhotos()">사진 보기 허용</button>';
    box.appendChild(buttons([]));
    return;
  }
  if (!all.length) {
    box.innerHTML = '<p class="m">이 날 촬영한 사진을 찾지 못했어요.</p>';
    box.appendChild(buttons([]));
    return;
  }
  const rec = recommend(k, all), grid = document.createElement('div');
  // three rows of four: the good ones spread over the day, and others fill in when there are fewer
  const spread = (list, n) => list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.floor(i * list.length / n)]);
  const hidden = new Set(store('hide:' + k) || []), good = spread(rec.ids, 12);
  const extra = spread(all.filter(i => !hidden.has(i) && !good.includes(i)), 12 - good.length);
  rec.ids = [...good, ...extra].sort((a, b) => all.indexOf(a) - all.indexOf(b));
  grid.className = 'mg';
  for (const id of rec.ids) {
    const b = tile('<img src="/media/' + id + '?s=400" alt="사진">', S.del && S.del.has(id) ? 'del' : '');
    if (!S.del) check(b, id);
    press(b, () => { if (S.del) { flip(S.del, id); if (!S.del.size) S.del = null; redraw(); } else big(rec.ids, rec.ids.indexOf(id)); },
      () => { S.del = S.del || new Set(); S.del.add(id); redraw(); });
    grid.appendChild(b);
  }
  box.insertAdjacentHTML('beforeend', rec.busy ? '<p class="m">⏳ 잘 나온 사진을 고르는 중이에요…</p>' : '');
  box.appendChild(grid);
  box.appendChild(S.del ? removeBar(S.del.size, () => {
    store('hide:' + k, [...new Set([...(store('hide:' + k) || []), ...S.del])]);
    S.del.forEach(i => S.sel.delete(i)); S.del = null; redraw();
  }) : buttons([...S.sel]));
}

// all photos of the day, to add from; ＋ brings in the day before or after
const shift = (k, n) => new Date(Date.parse(k + 'T00:00Z') + n * 864e5).toISOString().slice(0, 10);
const photosOf = k => { const j = window.Android && Android.photos ? PH(k) : 'null'; return j == 'null' ? null : JSON.parse(j); };
function addScreen() {
  const a = $('#app'), k = sel;
  S.before = S.before || 0; S.after = S.after || 0;
  const shown = [];
  for (let n = -S.before; n <= S.after; n++) { const day = shift(k, n); shown.push({ day, ids: photosOf(day) }); }
  const ids = shown.flatMap(x => x.ids || []), inShown = new Set(ids);
  const have = new Set((days[k]?.ph || []).map(p => p.id)), chosen = [...S.sel].filter(i => !have.has(i)), n = chosen.length;
  const kept = (days[k]?.ph || []).map(p => p.id).filter(i => inShown.has(i));
  a.innerHTML = '<h2>' + k + ' 사진</h2>';
  const more = (label, side) => {
    const b = document.createElement('button');
    b.className = 'more'; b.textContent = label;
    b.style.cssText = 'display:block;width:100%;margin:8px 0';
    b.onclick = () => { S[side]++; redraw(); };
    a.appendChild(b);
  };
  more('＋ 전날 사진', 'before');
  for (const x of shown) {
    if (shown.length > 1 || !x.ids || !x.ids.length) a.insertAdjacentHTML('beforeend', '<p class="m">' +
      (x.ids ? x.day + ' · ' + (x.ids.length ? x.ids.length + '장' : '촬영한 사진이 없어요.') : '사진 접근을 허용해 주세요.') + '</p>');
    const grid = document.createElement('div');
    grid.className = 'mg';
    (x.ids || []).forEach(id => {
      const b = tile('<img loading="lazy" src="/media/' + id + '?s=400" alt="사진">', '');
      check(b, id, kept);
      press(b, () => big(ids, ids.indexOf(id), kept), () => { if (!have.has(id)) { flip(S.sel, id); redraw(); } });
      grid.appendChild(b);
    });
    a.appendChild(grid);
  }
  if (shift(k, S.after + 1) <= new Date().toLocaleDateString('sv-SE')) more('＋ 다음날 사진', 'after');
  const e = bar('<button data-a="back">돌아가기</button><button data-a="other">갤러리에서</button><button class="p" data-a="write">일기 쓰기</button><input type="file" accept="image/*" multiple hidden>');
  e.style.cssText = 'position:sticky;bottom:calc(74px + env(safe-area-inset-bottom,0px));background:var(--bg);padding:8px 0';
  const file = e.querySelector('input');
  file.onchange = async () => { await addPh(file.files); if (view == 'dayadd' && sel == k) back(); };
  e.onclick = async ev => {
    const act = ev.target.dataset.a;
    if (act == 'back') back();
    if (act == 'other') file.click();
    if (act == 'write') { ev.target.disabled = true; if (n) await pin(k, chosen); S.sel.clear(); if (view == 'dayadd' && sel == k) go('edit', k); }
  };
  a.appendChild(e);
}

// the writing screen: the same several-at-once removal
function editPhotos() {
  const old = $('#app .th.ed');
  if (!old || !days[sel] || !days[sel].ph.length) return;
  const k = sel, add = old.querySelector('.add');
  const note = old.nextElementSibling;
  if (note && /길게/.test(note.textContent)) note.remove();
  const grid = ownGrid(k, () => viewer(mine(days[k]), 0), add);
  grid.style.gridTemplateColumns = 'repeat(5,minmax(0,1fr))';
  old.replaceWith(grid);
  [...grid.querySelectorAll('.ptile')].forEach((b, i) => {
    const tap = () => { const l = mine(days[k]), at = l.findIndex(x => x.cover == i); if (S.del) { flip(S.del, i); if (!S.del.size) S.del = null; redraw(); } else if (at >= 0) viewer(l, at, k); };
    press(b, tap, () => { S.del = S.del || new Set(); S.del.add(i); redraw(); });
  });
  if (S.del) grid.after(removeBar(S.del.size, () => removeOwn(k)));
}

/* ---------- 화면에 붙이기 ---------- */
const prev = render;
let was = '';
render = function () {
  const now = view + sel;
  if (now != was) { S = { k: sel, sel: new Set(), del: null }; was = now; }
  prev();
  if (view == 'cal') calendarDay();
  if (view == 'dayadd') addScreen();
  if (view == 'edit') editPhotos();
  if (view == 'full') {
    const d = days[sel], a = $('#app');
    if (d && d.text) a.querySelectorAll(':scope>p').forEach(p => { if (!p.children.length && p.textContent == d.text) p.style.whiteSpace = 'pre-wrap'; });
    const b = a.querySelector('button[onclick="go(\'edit\')"]');
    if (b && !(d && (d.text || d.title))) b.textContent = '일기 쓰기';
  }
};
window.booting||render();
})();
