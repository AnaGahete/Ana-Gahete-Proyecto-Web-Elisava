(() => {
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const steps=all('.pas[data-step]'),inventory=new Set(['claus']),counts={normalitat:0,lesio:0},doors={normalitat:false,lesio:false};
 const names=['Preparar-me','Les escales','La porta','El que no es veu','Empatitza'],modes=['normalitat','lesio'];
 const loads={claus:{label:'Claus',hands:0},bossa:{label:'Bossa',hands:1},motxilla:{label:'Motxilla',hands:0},mobil:{label:'Mòbil',hands:1},got:{label:'Got',hands:1},caixa:{label:'Caixa',hands:2},paraigua:{label:'Paraigua',hands:1}};
 let step=0,crutches=1,tried=false,help=false,returning=false,doorPhase=0,discovered=0,reorganized=false,preparationCompleted=false;
 const seenCards=new Set(),openCards=new Set();let selectedCard=null;
 function insights(){return [
  {short:help?'He necessitat ajuda':doorPhase>0?'He coordinat més gestos':'Les crosses també ocupen les mans',detail:help?'Has demanat que sostinguessin la porta. Rebre ajuda també forma part del recorregut.':doorPhase>0?'Has avançat per la seqüència de la porta: suport, pom i pas han necessitat atenció.':'Encara que no portis bosses, les crosses canvien les mans que tens disponibles.'},
  {short:'He hagut de planificar abans de sortir',detail:'Abans de començar el trajecte, cal pensar què portes, on guardes les claus i quines mans necessitaràs. Sortir de casa també comença abans de travessar la porta.'},
  {short:counts.lesio>0?'He anat graó a graó':'Cada passa pot demanar més atenció',detail:counts.lesio>0?'Has repetit el gest per avançar amb crosses. El mateix tram ha demanat una altra manera de moure’s.':'No sempre es veu la preparació que hi ha darrere d’un gest quotidià.'},
  {short:'L’esforç no sempre es veu',detail:'Des de fora es veu una porta oberta o un trajecte acabat. No sempre es veu l’atenció i la coordinació que han necessitat.'},
  {short:'El temps també compta',detail:'Fer el mateix trajecte pot requerir més temps. Donar espai a un altre ritme també és una manera d’acompanyar.'},
  {short:'L’autonomia pot canviar',detail:'Decidir què pots fer pel teu compte i quan demanar ajuda també forma part d’una recuperació. Necessitar suport no elimina la capacitat de decidir.'}

 ];}
 function renderInsights(){const items=insights(),holder=$('#canvis-figura');holder.replaceChildren();discovered=seenCards.size;
 all('[data-card]').forEach(button=>{const i=Number(button.dataset.card),open=openCards.has(i);button.classList.toggle('girada',open);button.classList.toggle('carta-activa',selectedCard===i&&open);button.setAttribute('aria-pressed',String(open));button.setAttribute('aria-label',open?items[i].short+'. Torna a girar la carta.':'Girar la carta '+(i+1));button.querySelector('.carta-titol').textContent=items[i].short;});
 $('#canvis-comptador').textContent=discovered+' / 6 cartes descobertes';
 $('#tema-text').textContent=selectedCard!==null&&openCards.has(selectedCard)?items[selectedCard].detail:discovered===6?'Ja has descobert les sis cartes. Pots continuar o tornar-les a mirar.':'Tria una carta. Cada una amaga una part del recorregut que sovint no es veu.';
 }
 const stairProgress={normalitat:0,lesio:0};
 let stairRunning=false,stairStart=0,stairFrame=0;
 function paintStairs(){for(const mode of modes){const seconds=stairProgress[mode]*(mode==='normalitat'?3:12);const label=seconds.toFixed(1).replace('.',',')+' s';$('#temps-'+mode).textContent=label;}all('[data-stair]').forEach(el=>{const index=Number(el.dataset.stair)-1;for(const mode of modes)el.style.setProperty('--fill-'+mode,Math.max(0,Math.min(1,stairProgress[mode]*3-index)));const number=el.querySelector('.numero-grao');if(number){const fill=Math.max(0,Math.min(1,Math.max(stairProgress.normalitat,stairProgress.lesio)*3-index));const threshold=(number.offsetLeft+number.offsetWidth/2)/el.clientWidth;number.classList.toggle('sobre-relleno',fill>=threshold);}});route();}
 function stairTick(now){for(const mode of modes)stairProgress[mode]=Math.min(1,(now-stairStart)/(mode==='normalitat'?3000:12000));const before=counts.normalitat+','+counts.lesio;for(const mode of modes)counts[mode]=Math.min(3,Math.floor(stairProgress[mode]*3+1e-8));if(stairProgress.lesio>=1){stairRunning=false;render();}else if(before!==counts.normalitat+','+counts.lesio)render();paintStairs();if(stairRunning)stairFrame=requestAnimationFrame(stairTick);}
 const completedSteps=()=>[preparationCompleted,counts.lesio===3,doors.normalitat&&doors.lesio,discovered===6];
 function lastUnlocked(){const first=completedSteps().findIndex(done=>!done);return first<0?4:first;}
 function renderNavigation(){const unlocked=lastUnlocked(),done=completedSteps();all('[data-go-step],[data-stop]').forEach(button=>{const target=Number(button.dataset.goStep??button.dataset.stop);button.disabled=target>unlocked;button.setAttribute('aria-disabled',String(button.disabled));});$('#pas-anterior').hidden=step===0;$('#pas-seguent').hidden=step===4;$('#pas-seguent').disabled=step>=unlocked;$('#pas-seguent').setAttribute('aria-disabled',String(step>=unlocked));const messages=['Tria un objecte per continuar.','Espera que els dos farciments arribin al final.','Completa l’obertura de les dues portes.','Gira les sis cartes per continuar.'];$('#pas-seguent').title=step<4&&!done[step]?messages[step]:'Següent';$('#estat-navegacio').textContent=step===4?'Prem «Juga» per començar.':!done[step]?messages[step]:'Fet! Prem la fletxa per continuar.';}
 const fractions=[0,226/564,402/564,1,1];
 const original=$('.cami-actiu');original.dataset.route='normalitat';
 const second=original.cloneNode(true);second.dataset.route='lesio';second.classList.add('ruta-lesio');original.after(second);
 $('#cursor-halo').remove();const marker=$('#cursor-recorregut');marker.dataset.marker='normalitat';
 const marker2=marker.cloneNode(true);marker2.removeAttribute('id');marker2.dataset.marker='lesio';marker.after(marker2);
 const handLoad=()=>[...inventory].reduce((n,k)=>n+loads[k].hands,0);
 const phases=()=>crutches===2?['Acostar-se a la porta','Coordinar les dues crosses i el pom','Sostenir la porta oberta','Travessar el llindar']:['Acostar-se i accionar el pom','Coordinar el suport i sostenir la porta','Travessar el llindar'];
 function resetDoor(){doors.normalitat=doors.lesio=false;tried=help=false;doorPhase=0;}
 function route(){modes.forEach(mode=>{let f=fractions[step];if(step===1)f=147/564+79/564*stairProgress[mode];if(step===2)f=402/564+(1-402/564)*(mode==='normalitat'?Number(doors.normalitat):doorPhase/phases().length);
  const path=$(`[data-route="${mode}"]`),point=path.getPointAtLength(path.getTotalLength()*f);const routeLength=path.getTotalLength();path.removeAttribute('pathLength');path.style.strokeDasharray=routeLength+' '+routeLength;path.style.strokeDashoffset=String(routeLength*(1-f));path.setAttribute('transform',`translate(0,${mode==='lesio'?4:-4})`);
  const dot=$(`[data-marker="${mode}"]`);dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y+(mode==='lesio'?4:-4));
 });$('#barra-lectura-activa').style.width=`${step/4*100}%`;}
 function render(){
  renderInsights();
  all('canvas[data-portrait]').forEach(canvas=>canvas.dataset.carry=[...inventory].join(','));
  document.dispatchEvent(new Event('portrait-inventory'));
  const load=handLoad(),keys=inventory.has('claus'),total=phases().length,blocked=tried&&(!keys||load>0&&!help);
  all('button[data-carry]').forEach(b=>{const on=inventory.has(b.dataset.carry);b.setAttribute('aria-pressed',on);b.querySelector('.tria-marca').textContent=on?'✓':'+';});
  all('[data-crutches]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.crutches)===crutches));
  document.body.dataset.crutches=crutches;document.body.classList.add('suport-actiu');
  $('#suport-etiqueta').textContent=crutches+' '+(crutches===1?'crossa':'crosses');
  $('#mans-estat').textContent=`Normalitat: ${Math.max(0,2-load)} · Lesió: ${Math.max(0,2-load-crutches)} mans lliures`;
  $('#claus-estat').textContent=keys?'✓ Claus a la butxaca':'Et falten les claus';
  $('#carrega-estat').hidden=!inventory.size;$('#carrega-estat').textContent=`Càrrega a les mans: ${load} ${load===1?'mà':'mans'}`;
  $('#inventari-resposta').textContent=load+crutches>2?'Crosses i càrrega: no tens prou mans. Reorganitza el que portes o demana ajuda.':load?'La càrrega ocupa mans que també necessites per a les crosses, el passamà o la porta.':inventory.has('motxilla')?'La motxilla no ocupa les mans. Les claus van a la butxaca.':'Les claus van a la butxaca i no ocupen cap mà.';
  const keyIcon=document.createElementNS('http://www.w3.org/2000/svg','svg');keyIcon.setAttribute('viewBox','0 0 64 64');keyIcon.setAttribute('aria-hidden','true');keyIcon.classList.add('clau-resposta');keyIcon.innerHTML='<circle cx="23" cy="22" r="11"/><path d="M31 30L49 48M39 38L45 32M45 44L51 38"/>';
  const responseText=document.createElement('span');responseText.textContent=$('#inventari-resposta').textContent;$('#inventari-resposta').replaceChildren(keyIcon,responseText);

  const prep=$('#continua-preparacio');prep.hidden=returning?!keys:!inventory.size;prep.href=returning?'#canvi':'#recorregut';prep.textContent=returning?'Tornar a la porta →':'Següent: les escales →';
  $('#graons-comptador').textContent=`Normalitat ${counts.normalitat}/3 · Lesió ${counts.lesio}/3`;
  all('[data-stair]').forEach(e=>{e.classList.remove('fet','fet-lesio');});
  $('#fer-pas').disabled=stairRunning;
  $('#fer-pas').textContent=stairRunning?(counts.normalitat===3?'Amb crosses: continua baixant…':'Comparant els dos ritmes…'):counts.lesio===3?'Tornar a provar ↺':'Comparar els ritmes';
  $('#fer-pas').classList.toggle('continua-lesio',stairRunning&&counts.normalitat===3);$('#continua-escales').hidden=false;
  $('#temps-suport').textContent='Amb crosses';
  $('#escales-resposta').textContent='Amb una lesió, baixar pot requerir més temps: cal coordinar la crossa i la passa, mantenir l’equilibri i comprovar el suport abans de continuar.';
  const seq=$('#sequencia-porta');seq.replaceChildren();phases().forEach((text,i)=>{const li=document.createElement('li');li.textContent=text;li.classList.toggle('fet',i<doorPhase);li.classList.toggle('actual',i===doorPhase&&!doors.lesio);li.hidden=!tried||blocked||doors.lesio||i!==doorPhase;seq.append(li);});
  $('#solucions-porta').hidden=!blocked;
  all('[data-solution]').forEach(b=>b.hidden=!blocked||(!keys?b.dataset.solution!=='claus':b.dataset.solution==='claus'||b.dataset.solution==='motxilla'&&load===0));
  $('[data-solution="motxilla"]').textContent='Deixar la càrrega de mà';
  $('#porta-boto-text').textContent=doors.normalitat&&doors.lesio?'Tornar a provar ↺':!tried?'Obrir les portes':blocked?(doors.normalitat?'Lesió: allibera les mans →':'Resoldre la càrrega →'):'Continuar amb crosses →';
  $('#obrir-porta').classList.toggle('continua-lesio',tried&&doors.normalitat&&!doors.lesio);
  $('#porta-pas-normalitat').textContent=(doors.normalitat?1:0)+' / 1';$('#porta-progres-normalitat').value=doors.normalitat?1:0;
  $('#porta-pas-lesio').textContent=doorPhase+' / '+total;$('#porta-progres-lesio').max=total;$('#porta-progres-lesio').value=doorPhase;
  $('#porta-gest-normalitat').textContent=doors.normalitat?'Porta oberta. Ja has passat.':!tried?'Accionar el pom i passar.':!keys?'Falten les claus.':load>=2&&!help?'Allibera una mà per obrir.':'Accionar el pom i passar.';
  $('#porta-gest-lesio').textContent=doors.lesio?(help?'Has passat amb ajuda.':'Porta oberta. Ja has passat.'):tried&&!keys?'Falten les claus.':tried&&load&&!help?'Allibera les mans o demana ajuda.':phases()[doorPhase]+'.';


  $('#continua-porta').hidden=!(doors.normalitat&&doors.lesio);
  $('#porta-resposta').textContent=!tried?'Una pulsació prova les dues situacions.':!keys?'Falten les claus. Torna a buscar-les.':doors.lesio?'Totes dues han passat.'+(help?' Has demanat ajuda per sostenir la porta.':''):load&&!help?'La càrrega ocupa les mans que necessites. Tria com ho resols.':`Normalitat ja ha passat. Amb crosses: ${phases()[doorPhase]}.`;
  modes.forEach(mode=>{
   const injured=mode==='lesio',hands=Math.max(0,2-load-(injured?crutches:0));
   $(`[data-hands="${mode}"]`).textContent=hands+' '+(hands===1?'MÀ LLIURE':'MANS LLIURES');
   const door=$(`[data-door="${mode}"]`);door.classList.toggle('oberta',doors[mode]||(injured&&doorPhase>=total-1));door.classList.toggle('entreoberta',injured&&doorPhase>0&&doorPhase<total-1);door.classList.toggle('bloquejada',tried&&(!keys||(load&&!help&&(injured||load>=2))));door.setAttribute('aria-pressed',doors[mode]);
   let result=load+(injured?crutches:0)>2?'No tens prou mans per portar-ho tot.':`${hands} ${hands===1?'mà lliure':'mans lliures'}`;
   if(step===1)result='';
   if(step===2)result=!tried?(injured?'Cal coordinar les crosses i la porta.':'Preparada per obrir.'):!keys?'Falten les claus.':doors[mode]?(help&&injured?'Ha passat amb ajuda.':'Ja ha passat.'):load&&!help&&(injured||load>=2)?'Cal alliberar les mans.':`${doorPhase} / ${total} gestos`;
   if(step===3)result=discovered===6?'No tot l’esforç és visible. Cada recuperació és diferent.':'Gira les cartes de l’esquerra per descobrir què no es veu.';
   if(step===4)result='El mateix repte, en dues condicions.';
   $(`[data-result="${mode}"]`).textContent=result;
  });
  $('#gest-text').textContent=['El que portes importa. Les crosses també ocupen les mans.','','Una porta també pot ser una barrera, encara que no portis càrrega.','Sortir de casa és el que es veu. El que ha calgut, no sempre.','Empatitza jugant. El repte és el mateix; les condicions, no.'][step];
  const done=[preparationCompleted,counts.lesio===3,doors.normalitat&&doors.lesio,discovered===6,false];all('[data-go-step],[data-stop]').forEach(b=>b.classList.toggle('is-complete',Boolean(done[Number(b.dataset.goStep??b.dataset.stop)])));renderNavigation();paintStairs();
 }
 function goStep(next,hash=true){step=Math.max(0,Math.min(4,next,lastUnlocked()));if(step===2)returning=false;steps.forEach((s,i)=>{s.hidden=i!==step;s.classList.toggle('is-active',i===step);if(i===step)s.scrollTop=0;});all('[data-go-step]').forEach(b=>{if(Number(b.dataset.goStep)===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});all('[data-stop]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.stop)===Math.min(step,3)));document.body.dataset.step=step;$('#escena-numero').textContent=`0${step+1} / 05`;$('#lectura-actual').textContent='Ara: '+names[step];render();if(hash)history.replaceState(null,'','#'+steps[step].id);}
 $('#pas-anterior').addEventListener('click',()=>goStep(step-1));$('#pas-seguent').addEventListener('click',()=>{if(step<lastUnlocked())goStep(step+1);});
 all('[data-go-step],[data-stop]').forEach(b=>b.addEventListener('click',()=>goStep(Number(b.dataset.goStep??b.dataset.stop))));
 all('.pas-seguent').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goStep(steps.findIndex(s=>'#'+s.id===a.getAttribute('href')));const h=steps[step].querySelector('h1,h2');h.tabIndex=-1;h.focus({preventScroll:true});}));
 all('button[data-carry]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.carry;if(v==='claus')return;preparationCompleted=true;inventory.has(v)?inventory.delete(v):inventory.add(v);resetDoor();render();}));
 all('[data-crutches]').forEach(b=>b.addEventListener('click',()=>{crutches=Number(b.dataset.crutches);counts.normalitat=counts.lesio=0;resetDoor();render();}));
 $('#fer-pas').addEventListener('click',()=>{if(stairRunning)return;cancelAnimationFrame(stairFrame);counts.normalitat=counts.lesio=0;stairProgress.normalitat=stairProgress.lesio=0;stairRunning=true;stairStart=performance.now();render();paintStairs();stairFrame=requestAnimationFrame(stairTick);});
 function tryDoor(){if(doors.normalitat&&doors.lesio){resetDoor();render();return;}tried=true;if(inventory.has('claus')){doors.normalitat=handLoad()<2||help;if(handLoad()===0||help){doorPhase=Math.min(phases().length,doorPhase+1);doors.lesio=doorPhase===phases().length;}}render();}
 $('#obrir-porta').addEventListener('click',tryDoor);
 all('[data-solution]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.solution==='claus'){returning=true;goStep(0);$('[data-carry="claus"]')?.focus();return;}if(b.dataset.solution==='motxilla'){for(const k of [...inventory])if(loads[k].hands){inventory.delete(k);reorganized=true;}}else help=true;render();}));
 all('[data-card]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.card);seenCards.add(i);if(openCards.has(i)){openCards.delete(i);selectedCard=[...openCards].at(-1)??null;}else{openCards.add(i);selectedCard=i;}render();}));
 function syncRouteHeight(){const h=$('.passos-lectura').getBoundingClientRect().height;$('.escena-relat').style.setProperty('--altura-passos',h+'px');}
 window.addEventListener('resize',syncRouteHeight);document.fonts.ready.then(syncRouteHeight);syncRouteHeight();
 const initial=steps.findIndex(s=>'#'+s.id===location.hash);goStep(initial<0?0:initial);
})();
