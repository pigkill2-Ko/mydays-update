// Naver calendar: reading, keeping and refreshing. Used by the app and by the search widget.
let icsMsg='';
const ics_ymd=d=>d.toISOString().slice(0,10),ics_day=s=>Date.parse(s+'T00:00:00Z'),
ics_local=v=>{const m=(v||'').match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)(Z)?)?/);if(!m)return'';if(!m[7])return m[1]+'-'+m[2]+'-'+m[3];return new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6])).toLocaleDateString('sv')};
// days of a repeating event, up to two years ahead; null when the rule is one we do not know
function repeatDays(start,rule){const r=Object.fromEntries(rule.split(';').map(x=>x.split('='))),f=r.FREQ,step=+r.INTERVAL||1,count=+r.COUNT||0,
now=new Date(),end=[r.UNTIL?ics_local(r.UNTIL):'9999',(now.getFullYear()+2)+'-12-31'].sort()[0],from=(now.getFullYear()-15)+'-01-01',
[y,m,d]=start.split('-').map(Number),names=['SU','MO','TU','WE','TH','FR','SA'],by=(r.BYDAY||'').split(',').filter(Boolean),out=[];
if(!['DAILY','WEEKLY','MONTHLY','YEARLY'].includes(f))return null;
const inMonth=(yy,mm)=>{const last=new Date(Date.UTC(yy,mm,0)).getUTCDate(),at=n=>ics_ymd(new Date(Date.UTC(yy,mm-1,n)));
if(by.length&&!r.BYMONTHDAY){const all=[];for(const b of by){const p=b.match(/^([+-]?\d+)?(\w\w)$/);if(!p)continue;const n=+(p[1]||r.BYSETPOS||0),w=[];for(let i=1;i<=last;i++)if(new Date(Date.UTC(yy,mm-1,i)).getUTCDay()==names.indexOf(p[2]))w.push(i);
if(n){const x=w[n>0?n-1:w.length+n];if(x)all.push(at(x))}else all.push(...w.map(at))}return all.sort()}
return(r.BYMONTHDAY?r.BYMONTHDAY.split(',').map(Number):[d]).map(n=>n<0?last+n+1:n).filter(n=>n>=1&&n<=last).map(at).sort()};
let n=0;for(let i=0;i<20000;i++){let list;
if(f=='DAILY')list=[ics_ymd(new Date(ics_day(start)+i*step*864e5))].filter(k=>!by.length||by.includes(names[new Date(ics_day(k)).getUTCDay()]));
else if(f=='WEEKLY'){const monday=ics_day(start)-((new Date(ics_day(start)).getUTCDay()+6)%7)*864e5+i*step*7*864e5,want=by.length?by:[names[new Date(ics_day(start)).getUTCDay()]];list=want.map(b=>ics_ymd(new Date(monday+((names.indexOf(b.slice(-2))+6)%7)*864e5))).sort()}
else if(f=='MONTHLY'){const t=m-1+i*step;list=inMonth(y+Math.floor(t/12),t%12+1)}
else list=(r.BYMONTH?r.BYMONTH.split(',').map(Number):[m]).flatMap(mm=>inMonth(y+i*step,mm)).sort();
for(const k of list){if(k<start)continue;if(k>end||(count&&n>=count))return out;n++;if(k>=from)out.push(k)}
if(f=='DAILY'?list[0]>end:y+Math.floor(i*step*(f=='WEEKLY'?7/366:f=='MONTHLY'?1/12:1))>+end.slice(0,4)+1)return out}
return out}
function parseICS(t){const ev=[];let e=null,inner=0;
for(const l of t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\n[ \t]/g,'').split('\n')){
if(l=='BEGIN:VEVENT'){e={};continue}if(!e)continue;if(l.startsWith('BEGIN:')){inner++;continue}if(inner){if(l.startsWith('END:'))inner--;continue}
if(l=='END:VEVENT'){ev.push(e);e=null;continue}const m=l.match(/^([A-Z-]+)(?:;(?:"[^"]*"|[^:"])*)?:(.*)$/);if(m)e[m[1]]=m[1]=='EXDATE'&&e.EXDATE?e.EXDATE+','+m[2]:m[2]}
const un=s=>(s||'').replace(/\\([nN,;\\])/g,(_,c)=>c=='n'||c=='N'?'\n':c).trim(),out=[];let repeat=0;
// days of a series that were moved or removed one by one
const moved={};for(const x of ev)if(x['RECURRENCE-ID'])(moved[x.UID]=moved[x.UID]||[]).push(ics_local(x['RECURRENCE-ID']));
for(const x of ev){const k=ics_local(x.DTSTART);if(!k||x.STATUS=='CANCELLED')continue;const title=un(x.SUMMARY),body=un(x.DESCRIPTION);if(!title&&!body)continue;
let list=[k];if(x.RRULE){list=repeatDays(k,x.RRULE);if(!list){repeat++;list=[k]}else{const skip=new Set((x.EXDATE||'').split(',').map(ics_local).concat(moved[x.UID]||[]));list=list.filter(v=>!skip.has(v))}}
for(const v of list)out.push({k:v,at:x.DTSTART,title,body})}
return{events:out,repeat,found:ev.length}}
// Naver calendar events live in their own store: searched, never written into the diary
let cal=null,cdb;
const openCal=()=>cdb||(cdb=new Promise((ok,no)=>{const r=indexedDB.open('mydayscal',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>ok(r.result);r.onerror=()=>no('캘린더 저장소를 열지 못했어요.')}));
async function calGet(){if(cal)return cal;const s=(await openCal()).transaction('c').objectStore('c');return new Promise(ok=>{const r=s.get('ev');r.onsuccess=()=>ok(cal=r.result||{});r.onerror=()=>ok(cal={})})}
async function calPut(v){const t=(await openCal()).transaction('c','readwrite');t.objectStore('c').put(v,'ev');await new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>no('저장하지 못했어요.')});cal=v}
async function calSave(events){const o={};let n=0;for(const x of events.slice().sort((a,b)=>a.at.localeCompare(b.at))){const s=[x.title,x.body!=x.title?x.body:''].filter(Boolean).join(' - ').replace(/\s+/g,' ').slice(0,300),a=o[x.k]=o[x.k]||[];if(!a.includes(s)){a.push(s);n++}}await calPut(o);return n}
// live connection: read Naver again when a search needs the calendar
const naverOn=()=>!!(window.Android&&Android.naverHas&&Android.naverHas());
let naverBusy=null,naverEnd=null,naverAt=0,naverErr='';
function naverSync(force){if(!naverOn()||(!force&&Date.now()-naverAt<60000))return Promise.resolve();
if(!naverBusy)naverBusy=new Promise(ok=>{const t=setTimeout(()=>naverDone(false,'네이버 캘린더가 응답하지 않아요.'),60000);naverEnd=()=>{clearTimeout(t);naverBusy=naverEnd=null;ok()};Android.naverSync()});return naverBusy}
window.naverDone=async(ok,v)=>{const end=naverEnd;if(!end||!naverOn()){end&&end();return}
try{if(!ok)throw v;const r=parseICS(JSON.parse(v).join('\n')),n=await calSave(r.events);naverAt=Date.now();naverErr='';try{localStorage.naverAt=naverAt}catch(e){}icsMsg='네이버에서 일정 '+n+'개를 읽었어요.'+(r.repeat?' (반복 규칙을 모르는 일정 '+r.repeat+'개는 첫 날짜만 넣었어요)':'')}catch(e){naverErr=icsMsg=typeof e=='string'?e:'일정을 읽지 못했어요.'}end();if(window.naverShown)naverShown()};
window.naverSaved=()=>{naverAt=0;icsMsg='네이버에서 일정을 읽는 중…';naverSync(true);if(window.naverShown)naverShown()};
