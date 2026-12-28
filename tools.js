/* Herramientas para integrantes: calendario, cronómetro y temporizadores, bitácora y diluciones.
   Se carga desde admin.html. Los datos del calendario y la bitácora viven en Supabase
   (tablas lab_events y logbook, con RLS); el cronómetro y los temporizadores, en este navegador. */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W={
es:{tools:'Herramientas',cal:'Calendario',watch:'Cronómetro',log:'Bitácora',dil:'Diluciones',
 today:'Hoy',prev:'Mes anterior',next:'Mes siguiente',days:['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
 newEv:'Nuevo evento',evTitle:'Título',date:'Fecha',from:'Desde',to:'Hasta (opcional)',notes:'Notas',share:'Compartir con el laboratorio (lo ven todos los integrantes)',
 save:'Guardar',cancel:'Cancelar',del:'Eliminar',edit:'Editar',noEv:'Sin eventos este día.',shared:'compartido',mine:'solo tú',by:'de',
 confirmDel:'¿Eliminar?',err:'No se pudo guardar: ',errRead:'No se pudo leer: ',
 sw:'Cronómetro',start:'Iniciar',pause:'Pausar',reset:'Reiniciar',lap:'Vuelta',laps:'Vueltas',
 timers:'Temporizadores',tName:'Nombre (ej. DAB, hematoxilina)',min:'Minutos',sec:'Segundos',add:'Agregar',done:'¡Listo!',notify:'Avisarme con notificación',
 pre:'Rápidos',stop:'Detener',noT:'No hay temporizadores.',keep:'El cronómetro y los temporizadores se guardan en este navegador y siguen corriendo si recargas la página.',
 newEntry:'Nueva entrada',project:'Proyecto o experimento',body:'Registro',search:'Buscar en la bitácora',noLog:'Aún no hay entradas.',
 export:'Descargar todo (.txt)',private:'Tu bitácora es privada: solo tú la ves.',
 c1:'Concentración inicial (C1)',v1:'Volumen a tomar (V1)',c2:'Concentración final (C2)',v2:'Volumen final (V2)',
 dilHint:'Completa tres valores y deja vacío el que quieres calcular. Usa las mismas unidades en C1 y C2, y en V1 y V2.',
 calc:'Calcular',clear:'Limpiar',res:'Resultado',diluent:'Diluyente a agregar',ratio:'Dilución 1:',
 ab:'Anticuerpo (ej. 1:50)',abDil:'Dilución (1:x)',abVol:'Volumen final (µL)',abRes:'Anticuerpo',abHint:'Para anticuerpos: cuánto anticuerpo y cuánto diluyente para un volumen.'},
en:{tools:'Tools',cal:'Calendar',watch:'Stopwatch',log:'Logbook',dil:'Dilutions',
 today:'Today',prev:'Previous month',next:'Next month',days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
 newEv:'New event',evTitle:'Title',date:'Date',from:'From',to:'To (optional)',notes:'Notes',share:'Share with the lab (all members can see it)',
 save:'Save',cancel:'Cancel',del:'Delete',edit:'Edit',noEv:'No events this day.',shared:'shared',mine:'only you',by:'by',
 confirmDel:'Delete?',err:'Could not save: ',errRead:'Could not load: ',
 sw:'Stopwatch',start:'Start',pause:'Pause',reset:'Reset',lap:'Lap',laps:'Laps',
 timers:'Timers',tName:'Name (e.g. DAB, hematoxylin)',min:'Minutes',sec:'Seconds',add:'Add',done:'Done!',notify:'Notify me',
 pre:'Quick',stop:'Stop',noT:'No timers.',keep:'The stopwatch and timers are kept in this browser and keep running if you reload the page.',
 newEntry:'New entry',project:'Project or experiment',body:'Notes',search:'Search the logbook',noLog:'No entries yet.',
 export:'Download all (.txt)',private:'Your logbook is private: only you can see it.',
 c1:'Starting concentration (C1)',v1:'Volume to take (V1)',c2:'Final concentration (C2)',v2:'Final volume (V2)',
 dilHint:'Fill in three values and leave empty the one to calculate. Use the same units for C1 and C2, and for V1 and V2.',
 calc:'Calculate',clear:'Clear',res:'Result',diluent:'Diluent to add',ratio:'Dilution 1:',
 ab:'Antibody (e.g. 1:50)',abDil:'Dilution (1:x)',abVol:'Final volume (µL)',abRes:'Antibody',abHint:'For antibodies: how much antibody and diluent for a given volume.'}};
const CSS=`.tl-sub{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}.tl-sub button{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}
.tl-sub button[aria-pressed=true]{background:light-dark(#C3D3E0,#22334F);border-color:transparent}
.cal-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.cal-h h2{margin:0 auto 0 0;text-transform:capitalize}
.cal-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.cal-g .dn{font-size:13px;color:var(--mute);text-align:center;font-weight:600}
.cal-g button{min-height:58px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;text-align:left;padding:4px 6px;cursor:pointer;display:flex;flex-direction:column;gap:2px}
.cal-g button.o{opacity:.45}.cal-g button.t{border:2px solid light-dark(#22334F,#C3D3E0)}.cal-g button[aria-pressed=true]{background:light-dark(#eef3f8,#162238)}
.cal-g .dots{display:flex;gap:3px;flex-wrap:wrap}.cal-g .dot{width:7px;height:7px;border-radius:50%;background:#46607F}.cal-g .dot.s{background:#00897B}
.tl-big{font:600 clamp(40px,9vw,64px)/1.1 ui-monospace,Menlo,monospace;letter-spacing:.02em;margin:8px 0}
.tl-tm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.tl-tm b.big{font:600 28px ui-monospace,Menlo,monospace}.tl-tm.fin{border-color:#c62828;background:light-dark(#fdecef,#3a1521)}
.tl-out{font-size:18px;font-weight:600;margin-top:12px}.tl-mute{color:var(--mute);font-size:14px}
.tl-e{padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}.tl-e pre{white-space:pre-wrap;font:inherit;margin:8px 0 0}
@media(max-width:560px){.cal-g button{min-height:44px;font-size:13px}}`;
let sb,me,lang,root,sub='cal';
const t=k=>W[lang][k];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const say=(el,m,e)=>{el.innerHTML=`<div class="msg${e?' e':''}">${esc(m)}</div>`};
function render(pane,client,profile,lng){
 sb=client;me=profile;lang=lng==='en'?'en':'es';root=pane;
 if(!document.getElementById('tl-css')){const s=document.createElement('style');s.id='tl-css';s.textContent=CSS;document.head.appendChild(s)}
 try{sub=sessionStorage.getItem('tl-sub')||sub}catch(e){}
 pane.innerHTML=`<div class="box"><div class="tl-sub" role="group" aria-label="${esc(t('tools'))}">${['cal','watch','log','dil'].map(k=>`<button type="button" data-s="${k}" aria-pressed="${k===sub}">${esc(t(k))}</button>`).join('')}</div><div id="tl-body"></div></div>`;
 pane.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sub=b.dataset.s;try{sessionStorage.setItem('tl-sub',sub)}catch(e){}render(pane,sb,me,lang)});
 const body=pane.querySelector('#tl-body');
 ({cal:calendar,watch:watch,log:logbook,dil:dilution})[sub](body);
}
/* ---------- Calendario ---------- */
let view=new Date();view.setDate(1);let sel=ymd(new Date()),evs=[];
async function calendar(el){
 const y=view.getFullYear(),m=view.getMonth();
 const first=new Date(y,m,1),startOff=(first.getDay()+6)%7,gridStart=new Date(y,m,1-startOff),gridEnd=new Date(gridStart);gridEnd.setDate(gridEnd.getDate()+42);
 const {data,error}=await sb.from('lab_events').select('*').gte('starts_at',gridStart.toISOString()).lt('starts_at',gridEnd.toISOString()).order('starts_at');
 if(error){say(el,t('errRead')+error.message,1);return}
 evs=data||[];
 const byDay={};evs.forEach(e=>{const k=ymd(new Date(e.starts_at));(byDay[k]=byDay[k]||[]).push(e)});
 const title=first.toLocaleDateString(lang==='en'?'en-US':'es-CL',{month:'long',year:'numeric'});
 let cells='';for(let i=0;i<42;i++){const d=new Date(gridStart);d.setDate(d.getDate()+i);const k=ymd(d),list=byDay[k]||[];
  cells+=`<button type="button" data-d="${k}" class="${d.getMonth()!==m?'o':''} ${k===ymd(new Date())?'t':''}" aria-pressed="${k===sel}" aria-label="${esc(d.toLocaleDateString(lang==='en'?'en-US':'es-CL',{weekday:'long',day:'numeric',month:'long'}))}${list.length?', '+list.length:''}"><span>${d.getDate()}</span><span class="dots">${list.slice(0,4).map(e=>`<span class="dot${e.shared?' s':''}"></span>`).join('')}</span></button>`}
 el.innerHTML=`<div class="cal-h"><h2>${esc(title)}</h2><button class="btn q" type="button" id="cp" aria-label="${esc(t('prev'))}">‹</button><button class="btn q" type="button" id="ct">${esc(t('today'))}</button><button class="btn q" type="button" id="cn" aria-label="${esc(t('next'))}">›</button></div>
 <div class="cal-g">${t('days').map(d=>`<div class="dn">${d}</div>`).join('')}${cells}</div><div id="cday" style="margin-top:18px"></div>`;
 el.querySelector('#cp').onclick=()=>{view.setMonth(view.getMonth()-1);calendar(el)};
 el.querySelector('#cn').onclick=()=>{view.setMonth(view.getMonth()+1);calendar(el)};
 el.querySelector('#ct').onclick=()=>{view=new Date();view.setDate(1);sel=ymd(new Date());calendar(el)};
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{sel=b.dataset.d;el.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.d===sel));dayView(el.querySelector('#cday'),byDay[sel]||[],el)});
 dayView(el.querySelector('#cday'),byDay[sel]||[],el);
}
function hm(iso){const d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())}
function dayView(box,list,calEl){
 const d=new Date(sel+'T12:00:00');
 box.innerHTML=`<h2 style="font-size:20px">${esc(d.toLocaleDateString(lang==='en'?'en-US':'es-CL',{weekday:'long',day:'numeric',month:'long'}))}</h2>
 <div class="list">${list.length?list.map(e=>`<div class="item"><div><b>${hm(e.starts_at)}${e.ends_at?'–'+hm(e.ends_at):''} · ${esc(e.title)}</b><small>${e.shared?esc(t('shared'))+(e.owner_name?' · '+esc(t('by'))+' '+esc(e.owner_name):''):esc(t('mine'))}${e.notes?' · '+esc(e.notes):''}</small></div><div class="row" style="margin:0">${e.owner===me.id?`<button class="btn q" type="button" data-ee="${e.id}">${esc(t('edit'))}</button>`:''}${e.owner===me.id||me.role==='admin'?`<button class="btn d" type="button" data-ed="${e.id}">${esc(t('del'))}</button>`:''}</div></div>`).join(''):`<p class="tl-mute">${esc(t('noEv'))}</p>`}</div>
 <div class="row"><button class="btn" type="button" id="cnew">${esc(t('newEv'))}</button></div><div id="cform"></div>`;
 box.querySelector('#cnew').onclick=()=>evForm(box.querySelector('#cform'),null,calEl);
 box.querySelectorAll('[data-ee]').forEach(b=>b.onclick=()=>evForm(box.querySelector('#cform'),evs.find(x=>String(x.id)===b.dataset.ee),calEl));
 box.querySelectorAll('[data-ed]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;const {error}=await sb.from('lab_events').delete().eq('id',b.dataset.ed);if(error){say(box.querySelector('#cform'),t('err')+error.message,1);return}calendar(calEl)});
}
function evForm(box,e,calEl){
 const s=e?new Date(e.starts_at):null,en=e&&e.ends_at?new Date(e.ends_at):null;
 box.innerHTML=`<div class="grid2"><div><label for="ef-t">${esc(t('evTitle'))}</label><input id="ef-t" maxlength="200" value="${esc(e?e.title:'')}"></div>
 <div><label for="ef-d">${esc(t('date'))}</label><input id="ef-d" type="date" value="${e?ymd(s):sel}"></div>
 <div><label for="ef-s">${esc(t('from'))}</label><input id="ef-s" type="time" value="${s?hm(e.starts_at):'09:00'}"></div>
 <div><label for="ef-e">${esc(t('to'))}</label><input id="ef-e" type="time" value="${en?hm(e.ends_at):''}"></div></div>
 <label for="ef-n">${esc(t('notes'))}</label><textarea id="ef-n" maxlength="4000">${esc(e?e.notes||'':'')}</textarea>
 <label><input type="checkbox" id="ef-sh" ${e&&e.shared?'checked':''}>${esc(t('share'))}</label>
 <div class="row"><button class="btn" type="button" id="ef-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="ef-x">${esc(t('cancel'))}</button></div><div id="ef-m"></div>`;
 box.querySelector('#ef-x').onclick=()=>{box.innerHTML=''};
 box.querySelector('#ef-ok').onclick=async()=>{
  const v=id=>box.querySelector(id).value.trim();
  if(!v('#ef-t')||!v('#ef-d')){say(box.querySelector('#ef-m'),t('err')+t('evTitle')+' / '+t('date'),1);return}
  const st=new Date(v('#ef-d')+'T'+(v('#ef-s')||'00:00'));let et=v('#ef-e')?new Date(v('#ef-d')+'T'+v('#ef-e')):null;if(et&&et<st)et=null;
  const row={title:v('#ef-t'),starts_at:st.toISOString(),ends_at:et?et.toISOString():null,notes:v('#ef-n')||null,shared:box.querySelector('#ef-sh').checked,owner_name:me.full_name||null};
  const q=e?sb.from('lab_events').update(row).eq('id',e.id):sb.from('lab_events').insert(row);
  const {error}=await q;if(error){say(box.querySelector('#ef-m'),t('err')+error.message,1);return}
  sel=v('#ef-d');view=new Date(sel+'T12:00:00');view.setDate(1);calendar(calEl);
 };
}
/* ---------- Cronómetro y temporizadores ---------- */
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let tick=null,ac=null;
function fmt(ms,cs){ms=Math.max(0,ms);const h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (h?h+':'+pad(m):pad(m))+':'+pad(s)+(cs?'.'+pad(c):'')}
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(o=>{const g=ac.createGain(),os=ac.createOscillator();os.frequency.value=880;os.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime+o);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+o+.3);os.start(ac.currentTime+o);os.stop(ac.currentTime+o+.3)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function watch(el){
 el.innerHTML=`<div class="grid2"><div><h2>${esc(t('sw'))}</h2><div class="tl-big" id="sw-d" aria-live="off">00:00.00</div>
 <div class="row" style="margin-top:4px"><button class="btn" type="button" id="sw-s"></button><button class="btn q" type="button" id="sw-l">${esc(t('lap'))}</button><button class="btn q" type="button" id="sw-r">${esc(t('reset'))}</button></div>
 <div id="sw-laps" style="margin-top:12px"></div></div>
 <div><h2>${esc(t('timers'))}</h2><label for="tm-n">${esc(t('tName'))}</label><input id="tm-n" maxlength="60">
 <div class="grid2"><div><label for="tm-m">${esc(t('min'))}</label><input id="tm-m" type="number" min="0" max="1440" value="5"></div><div><label for="tm-s">${esc(t('sec'))}</label><input id="tm-s" type="number" min="0" max="59" value="0"></div></div>
 <div class="row"><button class="btn" type="button" id="tm-a">${esc(t('add'))}</button>${'Notification' in window&&Notification.permission==='default'?`<button class="btn q" type="button" id="tm-np">${esc(t('notify'))}</button>`:''}</div>
 <p class="tl-mute" style="margin:12px 0 6px">${esc(t('pre'))}</p><div class="row" style="margin:0">${[1,2,5,10,15,30,45,60].map(n=>`<button class="btn q" type="button" data-pre="${n}">${n} min</button>`).join('')}</div>
 <div class="list" id="tm-l" style="margin-top:14px"></div></div></div><p class="tl-mute" style="margin-top:16px">${esc(t('keep'))}</p>`;
 const sw=()=>LS.get('tl-sw',{run:false,start:0,acc:0,laps:[]});
 const now=s=>s.acc+(s.run?Date.now()-s.start:0);
 const drawSw=()=>{const s=sw();el.querySelector('#sw-s').textContent=s.run?t('pause'):t('start');el.querySelector('#sw-laps').innerHTML=s.laps.length?`<p class="tl-mute">${esc(t('laps'))}</p><ol>${s.laps.map(l=>`<li>${fmt(l,1)}</li>`).join('')}</ol>`:''};
 el.querySelector('#sw-s').onclick=()=>{const s=sw();if(s.run){s.acc=now(s);s.run=false}else{s.start=Date.now();s.run=true}LS.set('tl-sw',s);drawSw()};
 el.querySelector('#sw-l').onclick=()=>{const s=sw();if(!now(s))return;s.laps.push(now(s));LS.set('tl-sw',s);drawSw()};
 el.querySelector('#sw-r').onclick=()=>{LS.set('tl-sw',{run:false,start:0,acc:0,laps:[]});drawSw()};
 const np=el.querySelector('#tm-np');if(np)np.onclick=()=>Notification.requestPermission().then(()=>watch(el));
 const add=(name,ms)=>{if(ms<=0)return;const l=LS.get('tl-tm',[]);l.push({id:Date.now()+Math.random(),name:name||fmt(ms),end:Date.now()+ms,total:ms,fired:false});LS.set('tl-tm',l);drawT()};
 el.querySelector('#tm-a').onclick=()=>{const m=+el.querySelector('#tm-m').value||0,s=+el.querySelector('#tm-s').value||0;add(el.querySelector('#tm-n').value.trim(),(m*60+s)*1000);el.querySelector('#tm-n').value=''};
 el.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>add(el.querySelector('#tm-n').value.trim()||b.dataset.pre+' min',b.dataset.pre*60000));
 const drawT=()=>{const l=LS.get('tl-tm',[]),box=el.querySelector('#tm-l');if(!box)return;
  box.innerHTML=l.length?l.map(x=>`<div class="tl-tm" data-id="${x.id}"><div><b class="big" data-left>${fmt(x.end-Date.now())}</b><small style="display:block;color:var(--mute)">${esc(x.name)}</small></div><button class="btn q" type="button" data-rm="${x.id}">${esc(t('stop'))}</button></div>`).join(''):`<p class="tl-mute">${esc(t('noT'))}</p>`;
  box.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{LS.set('tl-tm',LS.get('tl-tm',[]).filter(x=>String(x.id)!==b.dataset.rm));drawT()})};
 drawSw();drawT();
 clearInterval(tick);tick=setInterval(()=>{
  if(!document.body.contains(el)){clearInterval(tick);return}
  const s=sw();const d=el.querySelector('#sw-d');if(d)d.textContent=fmt(now(s),1);
  const l=LS.get('tl-tm',[]);let ch=false;
  l.forEach(x=>{const row=el.querySelector(`[data-id="${x.id}"]`),left=x.end-Date.now();if(row){row.querySelector('[data-left]').textContent=left>0?fmt(left):t('done');row.classList.toggle('fin',left<=0)}
   if(left<=0&&!x.fired){x.fired=true;ch=true;beep();try{if('Notification' in window&&Notification.permission==='granted')new Notification('⏱ '+x.name,{body:t('done')})}catch(e){}}});
  if(ch)LS.set('tl-tm',l);
 },50);
}
/* ---------- Bitácora ---------- */
async function logbook(el){
 const {data,error}=await sb.from('logbook').select('*').eq('owner',me.id).order('entry_date',{ascending:false}).order('id',{ascending:false});
 if(error){say(el,t('errRead')+error.message,1);return}
 const rows=data||[];
 el.innerHTML=`<p class="tl-mute">${esc(t('private'))}</p><div class="row" style="margin-top:0"><button class="btn" type="button" id="lb-n">${esc(t('newEntry'))}</button>${rows.length?`<button class="btn q" type="button" id="lb-x">${esc(t('export'))}</button>`:''}</div>
 <div id="lb-f"></div><label for="lb-q">${esc(t('search'))}</label><input id="lb-q" type="search"><div class="list" id="lb-l" style="margin-top:12px"></div>`;
 const draw=q=>{q=(q||'').toLowerCase();const l=rows.filter(r=>!q||[r.title,r.project,r.body].join(' ').toLowerCase().includes(q));
  el.querySelector('#lb-l').innerHTML=l.length?l.map(r=>`<div class="tl-e"><div class="item" style="padding:0;border:0;background:none"><div><b>${esc(r.entry_date)} · ${esc(r.title)}</b>${r.project?`<small>${esc(r.project)}</small>`:''}</div><div class="row" style="margin:0"><button class="btn q" type="button" data-le="${r.id}">${esc(t('edit'))}</button><button class="btn d" type="button" data-ld="${r.id}">${esc(t('del'))}</button></div></div>${r.body?`<pre>${esc(r.body)}</pre>`:''}</div>`).join(''):`<p class="tl-mute">${esc(t('noLog'))}</p>`;
  el.querySelectorAll('[data-le]').forEach(b=>b.onclick=()=>form(rows.find(r=>String(r.id)===b.dataset.le)));
  el.querySelectorAll('[data-ld]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;const {error}=await sb.from('logbook').delete().eq('id',b.dataset.ld);if(error){say(el.querySelector('#lb-f'),t('err')+error.message,1);return}logbook(el)})};
 const form=r=>{const f=el.querySelector('#lb-f');
  f.innerHTML=`<div class="grid2"><div><label for="lf-d">${esc(t('date'))}</label><input id="lf-d" type="date" value="${r?r.entry_date:ymd(new Date())}"></div><div><label for="lf-t">${esc(t('evTitle'))}</label><input id="lf-t" maxlength="200" value="${esc(r?r.title:'')}"></div></div>
  <label for="lf-p">${esc(t('project'))}</label><input id="lf-p" maxlength="200" value="${esc(r?r.project||'':'')}">
  <label for="lf-b">${esc(t('body'))}</label><textarea id="lf-b" maxlength="20000" style="min-height:200px">${esc(r?r.body||'':'')}</textarea>
  <div class="row"><button class="btn" type="button" id="lf-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="lf-x">${esc(t('cancel'))}</button></div><div id="lf-m"></div>`;
  f.querySelector('#lf-x').onclick=()=>{f.innerHTML=''};
  f.querySelector('#lf-ok').onclick=async()=>{const v=id=>f.querySelector(id).value.trim();
   if(!v('#lf-t')||!v('#lf-d')){say(f.querySelector('#lf-m'),t('err')+t('evTitle')+' / '+t('date'),1);return}
   const row={entry_date:v('#lf-d'),title:v('#lf-t'),project:v('#lf-p')||null,body:v('#lf-b')||null,updated_at:new Date().toISOString()};
   const {error}=r?await sb.from('logbook').update(row).eq('id',r.id):await sb.from('logbook').insert(row);
   if(error){say(f.querySelector('#lf-m'),t('err')+error.message,1);return}logbook(el)};
  f.querySelector('#lf-t').focus()};
 el.querySelector('#lb-n').onclick=()=>form(null);
 const ex=el.querySelector('#lb-x');if(ex)ex.onclick=()=>{const txt=rows.map(r=>`${r.entry_date} — ${r.title}${r.project?'\n['+r.project+']':''}\n${r.body||''}\n`).join('\n----------------------------------------\n\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));a.download='bitacora-'+ymd(new Date())+'.txt';document.body.appendChild(a);a.click();a.remove()};
 el.querySelector('#lb-q').oninput=e=>draw(e.target.value);draw('');
}
/* ---------- Diluciones ---------- */
function num(v){v=String(v).replace(',','.').trim();return v===''?null:Number(v)}
function nice(x){return Number.isFinite(x)?(Math.abs(x)>=100?x.toFixed(1):Math.abs(x)>=1?x.toFixed(2):x.toPrecision(3)).replace(/\.?0+$/,'').replace('.',lang==='es'?',':'.'):'—'}
function dilution(el){
 el.innerHTML=`<div class="grid2"><div><h2>C1·V1 = C2·V2</h2><p class="tl-mute">${esc(t('dilHint'))}</p>
 <div class="grid2">${['c1','v1','c2','v2'].map(k=>`<div><label for="d-${k}">${esc(t(k))}</label><input id="d-${k}" inputmode="decimal"></div>`).join('')}</div>
 <div class="row"><button class="btn" type="button" id="d-go">${esc(t('calc'))}</button><button class="btn q" type="button" id="d-cl">${esc(t('clear'))}</button></div><div class="tl-out" id="d-out" aria-live="polite"></div></div>
 <div><h2>${esc(t('ab'))}</h2><p class="tl-mute">${esc(t('abHint'))}</p><div class="grid2"><div><label for="a-x">${esc(t('abDil'))}</label><input id="a-x" inputmode="decimal" value="50"></div><div><label for="a-v">${esc(t('abVol'))}</label><input id="a-v" inputmode="decimal" value="200"></div></div><div class="tl-out" id="a-out" aria-live="polite"></div></div></div>`;
 const g=k=>num(el.querySelector('#d-'+k).value);
 el.querySelector('#d-go').onclick=()=>{let c1=g('c1'),v1=g('v1'),c2=g('c2'),v2=g('v2');const miss=[c1,v1,c2,v2].filter(x=>x===null).length,out=el.querySelector('#d-out');
  if(miss!==1){out.textContent=t('dilHint');return}
  if(c1===null)c1=c2*v2/v1;else if(v1===null)v1=c2*v2/c1;else if(c2===null)c2=c1*v1/v2;else v2=c1*v1/c2;
  out.innerHTML=`C1 = ${nice(c1)} · V1 = ${nice(v1)} · C2 = ${nice(c2)} · V2 = ${nice(v2)}<br><span class="tl-mute">${esc(t('diluent'))}: ${nice(v2-v1)} · ${esc(t('ratio'))}${nice(c1/c2)}</span>`};
 el.querySelector('#d-cl').onclick=()=>{['c1','v1','c2','v2'].forEach(k=>el.querySelector('#d-'+k).value='');el.querySelector('#d-out').textContent=''};
 const ab=()=>{const x=num(el.querySelector('#a-x').value),v=num(el.querySelector('#a-v').value),o=el.querySelector('#a-out');if(!x||!v||x<1){o.textContent='';return}
  o.innerHTML=`${esc(t('abRes'))}: ${nice(v/x)} µL<br><span class="tl-mute">${esc(t('diluent'))}: ${nice(v-v/x)} µL</span>`};
 el.querySelector('#a-x').oninput=ab;el.querySelector('#a-v').oninput=ab;ab();
}
window.LabTools={render,label:l=>W[l==='en'?'en':'es'].tools};
})();
