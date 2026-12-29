// 글씨체, 달력 칸, 오늘 버튼
(() => {
const style = document.createElement('style');
style.textContent = `@font-face{font-family:MDBatang;src:url(fonts/GowunBatang-Regular.ttf);font-weight:400;font-display:swap}
@font-face{font-family:MDBatang;src:url(fonts/GowunBatang-Bold.ttf);font-weight:700;font-display:swap}
@font-face{font-family:MDGaegu;src:url(fonts/Gaegu-Regular.ttf);font-weight:400;font-display:swap}
@font-face{font-family:MDGaegu;src:url(fonts/Gaegu-Bold.ttf);font-weight:700;font-display:swap}
html[data-font=batang] body,html[data-font=batang] .plc{font-family:MDBatang,serif}
html[data-font=batang] h1,html[data-font=batang] h2,html[data-font=batang] .q{font-family:MDBatang,serif}
html[data-font=gaegu] body{font-family:MDGaegu,sans-serif;font-size:19px;line-height:1.55}
html[data-font=gaegu] h1,html[data-font=gaegu] h2,html[data-font=gaegu] .q,html[data-font=gaegu] .plc{font-family:MDGaegu,sans-serif}
html[data-font=gaegu] h1{font-size:28px}html[data-font=gaegu] h2{font-size:22px}
html[data-font=gaegu] .m,html[data-font=gaegu] .mbar button,html[data-font=gaegu] #half button.sm{font-size:16px}
html[data-font=gaegu] .plc{font-size:15px}html[data-font=gaegu] .d{font-size:16px}
.d:has(.ph) .ph{bottom:18px}
.d:has(.ph) b{position:absolute;left:0;right:0;bottom:0;background:none;line-height:18px;padding:0}
.d.w:has(.ph):after{display:none}
.title-today{display:flex;align-items:center;gap:6px;min-width:0}.title-today h1{margin:0}
.title-today button{font-size:11px;padding:2px 8px;border-radius:12px;min-height:0;line-height:1.5}
.fonts{display:flex;gap:6px;flex-wrap:wrap}.fonts button{flex:1 1 30%;font-size:16px}.fonts button.on{border-color:var(--acc);outline:2px solid var(--acc)}`;
document.head.appendChild(style);

const FONTS = [['batang', '고운 바탕', 'MDBatang,serif'], ['gaegu', '손글씨', 'MDGaegu,sans-serif'], ['dodum', '깔끔한 돋움', '"Gowun Dodum",sans-serif']];
let font = 'batang';
try { font = localStorage.font || font; } catch (e) {}
document.documentElement.dataset.font = font;

const prev = render;
render = function () {
  prev();
  const a = $('#app');
  if (view == 'cal') {
    const h = a.querySelector('.row h1'), today = [...a.querySelectorAll('.row button')].find(b => b.textContent == '오늘');
    if (h && today && !today.closest('.title-today')) {
      const box = document.createElement('div');
      box.className = 'title-today';
      h.replaceWith(box);
      box.append(h, today);
    }
  }
  if (view == 'set' && !$('#fontbox')) {
    a.insertAdjacentHTML('beforeend', '<div id="fontbox" style="margin-top:14px"><h2>글씨체</h2><div class="fonts">' +
      FONTS.map(([id, name, f]) => '<button data-f="' + id + '" class="' + (id == font ? 'on' : '') + '" style=\'font-family:' + f + '\'>' + name + '</button>').join('') + '</div></div>');
    $('#fontbox').onclick = e => {
      const id = e.target.dataset.f;
      if (!id) return;
      font = id; document.documentElement.dataset.font = id;
      try { localStorage.font = id; } catch (x) {}
      $('#fontbox').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f == id));
    };
  }
};
window.booting||render();
})();
