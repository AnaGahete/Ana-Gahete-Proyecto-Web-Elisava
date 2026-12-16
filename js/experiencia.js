(() => {
 'use strict';
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const welcome=$('#benvinguda-recorregut'),welcomeKey='efecte-domino-recorregut-benvinguda-v1';
 let welcomeSeen=false;try{welcomeSeen=localStorage.getItem(welcomeKey)==='vist';}catch{}
 if(!welcomeSeen){welcome.showModal();welcome.addEventListener('cancel',event=>event.preventDefault());}
 $('#comencar-recorregut').addEventListener('click',()=>{try{localStorage.setItem(welcomeKey,'vist');}catch{}welcome.close();$('#titol-relat').setAttribute('tabindex','-1');$('#titol-relat').focus({preventScroll:true});});

 const steps=all('.pas[data-step]'),names=['Preparar-me','Escales','Porta','Canvis','Empatitza'],modes=['normalitat','lesio'];
 const inventory=new Set(['claus']),counts={normalitat:0,lesio:0},doors={normalitat:false,lesio:false},doorAttempts={normalitat:0,lesio:0};
 const loads={claus:{label:'Claus',hands:0},bossa:{label:'Bossa',hands:1},motxilla:{label:'Motxilla',hands:0},mobil:{label:'Mòbil',hands:1},got:{label:'Got',hands:1},caixa:{label:'Caixa',hands:2},paraigua:{label:'Paraigua',hands:1}};
 const seenCards=new Set(),openCards=new Set();
 let step=0,tried=false,help=false,doorPhase=0,discovered=0,selectedCard=null,preparationCompleted=false,preparedLoad=0;
 const handLoad=()=>[...inventory].reduce((n,k)=>n+loads[k].hands,0);
 const hands=(mode,load=handLoad())=>Math.max(0,2-load-(mode==='lesio'?1:0));
 const phases=['Treure les claus de la butxaca i obrir el pany','Coordinar el suport i sostenir la porta','Travessar el llindar'];
 const completedSteps=()=>[preparationCompleted,counts.lesio===3,doors.normalitat&&doors.lesio,discovered===6];
 function lastUnlocked(){const first=completedSteps().findIndex(done=>!done);return first<0?4:first;}
 // Els passos no són enllaços profunds: la URL no promet saltar interaccions.
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 const fractions=[0,.25,.5,.75,1];
 const original=$('.cami-actiu');original.dataset.route='normalitat';
 const second=original.cloneNode(true);second.dataset.route='lesio';second.classList.add('ruta-lesio');original.after(second);
 $('#cursor-halo').remove();const marker=$('#cursor-recorregut');marker.dataset.marker='normalitat';
 const marker2=marker.cloneNode(true);marker2.removeAttribute('id');marker2.dataset.marker='lesio';marker.after(marker2);
 const stairProgress={normalitat:0,lesio:0};let stairRunning=false,stairStart=0,stairFrame=0;
 function insights(){return [
  {short:help?'He necessitat ajuda':doorPhase>0?'He coordinat més gestos':'Les crosses també ocupen les mans',detail:help?'Has demanat que sostinguessin la porta. Rebre ajuda també forma part del recorregut.':doorPhase>0?'Has avançat per la seqüència de la porta: suport, pom i pas han necessitat atenció.':'Encara que no portis bosses, les crosses canvien les mans que tens disponibles.'},
  {short:'He hagut de planificar abans de sortir',detail:'Abans de començar el trajecte, cal pensar què portes, on guardes les claus i quines mans necessitaràs. Sortir de casa també comença abans de travessar la porta.'},
  {short:counts.lesio>0?'He anat graó a graó':'Cada passa pot demanar més atenció',detail:counts.lesio>0?'Has comparat dos ritmes sobre els mateixos graons. Coordinar suport i passa pot demanar més atenció.':'No sempre es veu la preparació que hi ha darrere d’un gest quotidià.'},
  {short:'L’esforç no sempre es veu',detail:'Des de fora es veu una porta oberta o un trajecte acabat. No sempre es veu l’atenció i la coordinació que han necessitat.'},
  {short:'El temps també compta',detail:'Fer el mateix trajecte pot requerir més temps. Donar espai a un altre ritme també és una manera d’acompanyar.'},
  {short:'L’autonomia pot canviar',detail:'Decidir què pots fer pel teu compte i quan demanar ajuda també forma part d’una recuperació. Necessitar suport no elimina la capacitat de decidir.'}

 ];}

 function renderInsights(){
  const items=insights();discovered=seenCards.size;
  all('[data-card]').forEach(button=>{const i=Number(button.dataset.card),open=openCards.has(i);button.classList.toggle('girada',open);button.classList.toggle('carta-activa',selectedCard===i&&open);button.setAttribute('aria-pressed',String(open));button.setAttribute('aria-label',open?items[i].short+'. Torna a girar la carta.':'Girar la carta '+(i+1));button.querySelector('.carta-titol').textContent=items[i].short;});
  $('#canvis-comptador').textContent=discovered+' / 6 cartes descobertes';
  $('#tema-text').textContent=selectedCard!==null&&openCards.has(selectedCard)?items[selectedCard].detail:discovered===6?'Has fet visibles sis canvis. Pots continuar o tornar a mirar les cartes.':'Cada carta descoberta deixa una marca vermella sobre la figura.';
  const holder=$('#canvis-figura');holder.replaceChildren();holder.setAttribute('aria-label','Canvis fets visibles: '+discovered+' de 6');
  const positions=[[79,45],[21,16],[79,84],[21,45],[21,76],[79,16]];
  const notes=['Coordinar gestos','Planificar abans','Graó a graó','Esforç invisible','Més temps','Decidir i demanar ajuda'];
  if(step!==3)return;
  for(const i of seenCards){const badge=document.createElement('span');badge.className='marca-canvi';badge.textContent=String(i+1);const note=document.createElement('span');note.className='apunt-canvi';note.textContent=notes[i];badge.append(note);badge.classList.toggle('apunt-esquerra',positions[i][0]<50);badge.setAttribute('aria-label',items[i].short);badge.style.left=positions[i][0]+'%';badge.style.top=positions[i][1]+'%';holder.append(badge);}

 }
 function route(){
  modes.forEach(mode=>{let f=fractions[step];if(step===1)f=fractions[0]+.25*stairProgress[mode];if(step===2)f=.25+.25*(mode==='normalitat'?Number(doors.normalitat):doorPhase/3);if(step===3)f=.5+.25*discovered/6;
   const path=$(`[data-route="${mode}"]`),len=path.getTotalLength(),point=path.getPointAtLength(len*f);path.removeAttribute('pathLength');path.style.strokeDasharray=len+' '+len;path.style.strokeDashoffset=String(len*(1-f));path.setAttribute('transform',`translate(0,${mode==='lesio'?3:-3})`);
   const dot=$(`[data-marker="${mode}"]`);dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y+(mode==='lesio'?3:-3));
  });$('#barra-lectura-activa').style.width=`${step/4*100}%`;
 }
 function paintStairs(){
  for(const mode of modes)$('#temps-'+mode).textContent=(stairProgress[mode]*(mode==='normalitat'?3:12)).toFixed(1).replace('.',',')+' s';
  all('[data-stair]').forEach(el=>{const i=Number(el.dataset.stair)-1;for(const mode of modes)el.style.setProperty('--fill-'+mode,Math.max(0,Math.min(1,stairProgress[mode]*3-i)));});route();
 }
 function stairTick(now){for(const mode of modes){stairProgress[mode]=Math.min(1,(now-stairStart)/(mode==='normalitat'?3000:12000));counts[mode]=Math.min(3,Math.floor(stairProgress[mode]*3+1e-8));}if(stairProgress.lesio>=1){stairRunning=false;render();}else{paintStairs();renderNavigation();}if(stairRunning)stairFrame=requestAnimationFrame(stairTick);}
 function renderNavigation(){
  const unlocked=lastUnlocked(),done=completedSteps();all('[data-go-step],[data-stop]').forEach(button=>{const target=Number(button.dataset.goStep??button.dataset.stop);button.disabled=target>unlocked;button.setAttribute('aria-disabled',String(button.disabled));button.classList.toggle('is-complete',Boolean(done[target]));});
  $('#juga-final').hidden=step!==4;if(step===4)requestAnimationFrame(()=>{$('.fletxes-passos').style.setProperty('--ample-juga',$('#juga-final').getBoundingClientRect().width+'px');});$('#pas-anterior').hidden=step===0;$('#pas-seguent').hidden=step===4;$('#pas-seguent').disabled=step>=unlocked;$('#pas-seguent').setAttribute('aria-disabled',String(step>=unlocked));
  const messages=['Tria què vols portar. Pots escollir diversos objectes.','Completa els dos ritmes per continuar.',handLoad()&&!help&&tried?'Allibera les mans o demana ajuda.':`Completa els passos amb crosses (${doorPhase}/3).`,'Descobreix les sis cartes per continuar.'];
  const note=$('#estat-navegacio'),locked=step<4&&!done[step];note.hidden=!locked;note.textContent=locked?messages[step]:'';$('#pas-seguent').title=locked?messages[step]:'Següent';$('.fletxes-passos').dataset.locked=String(locked);
 }
 function renderSummary(){
  const holder=$('#resum-recorregut'),table=document.createElement('table');table.setAttribute('aria-label','Resum del recorregut en les dues condicions');
  const head=document.createElement('thead'),row=document.createElement('tr');for(const text of ['Acció','Normalitat','Lesió']){const th=document.createElement('th');th.scope='col';th.textContent=text;row.append(th);}head.append(row);table.append(head);
  const body=document.createElement('tbody');const data=[['Mans lliures en preparar-te',hands('normalitat',preparedLoad)+' / 2',hands('lesio',preparedLoad)+' / 2'],['Temps a les escales',(stairProgress.normalitat*3).toFixed(1).replace('.',',')+' s',(stairProgress.lesio*12).toFixed(1).replace('.',',')+' s'],['Intents a la porta',String(doorAttempts.normalitat),String(doorAttempts.lesio)]];
  for(const values of data){const tr=document.createElement('tr');values.forEach((value,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';cell.textContent=value;tr.append(cell);});body.append(tr);}table.append(body);holder.replaceChildren(table);
 }
 function resetDoor(){doors.normalitat=doors.lesio=false;tried=help=false;doorPhase=0;}
 function render(){
  renderInsights();const load=handLoad(),blocked=tried&&load>0&&!help;
  document.body.dataset.crutches='1';document.body.classList.add('suport-actiu');$('#suport-etiqueta').textContent='1 crossa';
  all('button[data-carry]').forEach(button=>{const active=inventory.has(button.dataset.carry);button.setAttribute('aria-pressed',String(active));button.querySelector('.tria-marca').textContent=active?'✓':'+';});
  $('#mans-estat').textContent=`Normalitat: ${hands('normalitat')} · Lesió: ${hands('lesio')} mans lliures`;$('#claus-estat').textContent='Claus a la butxaca';$('#carrega-estat').textContent=`Càrrega a les mans: ${load}`;
  const response=load+1>2?'La càrrega i la crossa superen les mans disponibles. Caldrà reorganitzar-te.':load?'La càrrega ocupa mans que també necessites per al suport o la porta.':inventory.has('motxilla')?'La motxilla no ocupa les mans. Les claus van a la butxaca.':'Les claus van a la butxaca i no ocupen cap mà.';
  const keyIcon=document.createElementNS('http://www.w3.org/2000/svg','svg');keyIcon.setAttribute('viewBox','0 0 64 64');keyIcon.setAttribute('aria-hidden','true');keyIcon.classList.add('clau-resposta');keyIcon.innerHTML='<circle cx="23" cy="22" r="11"/><path d="M31 30L49 48M39 38L45 32M45 44L51 38"/>';const text=document.createElement('span');text.textContent=response;$('#inventari-resposta').replaceChildren(keyIcon,text);
  $('#fer-pas').disabled=stairRunning;$('#fer-pas').textContent=stairRunning?'Comparant els dos ritmes…':counts.lesio===3?'Tornar a provar ↺':'Comparar els ritmes';$('#fer-pas').classList.toggle('continua-lesio',stairRunning&&counts.normalitat===3);
  $('#temps-suport').textContent='Amb crosses';$('#escales-resposta').textContent='Amb una lesió, baixar pot requerir més temps: cal coordinar la crossa i la passa, mantenir l’equilibri i comprovar el suport abans de continuar.';
  $('#obrir-porta').hidden=blocked;$('#solucions-porta').hidden=!blocked;
  $('#porta-boto-text').textContent=doors.normalitat&&doors.lesio?'Tornar a provar ↺':!tried?'Obrir les portes':'Continuar amb crosses · '+doorPhase+'/3';
  $('#obrir-porta').classList.toggle('continua-lesio',tried&&!doors.lesio);
  $('#porta-pas-normalitat').textContent=(doors.normalitat?1:0)+' / 1';$('#porta-progres-normalitat').value=Number(doors.normalitat);$('#porta-pas-lesio').textContent=doorPhase+' / 3';$('#porta-progres-lesio').max=3;$('#porta-progres-lesio').value=doorPhase;
  $('#porta-gest-normalitat').textContent=doors.normalitat?'Has tret les claus, obert la porta i passat.':tried&&load>=2&&!help?'Cal deixar una mà lliure.':'Treure les claus, obrir la porta i passar.';
  $('#porta-gest-lesio').textContent=doors.lesio?(help?'Has passat amb ajuda.':'Has coordinat la crossa, les claus, la porta i el pas.'):blocked?'Tria com alliberes les mans.':phases[doorPhase]+'.';
  modes.forEach(mode=>{
   const injured=mode==='lesio',figure=$(`.condicio-escena.${mode}`),portrait=figure.querySelector('canvas'),door=figure.querySelector('[data-door]');
   portrait.dataset.carry=[...inventory].join(',');portrait.dataset.crossa=String(injured);portrait.dataset.insights=injured&&step===3?[...seenCards].join(','):'';
   portrait.setAttribute('aria-label',injured?'Ana amb fèrula i crossa. '+(step===3?discovered+' canvis marcats en vermell.':''):'Ana sense limitació de moviment.');
   figure.classList.toggle('ha-travessat',step===2&&doors[mode]);$(`[data-hands="${mode}"]`).textContent=hands(mode)+' '+(hands(mode)===1?'MÀ LLIURE':'MANS LLIURES');
   door.classList.toggle('oberta',doors[mode]||(injured&&doorPhase>=2));door.classList.toggle('entreoberta',injured&&doorPhase===1);door.setAttribute('aria-pressed',String(doors[mode]));
   $(`[data-result="${mode}"]`).textContent='';
  });
  document.dispatchEvent(new Event('portrait-inventory'));
  $('#gest-text').textContent=step===2?(load?(help?'Portes càrrega i has demanat ajuda per sostenir la porta.':'Portes càrrega: obrir i sostenir la porta exigeix reorganitzar les mans.'):help?'Has demanat ajuda per sostenir la porta.':'Sense càrrega de mà, la crossa també condiciona com obres la porta.'):'';
  $('.detall-gest').hidden=step!==2;renderSummary();renderNavigation();paintStairs();placeInsightMarks();
 }
 function goStep(next){
  const target=Math.max(0,Math.min(4,next,lastUnlocked()));if(step===0&&target>0)preparedLoad=handLoad();step=target;
  steps.forEach((section,i)=>{section.hidden=i!==step;section.classList.toggle('is-active',i===step);if(i===step)section.scrollTop=0;});
  all('[data-go-step]').forEach(button=>{if(Number(button.dataset.goStep)===step)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});all('[data-stop]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.stop)===step)));
  document.body.dataset.step=step;$('#escena-numero').textContent=`0${step+1} / 05`;$('#lectura-actual').textContent='Ara: '+names[step];render();
 }
 $('#pas-anterior').addEventListener('click',()=>goStep(step-1));$('#pas-seguent').addEventListener('click',()=>{if(step<lastUnlocked())goStep(step+1);});
 all('[data-go-step],[data-stop]').forEach(button=>button.addEventListener('click',()=>goStep(Number(button.dataset.goStep??button.dataset.stop))));
 all('button[data-carry]').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.carry;preparationCompleted=true;inventory.has(value)?inventory.delete(value):inventory.add(value);resetDoor();render();}));
 $('#fer-pas').addEventListener('click',()=>{if(stairRunning)return;cancelAnimationFrame(stairFrame);for(const mode of modes){counts[mode]=0;stairProgress[mode]=0;}stairRunning=true;stairStart=performance.now();render();stairFrame=requestAnimationFrame(stairTick);});
 $('#obrir-porta').addEventListener('click',()=>{if(doors.normalitat&&doors.lesio){resetDoor();render();return;}tried=true;for(const mode of modes)if(!doors[mode])doorAttempts[mode]++;if(!doors.normalitat)doors.normalitat=handLoad()<2||help;if(handLoad()===0||help){doorPhase=Math.min(3,doorPhase+1);doors.lesio=doorPhase===3;}render();});
 all('[data-solution]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.solution==='motxilla'){for(const k of [...inventory])if(loads[k].hands)inventory.delete(k);}else help=true;render();}));
 all('[data-card]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.card);seenCards.add(i);if(openCards.has(i)){openCards.delete(i);selectedCard=[...openCards].at(-1)??null;}else{openCards.add(i);selectedCard=i;}render();}));
 function placeInsightMarks(){
  if(step<3)return;const holder=$('#canvis-figura'),canvas=$('.lesio canvas'),box=canvas.getBoundingClientRect(),parent=holder.parentElement.getBoundingClientRect();
  const height=Math.min(box.height,box.width*800/600),width=height*600/800;
  holder.style.left=(box.left-parent.left+(box.width-width)/2)+'px';holder.style.top=(box.top-parent.top+(box.height-height)/2)+'px';holder.style.width=width+'px';holder.style.height=height+'px';
 }
 function syncRouteHeight(){const h=$('.passos-lectura').getBoundingClientRect().height;$('.escena-relat').style.setProperty('--altura-passos',h+'px');placeInsightMarks();}
 window.addEventListener('resize',syncRouteHeight);document.fonts.ready.then(syncRouteHeight);syncRouteHeight();goStep(0);
})();
