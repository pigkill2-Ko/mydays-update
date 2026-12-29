// 집을 벗어난 날에 "○○에 다녀온 날"을 제목 오른쪽에 적는다
(() => {
const style = document.createElement('style');
style.textContent = `.ttl{display:flex;align-items:baseline;gap:10px;margin:8px 0}.ttl b,.ttl h1{min-width:0;margin:0}.ttl b{font-size:17px}
.plc{margin-left:auto;flex:none;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 12px/1.4 "Gowun Dodum",sans-serif;color:var(--mute)}
.tophd .fdots{margin-right:auto}.delrow{gap:8px}.delrow button.plfix{color:inherit}
.pledit{display:flex;gap:4px;margin:4px 0 8px;justify-content:flex-end;flex-wrap:wrap}.pledit input{flex:1 1 100%;margin:0;padding:6px 10px;font-size:14px}
.pledit button{font-size:12px;padding:4px 10px}`;
document.head.appendChild(style);

const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const km = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) * Math.cos(a[0] * Math.PI / 180)) * 111;
const can = () => !!(window.Android && Android.dayPoints && Android.homeScan);
const redraw = () => { if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; const y = scrollY; render(); scrollTo(0, y); };

/* ---------- 집 ---------- */
// list: [day, lat, lng, weight]. A spot is scored by the days seen there, each day counted at its strongest clue.
window.findHome = function (list) {
  const spots = [], total = new Set(list.map(x => x[0])).size;
  let left = list.map(x => ({ d: x[0], at: [x[1], x[2]], w: x[3] || 1 }));
  while (left.length && spots.length < 4) {
    let best = null, score = 0, days = 0;
    for (const p of left) {
      const by = new Map();
      for (const q of left) if (km(p.at, q.at) < .5) by.set(q.d, Math.max(by.get(q.d) || 0, q.w));
      const s = [...by.values()].reduce((a, b) => a + b, 0);
      if (s > score) { score = s; days = by.size; best = p; }
    }
    if (days < 3 || (spots.length && days < total * .15)) break;
    spots.push({ at: best.at, days });
    left = left.filter(q => km(best.at, q.at) > 1);
  }
  return spots;
};
const night = h => h >= 21 || h < 8;
let home = get('homeData') || { spots: [], not: [], manual: null }, shots = null, scanning = 0, scanFailed = false;
const seen = () => get('nightSpots') || [];                    // [day, lat, lng] of the phone at night
const forgetTitles = () => { Object.keys(localStorage).filter(k => /^place[234]?:/.test(k)).forEach(k => localStorage.removeItem(k)); for (const k in busy) delete busy[k]; };
function rank() {
  const clues = (shots || []).map(x => [x[0], x[1], x[2], night(x[3]) ? 3 : 1]).concat(seen().map(x => [x[0], x[1], x[2], 5]));
  const spots = findHome(clues);
  if (spots.length) { home.spots = spots; put('homeData', home); }
  return spots.length;
}
function scan() {
  if (scanning || scanFailed || !can()) return;
  scanning = 1;
  Android.homeScan();
}
window.homed = function (list) {
  scanning = 0;
  shots = list;
  const before = homeAt()?.at;
  if (!rank()) { scanFailed = true; if (view == 'set') redraw(); return; }
  if (!before || km(before, homeAt()?.at || before) > .5) forgetTitles();
  redraw();
};
// what the user set wins; spots they said are not home are passed over
function homeAt() {
  if (home.manual) return { at: home.manual, days: 0, manual: true };
  return home.spots.find(s => !home.not.some(n => km(n, s.at) < 1));
}
function setHome(at) {
  home.manual = at; put('homeData', home); forgetTitles(); redraw();
}
let asked = '';
window.located = function (why, lat, lng) {
  const want = asked; asked = '';
  if (lat === null || lat === undefined) { if (want == 'set') alert('지금 위치를 확인하지 못했어요. 위치를 켜고 다시 눌러주세요.'); return; }
  if (why == 'set') return setHome([lat, lng]);
  const h = new Date().getHours(), day = new Date().toLocaleDateString('sv');
  if (!night(h)) return;
  put('nightSpots', seen().filter(x => x[0] != day).concat([[day, lat, lng]]).slice(-60));
  if (shots) rank();
};
// when the user turned it on: remember where the phone is if the app is opened at night
function sample() {
  if (window.Android && Android.here && get('nightOn') && night(new Date().getHours())) Android.here('sample');
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) sample(); });
sample();

/* ---------- 주소와 장소 이름 ---------- */
let waitNo = 0;
const waits = {};
window.placed = (id, o) => { const w = waits[id]; delete waits[id]; if (w) w(o); };
const address = at => new Promise(ok => {
  const id = String(++waitNo);
  waits[id] = ok;
  Android.address(id, at[0], at[1]);
  setTimeout(() => placed(id, null), 8000);
});
window.areaName = function (a) {
  if (!a) return { dong: '', city: '' };
  const words = (a.line || '').split(/\s+/).filter(w => w != '대한민국');
  const dong = words.find(w => /^[가-힣][가-힣0-9·.]*(동|읍|면)$/.test(w)) || [a.thoroughfare, a.subLocality].find(w => w && /(동|읍|면)$/.test(w)) || a.subLocality || '';
  const short = w => w.replace(/(특별자치시|특별시|광역시)$/, '시');
  const city = short(words.find(w => /^[가-힣]+(시|군)$/.test(w)) || a.locality || a.admin || '');
  return { dong, city };
};
// named places worth remembering, best kind first
const KINDS = [['tourism', /^(zoo|theme_park|aquarium)$/], ['leisure', /^water_park$/], ['natural', /^beach$/], ['tourism', /^(museum|gallery)$/],
  ['historic', /^(palace|castle|fort|archaeological_site|city_gate|village)$/], ['leisure', /^(park|garden|stadium|nature_reserve)$/], ['tourism', /^(attraction|viewpoint|camp_site)$/],
  ['natural', /^(peak|water)$/], ['shop', /^(mall|department_store)$/], ['amenity', /^(arts_centre|marketplace|theatre|cinema|university)$/]];
// things that stand inside a place are not where the day was spent
window.bestPlace = function (elements) {
  let best = '', rank = KINDS.length;
  for (const e of elements || []) {
    const t = e.tags || {}, name = t['name:ko'] || t.name;
    if (!name || !/[가-힣]/.test(name) || name.length > 20) continue;
    if (t.memorial || t.artwork_type || t.attraction || t.tourism == 'artwork' || /(동상|흉상|석상|기념비|추모비|비석|표지석|조형물|선생상|장군상|[비탑])$/.test(name)) continue;
    const i = KINDS.findIndex(([k, re]) => t[k] && re.test(t[k]));
    if (i >= 0 && i < rank) { rank = i; best = name; }
  }
  return best;
};
async function spotName([lat, lng]) {
  const at = lat.toFixed(5) + ',' + lng.toFixed(5), near = '(around:200,' + at + ')';
  const q = '[out:json][timeout:12];is_in(' + at + ')->.a;(area.a["name"]["tourism"];area.a["name"]["leisure"];area.a["name"]["natural"];area.a["name"]["historic"];area.a["name"]["shop"];area.a["name"]["amenity"];' +
    ['tourism', 'leisure', 'natural', 'historic', 'shop'].map(k => 'nwr' + near + '["name"]["' + k + '"];').join('') + ');out tags 60;';
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000);
  try {
    const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: new URLSearchParams({ data: q }), signal: stop.signal });
    if (!r.ok) throw new Error(r.status);
    return bestPlace((await r.json()).elements);
  } finally { clearTimeout(t); }
}

/* ---------- 하루의 제목 ---------- */
const points = {}, busy = {};
window.gotPoints = function (k, list) { points[k] = list || []; make(k); };
async function make(k) {
  const spot = homeAt(), list = points[k];
  if (!spot || !list) { busy[k] = 0; return; }
  const skip = home.spots.filter(s => !home.not.some(n => km(n, s.at) < 1) && (!home.manual || km(s.at, spot.at) > 1)).concat(spot).map(s => s.at);
  const groups = [];
  for (const p of list) {
    if (skip.some(at => km(at, p) < 1.2)) continue;
    const g = groups.find(g => km(g.at, p) < .5);
    g ? g.n++ : groups.push({ at: p, n: 1 });
  }
  groups.sort((a, b) => b.n - a.n);
  let text = '', sure = true;
  if (groups.length) {
    let name = '';
    for (const g of groups.slice(0, 2)) {
      try { name = await spotName(g.at); } catch (e) { sure = false; }
      if (name) break;
    }
    if (!name) {
      const a = areaName(await address(groups[0].at));
      name = [a.city, a.dong].filter(Boolean).join(' ');
    }
    if (name) text = name;
  }
  put('place4:' + k, { t: text, n: list.length, sure });
  busy[k] = 2;
  if (sel == k) redraw();
}
function placeOf(k) {
  const own = days[k]?.place;
  if (own !== undefined) return own;
  const c = get('place4:' + k), say = () => c && c.t ? c.t + (view == 'cal' ? ' 다녀온 날' : ' 방문') : '';
  if (!can()) return say();
  if (!homeAt() || (!shots && !home.spots.length)) { scan(); if (!homeAt()) return say(); }
  const j = PH(k), count = j == 'null' ? 0 : JSON.parse(j).length;
  if (count && !busy[k] && (!c || !c.sure || (!c.t && c.n < count))) { busy[k] = 1; Android.dayPoints(k); }
  return say();
}
// editing lives in the ⋯ menu
function editPlace(k, anchor) {
  if ($('.pledit')) $('.pledit').remove();
  const text = placeOf(k), box = document.createElement('div');
  box.className = 'pledit';
  box.innerHTML = '<input aria-label="다녀온 곳" placeholder="예: 전주동물원 다녀온 날"><button class="p">저장</button><button>자동으로</button><button>취소</button>';
  const [input, ok, auto, no] = box.children;
  input.value = text;
  const set = v => {
    const d = days[k] || { ph: [] };
    if (v === undefined) delete d.place; else d.place = v;
    if (days[k] || v !== undefined) { days[k] = d; save(k); }
    if (v === undefined) { put('place4:' + k, null); busy[k] = 0; }
    box.remove(); redraw();
  };
  ok.onclick = () => input.value.trim() == text ? box.remove() : set(input.value.trim());
  auto.onclick = () => set(undefined);
  no.onclick = () => box.remove();
  anchor.after(box);
  input.focus();
}
// ⋯ : 일기 삭제, 다녀온 곳 수정
function menu(head, k, m) {
  m.setAttribute('aria-label', '메뉴');
  const hasDiary = m.dataset.own != '1';
  m.onclick = () => {
    const open = head.nextElementSibling;
    if ($('.pledit')) $('.pledit').remove();
    if (open && open.classList.contains('delrow')) { open.remove(); return; }
    let row;
    if (hasDiary) {
      delRow(head, k, false);
      row = head.nextElementSibling;
      if (view == 'full') row.querySelector('button').onclick = () => removeFull(k);
    } else {
      row = document.createElement('div'); row.className = 'delrow'; head.after(row);
    }
    const b = document.createElement('button');
    b.className = 'plfix'; b.textContent = '다녀온 곳 수정';
    b.onclick = () => { row.remove(); editPlace(k, head); };
    row.appendChild(b);
  };
}
function dots(id) {
  const m = document.createElement('button');
  m.id = id; m.className = 'fdots'; m.textContent = '⋯'; m.dataset.own = '1';
  return m;
}
// the title, with where the day was spent at its right
function line(title, text) {
  const row = document.createElement('div');
  row.className = 'ttl';
  if (title) row.appendChild(title);
  if (text) { const s = document.createElement('span'); s.className = 'plc'; s.textContent = text; row.appendChild(s); }
  return row;
}

function show() {
  const a = $('#app');
  // the route feature is gone
  a.querySelectorAll('button[onclick="go(\'map\')"]').forEach(e => e.remove());
  if (!['cal', 'full', 'edit'].includes(view) || a.querySelector('.ttl')) return;
  const k = sel, d = days[k], text = placeOf(k);
  const taken = !!(window.Android && Android.photos && !['null', '[]'].includes(PH(k)));
  const worth = !!(text || taken || (d && (d.place !== undefined || d.text || d.title || (d.ph && d.ph.length))));
  if (view == 'cal') {
    const h = a.querySelector('#half h2');
    if (!h || !worth) return;
    if (h.firstChild && h.firstChild.nodeType == 3) h.firstChild.textContent = k;
    h.classList.add('dayhd');
    let m = h.querySelector('#dots');
    if (!m) h.appendChild(m = dots('dots'));
    menu(h, k, m);
    let title = null;
    if (d?.title) { title = document.createElement('b'); title.textContent = d.title; }
    if (!title && !text) return;
    const bars = a.querySelectorAll('#half .mbar'), after = bars[bars.length - 1] || h;
    after.after(line(title, text));
  } else if (view == 'full') {
    const top = a.querySelector('.tophd');
    if (!top || !worth) return;
    let m = a.querySelector('.fdots');
    if (!m) m = dots('dots');
    top.querySelector('b').after(m);
    menu(top, k, m);
    const h1 = a.querySelector(':scope>h1');
    if (!h1 && !text) return;
    const row = line(null, text);
    if (h1) { h1.before(row); h1.classList.remove('fdh'); row.prepend(h1); } else top.after(row);
  } else {
    const h = a.querySelector('.hd h2');
    if (h && text) h.after(line(null, text));
  }
}

function settings() {
  if ($('#hmbox') || !can()) return;
  const spot = homeAt(), on = !!get('nightOn');
  $('#app').insertAdjacentHTML('beforeend', '<div id="hmbox" style="margin-top:14px"><h2>우리 집</h2><p class="m">집을 벗어난 날에는 ‘○○ 방문’을 적어요. 집은 사진(특히 밤·이른 아침)과, 켜 두면 밤에 앱을 열 때의 위치로 추정해요. 직접 정하면 가장 정확해요.</p><p class="m" id="hmname">' +
    (spot ? '집 위치를 확인하는 중…' : scanning ? '사진에서 집을 찾는 중…' : '아직 집을 찾지 못했어요.') + '</p>' +
    '<p><button id="hmhere">지금 여기가 집이에요</button></p><div style="display:flex;gap:6px"><input id="hmaddr" placeholder="집 동네나 주소 (예: 전주시 덕진동)"><button id="hmfind" style="flex:none;margin-bottom:8px">설정</button></div>' +
    '<label style="display:block;margin:4px 0"><input type="checkbox" id="hmnight" style="width:auto" ' + (on ? 'checked' : '') + '> 밤에 앱을 열면 위치를 기억해 집 추정에 쓰기</label>' +
    '<p><button id="hmscan">사진으로 다시 추정</button> ' + (spot && !spot.manual ? '<button id="hmnot">여긴 집이 아니에요</button>' : '') + '</p><p class="m">위치 기록은 이 휴대폰에만 저장해요. 장소 이름을 찾을 때는 사진 위치 좌표만 지도 서비스(OpenStreetMap, 주소는 Google)로 보내요.</p></div>');
  $('#hmhere').onclick = () => { asked = 'set'; Android.here('set'); };
  $('#hmfind').onclick = () => {
    const q = $('#hmaddr').value.trim();
    if (!q) return;
    const id = String(++waitNo);
    waits[id] = o => { if (o && o.lat) setHome([o.lat, o.lng]); else alert('그 주소를 찾지 못했어요. 시와 동을 함께 적어보세요.'); };
    Android.findAddress(id, q);
  };
  $('#hmnight').onchange = e => { put('nightOn', e.target.checked ? 1 : null); if (e.target.checked) Android.here('sample'); else put('nightSpots', null); };
  $('#hmscan').onclick = () => { home.manual = null; home.not = []; home.spots = []; put('homeData', home); shots = null; scanFailed = false; forgetTitles(); if (Android.route(TODAY) == 'null') Android.askPhotos(); scan(); redraw(); };
  const not = $('#hmnot');
  if (not) not.onclick = () => { home.not.push(spot.at); put('homeData', home); forgetTitles(); redraw(); };
  if (spot) address(spot.at).then(o => { const e = $('#hmname'), n = areaName(o); if (e) e.textContent = (spot.manual ? '직접 정한 집: ' : '집으로 파악한 곳: ') + ([n.city, n.dong].filter(Boolean).join(' ') || '주소를 알 수 없음') + ' 근처' + (spot.manual ? '' : ' (' + spot.days + '일)'); });
  else scan();
}

const prev = render;
render = function () {
  prev();
  show();
  if (view == 'set') settings();
};
try { indexedDB.deleteDatabase('mydaystl'); } catch (e) {}
window.booting||render();
})();
