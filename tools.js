/* Herramientas para integrantes: calendario, cronómetro y temporizadores, bitácora y diluciones.
   Se carga desde admin.html. Los datos del calendario y la bitácora viven en Supabase
   (tablas lab_events y logbook, con RLS); el cronómetro y los temporizadores, en este navegador. */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W={
es:{repo:'Repositorio / Backup',imgH:'Repositorio / Backup en Google Drive',imgLead:'Aquí guardas una copia ordenada de tus imágenes y datos del laboratorio, en la carpeta compartida de Google Drive.',openParent:'Abrir la carpeta del laboratorio',openMine:'Abrir mi carpeta',myFolder:'Enlace de tu carpeta',saveLink:'Guardar enlace',noParent:'El administrador aún no agregó la carpeta del laboratorio.',noMine:'Aún no guardas el enlace de tu carpeta (paso 6).',mineOk:'Tu carpeta está enlazada.',badDrive:'Pega un enlace de Google Drive (empieza con https://drive.google.com/).',allFolders:'Carpetas de los integrantes',noFolder:'Sin carpeta',parentAdmin:'Enlace de la carpeta del laboratorio (solo administradores)',imgSteps:'Paso a paso',imgS1:'Abre la carpeta del laboratorio con el botón de arriba. Usa tu cuenta de Google.',imgS2:'Si Drive dice que no tienes acceso, pulsa «Solicitar acceso». El Dr. Torres lo aprueba desde Drive y te llega un correo; luego vuelve a abrirla.',imgS3:'Dentro, crea tu carpeta (Nuevo → Carpeta) con tu nombre y apellido, por ejemplo «Maria_Jaramillo». Crea solo una.',imgS4:'Dentro de tu carpeta, crea una subcarpeta por experimento con el formato AAAA-MM-DD_experimento_muestra, por ejemplo «2027-01-15_IHC_pulmon_rata3».',imgS5:'Sube ahí tus archivos arrastrándolos o con Nuevo → Subir archivo o carpeta: imágenes originales sin comprimir (TIFF o JPG de la cámara), datos crudos de los equipos (citometría .fcs, qPCR, lector de placas), planillas de análisis y el protocolo que usaste.',imgS6:'Copia el enlace de tu carpeta (clic derecho → Compartir → Copiar enlace) y pégalo abajo, así queda a un clic desde el panel.',imgRules:'Nombra cada archivo con técnica, aumento y número, por ejemplo «HE_20x_01.tif». No borres ni muevas carpetas de otros integrantes. Sube los respaldos el mismo día del experimento.',imgPriv:'Los archivos quedan en Google Drive, no en esta página. Quién los ve depende de cómo esté compartida la carpeta en Drive.',tools:'Herramientas',cal:'Calendario y equipos',watch:'Cronómetro y música',log:'Bitácora',dil:'Calculadoras',board:'Avisos',inv:'Inventario',read:'Lecturas',
 book:'Reservar equipo',equip:'Equipo',bookings:'Reservas de equipos',booked:'reservado por',overlap:'Ese equipo ya está reservado en ese horario. Elige otra hora.',endReq:'Indica la hora de término de la reserva.',
 manageEq:'Administrar equipos',eqName:'Nombre en español',eqNameEn:'Nombre en inglés',addEq:'Agregar equipo',hide:'Ocultar',show:'Mostrar',
 music:'Música para concentrarse',ytUrl:'Enlace de YouTube (video o lista)',play:'Reproducir',ytBad:'Pega un enlace de YouTube de un video o una lista.',ytNote:'El enlace queda guardado en este navegador.',ytOpen:'Abrir en YouTube',ytHelp:'Si el video no carga aquí, ábrelo en YouTube. Si tampoco carga en youtube.com, el problema es del navegador o de YouTube: recarga la página, desactiva bloqueadores de anuncios o prueba otro navegador.',
 newAnn:'Nuevo aviso',annTitle:'Título',annBody:'Mensaje',pin:'Fijar arriba',pinned:'Fijado',noAnn:'No hay avisos.',annOnly:'Solo los administradores publican avisos.',
 newItem:'Agregar reactivo',find:'Buscar',item:'Reactivo o insumo',catalog:'Código o catálogo',where:'Ubicación',qty:'Cantidad',status:'Estado',st_ok:'Hay',st_low:'Se está acabando',st_out:'Agotado',updated:'Actualizado por',noInv:'El inventario está vacío.',all:'Todos',
 newRead:'Agregar lectura',rTitle:'Título del artículo',rUrl:'Enlace (https://)',rRef:'Autores, revista y año',comments:'Comentarios',addCom:'Comentar',comment:'Tu comentario',noRead:'Aún no hay lecturas.',open:'Abrir',
 mol:'Molaridad',mw:'Peso molecular (g/mol)',molar:'Concentración',vol:'Volumen',mass:'Masa a pesar',conv:'Conversión de unidades',value:'Valor',fromU:'De',toU:'A',kind:'Tipo',k_mass:'Masa',k_vol:'Volumen',k_conc:'Concentración molar',
 today:'Hoy',prev:'Mes anterior',next:'Mes siguiente',days:['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
 newEv:'Nuevo evento',evTitle:'Título',date:'Fecha',from:'Desde',to:'Hasta (opcional)',notes:'Notas',share:'Compartir con el laboratorio (lo ven todos los integrantes)',
 save:'Guardar',cancel:'Cancelar',del:'Eliminar',edit:'Editar',noEv:'Sin eventos este día.',shared:'compartido',mine:'solo tú',by:'de',
 confirmDel:'¿Eliminar?',att:'Adjuntos',attAdd:'Adjuntar archivos',attHelp:'Fotos, PDF, Word, Excel, CSV o texto, hasta {mb} MB cada uno. Solo tú puedes abrirlos. Los originales pesados (TIFF grandes, datos crudos) van en «Repositorio / Backup».',attBig:'supera el tope de {mb} MB',attType:'tipo de archivo no permitido',attUp:'Subiendo…',attOpen:'Abrir',attNone:'Sin adjuntos',attSaveFirst:'Los archivos se suben al guardar la entrada.',err:'No se pudo guardar: ',errRead:'No se pudo leer: ',
 sw:'Cronómetro',start:'Iniciar',pause:'Pausar',reset:'Reiniciar',lap:'Vuelta',laps:'Vueltas',
 timers:'Temporizadores',tName:'Nombre (ej. DAB, hematoxilina)',min:'Minutos',sec:'Segundos',add:'Agregar',done:'¡Listo!',notify:'Avisarme con notificación',snd:'Sonido de la alarma',sndTest:'Probar',vol:'Volumen',sndRep:'Repetir hasta que la detenga (máx. 1 minuto)',alarmStop:'Detener alarma',s_campana:'Campana',s_digital:'Reloj digital',s_suave:'Acorde suave',s_xilofono:'Xilófono',s_pulsos:'Pulsos',s_sirena:'Sirena',
 pre:'Rápidos',stop:'Detener',noT:'No hay temporizadores.',keep:'El cronómetro y los temporizadores se guardan en este navegador y siguen corriendo si recargas la página. Para que suene, deja esta pestaña abierta y el sonido del equipo activado; en iPhone y iPad revisa también que no esté en silencio.',
 newEntry:'Nueva entrada',expDate:'Fecha del experimento',stamp:'Registrada el',edited:'editada el',stampNote:'La fecha y hora de registro se guardan solas al guardar (hora de Chile) y no se pueden cambiar.',project:'Proyecto o experimento',body:'Registro',search:'Buscar en la bitácora',noLog:'Aún no hay entradas.',
 export:'Descargar todo (.txt)',private:'Tu bitácora es privada: solo tú la ves.',
 c1:'Concentración inicial (C1)',v1:'Volumen a tomar (V1)',c2:'Concentración final (C2)',v2:'Volumen final (V2)',
 dilHint:'Completa tres valores y deja vacío el que quieres calcular. Usa las mismas unidades en C1 y C2, y en V1 y V2.',
 calc:'Calcular',clear:'Limpiar',res:'Resultado',diluent:'Diluyente a agregar',ratio:'Dilución 1:',
 ab:'Anticuerpo (ej. 1:50)',abDil:'Dilución (1:x)',abVol:'Volumen final (µL)',abRes:'Anticuerpo',abHint:'Para anticuerpos: cuánto anticuerpo y cuánto diluyente para un volumen.'},
en:{repo:'Repository / Backup',imgH:'Repository / Backup in Google Drive',imgLead:'Keep an organized copy of your lab images and data here, in the shared Google Drive folder.',openParent:'Open the lab folder',openMine:'Open my folder',myFolder:'Link to your folder',saveLink:'Save link',noParent:'The administrator has not added the lab folder yet.',noMine:'You have not saved the link to your folder yet (step 6).',mineOk:'Your folder is linked.',badDrive:'Paste a Google Drive link (it starts with https://drive.google.com/).',allFolders:'Members’ folders',noFolder:'No folder',parentAdmin:'Link to the lab folder (administrators only)',imgSteps:'Step by step',imgS1:'Open the lab folder with the button above, using your Google account.',imgS2:'If Drive says you have no access, press “Request access”. Dr. Torres approves it in Drive and you get an email; then open it again.',imgS3:'Inside it, create your folder (New → Folder) with your first and last name, for example “Maria_Jaramillo”. Create only one.',imgS4:'Inside your folder, create one subfolder per experiment named YYYY-MM-DD_experiment_sample, for example “2027-01-15_IHC_lung_rat3”.',imgS5:'Upload your files there by dragging them or with New → File upload or Folder upload: original uncompressed images (TIFF or the camera JPG), raw instrument data (flow cytometry .fcs, qPCR, plate reader), analysis spreadsheets and the protocol you used.',imgS6:'Copy your folder link (right click → Share → Copy link) and paste it below, so it is one click away from the panel.',imgRules:'Name each file with technique, magnification and number, for example “HE_20x_01.tif”. Do not delete or move other members’ folders. Upload backups on the day of the experiment.',imgPriv:'Files stay in Google Drive, not on this website. Who can see them depends on how the folder is shared in Drive.',tools:'Tools',cal:'Calendar and equipment',watch:'Stopwatch and music',log:'Logbook',dil:'Calculators',board:'Notices',inv:'Inventory',read:'Readings',
 book:'Book equipment',equip:'Equipment',bookings:'Equipment bookings',booked:'booked by',overlap:'That equipment is already booked at that time. Pick another time.',endReq:'Set the end time of the booking.',
 manageEq:'Manage equipment',eqName:'Name in Spanish',eqNameEn:'Name in English',addEq:'Add equipment',hide:'Hide',show:'Show',
 music:'Music to focus',ytUrl:'YouTube link (video or playlist)',play:'Play',ytBad:'Paste a YouTube link to a video or playlist.',ytNote:'The link is saved in this browser.',ytOpen:'Open on YouTube',ytHelp:'If the video does not load here, open it on YouTube. If it does not load on youtube.com either, the problem is the browser or YouTube: reload, turn off ad blockers or try another browser.',
 newAnn:'New notice',annTitle:'Title',annBody:'Message',pin:'Pin to top',pinned:'Pinned',noAnn:'No notices.',annOnly:'Only administrators post notices.',
 newItem:'Add reagent',find:'Search',item:'Reagent or supply',catalog:'Code or catalog number',where:'Location',qty:'Quantity',status:'Status',st_ok:'In stock',st_low:'Running low',st_out:'Out of stock',updated:'Updated by',noInv:'The inventory is empty.',all:'All',
 newRead:'Add reading',rTitle:'Article title',rUrl:'Link (https://)',rRef:'Authors, journal and year',comments:'Comments',addCom:'Comment',comment:'Your comment',noRead:'No readings yet.',open:'Open',
 mol:'Molarity',mw:'Molecular weight (g/mol)',molar:'Concentration',vol:'Volume',mass:'Mass to weigh',conv:'Unit conversion',value:'Value',fromU:'From',toU:'To',kind:'Type',k_mass:'Mass',k_vol:'Volume',k_conc:'Molar concentration',
 today:'Today',prev:'Previous month',next:'Next month',days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
 newEv:'New event',evTitle:'Title',date:'Date',from:'From',to:'To (optional)',notes:'Notes',share:'Share with the lab (all members can see it)',
 save:'Save',cancel:'Cancel',del:'Delete',edit:'Edit',noEv:'No events this day.',shared:'shared',mine:'only you',by:'by',
 confirmDel:'Delete?',att:'Attachments',attAdd:'Attach files',attHelp:'Photos, PDF, Word, Excel, CSV or text, up to {mb} MB each. Only you can open them. Large originals (big TIFFs, raw data) go in “Repository / Backup”.',attBig:'is over the {mb} MB limit',attType:'file type not allowed',attUp:'Uploading…',attOpen:'Open',attNone:'No attachments',attSaveFirst:'Files are uploaded when you save the entry.',err:'Could not save: ',errRead:'Could not load: ',
 sw:'Stopwatch',start:'Start',pause:'Pause',reset:'Reset',lap:'Lap',laps:'Laps',
 timers:'Timers',tName:'Name (e.g. DAB, hematoxylin)',min:'Minutes',sec:'Seconds',add:'Add',done:'Done!',notify:'Notify me',snd:'Alarm sound',sndTest:'Test',vol:'Volume',sndRep:'Repeat until I stop it (max. 1 minute)',alarmStop:'Stop alarm',s_campana:'Bell',s_digital:'Digital clock',s_suave:'Soft chord',s_xilofono:'Xylophone',s_pulsos:'Pulses',s_sirena:'Siren',
 pre:'Quick',stop:'Stop',noT:'No timers.',keep:'The stopwatch and timers are kept in this browser and keep running if you reload the page. For the alarm to sound, keep this tab open and the device sound on; on iPhone and iPad also check silent mode.',
 newEntry:'New entry',expDate:'Experiment date',stamp:'Recorded on',edited:'edited on',stampNote:'The date and time of the record are saved automatically when you save (Chile time) and cannot be changed.',project:'Project or experiment',body:'Notes',search:'Search the logbook',noLog:'No entries yet.',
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
.cal-g .dots{display:flex;gap:3px;flex-wrap:wrap}.cal-g .dot{width:7px;height:7px;border-radius:50%;background:#46607F}.cal-g .dot.s{background:#00897B}.cal-g .dot.b{background:#B26A00;border-radius:2px}
.tl-big{font:600 clamp(40px,9vw,64px)/1.1 ui-monospace,Menlo,monospace;letter-spacing:.02em;margin:8px 0}
.tl-tm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.tl-tm b.big{font:600 28px ui-monospace,Menlo,monospace}.tl-tm.fin{border-color:#c62828;background:light-dark(#fdecef,#3a1521)}.tl-snd{margin:12px 0;padding:12px;border:1px solid var(--line);border-radius:10px}.tl-ring{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9999;display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center;max-width:calc(100% - 24px);padding:12px 16px;border-radius:12px;background:#c62828;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.3);animation:tlp 1s ease-in-out infinite alternate}.tl-ring .btn{background:#fff;color:#c62828}@keyframes tlp{to{box-shadow:0 0 0 10px rgba(198,40,40,.25)}}@media(prefers-reduced-motion:reduce){.tl-ring{animation:none}}
.tl-out{font-size:18px;font-weight:600;margin-top:12px}.tl-mute{color:var(--mute);font-size:14px}
.tl-e{padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}.tl-e pre{white-space:pre-wrap;font:inherit;margin:8px 0 0}
.tl-repo{display:grid;gap:10px;justify-items:start;padding:16px;border:1px solid var(--line);border-radius:12px;background:light-dark(#F4F8FB,#16223a);margin:12px 0}.tl-url{font-size:12px;word-break:break-all;color:var(--mute)}.tl-steps{margin:8px 0 0;padding-left:22px;line-height:1.65}.tl-steps li{margin-bottom:6px}
.tl-att{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tl-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border:1px solid var(--line);border-radius:999px;background:var(--bg);font-size:14px;max-width:100%}.tl-chip .lnk{border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0;text-decoration:underline;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tl-chip small{color:var(--mute)}.tl-chip .x{border:0;background:none;color:var(--mute);font-size:18px;line-height:1;cursor:pointer;padding:0 2px}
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
 pane.innerHTML=`<div class="box"><div class="tl-sub" role="group" aria-label="${esc(t('tools'))}">${['cal','watch','log','dil','board','inv','read'].map(k=>`<button type="button" data-s="${k}" aria-pressed="${k===sub}">${esc(t(k))}</button>`).join('')}</div><div id="tl-body"></div></div>`;
 pane.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sub=b.dataset.s;try{sessionStorage.setItem('tl-sub',sub)}catch(e){}render(pane,sb,me,lang)});
 const body=pane.querySelector('#tl-body');
 ({cal:calendar,watch:watch,log:logbook,dil:dilution,board:board,inv:inventory,read:readings}[sub]||calendar)(body);
}
/* ---------- Calendario y reservas de equipos ---------- */
let view=new Date();view.setDate(1);let sel=ymd(new Date()),evs=[],bks=[],eqs=[];
const eqName=e=>e?(lang==='en'&&e.name_en?e.name_en:e.name_es):'?';
async function calendar(el){
 const y=view.getFullYear(),m=view.getMonth();
 const first=new Date(y,m,1),startOff=(first.getDay()+6)%7,gridStart=new Date(y,m,1-startOff),gridEnd=new Date(gridStart);gridEnd.setDate(gridEnd.getDate()+42);
 const [a,b,c]=await Promise.all([
  sb.from('lab_events').select('*').gte('starts_at',gridStart.toISOString()).lt('starts_at',gridEnd.toISOString()).order('starts_at'),
  sb.from('equipment_bookings').select('*').gte('starts_at',gridStart.toISOString()).lt('starts_at',gridEnd.toISOString()).order('starts_at'),
  sb.from('equipment').select('*').order('sort')]);
 const err=a.error||b.error||c.error;if(err){say(el,t('errRead')+err.message,1);return}
 evs=a.data||[];bks=b.data||[];eqs=c.data||[];
 const byDay={};const put=(k,x)=>(byDay[k]=byDay[k]||[]).push(x);
 evs.forEach(e=>put(ymd(new Date(e.starts_at)),{k:'e',...e}));bks.forEach(e=>put(ymd(new Date(e.starts_at)),{k:'b',...e}));
 Object.values(byDay).forEach(l=>l.sort((p,q)=>p.starts_at<q.starts_at?-1:1));
 const L=lang==='en'?'en-US':'es-CL';
 const title=first.toLocaleDateString(L,{month:'long',year:'numeric'});
 let cells='';for(let i=0;i<42;i++){const d=new Date(gridStart);d.setDate(d.getDate()+i);const k=ymd(d),list=byDay[k]||[];
  cells+=`<button type="button" data-d="${k}" class="${d.getMonth()!==m?'o':''} ${k===ymd(new Date())?'t':''}" aria-pressed="${k===sel}" aria-label="${esc(d.toLocaleDateString(L,{weekday:'long',day:'numeric',month:'long'}))}${list.length?', '+list.length:''}"><span>${d.getDate()}</span><span class="dots">${list.slice(0,5).map(e=>`<span class="dot${e.k==='b'?' b':e.shared?' s':''}"></span>`).join('')}</span></button>`}
 el.innerHTML=`<div class="cal-h"><h2>${esc(title)}</h2><button class="btn q" type="button" id="cp" aria-label="${esc(t('prev'))}">‹</button><button class="btn q" type="button" id="ct">${esc(t('today'))}</button><button class="btn q" type="button" id="cn" aria-label="${esc(t('next'))}">›</button></div>
 <div class="cal-g">${t('days').map(d=>`<div class="dn">${d}</div>`).join('')}${cells}</div>
 <p class="tl-mute" style="margin:8px 0 0"><span class="dot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#46607F"></span> ${esc(t('mine'))} &nbsp; <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#00897B"></span> ${esc(t('shared'))} &nbsp; <span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#B26A00"></span> ${esc(t('bookings'))}</p>
 <div id="cday" style="margin-top:18px"></div>${me.role==='admin'?'<div id="ceq" style="margin-top:24px"></div>':''}`;
 el.querySelector('#cp').onclick=()=>{view.setMonth(view.getMonth()-1);calendar(el)};
 el.querySelector('#cn').onclick=()=>{view.setMonth(view.getMonth()+1);calendar(el)};
 el.querySelector('#ct').onclick=()=>{view=new Date();view.setDate(1);sel=ymd(new Date());calendar(el)};
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{sel=b.dataset.d;el.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.d===sel));dayView(el.querySelector('#cday'),byDay[sel]||[],el)});
 dayView(el.querySelector('#cday'),byDay[sel]||[],el);
 if(me.role==='admin')eqAdmin(el.querySelector('#ceq'),el);
}
function hm(iso){const d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())}
function dayView(box,list,calEl){
 const d=new Date(sel+'T12:00:00');
 const row=e=>e.k==='b'
  ?`<div class="item"><div><b>${hm(e.starts_at)}–${hm(e.ends_at)} · ${esc(eqName(eqs.find(q=>q.id===e.equipment_id)))}</b><small>${esc(t('booked'))} ${esc(e.owner_name||'')}${e.notes?' · '+esc(e.notes):''}</small></div><div class="row" style="margin:0">${e.owner===me.id||me.role==='admin'?`<button class="btn d" type="button" data-bd="${e.id}">${esc(t('del'))}</button>`:''}</div></div>`
  :`<div class="item"><div><b>${hm(e.starts_at)}${e.ends_at?'–'+hm(e.ends_at):''} · ${esc(e.title)}</b><small>${e.shared?esc(t('shared'))+(e.owner_name?' · '+esc(t('by'))+' '+esc(e.owner_name):''):esc(t('mine'))}${e.notes?' · '+esc(e.notes):''}</small></div><div class="row" style="margin:0">${e.owner===me.id?`<button class="btn q" type="button" data-ee="${e.id}">${esc(t('edit'))}</button>`:''}${e.owner===me.id||me.role==='admin'?`<button class="btn d" type="button" data-ed="${e.id}">${esc(t('del'))}</button>`:''}</div></div>`;
 box.innerHTML=`<h2 style="font-size:20px">${esc(d.toLocaleDateString(lang==='en'?'en-US':'es-CL',{weekday:'long',day:'numeric',month:'long'}))}</h2>
 <div class="list">${list.length?list.map(row).join(''):`<p class="tl-mute">${esc(t('noEv'))}</p>`}</div>
 <div class="row"><button class="btn" type="button" id="cnew">${esc(t('newEv'))}</button>${eqs.some(e=>e.active)?`<button class="btn q" type="button" id="cbk">${esc(t('book'))}</button>`:''}</div><div id="cform"></div>`;
 box.querySelector('#cnew').onclick=()=>evForm(box.querySelector('#cform'),null,calEl);
 const bk=box.querySelector('#cbk');if(bk)bk.onclick=()=>bookForm(box.querySelector('#cform'),calEl);
 box.querySelectorAll('[data-ee]').forEach(b=>b.onclick=()=>evForm(box.querySelector('#cform'),evs.find(x=>String(x.id)===b.dataset.ee),calEl));
 box.querySelectorAll('[data-ed]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;const {error}=await sb.from('lab_events').delete().eq('id',b.dataset.ed);if(error){say(box.querySelector('#cform'),t('err')+error.message,1);return}calendar(calEl)});
 box.querySelectorAll('[data-bd]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;const {error}=await sb.from('equipment_bookings').delete().eq('id',b.dataset.bd);if(error){say(box.querySelector('#cform'),t('err')+error.message,1);return}calendar(calEl)});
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
function bookForm(box,calEl){
 box.innerHTML=`<div class="grid2"><div><label for="bf-q">${esc(t('equip'))}</label><select id="bf-q">${eqs.filter(e=>e.active).map(e=>`<option value="${e.id}">${esc(eqName(e))}</option>`).join('')}</select></div>
 <div><label for="bf-d">${esc(t('date'))}</label><input id="bf-d" type="date" value="${sel}"></div>
 <div><label for="bf-s">${esc(t('from'))}</label><input id="bf-s" type="time" value="09:00"></div>
 <div><label for="bf-e">${esc(t('to').replace(/ \(.*\)/,''))}</label><input id="bf-e" type="time" value="10:00"></div></div>
 <label for="bf-n">${esc(t('notes'))}</label><input id="bf-n" maxlength="1000">
 <div class="row"><button class="btn" type="button" id="bf-ok">${esc(t('book'))}</button><button class="btn q" type="button" id="bf-x">${esc(t('cancel'))}</button></div><div id="bf-m"></div>`;
 box.querySelector('#bf-x').onclick=()=>{box.innerHTML=''};
 box.querySelector('#bf-ok').onclick=async()=>{const v=id=>box.querySelector(id).value.trim();
  const st=new Date(v('#bf-d')+'T'+v('#bf-s')),et=new Date(v('#bf-d')+'T'+v('#bf-e'));
  if(!v('#bf-e')||!(et>st)){say(box.querySelector('#bf-m'),t('endReq'),1);return}
  const {error}=await sb.from('equipment_bookings').insert({equipment_id:+v('#bf-q'),starts_at:st.toISOString(),ends_at:et.toISOString(),notes:v('#bf-n')||null,owner_name:me.full_name||null});
  if(error){say(box.querySelector('#bf-m'),error.code==='23P01'?t('overlap'):t('err')+error.message,1);return}
  sel=v('#bf-d');view=new Date(sel+'T12:00:00');view.setDate(1);calendar(calEl)};
}
function eqAdmin(box,calEl){
 box.innerHTML=`<details><summary style="cursor:pointer;font-weight:600">${esc(t('manageEq'))}</summary>
 <div class="list" style="margin-top:10px">${eqs.map(e=>`<div class="item"><div><b>${esc(e.name_es)}</b><small>${esc(e.name_en||'')}${e.active?'':' · '+esc(t('hide'))}</small></div><div class="row" style="margin:0"><button class="btn q" type="button" data-qa="${e.id}">${esc(e.active?t('hide'):t('show'))}</button></div></div>`).join('')}</div>
 <div class="grid2"><div><label for="qe-es">${esc(t('eqName'))}</label><input id="qe-es" maxlength="120"></div><div><label for="qe-en">${esc(t('eqNameEn'))}</label><input id="qe-en" maxlength="120"></div></div>
 <div class="row"><button class="btn" type="button" id="qe-ok">${esc(t('addEq'))}</button></div><div id="qe-m"></div></details>`;
 box.querySelectorAll('[data-qa]').forEach(b=>b.onclick=async()=>{const e=eqs.find(x=>String(x.id)===b.dataset.qa);const {error}=await sb.from('equipment').update({active:!e.active}).eq('id',e.id);if(error){say(box.querySelector('#qe-m'),t('err')+error.message,1);return}calendar(calEl)});
 box.querySelector('#qe-ok').onclick=async()=>{const es=box.querySelector('#qe-es').value.trim(),en=box.querySelector('#qe-en').value.trim();if(!es)return;
  const {error}=await sb.from('equipment').insert({name_es:es,name_en:en||null,sort:eqs.length+1});if(error){say(box.querySelector('#qe-m'),t('err')+error.message,1);return}calendar(calEl)};
}
/* ---------- Cronómetro y temporizadores ---------- */
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let tick=null,ac=null;
function fmt(ms,cs){ms=Math.max(0,ms);const h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (h?h+':'+pad(m):pad(m))+':'+pad(s)+(cs?'.'+pad(c):'')}
/* Sonidos de alarma con Web Audio (sin archivos) */
const SOUNDS={
 campana:[[0,1318.5,1.6,'sine'],[0,2637,0.9,'sine'],[1.0,1318.5,1.6,'sine'],[1.0,2637,0.9,'sine']],
 digital:[[0,1000,.12,'square'],[.18,1000,.12,'square'],[.36,1000,.12,'square'],[.54,1000,.12,'square'],[1.0,1000,.12,'square'],[1.18,1000,.12,'square'],[1.36,1000,.12,'square'],[1.54,1000,.12,'square']],
 suave:[[0,523.25,.9,'sine'],[.3,659.25,.9,'sine'],[.6,783.99,1.2,'sine']],
 xilofono:[[0,783.99,.35,'triangle'],[.2,987.77,.35,'triangle'],[.4,1174.66,.35,'triangle'],[.6,1567.98,.6,'triangle'],[1.1,1174.66,.35,'triangle'],[1.3,1567.98,.7,'triangle']],
 pulsos:[[0,660,.25,'sawtooth'],[.35,880,.25,'sawtooth'],[.7,660,.25,'sawtooth'],[1.05,880,.25,'sawtooth'],[1.4,660,.25,'sawtooth'],[1.75,880,.25,'sawtooth']],
 sirena:'siren'
};
const SND_KEYS=Object.keys(SOUNDS);
const sndCfg=()=>{const c=LS.get('tl-snd',{});return {name:SND_KEYS.includes(c.name)?c.name:'campana',vol:typeof c.vol==='number'?Math.min(1,Math.max(0,c.vol)):.8,rep:c.rep!==false}};
function audioUnlock(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
 const b=ac.createBuffer(1,1,22050),src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start(0);
 if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(e){}}catch(e){}}
function playSound(name,vol){try{audioUnlock();if(!ac)return 0;const t0=ac.currentTime+.05,v=Math.max(.0001,(vol??sndCfg().vol)*.5);const def=SOUNDS[name]||SOUNDS.campana;
 if(def==='siren'){const os=ac.createOscillator(),g=ac.createGain();os.type='sawtooth';os.frequency.setValueAtTime(600,t0);for(let k=0;k<4;k++){os.frequency.linearRampToValueAtTime(1200,t0+k*.5+.25);os.frequency.linearRampToValueAtTime(600,t0+k*.5+.5)}
  g.gain.setValueAtTime(v*.6,t0);g.gain.setValueAtTime(v*.6,t0+1.9);g.gain.exponentialRampToValueAtTime(.0001,t0+2);os.connect(g);g.connect(ac.destination);os.start(t0);os.stop(t0+2.05);return 2.1}
 let end=0;def.forEach(([o,f,d,type])=>{const os=ac.createOscillator(),g=ac.createGain();os.type=type;os.frequency.value=f;const a=t0+o;
  g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(type==='sine'||type==='triangle'?v:v*.45,a+.015);g.gain.exponentialRampToValueAtTime(.0001,a+d);
  os.connect(g);g.connect(ac.destination);os.start(a);os.stop(a+d+.05);end=Math.max(end,o+d)});return end+.1}catch(e){return 0}}
let ringing=null;
function stopAlarm(){if(ringing){clearInterval(ringing.iv);clearTimeout(ringing.to);ringing=null}try{document.title=document.title.replace(/^⏰ /,'')}catch(e){}
 document.querySelectorAll('.tl-ring').forEach(x=>x.remove())}
function ringAlarm(label){const c=sndCfg();stopAlarm();playSound(c.name,c.vol);try{navigator.vibrate&&navigator.vibrate([400,200,400,200,400])}catch(e){}
 if(!/^⏰ /.test(document.title))document.title='⏰ '+document.title;
 if(c.rep){ringing={iv:setInterval(()=>{playSound(sndCfg().name,sndCfg().vol);try{navigator.vibrate&&navigator.vibrate([400,200,400])}catch(e){}},2600),to:setTimeout(stopAlarm,60000)}}
 else ringing={iv:0,to:setTimeout(stopAlarm,8000)};
 const bar=document.createElement('div');bar.className='tl-ring';bar.setAttribute('role','alert');
 bar.innerHTML=`<span>⏰ <b>${esc(label)}</b> · ${esc(t('done'))}</span><button class="btn" type="button">${esc(t('alarmStop'))}</button>`;
 bar.querySelector('button').onclick=stopAlarm;document.body.appendChild(bar)}
function beep(){ringAlarm('')}
function watch(el){
 el.innerHTML=`<div class="grid2"><div><h2>${esc(t('sw'))}</h2><div class="tl-big" id="sw-d" aria-live="off">00:00.00</div>
 <div class="row" style="margin-top:4px"><button class="btn" type="button" id="sw-s"></button><button class="btn q" type="button" id="sw-l">${esc(t('lap'))}</button><button class="btn q" type="button" id="sw-r">${esc(t('reset'))}</button></div>
 <div id="sw-laps" style="margin-top:12px"></div></div>
 <div><h2>${esc(t('timers'))}</h2><label for="tm-n">${esc(t('tName'))}</label><input id="tm-n" maxlength="60">
 <div class="grid2"><div><label for="tm-m">${esc(t('min'))}</label><input id="tm-m" type="number" min="0" max="1440" value="5"></div><div><label for="tm-s">${esc(t('sec'))}</label><input id="tm-s" type="number" min="0" max="59" value="0"></div></div>
 <div class="tl-snd"><label for="snd-n">${esc(t('snd'))}</label><div class="row" style="margin-top:0"><select id="snd-n" style="flex:1 1 160px">${SND_KEYS.map(k=>`<option value="${k}"${k===sndCfg().name?' selected':''}>${esc(t('s_'+k))}</option>`).join('')}</select><button class="btn q" type="button" id="snd-t">▶ ${esc(t('sndTest'))}</button></div>
 <label for="snd-v">${esc(t('vol'))}</label><input id="snd-v" type="range" min="0" max="100" step="5" value="${Math.round(sndCfg().vol*100)}">
 <label class="row" style="margin:8px 0 0;align-items:center;gap:8px;font-weight:500"><input type="checkbox" id="snd-r" style="width:auto;min-height:0"${sndCfg().rep?' checked':''}> ${esc(t('sndRep'))}</label></div>
 <div class="row"><button class="btn" type="button" id="tm-a">${esc(t('add'))}</button>${'Notification' in window&&Notification.permission==='default'?`<button class="btn q" type="button" id="tm-np">${esc(t('notify'))}</button>`:''}</div>
 <p class="tl-mute" style="margin:12px 0 6px">${esc(t('pre'))}</p><div class="row" style="margin:0">${[1,2,5,10,15,30,45,60].map(n=>`<button class="btn q" type="button" data-pre="${n}">${n} min</button>`).join('')}</div>
 <div class="list" id="tm-l" style="margin-top:14px"></div></div></div><p class="tl-mute" style="margin-top:16px">${esc(t('keep'))}</p>`;
 const sw=()=>LS.get('tl-sw',{run:false,start:0,acc:0,laps:[]});
 const now=s=>s.acc+(s.run?Date.now()-s.start:0);
 const drawSw=()=>{const s=sw();el.querySelector('#sw-s').textContent=s.run?t('pause'):t('start');el.querySelector('#sw-laps').innerHTML=s.laps.length?`<p class="tl-mute">${esc(t('laps'))}</p><ol>${s.laps.map(l=>`<li>${fmt(l,1)}</li>`).join('')}</ol>`:''};
 el.querySelector('#sw-s').onclick=()=>{const s=sw();if(s.run){s.acc=now(s);s.run=false}else{s.start=Date.now();s.run=true}LS.set('tl-sw',s);drawSw()};
 el.querySelector('#sw-l').onclick=()=>{const s=sw();if(!now(s))return;s.laps.push(now(s));LS.set('tl-sw',s);drawSw()};
 el.querySelector('#sw-r').onclick=()=>{LS.set('tl-sw',{run:false,start:0,acc:0,laps:[]});drawSw()};
 if(!window.__tlUnlock){window.__tlUnlock=1;document.addEventListener('pointerdown',audioUnlock,true);document.addEventListener('keydown',audioUnlock,true)}
 const saveSnd=()=>LS.set('tl-snd',{name:el.querySelector('#snd-n').value,vol:+el.querySelector('#snd-v').value/100,rep:el.querySelector('#snd-r').checked});
 el.querySelector('#snd-n').onchange=()=>{saveSnd();playSound(el.querySelector('#snd-n').value)};
 el.querySelector('#snd-v').onchange=saveSnd;el.querySelector('#snd-r').onchange=saveSnd;
 el.querySelector('#snd-t').onclick=()=>{saveSnd();stopAlarm();playSound(sndCfg().name,sndCfg().vol)};
 const np=el.querySelector('#tm-np');if(np)np.onclick=()=>Notification.requestPermission().then(()=>watch(el));
 const add=(name,ms)=>{if(ms<=0)return;const l=LS.get('tl-tm',[]);l.push({id:Date.now()+Math.random(),name:name||fmt(ms),end:Date.now()+ms,total:ms,fired:false});LS.set('tl-tm',l);drawT()};
 el.querySelector('#tm-a').onclick=()=>{const m=+el.querySelector('#tm-m').value||0,s=+el.querySelector('#tm-s').value||0;add(el.querySelector('#tm-n').value.trim(),(m*60+s)*1000);el.querySelector('#tm-n').value=''};
 el.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>add(el.querySelector('#tm-n').value.trim()||b.dataset.pre+' min',b.dataset.pre*60000));
 const drawT=()=>{const l=LS.get('tl-tm',[]),box=el.querySelector('#tm-l');if(!box)return;
  box.innerHTML=l.length?l.map(x=>`<div class="tl-tm" data-id="${x.id}"><div><b class="big" data-left>${fmt(x.end-Date.now())}</b><small style="display:block;color:var(--mute)">${esc(x.name)}</small></div><button class="btn q" type="button" data-rm="${x.id}">${esc(t('stop'))}</button></div>`).join(''):`<p class="tl-mute">${esc(t('noT'))}</p>`;
  box.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{stopAlarm();LS.set('tl-tm',LS.get('tl-tm',[]).filter(x=>String(x.id)!==b.dataset.rm));drawT()})};
 drawSw();drawT();music(el.appendChild(document.createElement('div')));
 clearInterval(tick);tick=setInterval(()=>{
  if(!document.body.contains(el)){clearInterval(tick);return}
  const s=sw();const d=el.querySelector('#sw-d');if(d)d.textContent=fmt(now(s),1);
  const l=LS.get('tl-tm',[]);let ch=false;
  l.forEach(x=>{const row=el.querySelector(`[data-id="${x.id}"]`),left=x.end-Date.now();if(row){row.querySelector('[data-left]').textContent=left>0?fmt(left):t('done');row.classList.toggle('fin',left<=0)}
   if(left<=0&&!x.fired){x.fired=true;ch=true;if(left>-300000)ringAlarm(x.name);try{if('Notification' in window&&Notification.permission==='granted')new Notification('⏰ '+x.name,{body:t('done'),requireInteraction:true,tag:'tl-'+x.id})}catch(e){}}});
  if(ch)LS.set('tl-tm',l);
 },50);
}
/* ---------- Mis imágenes (Google Drive) ---------- */
const okDrive=u=>{try{const x=new URL((u||'').trim());return x.protocol==='https:'&&x.hostname==='drive.google.com'&&u.trim().length<=300}catch(e){return false}};
async function images(el){
 const adm=me.role==='admin';
 const [{data:st},{data:mine},{data:all}]=await Promise.all([
  sb.from('lab_settings').select('key,value').eq('key','drive_parent'),
  sb.from('profiles').select('id,drive_folder_url').eq('id',me.id),
  adm?sb.from('profiles').select('id,full_name,role,drive_folder_url').order('full_name'):Promise.resolve({data:[]})]);
 const parent=(st&&st[0]&&st[0].value)||'',my=(mine&&mine[0]&&mine[0].drive_folder_url)||'';
 const a=(u,lbl,primary)=>okDrive(u)?`<a class="btn${primary?'':' q'}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(lbl)}</a>`:'';
 el.innerHTML=`<div class="box"><h2 style="margin-top:0">${esc(t('imgH'))}</h2><p class="tl-mute" style="margin-top:0">${esc(t('imgLead'))}</p>
 <div class="tl-repo">${okDrive(parent)?`<a class="btn" style="font-size:17px;min-height:52px" href="${esc(parent)}" target="_blank" rel="noopener noreferrer">📁 ${esc(t('openParent'))}</a><code class="tl-url">${esc(parent)}</code>`:`<p class="tl-mute">${esc(t('noParent'))}</p>`}
 ${okDrive(my)?`<div class="row" style="align-items:center"><a class="btn q" href="${esc(my)}" target="_blank" rel="noopener noreferrer">${esc(t('openMine'))}</a><span class="tl-mute">✓ ${esc(t('mineOk'))}</span></div>`:`<p class="tl-mute">${esc(t('noMine'))}</p>`}</div>
 <h3>${esc(t('imgSteps'))}</h3><ol class="tl-steps">${['imgS1','imgS2','imgS3','imgS4','imgS5','imgS6'].map(k=>`<li>${esc(t(k))}</li>`).join('')}</ol>
 <p class="tl-e" style="margin:12px 0">${esc(t('imgRules'))}</p>
 <label for="im-u">${esc(t('myFolder'))}</label><div class="row" style="margin-top:0"><input id="im-u" style="flex:1 1 280px" placeholder="https://drive.google.com/drive/folders/…" value="${esc(my)}"><button class="btn" type="button" id="im-s">${esc(t('saveLink'))}</button></div><div id="im-m"></div>
 <p class="tl-mute" style="margin-top:12px">${esc(t('imgPriv'))}</p>
 ${adm?`<h2 style="margin-top:24px">${esc(t('allFolders'))}</h2>
 <label for="im-p">${esc(t('parentAdmin'))}</label><div class="row" style="margin-top:0"><input id="im-p" style="flex:1 1 280px" placeholder="https://drive.google.com/drive/folders/…" value="${esc(parent)}"><button class="btn" type="button" id="im-ps">${esc(t('saveLink'))}</button></div><div id="im-pm"></div>
 <div class="list" style="margin-top:12px">${(all||[]).filter(p=>p.role==='student'||p.role==='admin').map(p=>`<div class="item"><div><b>${esc(p.full_name||'—')}</b><small>${okDrive(p.drive_folder_url)?'':esc(t('noFolder'))}</small></div><div class="row" style="margin:0;flex-wrap:nowrap"><input data-pf="${p.id}" style="min-width:180px" placeholder="https://drive.google.com/…" value="${esc(p.drive_folder_url||'')}"><button class="btn q" type="button" data-ps="${p.id}">${esc(t('saveLink'))}</button>${a(p.drive_folder_url,'↗',0)}</div></div>`).join('')}</div>`:''}</div>`;
 const save=async(id,v,msg)=>{v=v.trim();if(v&&!okDrive(v)){say(msg,t('badDrive'),1);return}
  const {error}=await sb.from('profiles').update({drive_folder_url:v||null}).eq('id',id);if(error){say(msg,t('err')+error.message,1);return}images(el)};
 el.querySelector('#im-s').onclick=()=>save(me.id,el.querySelector('#im-u').value,el.querySelector('#im-m'));
 if(adm){
  el.querySelector('#im-ps').onclick=async()=>{const v=el.querySelector('#im-p').value.trim(),m=el.querySelector('#im-pm');if(v&&!okDrive(v)){say(m,t('badDrive'),1);return}
   const {error}=await sb.from('lab_settings').upsert({key:'drive_parent',value:v||null,updated_at:new Date().toISOString()});if(error){say(m,t('err')+error.message,1);return}images(el)};
  el.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>save(b.dataset.ps,el.querySelector(`[data-pf="${b.dataset.ps}"]`).value,el.querySelector('#im-pm')));
 }
}
/* ---------- Adjuntos de la bitácora (bucket privado logbook-files) ---------- */
const ATT_BUCKET='logbook-files',ATT_MB=10;
const ATT_TYPES=/^(image\/(jpeg|png|webp|gif|tiff|heic|heif)|application\/pdf|text\/(plain|csv)|application\/(msword|vnd\.ms-excel|vnd\.ms-powerpoint|vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet|presentationml\.presentation)))$/;
const ATT_EXT={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',tif:'image/tiff',tiff:'image/tiff',heic:'image/heic',heif:'image/heif',pdf:'application/pdf',txt:'text/plain',csv:'text/csv',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
const attMime=f=>{const e=(f.name.split('.').pop()||'').toLowerCase();return ATT_TYPES.test(f.type||'')?f.type:(ATT_EXT[e]||f.type||'')};
const attAccept=Object.keys(ATT_EXT).map(e=>'.'+e).join(',');
const kb=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1).replace('.',lang==='en'?'.':',')+' MB';
const safeName=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\-]+/g,'_').replace(/_+/g,'_').slice(-120)||'archivo';
function attCheck(files){const ok=[],bad=[];[...files].forEach(f=>{const m=attMime(f);if(!ATT_TYPES.test(m))bad.push(f.name+': '+t('attType'));else if(f.size>ATT_MB*1048576)bad.push(f.name+': '+t('attBig').replace('{mb}',ATT_MB));else ok.push([f,m])});return {ok,bad}}
async function attUpload(entryId,list){const errs=[],left=[];let i=0;
 for(const [f,m] of list){const path=`${me.id}/${entryId}/${Date.now()}-${i++}_${safeName(f.name)}`;
  /* el tipo viaja en el propio archivo: HEIC y algunos Office llegan sin tipo desde el navegador */
  const up=await sb.storage.from(ATT_BUCKET).upload(path,new File([f],safeName(f.name),{type:m}),{contentType:m,upsert:false});
  if(up.error){errs.push(f.name+': '+up.error.message);left.push([f,m]);continue}
  const {error}=await sb.from('logbook_files').insert({entry_id:entryId,path,name:f.name.slice(0,200),mime:m,size:f.size});
  if(error){errs.push(f.name+': '+error.message);left.push([f,m]);await sb.storage.from(ATT_BUCKET).remove([path])}}
 return {errs,left}}
async function attOpen(path){const w=window.open('about:blank','_blank');const {data,error}=await sb.storage.from(ATT_BUCKET).createSignedUrl(path,60);
 if(error||!data){if(w)w.close();alert(t('errRead')+(error?error.message:''));return}if(w){w.opener=null;w.location.href=data.signedUrl}else location.href=data.signedUrl}
async function attRemove(rows){if(!rows.length)return null;const r1=await sb.storage.from(ATT_BUCKET).remove(rows.map(x=>x.path));if(r1.error)return r1.error;
 const r2=await sb.from('logbook_files').delete().in('id',rows.map(x=>x.id));return r2.error||null}
/* ---------- Bitácora ---------- */
const cl=iso=>new Date(iso).toLocaleString(lang==='en'?'en-US':'es-CL',{timeZone:'America/Santiago',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:lang==='en'?'h12':'h23'});
async function logbook(el){
 const {data,error}=await sb.from('logbook').select('*').eq('owner',me.id).order('created_at',{ascending:false});
 if(error){say(el,t('errRead')+error.message,1);return}
 const rows=data||[];
 const fa=rows.length?await sb.from('logbook_files').select('id,entry_id,path,name,mime,size').eq('owner',me.id).order('created_at'):{data:[]};
 if(fa.error){say(el,t('errRead')+fa.error.message,1);return}
 const files=fa.data||[];const filesOf=id=>files.filter(x=>String(x.entry_id)===String(id));
 const chips=(id,del)=>{const l=filesOf(id);return l.length?`<div class="tl-att">${l.map(x=>`<span class="tl-chip"><button type="button" class="lnk" data-ao="${x.id}">${/^image\//.test(x.mime||'')?'🖼️':/pdf/.test(x.mime||'')?'📄':'📎'} ${esc(x.name)}</button><small>${esc(kb(x.size||0))}</small>${del?`<button type="button" class="x" aria-label="${esc(t('del'))} ${esc(x.name)}" data-ax="${x.id}">×</button>`:''}</span>`).join('')}</div>`:''};
 const wireAtt=box=>{box.querySelectorAll('[data-ao]').forEach(b=>b.onclick=()=>{const x=files.find(z=>String(z.id)===b.dataset.ao);if(x)attOpen(x.path)});
  box.querySelectorAll('[data-ax]').forEach(b=>b.onclick=async()=>{const x=files.find(z=>String(z.id)===b.dataset.ax);if(!x||!confirm(t('confirmDel')))return;const e=await attRemove([x]);if(e){alert(t('err')+e.message);return}files.splice(files.indexOf(x),1);b.closest('.tl-chip').remove()})};
 el.innerHTML=`<p class="tl-mute">${esc(t('private'))}</p><div class="row" style="margin-top:0"><button class="btn" type="button" id="lb-n">${esc(t('newEntry'))}</button>${rows.length?`<button class="btn q" type="button" id="lb-x">${esc(t('export'))}</button>`:''}</div>
 <div id="lb-f"></div><label for="lb-q">${esc(t('search'))}</label><input id="lb-q" type="search"><div class="list" id="lb-l" style="margin-top:12px"></div>`;
 const draw=q=>{q=(q||'').toLowerCase();const l=rows.filter(r=>!q||[r.title,r.project,r.body].join(' ').toLowerCase().includes(q));
  el.querySelector('#lb-l').innerHTML=l.length?l.map(r=>`<div class="tl-e"><div class="item" style="padding:0;border:0;background:none"><div><small style="color:var(--ink);font-weight:600">🕒 ${esc(t('stamp'))} ${esc(cl(r.created_at))}${new Date(r.updated_at)-new Date(r.created_at)>60000?' · '+esc(t('edited'))+' '+esc(cl(r.updated_at)):''}</small><b>${esc(r.title)}</b><small>${esc(t('expDate'))}: ${esc(r.entry_date)}</small>${r.project?`<small>${esc(r.project)}</small>`:''}${chips(r.id,false)}</div><div class="row" style="margin:0"><button class="btn q" type="button" data-le="${r.id}">${esc(t('edit'))}</button><button class="btn d" type="button" data-ld="${r.id}">${esc(t('del'))}</button></div></div>${r.body?`<pre>${esc(r.body)}</pre>`:''}</div>`).join(''):`<p class="tl-mute">${esc(t('noLog'))}</p>`;
  wireAtt(el.querySelector('#lb-l'));
  el.querySelectorAll('[data-le]').forEach(b=>b.onclick=()=>form(rows.find(r=>String(r.id)===b.dataset.le)));
  el.querySelectorAll('[data-ld]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;const fe=await attRemove(filesOf(b.dataset.ld));if(fe){say(el.querySelector('#lb-f'),t('err')+fe.message,1);return}const {error}=await sb.from('logbook').delete().eq('id',b.dataset.ld);if(error){say(el.querySelector('#lb-f'),t('err')+error.message,1);return}logbook(el)})};
 const form=r=>{const f=el.querySelector('#lb-f');
  f.innerHTML=`<div class="grid2"><div><label for="lf-d">${esc(t('expDate'))}</label><input id="lf-d" type="date" value="${r?r.entry_date:ymd(new Date())}"></div><div><label for="lf-t">${esc(t('evTitle'))}</label><input id="lf-t" maxlength="200" value="${esc(r?r.title:'')}"></div></div>
  <p class="tl-mute" style="margin:10px 0 0">🕒 ${r?esc(t('stamp'))+' '+esc(cl(r.created_at)):esc(t('stampNote'))}</p><label for="lf-p">${esc(t('project'))}</label><input id="lf-p" maxlength="200" value="${esc(r?r.project||'':'')}">
  <label for="lf-b">${esc(t('body'))}</label><textarea id="lf-b" maxlength="20000" style="min-height:200px">${esc(r?r.body||'':'')}</textarea>
  <label for="lf-a">${esc(t('attAdd'))}</label>${r?chips(r.id,true):''}<input id="lf-a" type="file" multiple accept="${attAccept}"><p class="tl-mute" style="margin:6px 0 0">${esc(t('attHelp').replace('{mb}',ATT_MB))}${r?'':' '+esc(t('attSaveFirst'))}</p><div id="lf-al" class="tl-mute"></div>
  <div class="row"><button class="btn" type="button" id="lf-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="lf-x">${esc(t('cancel'))}</button></div><div id="lf-m"></div>`;
  f.querySelector('#lf-x').onclick=()=>{f.innerHTML=''};wireAtt(f);let pend={ok:[],bad:[]};
  const showPend=()=>{const c=pend;f.querySelector('#lf-al').innerHTML=c.ok.map(([x])=>'• '+esc(x.name)+' ('+esc(kb(x.size))+')').join('<br>')+(c.bad.length?'<div class="msg e">'+c.bad.map(esc).join('<br>')+'</div>':'')};
  f.querySelector('#lf-a').onchange=e=>{pend=attCheck(e.target.files);showPend()};
  f.querySelector('#lf-ok').onclick=async()=>{const v=id=>f.querySelector(id).value.trim();
   if(!v('#lf-t')||!v('#lf-d')){say(f.querySelector('#lf-m'),t('err')+t('evTitle')+' / '+t('date'),1);return}
   f.querySelector('#lf-ok').disabled=true;const row={entry_date:v('#lf-d'),title:v('#lf-t'),project:v('#lf-p')||null,body:v('#lf-b')||null};
   const c=pend;if(c.bad.length){f.querySelector('#lf-ok').disabled=false;say(f.querySelector('#lf-m'),c.bad.join(' · '),1);return}
   const res=r?await sb.from('logbook').update(row).eq('id',r.id).select('id').single():await sb.from('logbook').insert(row).select('id').single();
   if(res.error){f.querySelector('#lf-ok').disabled=false;say(f.querySelector('#lf-m'),t('err')+res.error.message,1);return}
   if(c.ok.length){f.querySelector('#lf-ok').disabled=true;say(f.querySelector('#lf-m'),t('attUp'));const {errs,left}=await attUpload(res.data.id,c.ok);if(errs.length){/* la entrada ya quedó guardada: reintentar solo lo que faltó, sin duplicarla */r=r||{...row,id:res.data.id};pend={ok:left,bad:[]};f.querySelector('#lf-a').value='';showPend();say(f.querySelector('#lf-m'),t('err')+errs.join(' · '),1);f.querySelector('#lf-ok').disabled=false;return}}
   logbook(el)};
  f.querySelector('#lf-t').focus()};
 el.querySelector('#lb-n').onclick=()=>form(null);
 const ex=el.querySelector('#lb-x');if(ex)ex.onclick=()=>{const txt=rows.map(r=>`[${t('stamp')} ${cl(r.created_at)}]\n${r.entry_date} — ${r.title}${r.project?'\n['+r.project+']':''}\n${r.body||''}\n`).join('\n----------------------------------------\n\n');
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
 moreCalcs(el.appendChild(document.createElement('div')));
}
/* ---------- Música ---------- */
function ytParse(u){try{let raw=(u||'').trim();if(!/^https?:\/\//i.test(raw))raw='https://'+raw;const x=new URL(raw);const h=x.hostname.toLowerCase().replace(/^(www|m)\./,'');
 if(!['youtube.com','youtu.be','music.youtube.com','youtube-nocookie.com'].includes(h))return null;
 const ok=s=>/^[\w-]{6,64}$/.test(s||'');const list=x.searchParams.get('list');
 let v=h==='youtu.be'?x.pathname.split('/')[1]:x.searchParams.get('v');
 if(!v){const m=x.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{6,20})/);if(m)v=m[1]}
 let st=x.searchParams.get('t')||x.searchParams.get('start')||'';
 if(st){const m=String(st).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);st=m?((+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0)):0}
 return {v:ok(v)?v:'',list:ok(list)&&list!=='WL'&&list!=='LL'?list:'',start:st||0}}catch(e){return null}}
function ytEmbed(u){const p=ytParse(u);if(!p||(!p.v&&!p.list))return null;
 const q=new URLSearchParams({rel:'0',playsinline:'1'});try{if(location.origin&&location.origin.startsWith('http'))q.set('origin',location.origin)}catch(e){}
 if(p.start)q.set('start',p.start);
 if(p.v){if(p.list)q.set('list',p.list);return 'https://www.youtube.com/embed/'+p.v+'?'+q}
 q.set('list',p.list);return 'https://www.youtube.com/embed/videoseries?'+q}
function ytWatch(u){const p=ytParse(u);if(!p)return null;
 if(p.v)return 'https://www.youtube.com/watch?v='+p.v+(p.list?'&list='+p.list:'')+(p.start?'&t='+p.start+'s':'');
 return p.list?'https://www.youtube.com/playlist?list='+p.list:null}
function music(box){
 const saved=LS.get('tl-yt','');
 box.innerHTML=`<h2 style="margin-top:22px">${esc(t('music'))}</h2><label for="yt-u">${esc(t('ytUrl'))}</label><div class="row" style="margin-top:0"><input id="yt-u" style="flex:1 1 260px" placeholder="https://www.youtube.com/watch?v=…" value="${esc(saved)}"><button class="btn" type="button" id="yt-p">${esc(t('play'))}</button></div><p class="tl-mute">${esc(t('ytNote'))}</p><div id="yt-f"></div>`;
 const show=()=>{const u=box.querySelector('#yt-u').value,src=ytEmbed(u),w=ytWatch(u),f=box.querySelector('#yt-f');
  if(!src){if(u.trim())say(f,t('ytBad'),1);else f.innerHTML='';return}
  LS.set('tl-yt',u.trim());
  f.innerHTML=`<div style="position:relative;aspect-ratio:16/9;max-width:720px;background:#0D1424;border-radius:10px"><iframe src="${esc(src)}" title="${esc(t('music'))}" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="row" style="margin-top:10px;align-items:center"><a class="btn q" href="${esc(w)}" target="_blank" rel="noopener">${esc(t('ytOpen'))}</a><span class="tl-mute" style="flex:1 1 260px">${esc(t('ytHelp'))}</span></p>`};
 box.querySelector('#yt-p').onclick=show;box.querySelector('#yt-u').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();show()}});if(saved)show();
}
/* ---------- Más calculadoras ---------- */
const UN={mass:{kg:1e3,g:1,mg:1e-3,'µg':1e-6,ng:1e-9},vol:{L:1,mL:1e-3,'µL':1e-6,nL:1e-9},conc:{M:1,mM:1e-3,'µM':1e-6,nM:1e-9,pM:1e-12}};
const sel_=(id,o,d)=>`<select id="${id}">${Object.keys(o).map(k=>`<option${k===d?' selected':''}>${k}</option>`).join('')}</select>`;
function moreCalcs(box){
 box.innerHTML=`<div class="grid2" style="margin-top:24px"><div><h2>${esc(t('mol'))}</h2>
 <label for="m-mw">${esc(t('mw'))}</label><input id="m-mw" inputmode="decimal" placeholder="58,44">
 <div class="grid2"><div><label for="m-c">${esc(t('molar'))}</label><input id="m-c" inputmode="decimal"></div><div><label for="m-cu">&nbsp;</label>${sel_('m-cu',UN.conc,'mM')}</div>
 <div><label for="m-v">${esc(t('vol'))}</label><input id="m-v" inputmode="decimal"></div><div><label for="m-vu">&nbsp;</label>${sel_('m-vu',UN.vol,'mL')}</div></div>
 <div class="tl-out" id="m-out" aria-live="polite"></div></div>
 <div><h2>${esc(t('conv'))}</h2><label for="u-k">${esc(t('kind'))}</label><select id="u-k"><option value="mass">${esc(t('k_mass'))}</option><option value="vol">${esc(t('k_vol'))}</option><option value="conc">${esc(t('k_conc'))}</option></select>
 <label for="u-v">${esc(t('value'))}</label><input id="u-v" inputmode="decimal" value="1"><div class="grid2"><div><label for="u-f">${esc(t('fromU'))}</label><span id="u-fs"></span></div><div><label for="u-t">${esc(t('toU'))}</label><span id="u-ts"></span></div></div>
 <div class="tl-out" id="u-out" aria-live="polite"></div></div></div>`;
 const $=id=>box.querySelector(id);
 const mol=()=>{const mw=num($('#m-mw').value),c=num($('#m-c').value),v=num($('#m-v').value),o=$('#m-out');if(!mw||!c||!v){o.textContent='';return}
  const g=mw*c*UN.conc[$('#m-cu').value]*v*UN.vol[$('#m-vu').value];const u=g>=1?['g',1]:g>=1e-3?['mg',1e-3]:g>=1e-6?['µg',1e-6]:['ng',1e-9];
  o.textContent=`${t('mass')}: ${nice(g/u[1])} ${u[0]}`};
 ['#m-mw','#m-c','#m-v','#m-cu','#m-vu'].forEach(i=>$(i).addEventListener('input',mol));
 const kinds=()=>{const k=$('#u-k').value,o=UN[k],ks=Object.keys(o);$('#u-fs').innerHTML=sel_('u-f',o,ks[1]);$('#u-ts').innerHTML=sel_('u-t',o,ks[2]);$('#u-f').oninput=conv;$('#u-t').oninput=conv;conv()};
 const conv=()=>{const k=$('#u-k').value,v=num($('#u-v').value),o=$('#u-out');if(v===null){o.textContent='';return}
  o.textContent=`${nice(v)} ${$('#u-f').value} = ${nice(v*UN[k][$('#u-f').value]/UN[k][$('#u-t').value])} ${$('#u-t').value}`};
 $('#u-k').oninput=kinds;$('#u-v').oninput=conv;kinds();
}
/* ---------- Avisos ---------- */
async function board(el){
 const {data,error}=await sb.from('announcements').select('*').order('pinned',{ascending:false}).order('created_at',{ascending:false});
 if(error){say(el,t('errRead')+error.message,1);return}
 const rows=data||[],adm=me.role==='admin',L=lang==='en'?'en-US':'es-CL';
 el.innerHTML=`${adm?`<div class="row" style="margin-top:0"><button class="btn" type="button" id="an-n">${esc(t('newAnn'))}</button></div><div id="an-f"></div>`:`<p class="tl-mute">${esc(t('annOnly'))}</p>`}
 <div class="list" style="margin-top:12px">${rows.length?rows.map(r=>`<div class="tl-e"><div class="item" style="padding:0;border:0;background:none"><div><b>${r.pinned?'📌 ':''}${esc(r.title)}</b><small>${esc(r.author_name||'')} · ${esc(new Date(r.created_at).toLocaleDateString(L,{day:'numeric',month:'long',year:'numeric'}))}</small></div>${adm?`<div class="row" style="margin:0"><button class="btn q" type="button" data-ae="${r.id}">${esc(t('edit'))}</button><button class="btn d" type="button" data-ad="${r.id}">${esc(t('del'))}</button></div>`:''}</div>${r.body?`<pre>${esc(r.body)}</pre>`:''}</div>`).join(''):`<p class="tl-mute">${esc(t('noAnn'))}</p>`}</div>`;
 if(!adm)return;
 const form=r=>{const f=el.querySelector('#an-f');f.innerHTML=`<label for="af-t">${esc(t('annTitle'))}</label><input id="af-t" maxlength="200" value="${esc(r?r.title:'')}"><label for="af-b">${esc(t('annBody'))}</label><textarea id="af-b" maxlength="5000">${esc(r?r.body||'':'')}</textarea><label><input type="checkbox" id="af-p" ${r&&r.pinned?'checked':''}>${esc(t('pin'))}</label><div class="row"><button class="btn" type="button" id="af-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="af-x">${esc(t('cancel'))}</button></div><div id="af-m"></div>`;
  f.querySelector('#af-x').onclick=()=>{f.innerHTML=''};
  f.querySelector('#af-ok').onclick=async()=>{const row={title:f.querySelector('#af-t').value.trim(),body:f.querySelector('#af-b').value.trim()||null,pinned:f.querySelector('#af-p').checked};
   if(!row.title)return;const {error}=r?await sb.from('announcements').update(row).eq('id',r.id):await sb.from('announcements').insert({...row,author_name:me.full_name||null});
   if(error){say(f.querySelector('#af-m'),t('err')+error.message,1);return}board(el)}};
 el.querySelector('#an-n').onclick=()=>form(null);
 el.querySelectorAll('[data-ae]').forEach(b=>b.onclick=()=>form(rows.find(r=>String(r.id)===b.dataset.ae)));
 el.querySelectorAll('[data-ad]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;await sb.from('announcements').delete().eq('id',b.dataset.ad);board(el)});
}
/* ---------- Inventario ---------- */
async function inventory(el){
 const {data,error}=await sb.from('inventory').select('*').order('name');
 if(error){say(el,t('errRead')+error.message,1);return}
 const rows=data||[],stl=s=>t('st_'+s),col={ok:'var(--ok,#00695C)',low:'#B26A00',out:'#c62828'};
 el.innerHTML=`<div class="row" style="margin-top:0"><button class="btn" type="button" id="iv-n">${esc(t('newItem'))}</button></div><div id="iv-f"></div>
 <div class="grid2"><div><label for="iv-q">${esc(t('find'))}</label><input id="iv-q" type="search"></div><div><label for="iv-s">${esc(t('status'))}</label><select id="iv-s"><option value="">${esc(t('all'))}</option>${['low','out','ok'].map(s=>`<option value="${s}">${esc(stl(s))}</option>`).join('')}</select></div></div>
 <div class="list" id="iv-l" style="margin-top:12px"></div>`;
 const draw=()=>{const q=el.querySelector('#iv-q').value.toLowerCase(),st=el.querySelector('#iv-s').value;
  const l=rows.filter(r=>(!st||r.status===st)&&(!q||[r.name,r.catalog,r.location,r.notes].join(' ').toLowerCase().includes(q))).sort((a,b)=>({out:0,low:1,ok:2}[a.status]-{out:0,low:1,ok:2}[b.status])||a.name.localeCompare(b.name));
  el.querySelector('#iv-l').innerHTML=l.length?l.map(r=>`<div class="item"><div><b>${esc(r.name)}</b> <span class="tag" style="color:${col[r.status]}">${esc(stl(r.status))}</span><small>${[r.catalog,r.location&&'📍 '+r.location,r.quantity,r.notes].filter(Boolean).map(esc).join(' · ')}</small><small>${esc(t('updated'))} ${esc(r.updated_by_name||'')} · ${esc(new Date(r.updated_at).toLocaleDateString(lang==='en'?'en-US':'es-CL'))}</small></div><div class="row" style="margin:0"><button class="btn q" type="button" data-ie="${r.id}">${esc(t('edit'))}</button>${me.role==='admin'?`<button class="btn d" type="button" data-id="${r.id}">${esc(t('del'))}</button>`:''}</div></div>`).join(''):`<p class="tl-mute">${esc(t('noInv'))}</p>`;
  el.querySelectorAll('[data-ie]').forEach(b=>b.onclick=()=>form(rows.find(r=>String(r.id)===b.dataset.ie)));
  el.querySelectorAll('[data-id]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;await sb.from('inventory').delete().eq('id',b.dataset.id);inventory(el)})};
 const form=r=>{const f=el.querySelector('#iv-f');
  f.innerHTML=`<div class="grid2"><div><label for="if-n">${esc(t('item'))}</label><input id="if-n" maxlength="200" value="${esc(r?r.name:'')}"></div><div><label for="if-c">${esc(t('catalog'))}</label><input id="if-c" maxlength="120" value="${esc(r?r.catalog||'':'')}"></div>
  <div><label for="if-w">${esc(t('where'))}</label><input id="if-w" maxlength="200" value="${esc(r?r.location||'':'')}"></div><div><label for="if-q">${esc(t('qty'))}</label><input id="if-q" maxlength="80" value="${esc(r?r.quantity||'':'')}"></div>
  <div><label for="if-s">${esc(t('status'))}</label><select id="if-s">${['ok','low','out'].map(s=>`<option value="${s}"${r&&r.status===s?' selected':''}>${esc(stl(s))}</option>`).join('')}</select></div></div>
  <label for="if-o">${esc(t('notes'))}</label><input id="if-o" maxlength="1000" value="${esc(r?r.notes||'':'')}">
  <div class="row"><button class="btn" type="button" id="if-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="if-x">${esc(t('cancel'))}</button></div><div id="if-m"></div>`;
  f.querySelector('#if-x').onclick=()=>{f.innerHTML=''};
  f.querySelector('#if-ok').onclick=async()=>{const v=id=>f.querySelector(id).value.trim();if(!v('#if-n'))return;
   const row={name:v('#if-n'),catalog:v('#if-c')||null,location:v('#if-w')||null,quantity:v('#if-q')||null,status:v('#if-s'),notes:v('#if-o')||null,updated_by:me.id,updated_by_name:me.full_name||null,updated_at:new Date().toISOString()};
   const {error}=r?await sb.from('inventory').update(row).eq('id',r.id):await sb.from('inventory').insert(row);
   if(error){say(f.querySelector('#if-m'),t('err')+error.message,1);return}inventory(el)};
  f.querySelector('#if-n').focus()};
 el.querySelector('#iv-n').onclick=()=>form(null);el.querySelector('#iv-q').oninput=draw;el.querySelector('#iv-s').oninput=draw;draw();
}
/* ---------- Lecturas ---------- */
async function readings(el){
 const [a,b]=await Promise.all([sb.from('readings').select('*').order('created_at',{ascending:false}),sb.from('reading_comments').select('*').order('created_at')]);
 const err=a.error||b.error;if(err){say(el,t('errRead')+err.message,1);return}
 const rows=a.data||[],cm=b.data||[],L=lang==='en'?'en-US':'es-CL';
 el.innerHTML=`<div class="row" style="margin-top:0"><button class="btn" type="button" id="rd-n">${esc(t('newRead'))}</button></div><div id="rd-f"></div>
 <div class="list" style="margin-top:12px">${rows.length?rows.map(r=>{const cs=cm.filter(c=>c.reading_id===r.id);return `<div class="tl-e"><div class="item" style="padding:0;border:0;background:none"><div><b>${esc(r.title)}</b><small>${esc(r.ref||'')}${r.ref?' · ':''}${esc(r.added_by_name||'')} · ${esc(new Date(r.created_at).toLocaleDateString(L))}</small></div><div class="row" style="margin:0">${/^https:\/\//.test(r.url||'')?`<a class="btn q" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(t('open'))}</a>`:''}${r.added_by===me.id||me.role==='admin'?`<button class="btn d" type="button" data-rd="${r.id}">${esc(t('del'))}</button>`:''}</div></div>
  <details style="margin-top:8px"><summary style="cursor:pointer">${esc(t('comments'))} (${cs.length})</summary><div class="list" style="margin:8px 0">${cs.map(c=>`<div class="item"><div>${esc(c.body)}<small>${esc(c.author_name||'')} · ${esc(new Date(c.created_at).toLocaleDateString(L))}</small></div>${c.author===me.id||me.role==='admin'?`<button class="btn d" type="button" data-cd="${c.id}">${esc(t('del'))}</button>`:'<span></span>'}</div>`).join('')}</div>
  <label for="rc-${r.id}">${esc(t('comment'))}</label><textarea id="rc-${r.id}" maxlength="2000" style="min-height:70px"></textarea><div class="row" style="margin-top:8px"><button class="btn q" type="button" data-rc="${r.id}">${esc(t('addCom'))}</button></div></details></div>`}).join(''):`<p class="tl-mute">${esc(t('noRead'))}</p>`}</div>`;
 el.querySelector('#rd-n').onclick=()=>{const f=el.querySelector('#rd-f');
  f.innerHTML=`<label for="rf-t">${esc(t('rTitle'))}</label><input id="rf-t" maxlength="400"><div class="grid2"><div><label for="rf-u">${esc(t('rUrl'))}</label><input id="rf-u" type="url" maxlength="500" placeholder="https://doi.org/…"></div><div><label for="rf-r">${esc(t('rRef'))}</label><input id="rf-r" maxlength="300"></div></div><div class="row"><button class="btn" type="button" id="rf-ok">${esc(t('save'))}</button><button class="btn q" type="button" id="rf-x">${esc(t('cancel'))}</button></div><div id="rf-m"></div>`;
  f.querySelector('#rf-x').onclick=()=>{f.innerHTML=''};
  f.querySelector('#rf-ok').onclick=async()=>{const v=id=>f.querySelector(id).value.trim(),u=v('#rf-u');if(!v('#rf-t'))return;if(u&&!/^https:\/\//.test(u)){say(f.querySelector('#rf-m'),t('rUrl'),1);return}
   const {error}=await sb.from('readings').insert({title:v('#rf-t'),url:u||null,ref:v('#rf-r')||null,added_by_name:me.full_name||null});if(error){say(f.querySelector('#rf-m'),t('err')+error.message,1);return}readings(el)}};
 el.querySelectorAll('[data-rd]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;await sb.from('readings').delete().eq('id',b.dataset.rd);readings(el)});
 el.querySelectorAll('[data-cd]').forEach(b=>b.onclick=async()=>{if(!confirm(t('confirmDel')))return;await sb.from('reading_comments').delete().eq('id',b.dataset.cd);readings(el)});
 el.querySelectorAll('[data-rc]').forEach(b=>b.onclick=async()=>{const ta=el.querySelector('#rc-'+b.dataset.rc),body=ta.value.trim();if(!body)return;
  const {error}=await sb.from('reading_comments').insert({reading_id:+b.dataset.rc,body,author_name:me.full_name||null});if(error){alert(t('err')+error.message);return}readings(el)});
}
/* ---------- Clima en Talca (Open-Meteo, sin clave ni ubicación del usuario) ---------- */
const WMO={0:['☀️','Despejado','Clear'],1:['🌤️','Mayormente despejado','Mainly clear'],2:['⛅','Parcialmente nublado','Partly cloudy'],3:['☁️','Nublado','Overcast'],45:['🌫️','Neblina','Fog'],48:['🌫️','Neblina','Fog'],51:['🌦️','Llovizna','Drizzle'],53:['🌦️','Llovizna','Drizzle'],55:['🌦️','Llovizna','Drizzle'],56:['🌧️','Llovizna helada','Freezing drizzle'],57:['🌧️','Llovizna helada','Freezing drizzle'],61:['🌧️','Lluvia débil','Light rain'],63:['🌧️','Lluvia','Rain'],65:['🌧️','Lluvia intensa','Heavy rain'],66:['🌧️','Lluvia helada','Freezing rain'],67:['🌧️','Lluvia helada','Freezing rain'],71:['🌨️','Nieve débil','Light snow'],73:['🌨️','Nieve','Snow'],75:['❄️','Nieve intensa','Heavy snow'],77:['🌨️','Granizo fino','Snow grains'],80:['🌦️','Chubascos','Showers'],81:['🌦️','Chubascos','Showers'],82:['⛈️','Chubascos fuertes','Heavy showers'],85:['🌨️','Chubascos de nieve','Snow showers'],86:['🌨️','Chubascos de nieve','Snow showers'],95:['⛈️','Tormenta','Thunderstorm'],96:['⛈️','Tormenta con granizo','Thunderstorm with hail'],99:['⛈️','Tormenta con granizo','Thunderstorm with hail']};
const WX_URL='https://api.open-meteo.com/v1/forecast?latitude=-35.43&longitude=-71.66&current=temperature_2m,apparent_temperature,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FSantiago&forecast_days=1';
let wxTimer=null;
async function weather(el,lng){if(!el)return;const en=lng==='en';
 if(!document.getElementById('tl-wx-css')){const st=document.createElement('style');st.id='tl-wx-css';st.textContent='.tl-wx{display:inline-flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:var(--bg);margin:4px 0 14px}.tl-wx .e{font-size:28px;line-height:1}.tl-wx b{font-size:24px}.tl-wx small{display:block;color:var(--mute)}';document.head.appendChild(st)}
 const draw=d=>{const c=d.current||{},dl=d.daily||{},w=WMO[c.weather_code]||['🌡️','',''];const ic=c.is_day===0&&c.weather_code<=1?'🌙':w[0];
  const r=v=>Math.round(v);el.innerHTML=`<div class="tl-wx" role="status" aria-label="${en?'Weather in Talca':'Clima en Talca'}"><span class="e" aria-hidden="true">${ic}</span><div><b>${r(c.temperature_2m)}°C</b> <span>${esc(en?'Talca':'Talca')} · ${esc(w[en?2:1])}</span><small>${en?'Feels like':'Sensación'} ${r(c.apparent_temperature)}°C · ${en?'Max':'Máx.'} ${r(dl.temperature_2m_max[0])}°C · ${en?'Min':'Mín.'} ${r(dl.temperature_2m_min[0])}°C</small></div></div>`};
 try{const cached=JSON.parse(sessionStorage.getItem('tl-wx')||'null');if(cached&&Date.now()-cached.at<15*60000){draw(cached.d)}else{
  const res=await fetch(WX_URL);if(!res.ok)throw 0;const d=await res.json();if(!d||!d.current||typeof d.current.temperature_2m!=='number')throw 0;
  try{sessionStorage.setItem('tl-wx',JSON.stringify({at:Date.now(),d}))}catch(e){}draw(d)}}catch(e){el.innerHTML=''}
 clearTimeout(wxTimer);wxTimer=setTimeout(()=>{if(document.body.contains(el)){try{sessionStorage.removeItem('tl-wx')}catch(e){}weather(el,lng)}},15*60000)}
function renderRepo(pane,client,profile,lng){sb=client;me=profile;lang=lng==='en'?'en':'es';root=pane;
 if(!document.getElementById('tl-css')){const st=document.createElement('style');st.id='tl-css';st.textContent=CSS;document.head.appendChild(st)}
 pane.innerHTML='<div id="tl-body"></div>';images(pane.querySelector('#tl-body'))}
window.LabTools={render,renderRepo,weather,label:l=>W[l==='en'?'en':'es'].tools,repoLabel:l=>W[l==='en'?'en':'es'].repo};
})();
