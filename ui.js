// 하단 탭, 설정 버튼, 화면별 다듬기
(() => {
const style = document.createElement('style');
style.textContent = `button{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
nav{align-items:stretch;gap:2px;padding-left:6px;padding-right:6px}
nav button{flex:1 1 auto;border:0;background:none;border-radius:0;padding:8px 2px 6px;font-size:13px;color:var(--mute);border-bottom:3px solid transparent;white-space:nowrap}
nav button.now{color:var(--ink);font-weight:700;border-bottom-color:var(--acc)}
nav button.p{flex:0 0 auto;margin-left:8px;padding:8px 14px;background:var(--acc);color:var(--on);border-radius:22px;border-bottom:0;font-weight:700}
#gear{display:none}
.topgear{flex:none;border:0;background:none;padding:4px 2px 4px 6px;font-size:22px;line-height:1;color:var(--mute)}
#mor{margin-left:auto}.gearline{display:flex;align-items:center;justify-content:space-between;gap:8px}.gearline h1{margin:0}
.row>button[aria-label^="이전"],.row button[aria-label^="다음"]{border:0;background:none;font-size:24px;line-height:1;padding:6px 14px;color:var(--mute)}
.title-today button{border-color:var(--acc);color:var(--acc);font-weight:700;font-size:12px}
#half .mbar button.p{background:none;color:var(--acc)}
#half .ttl b,#half>p:not(.m),#half .mbar+p{cursor:pointer}#half .ttl b:after{content:" ›";color:var(--mute);font-weight:400}
.legend{display:flex;gap:14px;align-items:center}.legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px}
#sml>div{margin-bottom:2px!important}
.mog button{position:relative}.mog em{position:absolute;left:5px;top:5px;background:#0008;color:#fff;border-radius:6px;font-size:10px;font-style:normal;padding:0 5px;line-height:1.6}
@keyframes turn{to{transform:rotate(360deg)}}#mor.spin svg{animation:turn .6s linear}
.past.none{display:none}
#sai{padding:8px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}.chips button{font-size:12px;padding:5px 11px;border-radius:16px}
#mem{width:100%;display:flex;justify-content:space-between;align-items:center}#mem:after{content:"›";font-size:20px;color:var(--mute)}
#viewer .bar{transition:opacity .2s}#viewer.clean .bar{opacity:0;visibility:hidden}
#viewer #vg,#viewer #vq,#viewer #vc{background:#0007;border-color:transparent}
#vd{margin-left:8px;font-size:13px;opacity:.85}`;
// the bottom bar floats like a small island
style.textContent += `
main{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}
nav{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:456px;margin:0 auto;padding:6px 8px;border-radius:32px;border:1px solid var(--line);
background:var(--card);background:color-mix(in srgb,var(--card) 70%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);box-shadow:0 6px 22px #0004;z-index:8}
nav button,nav button.p{font-family:MDGaegu,"Gowun Dodum",sans-serif;font-size:14px;font-weight:700;line-height:1.3;min-width:0}
nav button{flex:1 1 auto;border-bottom:0;border-radius:22px;padding:7px 1px;letter-spacing:-.3px}
nav button.now{background:color-mix(in srgb,var(--acc) 18%,transparent)}
nav{overflow:hidden}
nav button.p{flex:0 0 auto;margin-left:4px;padding:7px 10px}
#fg{display:block;width:auto!important;margin:2px 0 8px auto!important;font-size:12px;padding:4px 11px;border-radius:14px;min-height:0}
.tophd .two .box{height:26px!important;padding:0 6px!important;font-size:11px}
.tophd .two div.box{font-size:12px}.tophd .two div.box span{font-size:7px!important}`;
document.head.appendChild(style);

const TAB = { cal: 0, full: 0, edit: 0, gal: 0, dayadd: 0, day: 0, all: 0, map: 0, year: 1, mo: 2, play: 2, srch: 3, find: 3, hits: 3, ask: 3, pics: 3, list: 3 };
const tabs = [...document.querySelectorAll('nav button')];
tabs[1].textContent = '연간 요약';
const GOOD = ['올해 즐거웠던 날', '바다에 갔던 날', '작년 크리스마스', '가족 생일'];
const nice = k => k.slice(2).replace(/-/g, '.');

function gear() {
  const b = document.createElement('button');
  b.className = 'topgear'; b.textContent = '\u2699\uFE0E'; b.setAttribute('aria-label', '설정');
  b.onclick = () => go('set');
  return b;
}
// large system fonts: shrink the labels until they all sit inside the bar
function fit() {
  const bar = document.querySelector('nav'), all = [...bar.querySelectorAll('button')];
  all.forEach(b => b.style.fontSize = '');
  const over = () => bar.scrollWidth > bar.clientWidth + 1 || all.some(b => b.scrollWidth > b.clientWidth + 1);
  for (let size = 13.5; size >= 8 && over(); size -= .5) all.forEach(b => b.style.fontSize = size + 'px');
}
addEventListener('resize', fit);
if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
function polish() {
  const a = $('#app');
  tabs.forEach((b, i) => { if (i < 4) b.classList.toggle('now', TAB[view] === i); });
  if (['cal', 'year', 'mo', 'srch'].includes(view) && !a.querySelector('.topgear')) {
    const row = a.querySelector(view == 'mo' ? '.mohd' : '.row'), h = a.querySelector(':scope>h1');
    if (view == 'srch' && h) { const line = document.createElement('div'); line.className = 'gearline'; h.replaceWith(line); line.append(h, gear()); }
    else if (row) row.appendChild(gear());
  }
  fit();
  if (view == 'full') {
    const day = $('#fg'), thumbs = a.querySelector('.g.th');
    if (day) { day.textContent = '그날의 사진'; if (thumbs && thumbs.nextElementSibling !== day) thumbs.after(day); }
  }
  if (view == 'cal') {
    a.querySelectorAll('#half .ttl b, #half p:not(.m)').forEach(e => { if (days[sel]?.text || days[sel]?.title) e.onclick = () => go('full'); });
  }
  if (view == 'year') {
    const m = [...a.querySelectorAll('.m')].find(e => e.textContent.startsWith('초록은'));
    if (m && !m.classList.contains('legend')) {
      m.classList.add('legend');
      m.innerHTML = '<span><i style="background:#2e9e5b"></i>일기 쓴 날</span><span><i style="background:#f49a94"></i>안 쓴 날</span>';
    }
  }
  if (view == 'mo') {
    a.querySelectorAll('.mog button[data-k]').forEach(b => {
      if (b.querySelector('em')) return;
      const e = document.createElement('em'); e.textContent = nice(b.dataset.k); b.appendChild(e);
    });
    const past = a.querySelector('.past');
    if (past) past.classList.toggle('none', !past.querySelector('.card'));
    const again = $('#mor'), f = again && again.onclick;
    if (f && !again.dataset.spin) {
      again.dataset.spin = 1;
      again.onclick = e => { f.call(again, e); const n = $('#mor'); if (n) { n.classList.remove('spin'); void n.offsetWidth; n.classList.add('spin'); n.dataset.spin = n.dataset.spin || ''; } };
    }
  }
  if (view == 'srch' && !$('#chips')) {
    const go_ = $('#sai'), input = $('#s');
    const help = go_ && go_.parentElement.nextElementSibling;
    if (help && help.classList.contains('m')) help.textContent = '장소는 사진 위치로 무료로 찾아요. AI가 답할 때는 질문과 관련 일기 내용이 OpenAI로 전송돼요.';
    if (help && input) {
      const chips = document.createElement('div');
      chips.id = 'chips'; chips.className = 'chips';
      GOOD.forEach(q => {
        const c = document.createElement('button');
        c.textContent = q;
        c.onclick = () => { input.value = q; input.dispatchEvent(new Event('input')); };   // fills only: asking costs money
        chips.appendChild(c);
      });
      help.after(chips);
    }
  }
}
const prev = render;
render = function () { prev(); polish(); };

// full screen photo: date, tap to hide the buttons, pull down to close
const open = viewer;
viewer = function (list, start, day) {
  open(list, start, day);
  const v = $('#viewer');
  if (!v) return;
  if (day && /^\d{4}-/.test(day)) $('#vn').insertAdjacentHTML('afterend', '<span id="vd" style="margin-right:auto">' + nice(day) + '</span>');
  const s = v.querySelector('.strip');
  let x = 0, y = 0, many = false;
  s.addEventListener('click', () => v.classList.toggle('clean'));
  s.addEventListener('touchstart', e => { many = e.touches.length > 1; x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  s.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (!many && dy > 110 && dy > Math.abs(dx) * 1.7) { closeViewer(); render(); }
  }, { passive: true });
};
window.booting||render();
})();
