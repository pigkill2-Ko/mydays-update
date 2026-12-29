// 일기 화면 = 감상 화면: 큰 사진, 종이 같은 본문, 다른 날의 기억, 카드 보내기
(() => {
const style = document.createElement('style');
style.textContent = `.reel{position:relative;margin:0 -14px 14px;background:#000}
.reel .strip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.reel .strip::-webkit-scrollbar{display:none}
.reel img{flex:0 0 100%;width:100%;height:min(50vh,96vw);object-fit:cover;scroll-snap-align:center;scroll-snap-stop:always}
.reel em{position:absolute;right:12px;bottom:10px;font-style:normal;font-size:12px;color:#fff;background:#0008;border-radius:10px;padding:0 8px;pointer-events:none}
.reel em:empty{display:none}
.thumbs{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:-8px 0 10px}
.thumbs button{aspect-ratio:1;min-width:0;padding:0;border:0;border-radius:8px;background:var(--c,var(--card)) center/cover;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.thumbs button.on{outline:2px solid var(--acc);outline-offset:-2px}
.when{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 2px 10px}
.when div{min-width:0}.when b{display:block;font-size:15px}.when .wx{font-style:normal;font-weight:400;font-size:13px;margin-left:8px;white-space:nowrap;display:inline-block}.when span:empty{display:none}.when span{display:block;font-size:12px;color:var(--mute)}
.when #fg{flex:none;margin:0 0 0 auto!important}
#half h2.dayhd{display:flex;align-items:center;gap:8px;margin:12px 0 6px;font-size:18px;font-weight:700}
#half h2.dayhd .wx{margin-left:auto;font-size:15px;white-space:nowrap}
#half h2.dayhd .fdots{margin:0 0 0 auto}#half h2.dayhd .wx+.fdots{margin-left:0}
#half #dp .mg{grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}
#half #dp .mbar button{padding:3px 11px;min-height:0;height:28px;font-size:12px;line-height:1.2;border-radius:9px}
#half #dp .ptile b{width:17px;height:17px;line-height:17px;font-size:10px;top:3px;right:3px}
.reel img{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.thumbs button.cut{outline:2px solid #c0392b;outline-offset:-2px;color:#fff;font-size:18px;text-shadow:0 1px 3px #000;box-shadow:inset 0 0 0 40px #c0392b66}
.acts.cut{margin:-4px 0 10px}.acts.cut[hidden]{display:none}
.paper div{white-space:pre-wrap}.paper .gap{height:1em}
#bin button{font-size:13px}#bin .one{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)}
#bin .one div{min-width:0}#bin .one span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;color:var(--mute)}
.week{display:flex;align-items:stretch;gap:5px;padding:5px 0}
.wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;flex:1;min-width:0}
.wk button{position:relative;height:34px;min-width:0;padding:0;border:0;border-radius:8px;background:var(--card);color:var(--ink);font-size:12px;line-height:1.15;overflow:hidden;-webkit-user-select:none;user-select:none}
.wk button small{display:block;font-size:8px;color:var(--mute)}
.wk button.has:after{content:"";position:absolute;left:50%;bottom:2px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--acc)}
.wk button.pic{background:var(--c) center/cover;color:#fff;text-shadow:0 1px 3px #000,0 0 3px #000}.wk button.pic small{color:#fff}.wk button.pic:after{display:none}
.wk button.sel{outline:2px solid var(--acc);outline-offset:-2px;font-weight:700}.wk button:disabled{opacity:.35}
.week>.open{flex:none;width:34px;padding:0;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--acc);display:flex;align-items:center;justify-content:center}
#weeks{position:fixed;inset:0;z-index:22;background:#0006;padding:8px 10px}
#weeks .wpop{max-width:456px;margin:0 auto;background:var(--bg);border:1px solid var(--line);border-radius:22px;padding:10px 8px;box-shadow:0 10px 30px #0007}
#weeks .head{display:flex;align-items:center;justify-content:space-between;padding:0 6px 8px}#weeks .head button{font-size:12px;padding:4px 12px;border-radius:14px}
#weeks .wlist{position:relative;height:186px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none}#weeks .wlist::-webkit-scrollbar{display:none}
#weeks .wk{height:44px;margin-bottom:3px;scroll-snap-align:start}#weeks .wk button{height:44px;font-size:14px}#weeks .wk i{display:block}
#weeks .mon{margin:6px 0 4px;padding:6px 4px 0;border-top:2px solid var(--line);font-size:13px;font-weight:700;color:var(--acc);scroll-snap-align:start}#weeks .mon:first-child{margin-top:0;border-top:0}
#weeks .names{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center;font-size:11px;color:var(--mute);margin-bottom:4px}
#cl{min-height:60vh}#cl .dlhd .nav{display:flex;align-items:center;gap:2px}#cl .dlhd .nav h2{margin:0;min-width:7.5em;text-align:center}
#cl .dlhd .nav button{border:0;background:none;font-size:19px;line-height:1;padding:4px 6px;min-width:0;min-height:0;color:var(--mute)}
#cl .dli.pick{outline:2px solid #c0392b;outline-offset:-2px}#cl .dli.pick .side:after{content:"✓";position:absolute;right:-4px;top:-4px;width:20px;height:20px;line-height:20px;border-radius:50%;background:#c0392b;color:#fff;font-size:12px;text-align:center}
#cl .dli{display:flex;align-items:center;gap:10px;padding:6px 8px;margin-bottom:6px}
#cl .side{position:relative;flex:none;width:48px;text-align:center}
#cl .side i{display:block;width:38px;height:38px;margin:0 auto;border-radius:8px;background:var(--c,var(--bg)) center/cover;font-style:normal;font-size:20px;line-height:38px}
#cl .side small{display:block;font-size:10px;line-height:1.4;color:var(--mute);white-space:nowrap}
#cl .side.none{height:52px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:var(--bg);font-size:10px;font-weight:700;white-space:nowrap}
#cl .txt{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.55;text-align:left;word-break:break-all}
#cldel{position:sticky;bottom:calc(74px + env(safe-area-inset-bottom,0px));background:var(--bg);padding:8px 0;margin:0}
#cl .dlhd{display:flex;align-items:center}#cl .dlhd h2 .m{display:none}#cl .dlhd .nav{gap:0}#cl .dlhd .nav h2{min-width:0;font-size:16px}
#cl .dlhd #clo{margin-left:auto;font-size:11px;padding:2px 8px;min-height:0;border-radius:8px}
.row>.title-today{flex:1;justify-content:center;gap:12px}
.row button[aria-label="이전 달"],.row button[aria-label="다음 달"]{position:relative;top:-3px}
.sit,.sall span{background:color-mix(in srgb,var(--acc) 17%,transparent)!important;background-image:none!important;border:0!important;text-decoration:none!important;color:var(--ink);border-radius:14px;padding:3px 10px!important;line-height:2.1;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.sit{margin:0 5px 0 0}.sall>div{padding:2px 0!important;align-items:baseline}.sall span{line-height:1.9}
#bars{margin:22px 0 8px;background:var(--card);border-radius:18px;padding:12px 8px 8px}#bars h2{margin:0 4px 6px;font-size:16px}
#bars .row12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px}
#bars button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;min-width:0;min-height:0;padding:0;border:0;background:none;color:var(--ink)}
#bars .bar{height:130px;width:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}
#bars .bar b{font-size:11px;line-height:1.2}#bars .bar i{display:block;width:70%;max-width:20px;border-radius:5px 5px 0 0;background:var(--acc)}
#bars button span{font-size:10px;color:var(--mute);border-top:1px solid var(--line);width:100%;padding-top:3px}
#cl .earlier{margin:16px 2px 8px;font-size:14px;color:var(--mute)}#older{display:block;width:100%;font-size:20px;letter-spacing:3px}
.mog .age{margin-top:4px;font-size:11px;font-weight:700;line-height:1.35;color:var(--acc)}
.mog .cap{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:3px;font-size:11px;line-height:1.4;word-break:keep-all;overflow-wrap:anywhere}
#capask{margin:8px 0;padding:10px 12px;background:var(--card);border-radius:14px;font-size:13px}#capask p{margin:0 0 8px}
#momset .one{display:flex;justify-content:space-between;align-items:center;padding:4px 0}#momset .one button{font-size:12px;padding:4px 10px}
#momset .add{display:flex;gap:6px;margin:8px 0}#momset .add input{flex:1;min-width:0}#momset label{display:block;font-size:13px}#momset label input{width:auto;margin:0 6px 0 0}
/* full screen photo */
#viewer #vg,#viewer #vq{display:none!important}
#viewer .strip{touch-action:pan-x pan-y}#viewer img{transform-origin:center}
#viewer .foot{justify-content:flex-end!important;gap:8px!important}
#viewer .foot button{border:1px solid #fff6!important;font-size:11px;padding:4px 12px;min-height:0;line-height:1.6;border-radius:20px}
/* calendar: one large cover picture, the rest around it; smaller marks */
#half #dp .mg .main{order:-1;grid-column:span 2;grid-row:span 2}
#half #dp .ptile .ck{width:15px;height:15px;top:3px;right:3px;border-width:1.5px;font-size:9px;line-height:12px}
#half #dp .ptile b{width:14px;height:14px;line-height:14px;font-size:9px;top:2px;right:2px}
#half #dp .ptile.on{outline-width:2px;outline-offset:-2px}
/* writing screen: good photos of the day, two rows */
#good{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:8px 0}
#good .ptile{cursor:pointer}#good .ptile.on{outline-width:2px;outline-offset:-2px}
#good .ck{pointer-events:none;top:2px;right:2px;width:20px;height:20px;line-height:17px;font-size:11px;border-width:1.5px}#good .ck:after{inset:-4px}
#good .add{aspect-ratio:1;min-width:0;min-height:0;padding:0;font-size:10px;line-height:1.2;white-space:nowrap;border-radius:8px}
#goodbar{margin:0 0 8px}#goodbar[hidden],#goodbar button[hidden]{display:none}
#goodbar .bk{margin-right:auto}
#good .acts{grid-column:4/-1;justify-self:end;align-self:end;display:flex;gap:6px}#good .acts button{min-height:30px;margin:0;padding:0 11px;font-size:12px;white-space:nowrap}#good .acts button[hidden]{display:none}
#good .ptile em{position:absolute;left:4px;top:4px;background:var(--acc);color:var(--on);border-radius:6px;font-size:11px;font-style:normal;padding:0 6px}
#goodbar .ask_{flex:1;min-width:0;text-align:right;font-size:13px;line-height:1.35;color:var(--mute);word-break:keep-all;align-self:center}
#goodbar .wr_{flex:none}
#good.all{grid-template-columns:repeat(4,minmax(0,1fr));padding-bottom:130px}
#good.all .ck{top:4px;right:4px;width:19px;height:19px;line-height:16px;font-size:11px}#good.all .ck:after{inset:-9px}
#good.all h3{grid-column:1/-1;margin:14px 2px 4px;font-size:14px;font-weight:700}
#good.all .more_{grid-column:1/-1;min-height:34px;margin:2px 0;padding:0;font-size:14px;line-height:1;color:var(--mute)}
#pagepicks{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:5;display:flex;align-items:center;gap:6px;padding:7px;width:max-content;max-width:calc(100% - 20px);background:var(--bg);border:1px solid color-mix(in srgb,var(--acc) 45%,var(--bg));border-radius:18px;box-shadow:0 4px 16px #0006}
#pagepicks[hidden]{display:none}
#pagepicks .got{--s:40px;display:grid;grid-template-columns:repeat(var(--cols,1),var(--s));gap:4px;max-height:calc(var(--s) * 2 + 4px);overflow-y:auto;scrollbar-width:none}#pagepicks .got::-webkit-scrollbar{display:none}
#pagepicks .got button{width:var(--s);height:var(--s);min-width:0;min-height:0;margin:0;padding:0;border:0;border-radius:8px;overflow:hidden;background:#8883}#pagepicks .got img{display:block;width:100%;height:100%;object-fit:cover}
#pagepicks .go{flex:none;width:40px;height:40px;min-width:0;min-height:0;margin:0;padding:0;font-size:12px;font-weight:700;border:0;border-radius:10px;background:var(--acc);color:var(--on)}
/* year: all twelve months at a glance */
#sum{margin:2px 0 8px!important}#sum h2{font-size:14px;margin:0 0 6px;color:var(--mute)}
#sml{font-size:13px}
#sml>div{margin-bottom:.3em!important}#sml>div>span:first-child{width:2.8em!important;line-height:1.7}
#sml .sit,#sml .sall span{padding:1px .55em!important;line-height:1.7;border-radius:1em}
#sml .sit{margin:0 .25em 0 0}#sml .sall>div{padding:1px 0!important}#sml .sall b{font-size:1em}
#sml .splus span{font-size:1.1em;top:-.55em}
/* calendar: the start of the diary and the AI line, each in a rounded box */
#half .dbox{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin:8px 0}
#half .dbox p{margin:0!important}
#half .dbox .txt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden;white-space:pre-wrap;line-height:1.7;cursor:pointer}
#half .dbox .more{display:block;width:100%;min-height:0;margin:4px 0 -6px;padding:2px 0;border:0;background:none;color:var(--mute);font-size:20px;line-height:1;letter-spacing:2px}
#half .dbox small{display:block;margin-bottom:3px;font-size:11px;color:var(--mute)}
#half .dbox.ai p{line-height:1.6;color:var(--ink)}
/* motion between the calendar and the diary */
#app.read #cl{margin:0 -8px;padding:6px 10px;border-top:0;background:var(--card);border-radius:22px;box-shadow:0 2px 10px #0002}
nav{view-transition-name:vt-nav}
::view-transition-group(*){animation-duration:var(--move,.36s);animation-timing-function:cubic-bezier(.22,1,.36,1)}
::view-transition-old(*),::view-transition-new(*){animation-duration:var(--move,.36s);animation-timing-function:cubic-bezier(.22,1,.36,1)}
::view-transition-old(vt-hero),::view-transition-new(vt-hero){width:100%;height:100%;object-fit:cover}
::view-transition-image-pair(vt-hero){border-radius:12px;overflow:hidden}
::view-transition-old(vt-text),::view-transition-new(vt-text),::view-transition-old(vt-title),::view-transition-new(vt-title),::view-transition-old(vt-date),::view-transition-new(vt-date),::view-transition-old(vt-list),::view-transition-new(vt-list){width:100%;height:100%;object-fit:none;object-position:left top;overflow:hidden}
::view-transition-image-pair(vt-text){border-radius:16px;overflow:hidden}
::view-transition-old(vt-grid):only-child{animation-name:vt-fold;transform-origin:50% 0}
::view-transition-new(vt-grid):only-child{animation-name:vt-unfold;transform-origin:50% 0}
::view-transition-new(vt-sheet):only-child{animation-name:vt-rise}
::view-transition-old(vt-sheet):only-child{animation-name:vt-sink}
@keyframes vt-fold{to{opacity:0;transform:translateY(-12px) scaleY(.25)}}
@keyframes vt-unfold{from{opacity:0;transform:translateY(-12px) scaleY(.25)}}
@keyframes vt-rise{from{opacity:0;transform:translateY(70px)}}
@keyframes vt-sink{to{opacity:0;transform:translateY(70px)}}
html[data-move=swap]{--move:.22s}
::view-transition{pointer-events:none}
/* out of the bottom bar: the new screen opens from the button while the old one steps back */
html[data-move=pop]{--move:.34s}
html[data-move=pop]::view-transition-old(root){animation:vt-away var(--move) cubic-bezier(.22,1,.36,1) both;mix-blend-mode:normal}
html[data-move=pop]::view-transition-new(root){animation:vt-pop var(--move) cubic-bezier(.22,1,.36,1) both;mix-blend-mode:normal;transform-origin:var(--px) var(--py);background:var(--bg);border-radius:24px}
@keyframes vt-away{to{transform:scale(.96);opacity:.5}}
@keyframes vt-pop{from{transform:scale(.3);opacity:0}35%{opacity:1}to{transform:scale(1);opacity:1}}
/* who passes over whom: the paper lies under the photos, the bar stays on top */
::view-transition-group(*){z-index:3}::view-transition-group(root){z-index:0}
::view-transition-group(vt-grid){z-index:1}::view-transition-group(vt-list){z-index:1}::view-transition-group(vt-sheet){z-index:2}::view-transition-group(vt-hero){z-index:4}
::view-transition-group(vt-nav){z-index:9}::view-transition-old(vt-nav){display:none}::view-transition-new(vt-nav){animation:none}
/* writing does not double: the old fades away before the new one shows */
::view-transition-image-pair(root),::view-transition-image-pair(vt-text),::view-transition-image-pair(vt-title),::view-transition-image-pair(vt-date),::view-transition-image-pair(vt-list){isolation:auto}
::view-transition-old(root),::view-transition-old(vt-text),::view-transition-old(vt-title),::view-transition-old(vt-date),::view-transition-old(vt-list){mix-blend-mode:normal;animation:vt-gone calc(var(--move,.36s)*.3) linear both}
::view-transition-new(root),::view-transition-new(vt-text),::view-transition-new(vt-title),::view-transition-new(vt-date),::view-transition-new(vt-list){mix-blend-mode:normal;animation:vt-come calc(var(--move,.36s)*.6) ease-out calc(var(--move,.36s)*.18) both}
@keyframes vt-gone{to{opacity:0}}
@keyframes vt-come{from{opacity:0}}
#app .mg.own{gap:4px}#app .mg.own .add{min-width:0;min-height:0;aspect-ratio:1;padding:0;font-size:10px;line-height:1.2;white-space:nowrap;border-radius:8px}
.redate{position:relative;display:inline-block;margin-left:10px;font-size:20px;line-height:1.2;cursor:pointer;vertical-align:middle}
.redate input{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);margin:0;padding:0;opacity:0;cursor:pointer}
#half p.blank{cursor:pointer;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin:8px 0;text-align:center;color:var(--mute)}
#half #dp .mg.rec{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
#half #dp .mg.rec .ptile .ck{width:20px;height:20px;top:4px;right:4px;border-width:2px;font-size:11px;line-height:16px}
.d .grains{position:absolute;left:50%;width:34px;margin-left:-17px;bottom:4px;display:flex;flex-wrap:wrap-reverse;justify-content:flex-end;gap:1px;pointer-events:none}
.d .grains i{width:4px;height:4px;border-radius:1px;background:#2e9e5b}
#viewer #vp.num{width:24px;height:24px;line-height:20px;font-size:11px;position:relative}#viewer #vp.num:after{content:"";position:absolute;inset:-10px}
#vpicks{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:3;display:flex;align-items:center;gap:6px;padding:7px;max-width:calc(100% - 20px);width:max-content;background:var(--bg);border:1px solid color-mix(in srgb,var(--acc) 45%,var(--bg));border-radius:18px;box-shadow:0 4px 16px #000a}
#vpicks[hidden]{display:none}
#vpicks .got{--s:40px;display:grid;grid-template-columns:repeat(var(--cols,1),var(--s));gap:4px;max-height:calc(var(--s) * 2 + 4px);overflow-y:auto;scrollbar-width:none}#vpicks .got::-webkit-scrollbar{display:none}
#vpicks .got button{width:var(--s);height:var(--s);min-width:0;min-height:0;margin:0;padding:0;border:0;border-radius:8px;overflow:hidden;background:#8883}#vpicks .got img{display:block;width:100%;height:100%;object-fit:cover}
#vpicks .go{flex:none;width:40px;height:40px;min-width:0;min-height:0;margin:0;padding:0;font-size:12px;font-weight:700;line-height:1.2;border:0;border-radius:10px;background:var(--acc);color:var(--on)}
#voff{font-size:12px;padding:6px 11px;min-height:0;margin:0;border-radius:18px}#voff[hidden]{display:none}
#vpicks .go.only{font-size:11px;white-space:nowrap;background:var(--card);color:var(--ink);border:1px solid var(--acc)}
#app .hd .chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
#app .hd .chips>span{display:inline-flex;align-items:center;min-height:32px;margin:0;padding:2px 12px;border:1px solid var(--line);border-radius:20px}
#app .hd .chips>#st:not(.warn){display:none}
#app .hd .chips>.ttl{margin:0 0 0 auto;min-width:0;display:flex;justify-content:flex-end}
#app .hd .chips .plc{max-width:100%;margin:0;padding:0 12px;min-height:32px;line-height:30px;border:1px solid var(--line);border-radius:20px}
#app #done.fab{width:auto;min-width:0;min-height:0;height:36px;padding:0 14px;font-size:13px;line-height:34px;border-radius:18px}
#viewer.picking .foot{bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}#viewer.picking #vfull{display:none}#viewer.picking #vd{bottom:calc(78px + env(safe-area-inset-bottom,0px))}
#half h2.dayhd .plc{margin-left:auto;min-width:0;font-size:12px;font-weight:400;color:var(--mute);text-align:right;line-height:1.35}
#half h2.dayhd .wx+.plc{margin-left:0}
#half .ttl.dotsrow{display:flex;align-items:center;justify-content:space-between;gap:8px}#half .ttl.dotsrow>.fdots,#half .ttl.dotsrow>#dots{margin:0 0 0 auto;flex:none;font-size:18px;line-height:1;padding:4px 12px}
#fsearch{position:fixed;inset:0;z-index:7;background:#0006;display:flex;align-items:center;justify-content:center;padding:12px}
#fsearch .pane{display:flex;flex-direction:column;width:100%;max-width:456px;background:color-mix(in srgb,var(--acc) 16%,var(--bg));border:1px solid color-mix(in srgb,var(--acc) 45%,var(--bg));border-radius:24px;padding:12px 12px 8px;box-shadow:0 12px 34px #0008;overflow:hidden}
#fsearch .bar_{display:flex;gap:6px}#fsearch input{flex:1;min-width:0;margin:0;height:32px;min-height:0;padding:0 10px;font-size:13px;border-radius:10px;background:var(--card)}
#fsearch .go{flex:none;margin:0;height:32px;min-height:0;padding:0 11px;font-size:12px;border:0;border-radius:10px;background:var(--acc);color:var(--on)}
#fsearch .clr{flex:none;width:32px;height:32px;min-width:0;min-height:0;margin:0;padding:0;font-size:15px;line-height:1;border:1px solid var(--line);border-radius:10px;background:var(--card)}
#fsearch .how{margin:8px 2px 0;font-size:12px;line-height:1.6;color:var(--mute)}#fsearch .how small{font-size:10px}
#fsearch .res{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;margin-top:8px;scrollbar-width:none}#fsearch .res::-webkit-scrollbar{display:none}
#fsearch .said{text-align:left;margin:4px 2px 10px;font-size:14px;white-space:pre-wrap}
#fsearch .hit{display:flex;gap:10px;align-items:center;width:100%;margin:0 0 6px;padding:7px;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px}
#fsearch .hit i{flex:none;width:46px;height:46px;border-radius:8px;background:var(--c,#9bb) center/cover}
#fsearch .hit div{min-width:0}#fsearch .hit small{display:block;font-size:11px;color:var(--mute)}#fsearch .hit span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;line-height:1.45}
#fsearch .more{min-height:0;font-size:12px;padding:4px 10px}
#readmark{position:absolute;z-index:4;height:2px;border-radius:2px;background:var(--acc);opacity:0;pointer-events:none}
#app.read .ph.big,#app.read .g.th{display:none}
#app.read.photos{padding-top:0}
#app.read.photos .tophd{position:relative;height:0;margin:0;z-index:3}
#app.read.photos .tophd>b,#app.read.photos .tophd .g.two{display:none}
#app.read.photos .fdots{position:absolute;right:-4px;top:10px;margin:0;color:#fff;background:#0007;border-radius:18px;padding:4px 12px}
#app.read.photos .ttl .plc{display:none}
#app.read.photos .tophd+.delrow,#app.read.photos .tophd+.pledit{margin:10px 0;padding-right:54px}
#app.read .ttl{margin:4px 2px 10px}
#app.read .paper{background:var(--card);border-radius:4px 16px 16px 16px;padding:12px 12px;margin:0 -8px 12px;line-height:1.78;box-shadow:0 2px 10px #0002}
.acts{display:flex;justify-content:flex-end;gap:8px;margin:8px 0}.acts button{font-size:12px;padding:6px 12px;border-radius:16px}
#others{margin-top:26px;border-top:1px solid var(--line);padding-top:12px}#others h2{font-size:17px}
#app.read .week{margin:6px -8px 10px;padding:5px;background:var(--card);border-radius:14px}
#app.read .week .wk button:not(.pic){background:var(--bg)}#app.read .week>.open{background:var(--bg)}
#entry,#others{margin:0 -8px;background:var(--card);border-radius:22px;box-shadow:0 2px 10px #0002}
#entry{overflow:hidden;padding:12px 12px 4px}#app.photos #entry{padding-top:0}
#entry .reel{margin:0 -12px 14px}
#app.read #entry .editrow button{border-radius:16px}
#app.read #entry .paper{background:none;box-shadow:none;border-radius:0;margin:0 0 10px;padding:4px 2px}
#app.read #others .acts button{display:inline-block;width:auto;margin:0;padding:6px 12px;border-radius:16px;text-align:center}
#others button{position:relative;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#others button.pick{outline:2px solid #c0392b;outline-offset:-2px}#others button.pick:after{content:"✓";position:absolute;right:8px;top:8px;width:20px;height:20px;line-height:20px;border-radius:50%;background:#c0392b;color:#fff;font-size:12px;text-align:center}
#app.read .sep{height:1px;margin:16px 12px;background:var(--ink);opacity:.18}
#app.read #others{padding:14px 10px 6px;border-top:0}#others h2{margin:0 2px 10px}
#others button{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin-bottom:8px;padding:8px}
#others i{flex:none;width:58px;height:58px;border-radius:8px;background:var(--c,#9bb) center/cover}
#others div{min-width:0}#others small{display:block;color:var(--mute);font-size:12px}#others span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#card{position:fixed;inset:0;z-index:25;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}
#card .page{flex:0 1 auto;min-height:0;width:100%;max-width:420px;overflow-y:auto;overscroll-behavior:contain;border-radius:12px}#card canvas{display:block;width:100%;height:auto}#card .page{touch-action:pan-y}#card canvas{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#card .flip{display:flex;align-items:center;gap:18px;color:#fff;font-size:13px}#card .flip button{border:0;background:#fff2;color:#fff;border-radius:16px;font-size:20px;line-height:1;padding:4px 16px}#card label{color:#fff;font-size:14px}#card label input{width:auto;margin:0 6px 0 0}
#card .acts{margin:0}#card .acts button{font-size:14px;padding:9px 20px}`;
document.head.appendChild(style);

const written = k => !!(days[k] && (days[k].text || days[k].title));
const fullDate = k => new Date(k + 'T00:00').toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
const thumb = d => d && d.ph && d.ph.length ? bg(cover(d)) : '';
let shown = { k: '', i: 0 };

// long press: choose several photos and take them out of the diary
let del = null, delDay = '';
function onHold(el, open) {
  let t, x, y;
  const stop = () => clearTimeout(t), fire = () => { stop(); open(); };
  el.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; stop(); t = setTimeout(fire, 500); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, stop));
  el.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 10) stop(); });
  el.addEventListener('contextmenu', e => { e.preventDefault(); fire(); });
}
function reel(a, d) {
  const list = mine(d);
  if (!list.length) return;
  if (shown.k != sel) shown = { k: sel, i: Math.max(0, list.findIndex(x => x.cover == (d.cover || 0))) };
  shown.i = Math.min(shown.i, list.length - 1);
  const plc = a.querySelector('.ttl .plc');
  const box = document.createElement('div');
  box.className = 'reel' + (list.length > 1 ? ' many' : '');
  box.innerHTML = '<div class="strip">' + list.map(x => '<img loading="lazy" alt="사진" src="' + x.src.replace('s=2560', 's=1280') + '">').join('') + '</div>' +
    '<em></em>';
  const thumbs = document.createElement('div');
  thumbs.className = 'thumbs';
  // long press marks photos right where they are; the remove button appears under them
  const bar = document.createElement('div');
  bar.className = 'acts cut';
  const paintMarks = () => {
    [...thumbs.children].forEach((b, n) => {
      const on = !!del && del.has(list[n].cover);
      b.classList.toggle('cut', on); b.textContent = on ? '✕' : '';
    });
    bar.innerHTML = '';
    bar.hidden = !del;
    if (!del) return;
    const ok = document.createElement('button'), no = document.createElement('button');
    ok.className = 'red'; ok.textContent = '제거' + (del.size ? ' ' + del.size + '장' : ''); ok.disabled = !del.size;
    no.textContent = '취소';
    ok.onclick = () => {
      const keep = d.ph[d.cover || 0];
      d.ph = d.ph.filter((p, i) => !del.has(i));
      d.cover = Math.max(0, d.ph.indexOf(keep));
      del = null; shown.k = ''; save(sel); redraw();
    };
    no.onclick = () => { del = null; paintMarks(); };
    bar.append(ok, no);
  };
  const start = i => { del = new Set([i]); delDay = sel; if (!thumbs.isConnected) box.after(thumbs); paintMarks(); };
  list.forEach((x, n) => {
    const b = document.createElement('button');
    b.setAttribute('style', bg(d.ph[x.cover])); b.setAttribute('aria-label', n + 1 + '번째 사진');
    let held = false;
    b.addEventListener('pointerdown', () => held = false);
    onHold(b, () => { held = true; if (del) return; start(x.cover); });
    b.onclick = () => {
      if (held) { held = false; return; }
      if (del) { del.has(x.cover) ? del.delete(x.cover) : del.add(x.cover); if (!del.size) del = null; paintMarks(); return; }
      shown.i = n; s.scrollLeft = n * s.clientWidth; mark();
    };
    thumbs.appendChild(b);
  });
  const when = document.createElement('div');
  when.className = 'when';
  when.innerHTML = '<div><b>' + esc(fullDate(sel)) + '<i class="wx"></i></b><span>' + esc(plc?.textContent || '') + '</span></div>';
  // the weather is often looked up only after the page is on screen
  const sky = when.querySelector('.wx'), day = sel;
  sky.textContent = d.w || '';
  if (!d.w && typeof weather == 'function') weather(day).then(w => { if (w && sel == day) sky.textContent = w; });
  const s = box.querySelector('.strip'), count = box.querySelector('em');
  const mark = () => {
    count.textContent = list.length > 1 ? shown.i + 1 + ' / ' + list.length : '';
    [...thumbs.children].forEach((b, n) => b.classList.toggle('on', n == shown.i));
  };
  s.onscroll = () => { shown.i = Math.round(s.scrollLeft / s.clientWidth) || 0; mark(); };
  let pressed = false;                                       // a long press must not also open the photo
  s.addEventListener('pointerdown', () => pressed = false);
  s.onclick = () => { if (!pressed && !del) viewer(mine(days[sel]), shown.i, sel); };
  s.querySelectorAll('img').forEach((img, n) => {
    img.draggable = false;
    onHold(img, () => { pressed = true; if (!del) start(list[n].cover); });
  });
  const top = a.querySelector('.tophd');
  top ? top.after(box) : a.prepend(box);
  if (list.length > 1) { box.after(thumbs); thumbs.after(when); } else box.after(when);
  a.classList.add('photos');
  if (del && !thumbs.isConnected) box.after(thumbs);
  thumbs.after(bar);
  if (!bar.isConnected) box.after(bar);
  paintMarks();
  s.scrollLeft = shown.i * s.clientWidth;
  mark();
}

// under the diary: the same month list as under the calendar
let listFor = '';
function others(a) {
  a.querySelectorAll('#near,.past').forEach(e => e.remove());
  if ($('#cl') || typeof calList != 'function') return;
  if (listFor != sel) { listFor = sel; ym = [+sel.slice(0, 4), +sel.slice(5, 7) - 1]; }
  calList(a);
  monthList(a);
}
let otherGone = null, otherDay = '';

/* ---------- 월별 일기 목록: 달 넘기기, 골라서 지우기 ---------- */
let gone = null, goneMonth = '', older = 0;                  // older: earlier months opened below
function monthList(a) {
  const list = a.querySelector('#cl');
  if (!list) return;
  const month = ym.join('-');
  if (goneMonth != month) { gone = null; older = 0; goneMonth = month; }
  const title = list.querySelector('.dlhd h2');
  if (title && !title.closest('.nav')) {
    const nav = document.createElement('div');
    nav.className = 'nav';
    const arrow = (text, label, n) => {
      const b = document.createElement('button');
      b.textContent = text; b.setAttribute('aria-label', label);
      b.onclick = () => {                                      // keep the list where it is on screen
        const top = $('#cl').getBoundingClientRect().top;
        mon(n);
        scrollBy(0, $('#cl').getBoundingClientRect().top - top);
      };
      return b;
    };
    title.before(nav);
    const next = arrow('›', '다음 달', 1);
    // nothing written in any later month: there is nowhere to go
    const [y, m] = ym, after = key(Date.UTC(y, m + 1, 1)).slice(0, 7);
    if (!Object.keys(days).some(k => /^\d{4}-/.test(k) && k.slice(0, 7) >= after && written(k))) next.style.visibility = 'hidden';
    nav.append(arrow('‹', '이전 달', -1), title, next);
  }
  const redo = () => { const y = scrollY; render(); scrollTo(0, y); };
  // "…" at the bottom opens one earlier month at a time, skipping months with nothing written
  if (!list.querySelector('#momore')) {
    const [y, m] = ym, first = y + '-' + String(m + 1).padStart(2, '0');
    const keys = Object.keys(days).filter(k => /^\d{4}-/.test(k) && k.slice(0, 7) < first && written(k)).sort().reverse();
    const months = [...new Set(keys.map(k => k.slice(0, 7)))], old = clOld();
    months.slice(0, older).forEach(mm => {
      const head = document.createElement('h3');
      head.className = 'earlier';
      head.textContent = (+mm.slice(0, 4) != y ? +mm.slice(0, 4) + '년 ' : '') + +mm.slice(5) + '월';
      list.appendChild(head);
      const mine_ = keys.filter(k => k.startsWith(mm));
      (old ? mine_.reverse() : mine_).forEach(k => {
        const b = document.createElement('button');
        b.className = 'dli'; b.dataset.d = k;
        list.appendChild(b);
      });
    });
    if (months.length > older) {
      const more = document.createElement('button');
      more.id = 'older'; more.textContent = '…'; more.setAttribute('aria-label', '이전 달 일기 더 보기');
      more.onclick = () => { older++; redo(); };
      list.appendChild(more);
    }
  }
  list.querySelectorAll('.dli').forEach(old => {
    const b = old.cloneNode(true), k = b.dataset.d;           // drops the single-delete handlers
    old.replaceWith(b);
    b.classList.toggle('pick', !!gone && gone.has(k));
    // the day's picture with its date under it; without a picture the date takes its place
    const d = days[k], day = k.slice(5) + '(' + '일월화수목금토'[new Date(k + 'T00:00').getDay()] + ')';
    const photo = d.ph && d.ph.length ? cover(d) : null;
    b.innerHTML = (photo ? '<div class="side"><i style="' + esc(bg(photo)) + '">' + (photo.u ? '' : esc(photo.e || '')) + '</i><small>' + day + '</small></div>'
      : '<div class="side none">' + day + '</div>') + '<div class="txt">' + esc([d.title, d.text].filter(Boolean).join(' · ')) + '</div>';
    let held = false;
    b.addEventListener('pointerdown', () => held = false);
    onHold(b, () => { held = true; if (!gone) gone = new Set(); gone.add(k); redo(); });
    b.onclick = () => {
      if (held) { held = false; return; }
      if (gone) { gone.has(k) ? gone.delete(k) : gone.add(k); if (!gone.size) gone = null; redo(); return; }
      if (view == 'cal') calY = scrollY;
      go('full', k);
    };
  });
  if (!gone || $('#cldel')) return;
  list.appendChild(deleteBar('cldel', gone, () => { gone = null; redo(); }));
}
// "삭제 N일 / 취소"; the delete button asks once more before it does anything
function deleteBar(id, chosen, done) {
  const bar = document.createElement('div');
  bar.id = id; bar.className = 'acts';
  bar.innerHTML = '<button class="red">삭제' + (chosen.size ? ' ' + chosen.size + '일' : '') + '</button><button>취소</button>';
  const [ok, no] = bar.children;
  ok.disabled = !chosen.size;
  let armed = false;
  ok.onclick = () => {
    if (!armed) { armed = true; ok.textContent = '한 번 더 누르면 지워요 (사진 원본은 남아요)'; return; }
    chosen.forEach(k => forgetDiary(k));
    done();
  };
  no.onclick = done;
  return bar;
}

/* ---------- 지운 일기 살리기 (최근 10개) ---------- */
let bin = [], binOpen = false, binDb;
const openBin = () => binDb || (binDb = new Promise((ok, no) => {
  const r = indexedDB.open('mydaystrash', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('t');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
}));
const saveBin = () => openBin().then(x => x.transaction('t', 'readwrite').objectStore('t').put(bin, 'list')).catch(() => {});
const binReady = openBin().then(x => new Promise(ok => {
  const r = x.transaction('t').objectStore('t').get('list');
  r.onsuccess = () => { bin = bin.concat(r.result || []).slice(0, 10); ok(); if (view == 'set') render(); };
  r.onerror = () => ok();
})).catch(() => {});
function keepCopy(k) {
  const d = days[k];
  if (!d || !(d.text || d.title || (d.ph && d.ph.length))) return;
  const items = [], sum = days['y' + k.slice(0, 4)];        // its lines in the monthly summaries
  if (sum && sum.items) for (const m in sum.items) sum.items[m].filter(v => v.k == k).forEach(v => items.push([m, v]));
  bin.unshift({ k, d: { ...d, ph: (d.ph || []).slice() }, items });
  bin = bin.slice(0, 10);
  binReady.then(saveBin);
}
const forget0 = forgetDiary;
forgetDiary = function (k) { keepCopy(k); forget0(k); };
function revive(at) {
  const x = bin[at], now = days[x.k], old = x.d;
  if (now) {                                                   // written again since: put the two together
    const have = new Set((now.ph || []).map(p => p.id || p.u));
    days[x.k] = { ...old, ...now, title: now.title || old.title, text: [old.text, now.text].filter(Boolean).join('\n\n'),
      ph: (now.ph || []).concat((old.ph || []).filter(p => !have.has(p.id || p.u))) };
  } else days[x.k] = old;
  save(x.k);
  const id = 'y' + x.k.slice(0, 4), sum = days[id];
  if (sum && sum.items && x.items.length) {
    const items = { ...sum.items }, months = { ...sum.months };
    x.items.forEach(([m, v]) => {
      items[m] = (items[m] || []).filter(w => w.k != v.k || w.t != v.t).concat(v).sort((p, q) => String(p.k).localeCompare(String(q.k)));
      months[m] = items[m].map(w => w.t).join(', ');
    });
    days[id] = { ...sum, items, months };
    save(id);
  }
  bin.splice(at, 1);
  saveBin();
}
function binBox(a) {
  if ($('#bin')) return;
  const box = document.createElement('div');
  box.id = 'bin';
  box.style.margin = '10px 0';
  const head = document.createElement('button');
  head.textContent = '삭제한 일기 살리기' + (bin.length ? ' (' + bin.length + ')' : '');
  head.onclick = () => { binOpen = !binOpen; const y = scrollY; render(); scrollTo(0, y); };
  box.appendChild(head);
  if (binOpen) {
    if (!bin.length) box.insertAdjacentHTML('beforeend', '<p class="m">삭제한 일기가 없어요.</p>');
    bin.forEach((x, i) => {
      const row = document.createElement('div');
      row.className = 'one';
      row.innerHTML = '<div><b>' + x.k + '</b><span>' + esc(x.d.title || x.d.text || '사진 ' + x.d.ph.length + '장') + '</span></div><button>살리기</button>';
      row.querySelector('button').onclick = () => { revive(i); const y = scrollY; render(); scrollTo(0, y); };
      box.appendChild(row);
    });
  }
  const h = a.querySelector('h2');
  h ? h.after(box) : a.prepend(box);
}

/* ---------- 감상의 모먼트: 사진 밑 설명 ---------- */
const read_ = (k, or) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? or : v; } catch (e) { return or; } };
const keep_ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const canCaption = () => !!(window.Android && Android.aiCaption && Android.aiHasKey && Android.aiHasKey());
let capBusy = false;
const capFailed = new Set();
const shotId = x => x.id || (String(x.p.u || '').match(/\/media\/(\d+)/) || [])[1] || x.p.id;
// the ages on the day the photo was taken, worked out on the phone
function ages(k) {
  return read_('kids', []).map(c => {
    const born = new Date(c.born + 'T00:00'), at = new Date(k + 'T00:00');
    let months = (at.getFullYear() - born.getFullYear()) * 12 + at.getMonth() - born.getMonth() - (at.getDate() < born.getDate() ? 1 : 0);
    if (!(months >= 0)) return '';
    return c.name + ' ' + (months < 24 ? months + '개월' : Math.floor(months / 12) + '살');
  }).filter(Boolean).join(' · ');
}
let calDays = null;
async function calendarOf() {
  if (!calDays) { try { calDays = typeof calGet == 'function' ? await calGet() : {}; } catch (e) { calDays = {}; } }
  return calDays;
}
const plain = v => [].concat(v || []).join(', ');
// only words written by looking at that very picture; the day's diary title is often about something else
const captionText = x => read_('capOn3', null) ? read_('cap4', {})[shotId(x)] || '' : '';
async function captions(a) {
  const cells = [...a.querySelectorAll('.mog button')];
  if (!cells.length || !MO) return;
  if (canCaption() && !read_('capOn3', null) && !read_('capAsk3', 0) && !$('#capask')) {
    const box = document.createElement('div');
    box.id = 'capask';
    box.innerHTML = '<p>사진을 보고 추억 한 줄을 붙일까요? 보이는 사진(작게 줄인 것)과 그날의 일기·일정·장소, 설정에 넣은 아이 이름·나이가 OpenAI로 전송되고, 요금이 조금 들어요.</p><div class="acts"><button class="p">켜기</button><button>괜찮아요</button></div>';
    const [yes, no] = box.querySelectorAll('button');
    yes.onclick = () => { keep_('capOn3', true); keep_('capAsk3', 1); render(); };
    no.onclick = () => { keep_('capOn3', false); keep_('capAsk3', 1); render(); };
    a.querySelector('.mog').before(box);
  }
  const cal = await calendarOf(), shot = MO.slice();
  const fill = () => cells.forEach((b, i) => {
    const x = shot[i];
    if (!x || !b.isConnected) return;
    b.querySelectorAll('.cap,.age').forEach(e => e.remove());
    const text = captionText(x);
    if (text) b.insertAdjacentHTML('beforeend', '<div class="cap">' + esc(text) + '</div>');
  });
  fill();
  if (!canCaption() || !read_('capOn3', null) || capBusy) return;
  const known = read_('cap4', {});
  const want = shot.filter(x => shotId(x) && !known[shotId(x)] && !capFailed.has(String(shotId(x))));
  if (!want.length) return;
  capBusy = true;
  const notes = {};
  want.forEach(x => {
    const d = days[x.k] || {}, place = typeof placeOf == 'function' && placeOf(x.k), kids = ages(x.k);
    notes[shotId(x)] = ['날짜 ' + x.k, place && '장소 ' + place, cal[x.k] && '일정 ' + plain(cal[x.k]).slice(0, 120),
      kids && '참고(꼭 쓸 필요 없음) 그때 가족 이름·나이 ' + kids, (d.title || d.text) && '그날 일기 ' + [d.title, d.text].filter(Boolean).join(' ').replace(/\s+/g, ' ').slice(0, 200)].filter(Boolean).join(' / ');
  });
  try {
    const answer = await ask(id => Android.aiCaption(id, JSON.stringify(want.map(x => String(shotId(x)))), JSON.stringify(notes)));
    const now = read_('cap4', {});
    String(answer).split('\n').forEach(line => {
      const m = line.match(/^\D*(\d+)\s*\|\s*(.+)$/);
      if (m && notes[m[1]]) now[m[1]] = m[2].trim().slice(0, 40);
    });
    const ids = Object.keys(now);
    ids.slice(0, Math.max(0, ids.length - 800)).forEach(i => delete now[i]);
    keep_('cap4', now);
  } catch (e) {}
  const got = read_('cap4', {});
  want.forEach(x => { if (!got[shotId(x)]) capFailed.add(String(shotId(x))); });
  capBusy = false;
  if (view == 'mo') { const y = scrollY; render(); scrollTo(0, y); }
}
// settings: whose ages to show, and whether photos are described by AI
function momentSettings(a) {
  if ($('#momset')) return;
  const box = document.createElement('div');
  box.id = 'momset';
  box.style.marginTop = '14px';
  const kids = read_('kids', []), on = !!read_('capOn3', null);
  box.innerHTML = '<h2>감상의 모먼트 설명</h2><p class="m">생일을 넣으면 사진 밑에 그때 나이가 나와요.</p>' +
    kids.map((c, i) => '<div class="one"><span>' + esc(c.name) + ' · ' + esc(c.born) + '</span><button data-i="' + i + '">빼기</button></div>').join('') +
    '<div class="add"><input placeholder="이름" aria-label="이름"><input type="date" aria-label="생일"><button>추가</button></div>' +
    '<label><input type="checkbox"' + (on ? ' checked' : '') + '>AI로 추억 한 줄 붙이기 (사진·일기·아이 이름이 OpenAI로 전송돼요)</label>';
  const redo = () => { const y = scrollY; render(); scrollTo(0, y); };
  box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { kids.splice(+b.dataset.i, 1); keep_('kids', kids); redo(); });
  const [name, born] = box.querySelectorAll('.add input');
  box.querySelector('.add button').onclick = () => {
    if (!name.value.trim() || !born.value) { alert('이름과 생일을 모두 넣어주세요.'); return; }
    keep_('kids', kids.concat({ name: name.value.trim(), born: born.value }));
    redo();
  };
  box.querySelector('input[type=checkbox]').onchange = e => keep_('capOn3', e.target.checked);
  a.appendChild(box);
}

/* ---------- 주 달력 ---------- */
const DAY = 864e5;
const key = t => new Date(t).toISOString().slice(0, 10);
const sunday = k => { const t = Date.parse(k + 'T00:00Z'); return t - new Date(t).getUTCDay() * DAY; };
const today = () => new Date().toLocaleDateString('sv-SE');
function weekRow(start, names, pick, only) {
  const row = document.createElement('div');
  row.className = 'wk';
  for (let i = 0; i < 7; i++) {
    const k = key(start + i * DAY), d = days[k], b = document.createElement('button');
    if (only && k.slice(0, 7) != only) { row.appendChild(document.createElement('i')); continue; }
    const photo = d && d.ph && d.ph.length, n = +k.slice(8);
    b.className = (k == sel ? 'sel ' : '') + (photo ? 'pic' : written(k) ? 'has' : '');
    b.dataset.d = k;
    b.disabled = k > today() && !d;
    if (photo) b.setAttribute('style', bg(cover(d)));
    b.innerHTML = (names ? '<small>' + '일월화수목금토'[i] + '</small>' : '') + n;
    b.onclick = () => pick(k);
    row.appendChild(b);
  }
  return row;
}
const openDay = k => { $('#weeks')?.remove(); if (k != sel) go('full', k); };
function strip(a) {
  const box = document.createElement('div');
  box.className = 'week';
  const open = document.createElement('button');
  open.className = 'open'; open.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01"/></svg>'; open.setAttribute('aria-label', '달력 펼치기');
  open.onclick = weeks;
  box.append(weekRow(sunday(sel), true, openDay), open);
  // a swipe here must not move to another day
  ['touchstart', 'touchend'].forEach(n => box.addEventListener(n, e => e.stopPropagation()));
  a.prepend(box);
}
function weeks() {
  const over = document.createElement('div');
  over.id = 'weeks';
  over.innerHTML = '<div class="wpop"><div class="head"><b></b><button>닫기</button></div><div class="names"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="wlist"></div></div>';
  const title = over.querySelector('b'), area = over.querySelector('.wlist'), here = sunday(sel);
  const oldest = Object.keys(days).filter(k => /^\d{4}-/.test(k)).sort()[0];
  const from = new Date(Math.min(here - 104 * 7 * DAY, oldest ? Date.parse(oldest + 'T00:00Z') : here));
  const to = new Date(Math.max(Date.parse(sel + 'T00:00Z'), Date.parse(today() + 'T00:00Z')));
  const label = m => +m.slice(0, 4) + '년 ' + +m.slice(5, 7) + '월';
  for (let y = from.getUTCFullYear(), m = from.getUTCMonth(); Date.UTC(y, m) <= to.getTime(); m++) {
    const start = Date.UTC(y, m, 1), month = key(start).slice(0, 7), end = Date.UTC(y, m + 1, 0);
    const head = document.createElement('div');
    head.className = 'mon'; head.dataset.m = month; head.textContent = label(month);
    area.appendChild(head);
    for (let t = sunday(key(start)); t <= end; t += 7 * DAY) {
      const row = weekRow(t, false, openDay, month);
      row.dataset.m = month;
      area.appendChild(row);
    }
  }
  // the header names the month that fills the top of the list
  const mark = () => {
    const at = [...area.children].find(e => e.offsetTop + e.offsetHeight > area.scrollTop + 30);
    if (at) title.textContent = label(at.dataset.m);
  };
  area.onscroll = mark;
  over.querySelector('.head button').onclick = () => over.remove();
  over.onclick = e => { if (e.target == over) over.remove(); };
  document.body.appendChild(over);
  const now = area.querySelector('.wk [data-d="' + sel + '"]').parentElement;
  area.scrollTop = Math.max(0, now.offsetTop - 47);
  mark();
}

/* ---------- 카드 ---------- */
const load = src => new Promise(done => { const i = new Image(); i.onload = () => done(i); i.onerror = () => done(null); i.src = src; });
function wrap(g, text, width, max) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const ch of para) {
      if (g.measureText(line + ch).width > width && line) { out.push(line); line = ''; }
      line += ch;
    }
    out.push(line);
  }
  const some = out.slice(0, max);
  if (out.length > max) some[max - 1] = some[max - 1].slice(0, -1) + '…';
  return some;
}
async function paint(c, k, photo, place, withText) {
  const d = days[k], g = c.getContext('2d'), W = 1080, font = (w, n) => w + ' ' + n + 'px MDBatang, serif';
  try { await Promise.all([document.fonts.load(font(400, 40)), document.fonts.load(font(700, 60))]); } catch (e) {}
  const img = photo ? await load(photo) : null;
  g.font = font(400, 40);
  const body = withText && d.text ? wrap(g, d.text.trim().replace(/\n\s*\n/g, '\n\n'), W - 140, 150) : [];
  const line = d.cheer || d.line || '';
  const quote = line ? wrap(g, line, W - 140, 3) : [];
  const top = img ? 1050 : 0;
  c.width = W;
  c.height = top + 250 + (d.title ? 90 : 0) + body.length * 68 + (body.length ? 30 : 0) + quote.length * 62 + (quote.length ? 30 : 0);
  g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, W, c.height);
  if (img) {
    const s = Math.max(W / img.width, top / img.height);
    g.drawImage(img, (img.width - W / s) / 2, (img.height - top / s) / 2, W / s, top / s, 0, 0, W, top);
  }
  let y = top + 85;
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#7b7466'; g.font = font(400, 34);
  g.fillText([fullDate(k), place].filter(Boolean).join('  ·  '), 70, y, W - 140);
  y += 30;
  if (d.title) { y += 75; g.fillStyle = '#24302d'; g.font = font(700, 58); g.fillText(d.title, 70, y, W - 140); y += 15; }
  g.fillStyle = '#333c39'; g.font = font(400, 40);
  if (body.length) { y += 30; body.forEach(t => { y += 68; g.fillText(t, 70, y); }); }
  if (quote.length) { y += 30; g.fillStyle = '#1f7a6d'; quote.forEach(t => { y += 62; g.fillText(t, 70, y); }); }
  g.fillStyle = '#a89f8d'; g.font = font(400, 28); g.textAlign = 'right';
  g.fillText('그날의 기억', W - 70, c.height - 40);
  g.textAlign = 'left';
}
function card() {
  const k = sel, list = mine(days[k]);
  let at = list.length ? Math.min(shown.i, list.length - 1) : 0;
  const photo = () => list.length ? list[at].src.replace('s=2560', 's=1280') : '';
  const place = ($('.ttl .plc') || {}).textContent || '';
  const box = document.createElement('div');
  box.id = 'card';
  box.innerHTML = '<div class="page"><canvas></canvas></div><div class="flip"><button aria-label="이전 사진">‹</button><span></span><button aria-label="다음 사진">›</button></div><label><input type="checkbox" checked>일기 본문도 넣기</label><label class="others"><input type="checkbox"><span></span></label><div class="acts"><button>닫기</button><button class="p">보내기</button></div>';
  document.body.appendChild(box);
  const c = box.querySelector('canvas'), check = box.querySelector('input'), [no, ok] = box.querySelectorAll('.acts button');
  let turn = Promise.resolve();
  const draw = () => turn = turn.then(() => paint(c, k, photo(), place, check.checked));
  // swipe the card, or use the arrows, to put another photo on it
  const flip = box.querySelector('.flip'), page = box.querySelector('.page'), count = flip.querySelector('span');
  const step = n => {
    if (list.length < 2) return;
    at = (at + n + list.length) % list.length;
    count.textContent = at + 1 + ' / ' + list.length;
    draw();
  };
  if (list.length < 2) flip.remove();
  else {
    count.textContent = at + 1 + ' / ' + list.length;
    const [left, right] = flip.querySelectorAll('button');
    left.onclick = () => step(-1); right.onclick = () => step(1);
    let x = null, y = 0;
    page.onpointerdown = e => { x = e.clientX; y = e.clientY; };
    page.onpointercancel = () => x = null;
    page.onpointerup = e => {
      if (x === null) return;
      const dx = e.clientX - x, dy = e.clientY - y;
      x = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    };
  }
  check.onchange = draw;
  const with_ = box.querySelector('.others'), include = with_.querySelector('input');
  if (list.length < 2 || !(window.Android && Android.addShare)) with_.remove();
  else with_.querySelector('span').textContent = '다른 사진 ' + Math.min(29, list.length - 1) + '장도 함께 보내기';
  no.onclick = () => box.remove();
  ok.onclick = async () => {
    await turn;
    if (!(window.Android && Android.shareCard)) { alert('앱을 새로 설치한 뒤에 보낼 수 있어요.'); return; }
    ok.disabled = true; ok.textContent = '준비 중';
    if (window.Android.addShare) {
      Android.beginShare();
      if (with_.isConnected && include.checked) {
        let lost = 0;
        for (const x of list.filter((v, i) => i != at).slice(0, 29)) {
          const img = await load(x.src.replace('s=2560', 's=1600'));
          if (!img) { lost++; continue; }
          const small = document.createElement('canvas'), f = Math.min(1, 1600 / Math.max(img.width, img.height));
          small.width = Math.round(img.width * f); small.height = Math.round(img.height * f);
          small.getContext('2d').drawImage(img, 0, 0, small.width, small.height);
          if (!box.isConnected) return;                        // closed while preparing
          Android.addShare(small.toDataURL('image/jpeg', .88));
        }
        if (lost) alert('사진 ' + lost + '장은 가져오지 못해 빼고 보내요.');
      }
    }
    if (box.isConnected) Android.shareCard(c.toDataURL('image/jpeg', .92));
    ok.disabled = false; ok.textContent = '보내기';
  };
  draw();
}
const redraw = () => { const y = scrollY; render(); scrollTo(0, y); };
const back0 = back;
back = function () {
  const c = $('#card');
  if (c) { c.remove(); return true; }
  if ($('#weeks')) { $('#weeks').remove(); return true; }
  if (otherGone && view == 'full') { otherGone = null; redraw(); return true; }
  if (del) { del = null; redraw(); return true; }
  if (gone && (view == 'cal' || view == 'full')) { gone = null; redraw(); return true; }
  return back0();
};

// calendar: the date and weekday sit between the photo buttons and the title
function dateLine(a) {
  const h = a.querySelector('#half h2'), box = $('#dp');
  if (!h || !box) return;
  const text = sel + ' ' + new Date(sel + 'T00:00').toLocaleDateString('ko-KR', { weekday: 'long' });
  if (h.firstChild && h.firstChild.nodeType == 3) h.firstChild.textContent = text;
  const w = days[sel]?.w;
  if (w && !h.querySelector('.wx')) {
    const s = document.createElement('span');
    s.className = 'wx'; s.textContent = w;
    h.insertBefore(s, h.querySelector('#dots'));
    // the same weather was also written under the text
    a.querySelectorAll('#half div.m').forEach(e => { if (e.textContent.trim() == w.trim() && !e.children.length) e.remove(); });
  }
  const menu = h.nextElementSibling && h.nextElementSibling.matches('.delrow, .pledit') ? h.nextElementSibling : null;
  const title = box.querySelector('.ttl') || (box.nextElementSibling?.matches('.ttl') ? box.nextElementSibling : null);
  title ? title.before(h) : box.appendChild(h);
  if (menu) h.after(menu);
}

function dayBoxes(a) {
  const h = a.querySelector('#half'), d = days[sel];
  if (!h || h.querySelector('.dbox') || !d) return;
  const body = (d.text || '').trim();
  const p = body && [...h.querySelectorAll('p')].find(e => !e.matches('.m,.q') && e.textContent.trim() == body);
  const line = (d.line || d.cheer || '').trim();
  let last = p;
  if (p) {
    const box = document.createElement('div');
    box.className = 'dbox';
    p.before(box);
    p.className = 'txt'; p.style.whiteSpace = '';
    p.textContent = body.replace(/\n\s*\n/g, '\n');          // empty lines would use up the five
    p.onclick = () => readOn(p);
    const more = document.createElement('button');
    more.className = 'more'; more.textContent = '…';
    more.setAttribute('aria-label', '일기 보기');
    more.onclick = () => readOn(p);
    box.append(p, more);
    last = box;
    h.querySelectorAll('button[onclick="go(\'full\')"]').forEach(b => b.remove());
  }
  if (line && (body || d.title)) {
    h.querySelectorAll('p.q').forEach(e => e.remove());
    const box = document.createElement('div');
    box.className = 'dbox ai';
    box.innerHTML = '<small>AI 한줄평</small><p>' + esc(line) + '</p>';
    if (last) last.after(box);
    else (h.querySelector('.ttl') || h.lastElementChild).after(box);
  }
  h.querySelectorAll(':scope>.row').forEach(r => { if (!r.children.length) r.remove(); });
}

// writing screen: one size of thumbnail, and the date is changed from the calendar mark beside it
function writePage(a) {
  const hd = a.querySelector('.hd');
  if (hd && !hd.querySelector('.chips')) {           // one row: the chips on the left, the place on the right
    const row = document.createElement('div'), where = hd.querySelector('.ttl');
    row.className = 'chips';
    row.append(...hd.querySelectorAll(':scope > span'));
    if (where) row.append(where);
    hd.appendChild(row);
  }
  const grid = [...a.querySelectorAll('.mg')].find(g => g.id != 'good');
  if (grid) {
    grid.classList.add('own');
    grid.style.gridTemplateColumns = 'repeat(7,minmax(0,1fr))';
    const add = grid.querySelector('.add');
    if (add) add.textContent = '＋ 사진';
  }
  const input = a.querySelector('input[type=date][onchange^="redate"]'), head = a.querySelector('.hd h2');
  if (!input || !head || head.querySelector('.redate')) return;
  const old = input.closest('label'), mark = document.createElement('span');
  mark.className = 'redate';
  mark.textContent = '🗓️';
  input.setAttribute('aria-label', '날짜 바꾸기');
  input.onclick = () => { try { input.showPicker(); } catch (e) {} };
  mark.appendChild(input);
  head.appendChild(mark);
  old?.remove();
}

// a day without a diary: its note leads straight to writing
function writeHere(a) {
  a.querySelectorAll('#half p').forEach(p => {
    if (!/^(아직 일기가 없는 날이에요|기록이 없어요)/.test(p.textContent.trim())) return;
    p.classList.add('blank');
    p.setAttribute('role', 'button');
    p.onclick = () => go('edit', sel);
  });
}

// a day with no picture on the calendar: little green grains show how many photos were taken then
// counting the whole gallery is slow: show the last count at once, and count again behind the screen
let taken = null, takenAt = 0, counting = false;
try { taken = JSON.parse(localStorage.getItem('grains1') || 'null'); } catch (e) {}
function gotShots(j) {
  counting = false;
  if (j == 'null') return;
  const next = {};
  for (const [, k] of JSON.parse(j)) next[k] = (next[k] || 0) + 1;
  takenAt = Date.now();
  if (JSON.stringify(next) == JSON.stringify(taken)) return;
  taken = next;
  try { localStorage.setItem('grains1', JSON.stringify(taken)); } catch (e) {}
  if (view == 'cal') { $('#app').querySelectorAll('.grains').forEach(e => e.remove()); grains($('#app')); }
}
window.gotShots = gotShots;
function photoCounts() {
  if (!counting && Date.now() - takenAt > 60000 && window.Android && (Android.shotsLater || Android.shotList)) {
    counting = true;
    setTimeout(() => { if (Android.shotsLater) Android.shotsLater(); else gotShots(Android.shotList('')); }, 500);
  }
  return taken || {};
}
function grains(a) {
  const cells = a.querySelectorAll('.g.cal .d');
  if (!cells.length) return;
  const count = photoCounts(), month = ym[0] + '-' + String(ym[1] + 1).padStart(2, '0') + '-';
  cells.forEach(c => {
    const n = count[month + String(parseInt(c.textContent.replace(/\D/g, ''), 10)).padStart(2, '0')];
    if (!n || c.querySelector('.ph, .grains')) return;
    const pile = document.createElement('span');
    pile.className = 'grains';
    pile.innerHTML = '<i></i>'.repeat(Math.min(21, Math.ceil(n / 3)));   // one grain for about three photos
    pile.setAttribute('aria-label', '사진 ' + n + '장');
    c.appendChild(pile);
  });
}

// where the day was spent sits beside the date, and the menu takes its place below
function swapPlace(a) {
  const head = a.querySelector('#half h2.dayhd'), dots = head?.querySelector('#dots'), place = a.querySelector('#half .ttl .plc');
  if (!dots || !place) return;
  const row = place.parentElement;
  head.appendChild(place);
  row.appendChild(dots);
  row.classList.add('dotsrow');
}

// opening the diary from its first lines: the small pictures come to the top, and a faint line shows where to read on
let reading = null;
const inked = t => t.replace(/\s/g, '').length;
function readOn(p) {
  const node = p.firstChild, bottom = p.getBoundingClientRect().bottom + 1, r = document.createRange();
  let lo = 0, hi = node ? node.length : 0;
  while (lo < hi) {                                          // the last letter that fits in the five lines
    const mid = (lo + hi) >> 1;
    r.setStart(node, mid); r.setEnd(node, mid + 1);
    r.getBoundingClientRect().bottom <= bottom ? lo = mid + 1 : hi = mid;
  }
  reading = { k: sel, seen: node && lo < node.length ? inked(node.data.slice(0, lo)) : 0 };
  calY = scrollY;                                            // back returns to the same spot on the calendar
  go('full', sel);
}
function arrive() {
  if (!reading || view != 'full' || sel != reading.k) return;
  const top = $('#app .thumbs') || $('#app .when');
  if (top) scrollTo(0, Math.max(0, top.getBoundingClientRect().top + scrollY - 10));
}
function readMark() {
  const was = reading;
  reading = null;
  if (!was || !was.seen || view != 'full' || sel != was.k) return;
  const walk = document.createTreeWalker($('#app .paper') || document.createElement('i'), NodeFilter.SHOW_TEXT);
  let left = was.seen, node;
  while ((node = walk.nextNode())) {
    for (let i = 0; i < node.length; i++) {
      if (/\s/.test(node.data[i]) || --left) continue;
      const r = document.createRange();
      r.setStart(node, i); r.setEnd(node, i + 1);
      const at = r.getBoundingClientRect(), box = $('#app .paper').getBoundingClientRect(), line = document.createElement('div');
      line.id = 'readmark';
      line.style.cssText = 'top:' + (at.bottom + scrollY + 2) + 'px;left:' + box.left + 'px;width:' + box.width + 'px';
      $('#readmark')?.remove();
      document.body.appendChild(line);
      line.animate([{ opacity: 0 }, { opacity: .3, offset: .2 }, { opacity: .3, offset: .6 }, { opacity: 0 }], { duration: 1000, fill: 'forwards' })
        .onfinish = () => line.remove();
      return;
    }
  }
}

// everything about the day goes on one rounded sheet, the other days on a second one
function sheets(a) {
  if ($('#entry')) return;
  const entry = document.createElement('div'), week = a.querySelector(':scope>.week'), rest = $('#cl');
  entry.id = 'entry';
  [...a.children].filter(e => e != week && e != rest).forEach(e => entry.appendChild(e));
  week ? week.after(entry) : a.prepend(entry);
  if (rest) {
    const line = document.createElement('div');
    line.className = 'sep';
    entry.after(line, rest);
  }
}

// year summary: how many days of each month have a diary, in place of the small calendars
function yearBars(a) {
  const small = a.querySelector('.g.yr');
  a.querySelectorAll('.m').forEach(e => { if (e.textContent.trim().startsWith('초록은') || /안 쓴 날$/.test(e.textContent.trim())) e.remove(); });
  // the pills stand apart by themselves, so the commas between them go
  a.querySelectorAll('.sit').forEach(e => { if (e.nextSibling && e.nextSibling.nodeType == 3 && e.nextSibling.textContent.trim() == ',') e.nextSibling.remove(); });
  a.querySelector('input[aria-label="이 해의 큰 일"]')?.style.setProperty('display', 'none');   // the box stays (the summary hangs on it), unseen
  a.querySelectorAll('#sml > div > span:first-child').forEach(e => { if (e.lastChild?.nodeType == 3) e.lastChild.remove(); });
  fitYear();
  if (!small) return;
  const y = ym[0], count = Array(12).fill(0);
  Object.keys(days).forEach(k => { if (k.startsWith(y + '-') && written(k)) count[+k.slice(5, 7) - 1]++; });
  const top = Math.max(1, ...count), box = document.createElement('div');
  box.id = 'bars';
  box.innerHTML = '<h2>월별 일기 · ' + count.reduce((p, q) => p + q, 0) + '일</h2><div class="row12">' + count.map((n, m) =>
    '<button aria-label="' + (m + 1) + '월 ' + n + '일"><div class="bar"><b>' + (n || '') + '</b><i style="height:' + (n ? Math.max(4, Math.round(n / top * 108)) : 0) + 'px"></i></div><span>' + (m + 1) + '월</span></button>').join('') + '</div>';
  box.querySelectorAll('button').forEach((b, m) => b.onclick = () => mo(m));
  small.replaceWith(box);
}

// smaller letters until December is on the screen too
function fitYear() {
  const list = $('#sml'), nav = document.querySelector('nav');
  if (!list || !list.children.length || list.querySelector('.sall')) return;   // an opened month is meant to be long
  const room = nav ? Math.min(nav.getBoundingClientRect().top, innerHeight) : innerHeight;
  for (let size = 13; size >= 9.5; size -= .5) {
    list.style.fontSize = size + 'px';
    if (list.getBoundingClientRect().bottom + scrollY <= room - 4) break;
  }
}

/* ---------- 전체 사진: 두 손가락으로 확대, 일기 보기 ---------- */
function zoomable(v) {
  const s = v.querySelector('.strip');
  let z = 1, tx = 0, ty = 0, img = null, from = null;
  const apply = () => {
    if (z <= 1.02) { z = 1; tx = ty = 0; }
    const w = s.clientWidth * (z - 1) / 2, h = s.clientHeight * (z - 1) / 2;
    tx = Math.max(-w, Math.min(w, tx)); ty = Math.max(-h, Math.min(h, ty));
    if (img) img.style.transform = z > 1 ? 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')' : '';
    s.style.overflowX = z > 1 ? 'hidden' : 'auto';             // a zoomed photo moves instead of turning the page
  };
  const two = t => ({ d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
  const begin = e => {
    if (e.touches.length > 1) from = { pinch: two(e.touches), z, tx, ty };
    else if (z > 1) from = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty };
    else from = null;
  };
  v.addEventListener('touchstart', e => {
    const page = e.target.closest && e.target.closest('.pg');
    if (!page) return;
    const now = page.querySelector('img');
    if (now !== img) { if (img) img.style.transform = ''; img = now; z = 1; tx = ty = 0; }
    begin(e);
    if (from) e.stopPropagation();                             // no swipe-down closing while zooming
  }, { capture: true, passive: true });
  v.addEventListener('touchmove', e => {
    if (!from) return;
    e.preventDefault(); e.stopPropagation();
    if (from.pinch && e.touches.length > 1) {
      const now = two(e.touches), box = s.getBoundingClientRect(), cx = box.left + box.width / 2, cy = box.top + box.height / 2;
      z = Math.max(1, Math.min(5, from.z * now.d / from.pinch.d));
      tx = now.x - cx - (from.pinch.x - cx - from.tx) * z / from.z;
      ty = now.y - cy - (from.pinch.y - cy - from.ty) * z / from.z;
    } else if (!from.pinch) { tx = from.tx + e.touches[0].clientX - from.x; ty = from.ty + e.touches[0].clientY - from.y; }
    apply();
  }, { capture: true, passive: false });
  v.addEventListener('touchend', e => {
    if (!from) return;
    e.stopPropagation();
    apply();
    if (e.touches.length) begin(e); else from = null;
  }, { capture: true, passive: true });
  s.addEventListener('wheel', e => {                           // a mouse on a mirrored screen
    const page = e.target.closest('.pg');
    if (!page) return;
    e.preventDefault();
    if (page.querySelector('img') !== img) { img = page.querySelector('img'); z = 1; tx = ty = 0; }
    z = Math.max(1, Math.min(5, z * (e.deltaY < 0 ? 1.2 : 1 / 1.2)));
    apply();
  }, { passive: false });
}
const viewer0 = viewer;
viewer = function (list, start, day) {
  viewer0(list, start, day);
  const v = $('#viewer');
  if (!v) return;
  zoomable(v);
  if (list.some(x => x.pick != null)) pickBar(v, list);
  const bar = v.querySelector('#vc').parentElement, k = day || sel;
  bar.classList.add('foot');
  if (days[k]) {
    const b = document.createElement('button');
    b.id = 'vfull'; b.textContent = '일기 보기'; b.hidden = view == 'edit' || view == 'all';
    b.onclick = () => {
      closeViewer();
      if (view == 'full' && sel == k) { render(); return; }
      stack.push([view, sel]); go('full', k);
    };
    bar.appendChild(b);
  }
};

// choosing on the full screen: what was chosen floats at the bottom, with the way to write next to it
function pickBar(v, list) {
  const box = document.createElement('div');
  box.id = 'vpicks';
  box.innerHTML = '<div class="got"></div>' + (view == 'cal' ? '<button class="go only" aria-label="사진만 등록">사진만</button>' : '') +
    (picks.temp ? '<button class="go" aria-label="추억하기">추억<br>하기</button>' : picks.desk ? '<button class="go" aria-label="선택 완료">완료</button>' : '<button class="go" aria-label="일기 쓰기">일기<br>쓰기</button>');
  const got = box.querySelector('.got'), strip = v.querySelector('.strip');
  const draw = () => {
    const before = box.hidden ? 0 : box.offsetWidth;
    got.innerHTML = '';
    box.hidden = !picks.size;                     // nothing chosen, nothing on screen
    const off = v.querySelector('#voff'); if (off) off.hidden = !picks.size;
    v.classList.toggle('picking', !!picks.size);
    [...picks].forEach((id, n) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', n + 1 + '번째로 고른 사진');
      const one = list.find(x => x.pick === id);
      b.innerHTML = '<img alt="" src="' + (one ? one.src.replace('s=2560', 's=400') : '/media/' + id + '?s=400') + '">';
      b.onclick = () => { const at = list.findIndex(x => x.pick === id); if (at >= 0) strip.scrollLeft = at * strip.clientWidth; };
      got.appendChild(b);
    });
    if (box.hidden) return;
    fitGot(got, picks.size, Math.min(innerWidth, v.clientWidth || innerWidth) - 20 - 40 - 6 - 16 - (only ? 46 : 0));
    const after = box.offsetWidth;
    if (before && Math.abs(after - before) > 2)
      box.animate([{ width: before + 'px' }, { width: after + 'px' }], { duration: 220, easing: 'cubic-bezier(.22,1,.36,1)' });
    else if (!before) box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
  };
  const vp = v.querySelector('#vp'), off = document.createElement('button');
  off.id = 'voff'; off.textContent = '선택 해제';
  vp.before(off);                                 // left of the number
  off.onclick = () => {
    if (picks.clear) picks.clear(); else [...picks].forEach(id => picks.delete(id));
    const x = list[Math.round(strip.scrollLeft / strip.clientWidth)];
    if (x && x.pick != null) mark(vp, x.pick);
    draw();
  };
  vp.addEventListener('click', () => setTimeout(draw));
  // wherever pictures are being chosen, the whole photo is the mark: a tap chooses it, another lets it go
  v.addEventListener('click', e => {
    if (!e.target.closest('.pg') || vp.hidden) return;
    e.stopPropagation();
    vp.click();
  }, true);
  const only = box.querySelector('.only');
  if (only) only.onclick = () => { closeViewer(); render(); $('#app button[data-a=only]')?.click(); };
  box.querySelector('.go:not(.only)').onclick = () => {
    const at = view;
    closeViewer();
    if (picks.temp) return picks.write();
    if (picks.desk) return at == 'all' ? back() : render();
    render();                                    // the page under it takes in what was chosen
    const write = at == 'all' ? $('#wr') : $('#app button[data-a=write]');
    write?.click();
  };
  ['touchstart', 'touchmove', 'touchend'].forEach(n => box.addEventListener(n, e => e.stopPropagation()));
  v.appendChild(box);
  draw();
}

/* ---------- 일기 쓰기: 잘 나온 사진 두 줄 ---------- */
const scores = {}, asked_ = new Set();
const rated0 = window.rated;
window.rated = function (k, list) {
  if (list) scores[k] = list;
  if (rated0) rated0(k, list);
  if (view == 'edit' && sel == k) goodPhotos($('#app'));
};
// one grid for the day's pictures, chosen the way the calendar does it: round marks, numbered in order
let adding = Promise.resolve(), waiting_ = 0, desk = null;
const keyOf = p => p.id || p.u;
// two rows of smaller pictures once one row is full
function fitGot(got, n, room) {
  const one = Math.max(1, Math.floor((room + 4) / 44));
  let cols = n, size = 40;
  if (n > one) { cols = Math.ceil(n / 2); size = Math.max(24, Math.min(32, Math.floor((room + 4) / cols) - 4)); }
  cols = Math.min(cols, Math.floor((room + 4) / (size + 4)));
  got.style.setProperty('--s', size + 'px'); got.style.setProperty('--cols', cols);
  got.scrollTop = got.scrollHeight;
}
// the nearest day before or after `date` that has pictures
function dayBeside(date, dir) {
  const counts = photoCounts(), has = d => { const j = PH(d); return j != 'null' && j != '[]'; };
  let list = Object.keys(counts).filter(d => dir < 0 ? d < date : d > date && d <= TODAY).sort();
  if (dir < 0) list.reverse();
  if (!Object.keys(counts).length)                   // not counted yet: look a month either way
    for (let i = 1; i <= 31; i++) {
      const t = new Date(date + 'T12:00'); t.setDate(t.getDate() + dir * i);
      const d = t.toLocaleDateString('sv');
      if (d <= TODAY) list.push(d);
    }
  return list.find(has) || null;
}
// `full`: every picture of the day, on its own page
// `temp`: only looking (from the moments) — nothing enters the diary until 일기 쓰기 is pressed
function goodPhotos(a, full, temp) {
  const k = sel;
  const old = full ? a.querySelector('.g.rp') : a.querySelector('.mg:not(#good), .th.ed'), add = full ? null : old?.querySelector('.add');
  if (old?.nextElementSibling?.classList.contains('mbar')) old.nextElementSibling.remove();
  if (old?.nextElementSibling && /길게/.test(old.nextElementSibling.textContent)) old.nextElementSibling.remove();
  old?.remove();
  $('#good')?.remove(); $('#goodbar')?.remove(); $('#pagepicks')?.remove();
  if (full) { $('#wr')?.remove(); a.querySelector('p.m')?.remove(); }

  if (!desk || desk.k != k || desk.temp != !!temp) desk = { k, temp: !!temp, stash: new Map(), want: [], shown: [] };
  const d = days[k] || { ph: [] };
  d.ph.forEach(p => desk.stash.set(keyOf(p), p));
  // number 1 is the cover
  if (!waiting_ && !temp) desk.want = mine(d).map(x => keyOf(d.ph[x.cover]));
  const inDiary = key => !!temp && d.ph.some(p => keyOf(p) === key);

  const j = window.Android && Android.photos ? PH(k) : 'null', all = j == 'null' ? [] : JSON.parse(j);
  const max = full ? all.length : Math.min(14, all.length);
  let ids = scores[k] && window.choosePhotos ? choosePhotos(scores[k].filter(p => all.includes(p.id)), max) : [];
  for (let i = 0; ids.length < max && i < all.length; i++) {   // fill up evenly over the day
    const id = all[Math.floor(i * all.length / max)];
    if (!ids.includes(id)) ids.push(id);
  }
  for (const id of all) if (ids.length < max && !ids.includes(id)) ids.push(id);
  if (all.length && !scores[k] && window.Android && Android.rate && !asked_.has(k)) { asked_.add(k); Android.rate(k); }
  // the day's order, so a picture stays where it is when it is chosen
  const at = key => { const n = all.indexOf(key); return n < 0 ? all.length : n; };
  // the whole-day page can be opened up to the days before and after
  const sections = [];
  let keys;
  if (full) {
    if (!desk.days) desk.days = [k];
    const seen = new Set();
    desk.days.sort().forEach(day => {
      const got = day == k ? all : JSON.parse(PH(day) == 'null' ? '[]' : PH(day));
      got.forEach(id => seen.add(id));
      sections.push({ day, list: got });
    });
    const own = sections.find(x => x.day == k);      // chosen pictures from elsewhere stay with this day
    own.list = own.list.concat([...desk.stash.keys()].filter(key => !seen.has(key)));
    keys = sections.flatMap(x => x.list);
  } else keys = [...new Set([...ids, ...desk.stash.keys()])].sort((x, y) => at(x) - at(y));
  const src = (key, size) => typeof key == 'number' ? '/media/' + key + '?s=' + size : desk.stash.get(key)?.u || '';

  const box = document.createElement('div');
  box.id = 'good';
  const tools = document.createElement('div');
  tools.id = 'goodbar'; tools.className = 'mbar';
  tools.innerHTML = (full ? '<button class="bk">← 돌아가기</button>' : '') + '<button class="clr_">선택 해제</button>' +
    (temp ? '<span class="ask_">이날은 어떤 기억으로 남아 있나요?</span><button class="wr_">추억하기</button>' : '');
  if (full) box.className = 'all';
  const dock = document.createElement('div');       // what is chosen, floating at the bottom
  dock.id = 'pagepicks';
  dock.innerHTML = '<div class="got"></div>' + (temp ? '<button class="go" aria-label="추억하기">추억<br>하기</button>' : '<button class="go" aria-label="선택 완료">완료</button>');
  // from the moments: the chosen pictures go in only now, then on to writing
  const write = async () => {
    const want = [...desk.want], got = [];
    dock.querySelector('.go').disabled = true;
    for (const key of want) {
      try {
        const one = await shrink(await (await fetch('/media/' + key + '?s=1280')).blob());
        if (one) got.push({ ...one, id: key });
      } catch (e) {}
    }
    if (got.length < want.length) alert('사진 ' + (want.length - got.length) + '장을 가져오지 못했어요');
    if (got.length) { const old = days[k] || { ph: [] }; days[k] = { ...old, ph: old.ph.concat(got) }; save(k); }
    desk = null;
    go('edit', k);
  };
  dock.querySelector('.go').onclick = () => temp ? write() : back();
  if (temp) {
    tools.querySelector('.wr_').onclick = write;
  }

  const off = tools.querySelector('.clr_');
  const lead = document.createElement('button');    // press it, then a picture: that one becomes number 1
  lead.className = 'lead_'; lead.textContent = '대표 사진';
  const leading = on => { desk.lead = on; lead.classList.toggle('picking_', on); lead.setAttribute('aria-pressed', on); };
  lead.onclick = () => leading(!desk.lead);
  const makeLead = key => {
    leading(false);
    desk.want = [key, ...desk.want.filter(x => x !== key)];
    apply();
  };
  const paint = () => {
    box.querySelectorAll('.ptile').forEach(b => {
      const n = desk.want.indexOf(keys[b.dataset.i]), c = b.querySelector('.ck');
      if (!c) return;
      b.classList.toggle('on', n >= 0);
      c.classList.toggle('on', n >= 0);
      c.textContent = n >= 0 ? n + 1 : '';
      c.setAttribute('aria-checked', n >= 0);
    });
    off.hidden = !desk.want.some(key => typeof key == 'number');
    tools.hidden = !full && off.hidden;
    if (!full) return;
    const got = dock.querySelector('.got');
    got.innerHTML = desk.want.map(key => '<button><img alt="" src="' + src(key, 400) + '"></button>').join('');
    got.querySelectorAll('button').forEach((b, n) => b.onclick = () => box.querySelector('[data-i="' + keys.indexOf(desk.want[n]) + '"]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    dock.hidden = !desk.want.length;
    fitGot(got, desk.want.length, Math.min(innerWidth, 480) - 20 - 40 - 6 - 16);
  };
  // what is chosen goes into the diary, one change at a time so no tap is lost
  const apply = () => {
    const mineNow = desk;
    paint();
    if (temp) return;
    waiting_++;
    adding = adding.then(async () => {
      for (const key of [...mineNow.want]) {
        if (mineNow.stash.has(key)) continue;
        try {
          const got = await shrink(await (await fetch('/media/' + key + '?s=1280')).blob());
          if (!got) throw 0;
          mineNow.stash.set(key, { ...got, id: key });
        } catch (e) { mineNow.want = mineNow.want.filter(x => x !== key); alert('사진을 가져오지 못했어요'); }
      }
      const now = days[k] || { ph: [] };
      days[k] = { ...now, ph: mineNow.want.map(key => mineNow.stash.get(key)).filter(Boolean), cover: 0 };
      save(k);
    }).catch(() => {}).then(() => {
      if (--waiting_ || view != 'edit' || sel != k) return;          // the whole-day page is already right
      if (/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return paint();   // never take the keyboard away
      const y = scrollY; render(); scrollTo(0, y);
    });
  };
  const chosen = {                                   // what the full screen's mark reads and changes
    has: key => desk.want.includes(key),
    add: key => { if (!desk.want.includes(key)) { desk.want.push(key); apply(); } },
    delete: key => {
      if (typeof key != 'number' && !confirm('갤러리에서 다시 가져올 수 없는 사진이에요. 일기에서 뺄까요?')) return;
      desk.want = desk.want.filter(x => x !== key); apply();
    },
    get size() { return desk.want.length; },
    *[Symbol.iterator]() { yield* desk.want; }
  };
  chosen.clear = () => { desk.want = desk.want.filter(key => typeof key != 'number'); apply(); };
  chosen.desk = true;
  if (temp) { chosen.temp = true; chosen.write = write; }
  off.onclick = chosen.clear;
  if (full) tools.querySelector('.bk').onclick = () => back();

  keys.forEach((key, i) => {
    const b = document.createElement('div');
    b.className = 'ptile'; b.dataset.i = i; b.setAttribute('role', 'button'); b.setAttribute('aria-label', '사진 크게 보기');
    b.innerHTML = '<img loading="lazy" alt="사진" src="' + src(key, 400) + '">' +
      (inDiary(key) ? '<em>담김</em>' : '<span class="ck" role="checkbox" aria-label="사진 고르기"></span>');
    // the circle is no target of its own: a finger's tap would be pulled onto it from all over the picture
    b.onclick = e => {
      if (!full && desk.lead) return makeLead(key);
      const r = b.getBoundingClientRect(), corner = full ? 36 : 24;
      if (!inDiary(key) && e.clientX > r.right - corner && e.clientY < r.top + corner) return chosen.has(key) ? chosen.delete(key) : chosen.add(key);
      picks = chosen;
      viewer(keys.map(x => ({ src: src(x, 2560), id: typeof x == 'number' ? x : undefined, pick: inDiary(x) ? null : x })), i);
    };
    box.appendChild(b);
  });
  if (full) {
    const tiles = [...box.children];
    const more = (dir, date) => {
      const day = dayBeside(date, dir);
      if (!day) return null;
      const b = document.createElement('button');
      b.className = 'more_'; b.textContent = dir < 0 ? '이전 사진' : '다음 사진';
      b.setAttribute('aria-label', dir < 0 ? '전날 사진 더 보기' : '다음 날 사진 더 보기');
      b.onclick = () => {
        const mark = () => box.isConnected ? null : $('#good [data-day="' + date + '"]');
        const before = ($('#good [data-day="' + date + '"]') || box).getBoundingClientRect().top;
        desk.days.push(day);
        goodPhotos($('#app'), true);
        if (dir < 0) scrollBy(0, (mark()?.getBoundingClientRect().top ?? before) - before);
      };
      return b;
    };
    let n = 0;
    const up = more(-1, sections[0].day), down = more(1, sections[sections.length - 1].day);
    if (up) box.appendChild(up);
    sections.forEach(x => {
      if (sections.length > 1) {
        const h = document.createElement('h3');
        h.dataset.day = x.day; h.textContent = fullDate(x.day);
        box.appendChild(h);
      }
      x.list.forEach(() => box.appendChild(tiles[n++]));
    });
    if (down) box.appendChild(down);
  }
  if (add) { add.textContent = '＋ 사진'; box.appendChild(add); }
  if (!full) {                                      // both buttons on the last row of pictures
    const row = document.createElement('div');
    row.className = 'acts';
    row.append(lead, off);
    box.appendChild(row);
    leading(!!desk.lead);
    paint();
    return a.prepend(box);
  }
  paint();
  // the gallery and Google Photos buttons are not wanted here
  a.querySelectorAll('button').forEach(b => { if (!b.closest('#good') && /갤러리|구글 포토|다른 날짜/.test(b.textContent)) b.remove(); });
  const head = a.querySelector('h2');
  if (head) head.after(tools, box); else a.prepend(tools, box);
  a.appendChild(dock);
  paint();                                          // measured again now that it is on the page
}

/* ---------- 달력 ↔ 일기: 한 화면처럼 이어지는 움직임 ---------- */
// the parts that are the same thing on both screens get the same name, so they travel and grow instead of switching
let tagged = [];
function name_(el, n) { if (el) { el.style.viewTransitionName = n; tagged.push(el); } }
function untag() { tagged.forEach(e => e.style.viewTransitionName = ''); tagged = []; }
function tag() {
  untag();
  const a = $('#app'), d = days[sel] || {}, cover_ = d.cover || 0;
  if (view == 'cal') {
    const grid = a.querySelector('.g.cal'), now = grid && grid.querySelector('.d.s');
    if (now) {
      const cells = [...grid.children], at = cells.indexOf(now), from = at - at % 7;
      cells.slice(from, from + 7).forEach((c, n) => name_(c, 'vt-d' + n));
      name_(grid, 'vt-grid');
    }
    [...a.querySelectorAll('#dp .mg .ptile')].slice(0, Math.min((d.ph || []).length, 7))
      .forEach((t, i) => name_(t, i == cover_ ? 'vt-hero' : 'vt-p' + i));
    name_(a.querySelector('#half h2.dayhd'), 'vt-date');
    name_(a.querySelector('#half .ttl'), 'vt-title');
    name_(a.querySelector('#half .dbox:not(.ai)'), 'vt-text');
  } else if (view == 'full') {
    a.querySelectorAll('.week .wk > *').forEach((c, n) => name_(c, 'vt-d' + n));
    name_(a.querySelector('.reel'), 'vt-hero');
    const list = d.ph && d.ph.length ? mine(d) : [];
    a.querySelectorAll('.thumbs button').forEach((b, n) => { const i = list[n]?.cover; if (i != null && i != cover_ && i < 7) name_(b, 'vt-p' + i); });
    name_(a.querySelector('.when'), 'vt-date');
    name_(a.querySelector('#entry h1'), 'vt-title');
    name_(a.querySelector('#entry .paper'), 'vt-text');
  }
}
let moving = null;
// closing lands on the day being read, so that its week is the one that unfolds
function landOn() { ym = [+sel.slice(0, 4), +sel.slice(5, 7) - 1]; if (stack.length && stack[stack.length - 1][0] == 'cal') stack[stack.length - 1][1] = sel; }
function morph(change, kind) {
  if (!document.startViewTransition) { change(); arrive(); readMark(); return; }
  const root = document.documentElement;
  root.dataset.move = kind;
  if (kind == 'swap' || kind == 'pop') untag(); else tag();
  const t = document.startViewTransition(async () => {
    untag();
    change();
    arrive();
    if (kind != 'swap' && kind != 'pop') tag();
    // the big photo should be there when it starts to grow, but never make a tap wait for it
    const img = $('.reel .strip')?.children[shown.i];
    if (img) { img.loading = 'eager'; await Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 30))]); }
  });
  moving = t;
  t.ready.catch(() => {});                                     // a quick second tap skips the first motion
  t.finished.finally(() => { if (moving != t) return; moving = null; untag(); delete root.dataset.move; readMark(); });
}
// any button that changes the whole screen: the new screen springs out of that button
let tap = null;
document.addEventListener('click', e => {
  const el = e.target.closest?.('button,[role=button],.card,.dli,[onclick],label,img') || e.target;
  if (el.getBoundingClientRect) tap = { el, box: el.getBoundingClientRect(), at: Date.now() };
}, true);
const fresh = () => tap && Date.now() - tap.at < 4000 ? tap : null;   // fetching pictures may come in between
// these screens are filled in by the code right after the change, so they must be there at once
const atOnce = (v, el) => ['hits', 'find', 'pics', 'tripv'].includes(v) || v == 'cal' && !el.closest('nav') && !/작성 완료|돌아가기/.test(el.textContent);
const originOf = box => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
function grow(el, box) {
  const at = originOf(box), r = el.getBoundingClientRect();
  el.style.transformOrigin = at.x - r.left + 'px ' + (at.y - r.top) + 'px';
  const run = el.animate([{ transform: 'scale(.3)', opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'scale(1)', opacity: 1 }],
    { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
  run.onfinish = run.oncancel = () => el.style.transformOrigin = '';
}
// layers that cover the whole page grow out of what was tapped as well
new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
  const t = fresh();
  if (t && n.isConnected && ['viewer', 'card', 'weeks'].includes(n.id) && Date.now() - t.at < 600) grow(n, t.box);
}))).observe(document.body, { childList: true });
function pop(box, change) {
  const st = document.documentElement.style, at = originOf(box);
  st.setProperty('--px', at.x + 'px'); st.setProperty('--py', at.y + 'px');
  morph(change, 'pop');
}
const goStill = go;
go = function (v, k) {
  const kind = view == 'cal' && v == 'full' ? 'open' : view == 'full' && v == 'cal' ? 'close' : view == 'full' && v == 'full' && k && k != sel ? 'swap' : '';
  const t = fresh();
  tap = null;
  if (t && !kind && v != view && !$('#viewer')) {
    if (!atOnce(v, t.el)) return pop(t.box, () => goStill(v, k));
    goStill(v, k);
    grow($('#app'), t.box);
    return;
  }
  if (!kind || $('#viewer')) return goStill(v, k);
  morph(() => { if (kind == 'close') { if (k) sel = k; landOn(); } goStill(v, k); }, kind);
};
const backStill = back;
back = function () {
  const from = stack[stack.length - 1];
  if ($('#viewer') || $('#card') || $('#weeks') || del || gone) return backStill();
  if (view != 'full' || (from && from[0] != 'cal')) {
    const t = fresh();
    tap = null;
    if (!t || view == 'cal' || $('#trip') || ['pics', 'tripv'].includes(view)) return backStill();
    pop(t.box, backStill);
    return true;
  }
  morph(() => { landOn(); backStill(); }, 'close');
  return true;
};

/* ---------- 떠 있는 검색창 ---------- */
// the search button keeps the page as it is and floats a half-height search over it; the answer stays until the next search
let asked_q = '', backTo = null, listAt = 0;
const shut = () => { const p = $('#fsearch'); if (!p) return false; if (p.dataset.going) { p.remove(); return false; } listAt = p.querySelector('.res').scrollTop; p.remove(); return true; };
// closing by hand: the panel goes back into the button it came out of
let homeBox = null;
function fold() {
  const p = $('#fsearch');
  if (!p || p.dataset.going) return shut();
  listAt = p.querySelector('.res').scrollTop;
  p.dataset.going = 1;
  p.style.pointerEvents = 'none';
  p.querySelector('input').blur();
  const pane = p.querySelector('.pane'), r = pane.getBoundingClientRect();
  const nav = [...document.querySelectorAll('nav button, nav a')].find(b => b.textContent.trim() == '검색');
  const box = nav ? nav.getBoundingClientRect() : homeBox;
  if (box) { const at = originOf(box); pane.style.transformOrigin = at.x - r.left + 'px ' + (at.y - r.top) + 'px'; }
  p.animate([{ background: '#0006' }, { background: '#0000' }], { duration: 260, fill: 'forwards' });
  pane.animate([{ transform: 'scale(1)', opacity: 1 }, { opacity: .9, offset: .55 }, { transform: 'scale(.08)', opacity: 0 }],
    { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => p.remove();
  setTimeout(() => p.remove(), 400);
  return true;
}
function paintResults() {
  const box = $('#fsearch .res');
  if (!box) return;
  const x = TK.log[0], note = t => '<p class="m">' + t + '</p>';
  $('#fsearch .go').disabled = !!TK.busy;
  let h = TK.busy ? note('⏳ ' + esc(TK.busy)) : TK.err ? note(esc(TK.err)) : '';
  let found = [];
  if (x) {
    found = events(x);
    h += '<p class="said">' + esc(x.a) + '</p>' + found.map((g, i) => {
      const k = [...g.set].sort().find(k => days[k]?.ph?.length || shotIds(k).length) || g.s;
      const d = days[k], shot = !d?.ph?.length && shotIds(k)[0];
      const pic_ = d?.ph?.length ? bg(cover(d)) : shot ? '--c:url(/media/' + shot + '?s=256)' : '';
      const text = g.ai.length ? [...new Set(g.ai)].join(' ') : g.diary[0] || g.cal[0] || (g.shots ? g.words.join(', ') + ' · 사진' : '') || d?.title || '';
      return '<button class="hit" data-i="' + i + '" data-d="' + k + '">' + (pic_ ? '<i style="' + esc(pic_) + '"></i>' : '') +
        '<div><small>' + (g.s == g.e ? g.s : g.s + ' ~ ' + g.e) + '</small><span>' + esc(text) + '</span></div></button>';
    }).join('');
    if (x.free) h += '<p style="text-align:right"><button class="more">AI에게도 물어보기</button></p>';
    if (!found.length && !x.free) h += note('일기와 사진 정보에서는 못 찾았어요.');
  }
  const pane = box.parentElement, before = pane.offsetHeight;
  box.innerHTML = h;
  const after = pane.offsetHeight;
  if (before && pane.dataset.shown && Math.abs(after - before) > 2)
    pane.animate([{ height: before + 'px' }, { height: after + 'px' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
  pane.dataset.shown = 1;
  box.querySelectorAll('.hit').forEach(b => b.onclick = () => openHit(b));
  const more = box.querySelector('.more');
  if (more) more.onclick = () => askMe(x.q, true);
}
const show0_ = tkShow;
tkShow = function () { show0_(); paintResults(); };
function openPanel(sprung) {
  const was = $('#fsearch');
  if (was) { if (!was.dataset.going) return; was.remove(); }
  if (sprung) homeBox = sprung;
  const over = document.createElement('div');
  over.id = 'fsearch';
  over.innerHTML = '<div class="pane" style="min-height:' + Math.round(innerHeight * .25) + 'px;max-height:' + Math.round(innerHeight * .8) + 'px"><div class="bar_"><input aria-label="검색" placeholder="검색" enterkeyhint="search"><button class="go">검색</button><button class="clr" aria-label="검색 초기화">🔄</button></div>' +
    '<p class="how">날짜, 장소, 있었던 일을 말하듯 적어보세요.<br>예: 작년 여름 바다 · 동물원 간 날 · 시우가 아팠던 날<br><small>AI가 답할 때는 질문과 관련 일기 내용이 OpenAI로 전송돼요.</small></p><div class="res"></div></div>';
  const input = over.querySelector('input');
  input.value = asked_q;
  const run = () => {
    const q = input.value.trim();
    if (!q || TK.busy) return;
    asked_q = q; listAt = 0; input.blur(); TK.err = '';
    askMe(q);
  };
  over.querySelector('.go').onclick = run;
  over.querySelector('.clr').onclick = () => {
    if (TK.busy) return;
    asked_q = ''; listAt = 0; input.value = ''; TK.err = ''; TK.log.length = 0;
    paintResults();
    input.focus();
  };
  input.onkeydown = e => { if (e.key == 'Enter') run(); };
  over.onclick = e => { if (e.target == over) fold(); };
  ['touchstart', 'touchend'].forEach(n => over.addEventListener(n, e => e.stopPropagation()));
  document.body.appendChild(over);
  paintResults();
  over.querySelector('.res').scrollTop = listAt;
  const card_ = over.querySelector('.pane');
  if (sprung) grow(card_, sprung);
  else card_.animate([{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' });
}
function openHit(b) {
  const k = b.dataset.d, from = b.getBoundingClientRect();
  backTo = { view, sel, ym: [...ym], y: scrollY, depth: stack.length };
  tap = null;
  shut();
  pop(from, () => goInner('full', k));
}
const goInner = go;
go = function (v, k) {
  if (v == 'srch' && !$('#viewer')) {
    const open = $('#fsearch');
    if (open && !open.dataset.going) { tap = null; return fold(); }   // the same button puts it away
    const t = fresh();
    tap = null;
    backTo = null;
    return openPanel(t?.box);
  }
  if (v != 'full') backTo = null;
  shut();
  return goInner(v, k);
};
const backInner = back;
back = function () {
  const open = $('#fsearch');
  if (open && !open.dataset.going) return fold();
  if (backTo && view == 'full' && !$('#viewer') && !$('#card') && !$('#weeks') && !del && !gone) {
    const to = backTo;
    backTo = null;
    morph(() => { view = to.view; sel = to.sel; ym = to.ym; stack.length = to.depth; render(); scrollTo(0, to.y); openPanel(); }, 'swap');
    return true;
  }
  return backInner();
};

// some setups also send the system's back key for the same click: act once
let mouseAt = 0, keyAt = 0;
const backAll = back;
back = function () { if (Date.now() - mouseAt < 500) return true; keyAt = Date.now(); return backAll(); };
addEventListener('mousedown', e => { if (e.button == 3) e.preventDefault(); }, true);
addEventListener('mouseup', e => {
  if (e.button != 3) return;
  e.preventDefault();
  if (Date.now() - keyAt < 500) return;
  mouseAt = Date.now();
  backAll();
}, true);

// a PC keyboard (screen mirroring): Esc goes back as well
addEventListener('keydown', e => {
  if (e.key != 'Escape' || e.repeat) return;
  e.preventDefault();
  if (Date.now() - keyAt < 500) return;
  mouseAt = Date.now();
  backAll();
}, true);

const prev = render;
render = function () {
  const chooser = picks?.desk ? picks : null;
  if (chooser && view == 'all') picks = new Set();
  prev();
  if (chooser) picks = chooser;
  const a = $('#app');
  a.classList.remove('read', 'photos');
  if (del && (view != 'full' || delDay != sel)) del = null;
  if (view != 'full' || otherDay != sel) { otherGone = null; otherDay = sel; }
  if (view == 'cal') {
    dateLine(a); swapPlace(a); dayBoxes(a); writeHere(a); monthList(a);
    const d0 = days[sel], tiles = a.querySelectorAll('#dp .mg .ptile');   // the cover, four tiles big
    if (d0?.ph?.length > 1 && tiles.length >= d0.ph.length) tiles[d0.cover || 0]?.classList.add('main');
    grains(a);
    if (!d0?.ph?.length) a.querySelector('#dp .mg')?.classList.add('rec');   // a day not written yet: big pictures to choose from
  } else if (view != 'full') gone = null;
  if (view != 'full') listFor = '';
  if (view == 'edit') { goodPhotos(a); writePage(a); }
  if (view == 'all') goodPhotos(a, true, !fromDiary());
  else if (desk) { if (desk.temp) desk = null; else desk.days = null; }

  if (view != 'edit' && desk) desk.lead = false;
  if (view == 'set') binBox(a); else binOpen = false;
  if (view == 'year') yearBars(a);
  if (view == 'mo') captions(a);
  if (view == 'set') momentSettings(a);
  if (view != 'full') { $('#weeks')?.remove(); return; }
  const d = days[sel] || { ph: [] };
  a.classList.add('read');
  if (!a.querySelector('.reel')) reel(a, d);
  else a.classList.add('photos');
  const day = $('#fg'), box = a.querySelector('.reel');
  if (day) day.onclick = () => go('dayadd', sel);
  const when = a.querySelector('.when');
  if (day && when) when.appendChild(day);
  // the heading comes first, the summary under it
  const label = [...a.querySelectorAll('p.m')].find(p => p.textContent == 'AI 한줄 요약');
  if (label) {
    let first = label;
    const summary = p => p?.matches('p:not(.m):not(.paper)') && p.textContent.trim() != (d.text || '').trim();
    while (summary(first.previousElementSibling)) first = first.previousElementSibling;
    if (first !== label) { first.before(label); label.style.marginBottom = '4px'; }
  }
  const text = d.text && [...a.querySelectorAll('p:not([class])')].find(p => p.textContent.trim() == d.text.trim());
  if (text) {
    text.classList.add('paper');
    text.style.whiteSpace = 'normal';
    // one short gap between paragraphs, however many times Enter was pressed
    text.innerHTML = d.text.trim().split(/\n[ \t\r]*(?:\n[ \t\r]*)+/).map(part =>
      part.split('\n').map(line => '<div>' + esc(line) + '</div>').join('')).join('<div class="gap"></div>');
  }
  if ((written(sel) || (d.ph && d.ph.length)) && !$('#send')) {
    const b = document.createElement('button');
    b.id = 'send'; b.textContent = '카드로 보내기';
    b.onclick = card;
    let row = a.querySelector('.editrow');
    if (!row) { row = document.createElement('div'); row.className = 'editrow'; (text || box || a.lastElementChild).after(row); }
    b.style.borderRadius = '16px';
    row.prepend(b);
  }
  others(a);
  if (!a.querySelector('.week')) strip(a);
  sheets(a);
};

// show the screen only when the diaries are read and every script has had its say
(async () => {
  const wait = ms => new Promise(ok => setTimeout(ok, ms));
  try {
    const keys = await Promise.race([new Promise((ok, no) => {
      const r = indexedDB.open('mydays', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('d');
      r.onsuccess = () => { const q = r.result.transaction('d').objectStore('d').getAllKeys(); q.onsuccess = () => ok(q.result); q.onerror = no; };
      r.onerror = no;
    }), wait(3000).then(() => [])]);
    for (let i = 0; i < 100 && keys.some(k => !(k in days)); i++) await wait(30);
    if (document.fonts) await Promise.race([document.fonts.ready, wait(250)]);
  } catch (e) {}
  window.booting = false;                        // drawn once, with every script in place
  try { render(); } finally { document.documentElement.classList.remove('boot'); }
  window.Android?.booted?.();                    // the screens came up: keep this version
})();
})();

/* ---------- 날씨 표시: 온도에 맞는 그림 (낮 최고기온 기준) ---------- */
(() => {
  const PICS = ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"];
  const TOP = [-5, 2, 9, 16, 22, 26, 32];          // highest temperature of each picture but the last
  const RE = /(☀️|⛅|🌫️|🌧️|❄️|⛈️) (-?\d+)°\/(-?\d+)°/u;
  const css = document.createElement('style');
  css.textContent = 'img.wxpic{display:inline-block!important;width:1.7em!important;height:1.7em!important;margin:0 3px 0 0!important;padding:0;aspect-ratio:1;border-radius:28%!important;vertical-align:-.5em;object-fit:cover}.wxold{display:none!important}';
  document.head.appendChild(css);
  function dress(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [];
    while (walk.nextNode()) {
      const n = walk.currentNode;
      if (RE.test(n.data) && !n.parentElement.closest('textarea,script,style')) found.push(n);
    }
    for (const n of found) {
      const m = n.data.match(RE), max = +m[2];
      const at = TOP.findIndex(t => max <= t);
      const img = document.createElement('img');
      img.className = 'wxpic'; img.alt = ''; img.src = PICS[at < 0 ? 7 : at];
      const old = document.createElement('span');  // kept unseen: other code compares the written text
      old.className = 'wxold'; old.textContent = m[1];
      const rest = n.splitText(m.index);
      rest.data = rest.data.slice(m[1].length);
      rest.before(img, old);
    }
  }
  new MutationObserver(() => dress(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });
  dress(document.body);
})();

/* ---------- 감상의 모먼트: 사진 목록을 미리 준비해 두고 바로 열기 ---------- */
(() => {
  let ready = {};
  window.SL = l => l in ready ? ready[l] : window.Android && Android.shotList ? Android.shotList(l) : 'null';
  window.gotMoments = j => {
    const got = JSON.parse(j);
    if (got[''] == 'null') return;                    // no permission yet: ask again when opened
    ready = got;
    if (view == 'mo' || (typeof MO != 'undefined' && MO && MO.length)) return;
    try {
      MO = moPick();
      MO.forEach(x => { if (x.p.u) new Image().src = x.p.u; });   // the small pictures, loaded ahead
    } catch (e) {}
  };
  const prepare = () => { if (window.Android && Android.momentsLater) Android.momentsLater(MO_DULL, MO_OUT, MO_JOY); };
  setTimeout(prepare, 1200);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(prepare, 800); });
})();
