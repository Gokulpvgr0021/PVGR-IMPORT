/* GOKUL HUB — Work Hours Graph. Additive, read-only: reads 'gokulAttRecords', never writes to it. */
(function(){'use strict';
const KEY='gokulAttRecords',MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MF=['January','February','March','April','May','June','July','August','September','October','November','December'];
const $=id=>document.getElementById(id),h=n=>(Math.round(n*10)/10).toFixed(1)+'h';
const now=new Date();let st={year:now.getFullYear(),month:now.getMonth(),view:'monthly',sel:null};
function load(){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(_){return[]}}
/* Aggregate shifts per calendar date. Regular = net − OT (OT already follows the app's own rules). */
function build(){const days={};load().forEach(s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(s&&s.date||''));if(!m)return;const net=Math.max(0,Number(s.net)||0),ot=Math.min(net,Math.max(0,Number(s.otHours)||0));const k=m[0];const d=days[k]||(days[k]={y:+m[1],m:+m[2]-1,d:+m[3],net:0,ot:0});d.net+=net;d.ot+=ot});return days}
function stats(days,y,m){const list=Object.values(days).filter(d=>d.y===y&&(m==null||d.m===m)&&d.net>0);const total=list.reduce((a,d)=>a+d.net,0),ot=list.reduce((a,d)=>a+d.ot,0);let best=null;list.forEach(d=>{if(!best||d.net>best.net)best=d});return{total,ot,reg:Math.max(0,total-ot),days:list.length,avg:list.length?total/list.length:0,best}}
function ensure(){if($('wg-modal'))return;const m=document.createElement('div');m.id='wg-modal';m.className='wg-modal';m.innerHTML='<div class="wg-shell" role="dialog" aria-label="Work Hours Analytics"><div class="wg-head"><div><small>GOKUL HUB / WORK</small><h2>Work Hours Analytics</h2></div><button class="wg-btn" id="wg-close" aria-label="Close">✕</button></div><div class="wg-body" id="wg-body"></div></div>';document.body.append(m);m.addEventListener('click',e=>{if(e.target===m)close()});$('wg-close').onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
function open(){ensure();$('wg-modal').classList.add('show');document.body.style.overflow='hidden';st.sel=null;render()}
function close(){const m=$('wg-modal');if(m)m.classList.remove('show');document.body.style.overflow=''}
function bars(items,max,labelEvery,W,H){const pl=34,pb=22,pt=8,cw=(W-pl-4)/items.length,ch=H-pb-pt;let g='';for(let i=0;i<=4;i++){const y=pt+ch-ch*i/4;g+=`<line class="wg-grid-line" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text class="wg-axis" x="${pl-4}" y="${y+3}" text-anchor="end">${Math.round(max*i/4*10)/10}</text>`}
items.forEach((it,i)=>{const x=pl+i*cw,bw=Math.max(3,cw*.62),bx=x+(cw-bw)/2,rh=ch*it.reg/max,oh=ch*it.ot/max,sel=st.sel===it.key;
g+=`<g class="wg-col${sel?' sel':''}" data-k="${it.key}"><rect class="wg-hit" x="${x}" y="${pt}" width="${cw}" height="${ch+pb}"/>`;
if(it.reg>0)g+=`<rect class="wg-bar" style="animation-delay:${i*18}ms" x="${bx}" y="${pt+ch-rh-oh}" width="${bw}" height="${rh}" fill="url(#wgR)" rx="2"/>`;
if(it.ot>0)g+=`<rect class="wg-bar" style="animation-delay:${i*18+60}ms" x="${bx}" y="${pt+ch-oh}" width="${bw}" height="${oh}" fill="url(#wgO)" rx="2"/>`;
if(i%labelEvery===0)g+=`<text class="wg-axis" x="${x+cw/2}" y="${H-6}" text-anchor="middle">${it.label}</text>`;g+='</g>'});
return `<svg class="wg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Work hours chart"><defs><linearGradient id="wgR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4af37"/><stop offset="1" stop-color="#9a7420"/></linearGradient><linearGradient id="wgO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9f43"/><stop offset="1" stop-color="#c4561a"/></linearGradient></defs>${g}</svg>`}
function render(){const body=$('wg-body');if(!body||!$('wg-modal').classList.contains('show'))return;const days=build(),all=Object.values(days).filter(d=>d.net>0);
const sc=body.scrollTop;
if(!all.length){body.innerHTML='<div class="wg-empty"><b>🕒</b>No work records yet.<br><small>Punch in or add a shift in the Work section and your hours will appear here.</small></div>';return}
const yrs=[...new Set(all.map(d=>d.y))];const has=new Set(all.filter(d=>d.y===st.year).map(d=>d.m));
const ms=stats(days,st.year,st.month),ys=stats(days,st.year,null);
let chips='';for(let i=0;i<12;i++)chips+=`<button class="wg-btn${i===st.month?' on':''}${has.has(i)?' has':''}" data-m="${i}">${MN[i]}</button>`;
let items,chart,every;
if(st.view==='monthly'){items=MN.map((l,i)=>{const s=stats(days,st.year,i);return{key:'m'+i,label:l,reg:s.reg,ot:s.ot,tot:s.total,idx:i}});every=1}
else{const dim=new Date(st.year,st.month+1,0).getDate();items=[];for(let d=1;d<=dim;d++){const k=`${st.year}-${String(st.month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,r=days[k]||{net:0,ot:0};items.push({key:'d'+d,label:String(d),reg:Math.max(0,r.net-r.ot),ot:r.ot,tot:r.net,idx:d})}every=dim>20?3:2}
const max=Math.max(1,Math.ceil(Math.max(...items.map(i=>i.tot))));
chart=bars(items,max,every,360,210);
let read='Tap a bar to see exact hours.';if(st.sel){const it=items.find(i=>i.key===st.sel);if(it)read=st.view==='monthly'?`<b>${MF[it.idx]} ${st.year}</b> · Total ${h(it.tot)} · Regular ${h(it.reg)} · OT ${h(it.ot)}`:`<b>${it.idx} ${MF[st.month]}</b> · Total ${h(it.tot)} · Regular ${h(it.reg)} · OT ${h(it.ot)}`}
const top=Object.values(days).filter(d=>d.y===st.year&&d.m===st.month&&d.net>0).sort((a,b)=>b.net-a.net).slice(0,3);
body.classList.toggle('wg-still',!!st.still||!!st._noScroll);body.innerHTML=`<div class="wg-row sp"><button class="wg-btn" data-y="-1" aria-label="Previous year">‹</button><span class="wg-year">${st.year}</span><button class="wg-btn" data-y="1" aria-label="Next year">›</button><span style="flex:1"></span><button class="wg-btn${st.view==='monthly'?' on':''}" data-v="monthly">Monthly</button><button class="wg-btn${st.view==='daily'?' on':''}" data-v="daily">Daily</button></div>
<div class="wg-chips" id="wg-chips">${chips}</div>
<div class="wg-row"><button class="wg-btn" data-q="cur">This month</button><button class="wg-btn" data-q="prev">Previous month</button></div>
<div class="wg-card"><h3>${st.view==='monthly'?'Monthly Hours · '+st.year:'Daily Hours · '+MF[st.month]+' '+st.year}</h3>${chart}<div class="wg-legend"><span><i class="wg-reg"></i>Regular</span><span><i class="wg-ot"></i>Overtime</span></div><div class="wg-read" id="wg-read">${read}</div></div>
<div class="wg-card"><h3>${MF[st.month]} ${st.year} Summary</h3>${ms.days?`<div class="wg-grid"><article><small>Total hours</small><strong>${h(ms.total)}</strong></article><article><small>Regular hours</small><strong>${h(ms.reg)}</strong></article><article><small>Overtime</small><strong>${h(ms.ot)}</strong></article><article><small>Working days</small><strong>${ms.days}</strong></article><article><small>Avg hours / day</small><strong>${h(ms.avg)}</strong></article><article><small>Highest day</small><strong>${h(ms.best.net)}</strong><em>${ms.best.d} ${MN[ms.best.m]}</em></article></div>`+(top.length>1?`<div style="margin-top:10px">${top.map(d=>`<div class="wg-top"><span>${d.d} ${MN[d.m]}</span><b>${h(d.net)}${d.ot?' · OT '+h(d.ot):''}</b></div>`).join('')}</div>`:''):'<div class="wg-empty">No work records for this month.</div>'}</div>
<div class="wg-card"><h3>${st.year} Year Total</h3><div class="wg-grid"><article><small>Total hours</small><strong>${h(ys.total)}</strong></article><article><small>Regular</small><strong>${h(ys.reg)}</strong></article><article><small>Overtime</small><strong>${h(ys.ot)}</strong></article><article><small>Working days</small><strong>${ys.days}</strong></article></div></div>`;
body.scrollTop=sc;const act=body.querySelector('.wg-chips .on');if(act&&act.scrollIntoView&&!st._noScroll)act.scrollIntoView({inline:'center',block:'nearest'});
}
function onClick(e){const t=e.target;if(!t.closest||!t.closest('#wg-modal'))return;let el;
if(el=t.closest('[data-m]')){st.month=+el.dataset.m;st.sel=null;render()}
else if(el=t.closest('[data-y]')){st.year+=+el.dataset.y;st.sel=null;render()}
else if(el=t.closest('[data-v]')){st.view=el.dataset.v;st.sel=null;render()}
else if(el=t.closest('[data-q]')){const d=new Date();if(el.dataset.q==='prev')d.setMonth(d.getMonth()-1);st.year=d.getFullYear();st.month=d.getMonth();st.sel=null;render()}
else if(el=t.closest('.wg-col')){st.sel=el.dataset.k;if(st.view==='monthly')st.month=+st.sel.slice(1);st.still=true;render();st.still=false}}
function hover(e){if(!e.target.closest)return;const c=e.target.closest('#wg-modal .wg-col');if(!c||e.pointerType==='touch')return;const k=c.dataset.k;if(st.sel===k)return;st.sel=k;const cols=document.querySelectorAll('#wg-modal .wg-col');cols.forEach(x=>x.classList.toggle('sel',x===c));/* update readout only, no re-animation */
const days=build();let txt;if(k[0]==='m'){const i=+k.slice(1),s=stats(days,st.year,i);txt=`<b>${MF[i]} ${st.year}</b> · Total ${h(s.total)} · Regular ${h(s.reg)} · OT ${h(s.ot)}`}else{const d=+k.slice(1),r=days[`${st.year}-${String(st.month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`]||{net:0,ot:0};txt=`<b>${d} ${MF[st.month]}</b> · Total ${h(r.net)} · Regular ${h(Math.max(0,r.net-r.ot))} · OT ${h(r.ot)}`}const rd=$('wg-read');if(rd)rd.innerHTML=txt}
document.addEventListener('click',onClick);document.addEventListener('pointerover',hover);
/* Live refresh when work records change (same-tab writes and other tabs) */
let tm;const refresh=()=>{clearTimeout(tm);tm=setTimeout(()=>{if($('wg-modal')&&$('wg-modal').classList.contains('show')){st._noScroll=true;render();st._noScroll=false}},120)};
try{const sp=Storage.prototype.setItem,rm=Storage.prototype.removeItem;Storage.prototype.setItem=function(k){const r=sp.apply(this,arguments);if(k===KEY)refresh();return r};Storage.prototype.removeItem=function(k){const r=rm.apply(this,arguments);if(k===KEY)refresh();return r}}catch(_){}
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refresh()});
/* Entry button inside the existing Work summary */
function mount(){if($('wg-open'))return true;const g=$('att-summary-grid');if(!g||!g.parentNode)return false;const b=document.createElement('button');b.id='wg-open';b.type='button';b.className='wg-open';b.innerHTML='<i class="fas fa-chart-column"></i> Work Hours Graph';b.onclick=open;g.parentNode.insertBefore(b,g);return true}
function init(){if(!mount()){let n=0;const iv=setInterval(()=>{if(mount()||++n>20)clearInterval(iv)},500)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.GHWorkGraph={open,close,refresh};
})();
