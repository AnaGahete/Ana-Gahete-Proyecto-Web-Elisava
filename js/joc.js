(() => {
 'use strict';
 const $=s=>document.querySelector(s),canvas=$('#joc'),ctx=canvas.getContext('2d');
 const injured=new URLSearchParams(location.search).get('mode')==='lesio',mode=injured?'lesio':'normalitat';
 const colors={cream:'#F3F0EA',black:'#111111',red:'#D51E29',yellow:'#F4D900',gray:'#D9D6D2'};
 const stages=injured?['Hospital','Casa','Rehabilitació','Gimnàs adaptat']:['Carrer','Parc','Esport','Vida activa'];
 // Física compartida: només canvien les condicions del personatge.
 const config={speed:injured?125:250,jump:injured?480:520,gravity:1500,radius:18};
 const courseLength=6400,storageKey='efecte-domino-joc-v3';
 let practicing=!injured,length=courseLength;
 let W=1200,state='ready',x=60,y=422,vy=0,grounded=true,coyote=.08,buffer=0,elapsed=0,attempts=1,checkpoint=0,stage=0,last=0,phase=0;
 let results={};try{const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');results=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};}catch{}
 // Una nova partida després de veure la comparació comença un cicle nou.
 if(results.comparisonSeen===true&&new URLSearchParams(location.search).get('view')!=='comparacio'){results={};try{localStorage.removeItem(storageKey);}catch{}}
 function markComparisonSeen(){results.comparisonSeen=true;try{localStorage.setItem(storageKey,JSON.stringify(results));}catch{}}
 // h=v²/(2g), abast=(2v/g)·velocitat: Normalitat 90,13/173,33 px; Lesió 76,8/80 px.
 // Obstacles de fins a 26 px, esglaons de 24 px i buits de fins a 48 px.
 // Una sola geometria per als dos modes, també per a les col·lisions.
 const layouts=[
  {gap:[730,776],step:[1060,1200,416],obstacles:[[350,24,24,'box'],[900,22,24,'cone'],[1380,24,26,'bollard']]},
  {gap:[620,668],step:[1010,1180,416],obstacles:[[300,24,24,'log'],[840,24,24,'rock'],[1380,24,24,'log']]},
  {gap:[850,898],step:[400,560,416],obstacles:[[250,22,22,'box'],[710,24,24,'box'],[1280,24,24,'cone']]},
  {gap:[570,616],step:[1020,1180,416],obstacles:[[300,24,24,'bollard'],[730,24,24,'cone'],[1400,24,24,'box']]}
 ];
 const terrain=[],spikes=[];
 function buildCourse(){
  terrain.length=spikes.length=0;length=practicing?1100:courseLength;
  if(practicing){terrain.push({a:0,b:length,h:440,stage:0});for(const at of [350,750])spikes.push({x:at,w:22,h:22,kind:'box'});}
  else layouts.forEach((layout,s)=>{const b=s*1600,cuts=[0,...layout.gap,...layout.step.slice(0,2),1600].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i++){const a=cuts[i],z=cuts[i+1];if(a>=layout.gap[0]&&z<=layout.gap[1])continue;terrain.push({a:b+a,b:b+z,h:a>=layout.step[0]&&z<=layout.step[1]?layout.step[2]:440,stage:s});}layout.obstacles.forEach(([at,w,h,kind])=>spikes.push({x:b+at,w,h,kind}));});
  document.body.classList.toggle('en-practica',practicing);
 }
 buildCourse();
 document.body.dataset.mode=mode;$('#nivell').textContent=injured?'NIVELL 2 · DURANT LA RECUPERACIÓ':'NIVELL 1 · ABANS DE LA LESIÓ';$('#titol-joc').textContent=injured?'Durant la recuperació':'Abans de la lesió';
 $('#condicions').textContent=injured?'El mateix recorregut, amb menys velocitat i un salt més curt. El salt respon quan prems.':'El mateix traçat que al mode Lesió, amb més velocitat i amplitud de salt.';
 document.querySelectorAll('[data-stage]').forEach((el,i)=>el.textContent=`0${i+1} · ${stages[i]}`);
 const time=t=>{const m=Math.floor(t/60),s=(t%60).toFixed(1).padStart(4,'0');return String(m).padStart(2,'0')+':'+s;};
 function hud(){$('#nivell').textContent=practicing?'PRÀCTICA SENSE TEMPS':injured?'NIVELL 2 · DURANT LA RECUPERACIÓ':'NIVELL 1 · ABANS DE LA LESIÓ';$('#titol-joc').textContent=practicing?'Aprèn els controls':'Abans de la lesió';if(injured)$('#titol-joc').textContent='Durant la recuperació';const percent=Math.min(100,Math.floor((x-60)/(length-60)*100));$('#temps').textContent=practicing?'Sense temps':time(elapsed);$('#intents').textContent=practicing?'—':attempts;$('#percentatge').textContent=percent+' %';$('#progres').style.width=percent+'%';$('#escenari').textContent=`0${stage+1} · ${stages[stage]}`;document.querySelectorAll('[data-stage]').forEach((el,i)=>{el.classList.toggle('activa',i===stage);el.classList.toggle('feta',i<stage);if(i===stage)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});canvas.dataset.state=state;canvas.dataset.practice=String(practicing);if(practicing)document.querySelector('[data-stage="0"]').textContent='Pràctica · 2 obstacles';else document.querySelectorAll('[data-stage]').forEach((el,i)=>el.textContent=`0${i+1} · ${stages[i]}`);}
 function overlay(title,text,button,label='EL REPTE ÉS EL MATEIX'){$('#missatge-titol').textContent=title;$('#missatge-text').textContent=text;$('#accio').textContent=button;$('#missatge-etiqueta').textContent=label;$('#capa').hidden=false;$('#condicions').hidden=state!=='ready'||practicing;$('#avis-joc').textContent=title+' '+text;}
 function setState(next){state=next;syncMusic();$('#pausa').disabled=!['playing','paused'].includes(state);$('#saltar').disabled=state!=='playing';$('#pausa').textContent=state==='paused'?'Continuar ▶':'Pausa Ⅱ';hud();}
 function play(){prepareJumpAudio();setState('playing');$('#capa').hidden=true;canvas.focus({preventScroll:true});last=performance.now();}
 function reset(){document.body.classList.remove('mostra-resultats');requestAnimationFrame(resize);x=60;y=422;vy=0;grounded=true;coyote=.08;buffer=0;elapsed=0;attempts=1;checkpoint=0;stage=0;$('#resultats').hidden=true;setState('ready');overlay(practicing?'Prova abans de començar.':'Cada salt compta.',practicing?'Un tram pla, dos obstacles i cap cronòmetre. Prem espai, ↑ o toca el joc per saltar. Pots repetir-lo sense sumar intents.':injured?'El mateix repte, amb menys velocitat i un salt més curt. Prem espai, ↑ o toca el joc per saltar.':'Avances automàticament. Salta amb espai, ↑ o tocant el joc.',practicing?'Fer la pràctica →':'Començar →',practicing?'PRÀCTICA SENSE TEMPS':'UN RECORREGUT, DUES CONDICIONS');}
 function pause(){if(state==='playing'){setState('paused');overlay('Al teu ritme.','El temps s’ha aturat. Continua quan vulguis.','Continuar →','PARTIDA EN PAUSA');}else if(state==='paused')play();}
 // Àudio arcade original: efectes destacats i melodia de fons suau.
 let jumpAudio,musicTimer=null,musicBeat=0;
 const musicVoices=new Set();
 function prepareJumpAudio(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;if(!jumpAudio)jumpAudio=new Audio();if(jumpAudio.state==='suspended')jumpAudio.resume().then(syncMusic).catch(()=>{});else syncMusic();}catch{}}
 function tone(freq,end,duration,volume,type='square',music=false){try{if(!jumpAudio||jumpAudio.state!=='running')return;const now=jumpAudio.currentTime,osc=jumpAudio.createOscillator(),gain=jumpAudio.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,now);if(end!==freq)osc.frequency.exponentialRampToValueAtTime(end,now+duration*.85);gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(volume,now+.006);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);osc.connect(gain);gain.connect(jumpAudio.destination);if(music)musicVoices.add(osc);osc.onended=()=>{musicVoices.delete(osc);osc.disconnect();gain.disconnect();};osc.start(now);osc.stop(now+duration+.01);}catch{}}
 function jumpSound(){tone(180,1050,.19,.055);}
 function crashSound(){tone(170,45,.28,.085,'sawtooth');tone(95,32,.32,.055,'triangle');}
 function stopMusic(){clearInterval(musicTimer);musicTimer=null;for(const osc of musicVoices){try{osc.stop();}catch{}}musicVoices.clear();}
 function syncMusic(){if(state!=='playing'||practicing||document.hidden||!jumpAudio||jumpAudio.state!=='running'){stopMusic();return;}if(musicTimer!==null)return;const melody=injured?[69,72,76,0,74,72,71,67,64,67,69,72,71,0,67,71,65,69,72,0,74,72,69,67,64,67,71,74,76,74,71,0]:[72,0,76,79,76,0,74,72,69,0,72,76,74,0,71,67,65,0,69,72,71,0,67,69,67,0,71,74,72,0,67,0];const tick=()=>{const beat=musicBeat++%melody.length,note=melody[beat];if(note)tone(440*2**((note-69)/12),440*2**((note-69)/12),.12,.012,'square',true);if(beat%4===0){const bass=(injured?[45,40,41,40]:[48,45,41,43])[Math.floor(beat/8)];tone(440*2**((bass-69)/12),440*2**((bass-69)/12),.25,.025,'triangle',true);}};tick();musicTimer=setInterval(tick,injured?175:190);}
 document.addEventListener('visibilitychange',syncMusic);
 window.addEventListener('pagehide',stopMusic);
 function takeOff(){vy=-config.jump;grounded=false;coyote=0;buffer=0;jumpSound();}
 function jump(){if(state!=='playing')return;prepareJumpAudio();buffer=.13;if(grounded||coyote>0)takeOff();}
 document.addEventListener('pointerdown',prepareJumpAudio,{once:true});
 document.addEventListener('keydown',prepareJumpAudio,{once:true});
 function fail(){setState('dead');if(!practicing)crashSound();if(practicing){overlay('Torna-ho a provar.','Aquesta és la pràctica: sense temps ni intents al resultat.','Repetir la pràctica →','PRÀCTICA');return;}overlay('Un altre intent.','Tornes a l’inici d’aquest escenari. El temps de joc i els intents s’acumulen per mostrar tot el recorregut.','Tornar-ho a provar →','PUNT DE CONTROL · '+stages[checkpoint].toUpperCase());}
 function retry(){if(!practicing)attempts++;x=checkpoint*1600+60;y=422;vy=0;grounded=true;coyote=.08;buffer=0;stage=checkpoint;play();}
 const completed=key=>{const r=results[key];return Boolean(r&&Number.isFinite(r.seconds)&&r.seconds>=0&&Number.isInteger(r.attempts)&&r.attempts>=1&&r.progress===100);};
 const bothCompleted=()=>completed('normalitat')&&completed('lesio');
 function markActiveNav(){const comparison=document.body.classList.contains('mostra-resultats');document.querySelectorAll('.joc-navegacio a').forEach(link=>{const active=comparison?link.id==='nav-comparacio':link.dataset.gameMode===mode;if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});}
 new MutationObserver(markActiveNav).observe(document.body,{attributes:true,attributeFilter:['class']});
 markActiveNav();
 function refreshComparisonNav(){const link=$('#nav-comparacio'),available=bothCompleted();link.setAttribute('aria-disabled',String(!available));link.title=available?'Veure la comparació':'Completa els dos jocs per veure la comparació';}
 $('#nav-comparacio').addEventListener('click',event=>{if(!bothCompleted()){event.preventDefault();$('#avis-joc').textContent='Completa els dos jocs per desbloquejar la comparació.';}});
 refreshComparisonNav();

 function finish(){x=length;if(practicing){setState('practice-finished');overlay('Ja tens els controls.','La pràctica no s’ha comptat. Ara començaràs el primer nivell amb el temps a zero i el primer intent.','Començar el nivell →','PRÀCTICA COMPLETADA');return;}setState('finished');results[mode]={seconds:elapsed,attempts,progress:100};try{localStorage.setItem(storageKey,JSON.stringify(results));}catch{}
  refreshComparisonNav();
  overlay('Has arribat.','El resultat parla d’aquesta partida, no del que viu una persona real durant la recuperació.',!injured?'Jugar amb lesió →':bothCompleted()?'Veure la comparació →':'Jugar amb normalitat →','RECORREGUT COMPLETAT');showResults();
 }
 function showResults(){
  const compare=bothCompleted(),tbody=$('#resultats-cos');tbody.replaceChildren();
  $('#resultats .etiqueta').textContent=compare?'LA TEVA COMPARACIÓ':'EL TEU RESUM';
  $('#resultats-titol').textContent=compare?'El repte és el mateix. Les condicions, no.':'Has completat aquest nivell.';
  for(const key of compare?['normalitat','lesio']:[mode]){const r=results[key];if(!completed(key))continue;const row=document.createElement('tr');row.className=key;for(const value of [key==='lesio'?'Durant la recuperació':'Abans de la lesió',time(r.seconds),String(r.attempts),'100 %']){const cell=document.createElement('td');cell.textContent=value;row.append(cell);}tbody.append(row);}
  $('#altre-mode').href=compare?'index.html':'joc.html?mode='+(injured?'normalitat':'lesio');$('#altre-mode').textContent=compare?'Inici →':injured?'Jugar amb normalitat →':'Jugar amb lesió →';renderCharts();$('#resultats').hidden=true;
 }
 function renderCharts(){const holder=$('#grafics-comparacio');holder.replaceChildren();if(!bothCompleted())return;for(const [key,title,unit] of [['seconds','Temps de joc','s'],['attempts','Intents','']]){const group=document.createElement('section'),heading=document.createElement('h3');heading.textContent=title;group.append(heading);const max=Math.max(results.normalitat[key],results.lesio[key],1);for(const type of ['normalitat','lesio']){const row=document.createElement('div');row.className='barra-resultat '+type;const label=document.createElement('span');label.textContent=type==='lesio'?'Lesió':'Normalitat';const track=document.createElement('span');track.className='barra-pista';const bar=document.createElement('span');bar.style.width=(results[type][key]/max*100)+'%';track.append(bar);const value=document.createElement('strong');value.textContent=key==='seconds'?results[type][key].toFixed(1).replace('.',',')+' '+unit:String(results[type][key]);row.append(label,track,value);group.append(row);}holder.append(group);}}
 // Passos petits eviten travessar plataformes o obstacles entre fotogrames.
 function update(dt){if(state!=='playing')return;if(!practicing)elapsed+=dt;buffer=Math.max(0,buffer-dt);coyote=grounded?.08:Math.max(0,coyote-dt);if(buffer>0&&coyote>0)takeOff();
  const oldBottom=y+config.radius;x+=config.speed*dt;vy+=config.gravity*dt;y+=vy*dt;grounded=false;
  for(const p of terrain){if(x+config.radius*.65>p.a&&x-config.radius*.65<p.b&&oldBottom<=p.h+1&&y+config.radius>=p.h&&vy>=0){y=p.h-config.radius;vy=0;grounded=true;break;}}
  for(const obstacle of spikes){
   if(Math.abs(x-(obstacle.x+obstacle.w/2))>obstacle.w/2+config.radius)continue;
   let hit=false;
   if(obstacle.kind==='roller'){const cx=obstacle.x+obstacle.w/2,cy=440-obstacle.h/2;hit=Math.hypot((x-cx)/(obstacle.w/obstacle.h),y-cy)<obstacle.h/2+config.radius*.75;}
   else if(['cone','rock'].includes(obstacle.kind)){const nearX=Math.max(obstacle.x,Math.min(x,obstacle.x+obstacle.w));const surface=440-obstacle.h*(1-Math.abs(nearX-(obstacle.x+obstacle.w/2))/(obstacle.w/2));hit=x+config.radius*.7>obstacle.x&&x-config.radius*.7<obstacle.x+obstacle.w&&y+config.radius*.8>surface&&y-config.radius<440;}
   else hit=x+config.radius*.7>obstacle.x&&x-config.radius*.7<obstacle.x+obstacle.w&&y+config.radius*.8>440-obstacle.h&&y-config.radius<440;
   if(hit){fail();return;}
  }
  // Un canvi d’alçada requereix saltar; no transporta el personatge automàticament.
  for(const p of terrain){if(x+config.radius*.65>p.a&&x-config.radius*.65<p.a+config.speed*dt+2&&y+config.radius>p.h+4&&y-config.radius<p.h){fail();return;}}
  if(y>650){fail();return;}const next=Math.min(3,Math.floor(x/1600));if(!practicing&&next>stage){stage=checkpoint=next;$('#avis-joc').textContent='Punt de control: '+stages[stage];}if(x>=length)finish();
 }
 function line(x1,y1,x2,y2,c=colors.black,w=2){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
 function rect(a,b,w,h,fill,stroke=colors.black){ctx.fillStyle=fill;ctx.fillRect(a,b,w,h);if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.strokeRect(a,b,w,h);}}
 function circle(a,b,r,fill,stroke=colors.black){ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
 function tree(a,h=210){rect(a,280,19,160,colors.gray);circle(a+10,h,65,colors.gray);circle(a-28,h+30,39,colors.gray);circle(a+43,h+20,40,colors.gray);line(a+9,280,a+9,408);}
 function bench(a){rect(a,339,150,13,colors.gray);rect(a,361,150,15,colors.gray);line(a+20,376,a+20,432,colors.black,5);line(a+130,376,a+130,432,colors.black,5);line(a+14,352,a+14,375);line(a+136,352,a+136,375);}
 function bike(a,b){circle(a,b,40,colors.cream);circle(a+120,b,40,colors.cream);line(a,b,a+48,b-62,colors.gray,4);line(a+48,b-62,a+80,b,colors.gray,4);line(a+80,b,a,b,colors.gray,4);line(a+80,b,a+104,b-62,colors.gray,4);line(a+104,b-62,a+120,b,colors.gray,4);line(a+48,b-62,a+104,b-62,colors.gray,4);line(a+40,b-68,a+64,b-68,colors.black,5);line(a+104,b-62,a+98,b-83);line(a+98,b-83,a+116,b-83);}
 function dumbbell(a,b,size=1){ctx.save();ctx.translate(a,b);ctx.scale(size,size);line(-28,0,28,0,colors.black,7);rect(-38,-22,13,44,colors.black);rect(25,-22,13,44,colors.black);line(-42,-12,-42,12,colors.black,6);line(42,-12,42,12,colors.black,6);ctx.restore();}
 function sign(text,a,b){ctx.fillStyle=colors.black;ctx.font='24px Anton,sans-serif';ctx.fillText(text,a,b);}
 function decor(type,b){ctx.save();ctx.globalAlpha=.5;ctx.translate(b,0);
  if(type==='Carrer'){
   for(let i=0;i<6;i++){rect(i*245,130+(i%3)*25,195,310,colors.gray);for(let n=0;n<3;n++)for(let m=0;m<3;m++)rect(i*245+20+n*55,160+(i%3)*25+m*65,28,36,colors.cream);rect(i*245+73,365,45,75,colors.cream);}
   for(let n=0;n<3;n++){const q=225+n*490;line(q,440,q,220,colors.black,4);circle(q,207,20,colors.gray);}
   
  }
  if(type==='Parc'){
   for(let i=0;i<6;i++)tree(100+i*280,200+(i%2)*30);
   bench(350);bench(1120);rect(680,385,170,35,colors.gray);ctx.beginPath();ctx.ellipse(765,385,85,17,0,0,Math.PI*2);ctx.fillStyle=colors.cream;ctx.fill();ctx.strokeStyle=colors.black;ctx.stroke();line(765,385,765,320);circle(765,316,10,colors.gray);line(765,332,735,357,colors.gray,4);line(765,332,795,357,colors.gray,4);
   for(let n=0;n<24;n++){const a=n*73;line(a,436,a+5,424);line(a+5,424,a+10,436);}
   
  }
  if(type==='Esport'){
   rect(0,345,1800,95,colors.gray,null);for(let n=0;n<4;n++)line(0,362+n*23,1800,362+n*23,colors.cream,3);
   rect(370,215,500,130,colors.gray);for(let n=0;n<14;n++){line(370+n*36,215,370+n*36,345,colors.cream,1);line(370,215+n*10,870,215+n*10,colors.cream,1);}line(370,215,870,215,colors.black,5);
   for(let a of [200,1100]){line(a,440,a,160,colors.black,5);rect(a-45,135,90,58,colors.cream);rect(a-22,149,44,29,colors.gray);line(a-20,193,a+20,193,colors.gray,4);for(let n=0;n<4;n++)line(a-20+n*13,193,a-13+n*9,217,colors.gray);}
   
  }
  if(type==='Vida activa'){
   rect(0,382,1800,58,colors.gray,null);for(let a=0;a<1700;a+=130)rect(a,407,60,5,colors.cream,null);
   for(let a=40;a<1800;a+=160){line(a,260,a,380);line(a,285,a+160,285);}
   bike(390,338);bike(1110,338);for(let n=0;n<5;n++){rect(80+n*310,328,70,53,colors.gray);tree(110+n*310,190);}
   
  }
  if(type==='Hospital'){
   rect(0,120,1800,20,colors.gray,null);for(let a of [120,1000]){rect(a,165,190,275,colors.gray);rect(a+18,185,154,255,colors.cream);line(a+95,185,a+95,440);rect(a+57,170,75,24,colors.cream);sign('01',a+77,190);}
   rect(420,170,80,80,colors.cream);rect(454,185,12,50,colors.gray,null);rect(435,204,50,12,colors.gray,null);
   rect(610,345,230,35,colors.gray);rect(620,323,70,22,colors.cream);line(610,380,610,422,colors.black,4);line(830,380,830,422,colors.black,4);circle(610,427,9,colors.gray);circle(830,427,9,colors.gray);line(610,345,610,292,colors.black,4);line(895,435,895,230);line(875,230,915,230);rect(878,240,26,45,colors.cream);line(892,285,892,350,colors.gray);
  }
  if(type==='Casa'){
   rect(80,165,190,180,colors.gray);line(175,165,175,345);line(80,255,270,255);rect(370,340,270,80,colors.gray);rect(370,317,45,98,colors.cream);rect(595,317,45,98,colors.cream);line(405,420,405,440);line(610,420,610,440);
   line(800,185,800,400);circle(800,195,34,colors.gray);line(770,430,830,430);rect(1000,180,230,18,colors.gray);for(let n=0;n<6;n++)rect(1020+n*29,145-n%2*15,18,35+n%2*15,colors.gray);rect(990,350,180,18,colors.gray);line(1010,368,1010,440);line(1150,368,1150,440);
  }
  if(type==='Rehabilitació'){
   for(let n=0;n<6;n++)line(1080,180+n*43,1240,180+n*43,colors.black,4);line(1080,160,1080,440,colors.black,5);line(1240,160,1240,440,colors.black,5);
   for(let h of [330,370]){line(120,h,650,h,colors.black,6);line(150,h,150,440);line(620,h,620,440);}rect(100,430,600,10,colors.gray);circle(850,381,58,colors.gray);line(810,381,890,381,colors.gray);line(850,324,850,438,colors.gray);rect(1350,410,220,30,colors.gray);
  }
  if(type==='Gimnàs adaptat'){
   rect(70,150,410,230,colors.gray);for(let n=1;n<4;n++)line(70+n*103,150,70+n*103,380,colors.cream,3);
   line(560,365,960,365,colors.black,7);line(580,365,580,440,colors.black,5);line(940,365,940,440,colors.black,5);for(let n=0;n<4;n++)dumbbell(610+n*100,337,.8);
   rect(1040,365,160,18,colors.gray);line(1060,383,1060,440,colors.black,5);line(1180,383,1180,440,colors.black,5);line(1210,435,1210,260,colors.black,6);line(1330,435,1330,260,colors.black,6);line(1180,280,1360,280,colors.black,5);dumbbell(1270,280,1.3);
   bike(150,390);rect(1400,425,200,15,colors.black);line(1550,425,1520,290,colors.black,5);rect(1480,265,80,40,colors.gray);
  }
  ctx.restore();}
 function practiceDecor(cam){
  ctx.save();ctx.globalAlpha=.55;
  for(let a=-(cam*.12%64);a<W;a+=64)line(a,0,a,440,colors.gray,1);
  for(let b=56;b<440;b+=64)line(0,b,W,b,colors.gray,1);
  ctx.restore();ctx.save();ctx.translate(-cam,0);
  spikes.forEach((o,i)=>{const a=o.x+o.w/2;ctx.save();ctx.setLineDash([6,7]);ctx.strokeStyle=colors.black;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(a-90,428);ctx.quadraticCurveTo(a,290,a+90,428);ctx.stroke();ctx.restore();circle(a,312,17,colors.yellow);ctx.fillStyle=colors.black;ctx.font='500 14px Jost,sans-serif';ctx.textAlign='center';ctx.fillText(String(i+1).padStart(2,'0'),a,317);ctx.textAlign='start';});ctx.restore();
 }
 function draw(){ctx.fillStyle=injured?colors.gray:colors.cream;ctx.fillRect(0,0,W,600);const cam=Math.max(0,x-Math.min(220,W*.25));if(practicing)practiceDecor(cam);else{ctx.save();ctx.translate(-((x-stage*1600)*.18),0);decor(stages[stage],0);decor(stages[stage],1600);ctx.restore();}
  ctx.save();ctx.translate(-cam,0);for(const p of terrain){if(p.b<cam||p.a>cam+W)continue;const fill=practicing?colors.cream:injured?colors.cream:(p.stage===1?colors.yellow:colors.gray);rect(p.a,p.h,p.b-p.a,600-p.h,fill);line(p.a,p.h+9,p.b,p.h+9,colors.cream,5);
   if(practicing){for(let at=p.a;at<p.b;at+=48)rect(at,p.h+16,24,5,colors.yellow,null);}else if(!injured&&p.stage===2){for(let h=475;h<600;h+=38)line(p.a,h,p.b,h,colors.red,4);}else if(p.stage===0){for(let at=p.a;at<p.b;at+=100)line(at,p.h+18,at,600,colors.cream,1);}else if(p.stage===1){for(let at=p.a+12;at<p.b;at+=45)line(at,p.h+22,at+16,p.h+27,colors.black,1);}}
  for(const o of spikes){if(o.x<cam-60||o.x>cam+W)continue;
   if(o.kind==='roller'){circle(o.x+o.w/2,440-o.h/2,o.h/2,colors.red);circle(o.x+o.w/2,440-o.h/2,4,colors.cream);}
   else if(o.kind==='log'){rect(o.x,440-o.h,o.w,o.h,colors.red);line(o.x+4,440-o.h/2,o.x+o.w-4,440-o.h/2,colors.cream);}
   else if(['box','bollard'].includes(o.kind)){rect(o.x,440-o.h,o.w,o.h,colors.red);line(o.x+3,440-o.h+7,o.x+o.w-3,440-o.h+7,colors.cream,4);}
   else{ctx.beginPath();ctx.moveTo(o.x,440);ctx.lineTo(o.x+o.w/2,440-o.h);ctx.lineTo(o.x+o.w,440);ctx.closePath();ctx.fillStyle=colors.red;ctx.fill();ctx.strokeStyle=colors.black;ctx.lineWidth=2;ctx.stroke();if(o.kind==='cone')line(o.x+o.w*.3,440-o.h*.35,o.x+o.w*.7,440-o.h*.35,colors.cream,3);}
  }
  for(let n=1;!practicing&&n<4;n++){const a=n*1600;if(a<cam-100||a>cam+W)continue;line(a,440,a,300);rect(a,300,50,28,colors.yellow);ctx.fillStyle=colors.black;ctx.font='14px Jost, sans-serif';ctx.fillText('0'+(n+1),a+12,320);}
  line(length,440,length,260);rect(length,260,70,42,colors.black);ctx.fillStyle=colors.cream;ctx.font='14px Jost,sans-serif';ctx.fillText('FI',length+24,287);
  ctx.save();ctx.translate(x,y);const spin=grounded?0:Math.min(.25,vy/1800);ctx.rotate(spin);ctx.scale(1+Math.sin(phase*8)*.025,1-Math.sin(phase*8)*.025);ctx.beginPath();ctx.moveTo(-17,5);ctx.bezierCurveTo(-31,-7,-13,-23,5,-21);ctx.bezierCurveTo(32,-24,30,4,13,9);ctx.bezierCurveTo(1,12,-2,25,-14,18);ctx.bezierCurveTo(-23,17,-23,10,-17,5);ctx.closePath();ctx.fillStyle=injured?colors.red:colors.yellow;ctx.fill();ctx.strokeStyle=colors.black;ctx.lineWidth=3;ctx.stroke();line(9,-13,9,-4,colors.black,3);line(16,-13,16,-4,colors.black,3);if(injured){line(-7,1,6,9,colors.cream,6);line(-4,3,-2,8,colors.black,1);}ctx.restore();ctx.restore();
 }
 function resize(){if(canvas.clientHeight<=0||canvas.clientWidth<=0)return;W=Math.max(500,Math.round(canvas.clientWidth/canvas.clientHeight*600));canvas.width=W;canvas.height=600;draw();}
 function activate(){if(state==='practice-finished'){practicing=false;buildCourse();reset();play();}else if(state==='ready'||state==='paused')play();else if(state==='dead')retry();else if(state==='finished'){if(!injured||!bothCompleted()){location.assign('joc.html?mode='+(injured?'normalitat':'lesio'));return;}markComparisonSeen();document.body.classList.add('mostra-resultats');$('#resultats').hidden=false;$('#resultats-titol').tabIndex=-1;$('#resultats-titol').focus({preventScroll:true});}}
 $('#accio').addEventListener('click',activate);
 $('#saltar').addEventListener('pointerdown',e=>{e.preventDefault();jump();});$('#saltar').addEventListener('click',e=>{if(e.detail===0)jump();});canvas.addEventListener('pointerdown',e=>{if(state==='playing'){e.preventDefault();jump();}});
 document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&['ready','paused','dead','practice-finished'].includes(state)&&!e.target.isContentEditable&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();activate();return;}if(e.key.toLowerCase()==='p'&&['playing','paused'].includes(state)){e.preventDefault();pause();return;}if(['Space','ArrowUp','KeyW'].includes(e.code)&&state==='playing'&&!e.repeat){if(e.target instanceof HTMLButtonElement&&e.target.id!=='saltar')return;e.preventDefault();jump();}});
 $('#pausa').addEventListener('click',pause);$('#reiniciar').addEventListener('click',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause();});window.addEventListener('blur',()=>{if(state==='playing')pause();});window.addEventListener('resize',resize);
 function frame(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(state==='playing'){phase+=dt;let remaining=dt;while(remaining>0&&state==='playing'){const chunk=Math.min(remaining,1/120);update(chunk);remaining-=chunk;}hud();}draw();requestAnimationFrame(frame);}
 reset();resize();
 if(new URLSearchParams(location.search).get('view')==='comparacio'&&bothCompleted()){showResults();setState('finished');markComparisonSeen();document.body.classList.add('mostra-resultats');$('#resultats').hidden=false;}
 requestAnimationFrame(frame);
})();
