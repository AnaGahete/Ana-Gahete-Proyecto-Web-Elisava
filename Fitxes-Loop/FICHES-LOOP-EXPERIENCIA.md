# Fitxes del loop · Portada i experiència

Autora: Ana Gahete Aguilar. Estat vigent revisat el 15 de desembre de 2026.

Aquest document recull les set fitxes de la portada i del recorregut interactiu. Els jocs i la comparació es documenten a [FICHES-LOOP-JOC.md](FICHES-LOOP-JOC.md). El context del projecte és a [CONTEXT.md](../CONTEXT.md), els criteris de treball a [INSTRUCTIONS.md](../INSTRUCTIONS.md) i el registre cronològic a [LOG.md](../LOG.md).

## Com llegir les fitxes
Cada fitxa descriu objectiu, proposta, observacions, ajustos, comprovacions i següent iteració. Les observacions de disseny provenen d’Ana; les comprovacions tècniques s’han fet en navegador automatitzat. No equivalen a proves amb participants ni a validació clínica. Per conèixer l’últim estat d’una pantalla, contrastar-la amb CONTEXT.md i les darreres entrades de LOG.md.

## 01 / Entrada: peces de dominó i vent

- **Pantalla i evidència:** `index.html`, `.escena`; `js/script.js` i `css/style.css`.
- **Objectiu:** introduir la idea d’una primera peça que inicia una cadena de canvis.
- **Proposta:** fila de peces rectangulars negres. Una ràfega les fa caure i impulsa el pas horitzontal a la pantalla del títol.
- **Observacions:** Ana descarta el personatge esquiador, demana una sola ràfega i insisteix en la continuïtat del moviment després de l’última peça. No vol un efecte de rebot ni que el títol sembli aparèixer al mateix lloc.
- **Ajustos:** vent limitat al primer panell, transició horitzontal i peces que participen en la formació del títol. Un clic o l’activació de la introducció amb teclat permet avançar-la. En acabar es retira la primera pantalla del flux; recarregar torna a iniciar la introducció.
- **Prova i resultat:** revisió del controlador i dels estats de la seqüència; la portada final es carrega en les dues amplades de prova. La qualitat perceptiva del moviment es basa en les revisions d’Ana; no s’ha mesurat amb participants.
- **Aprenentatge i següent volta:** el moviment ha de connectar idees, no retardar l’accés. Revisar la durada i l’opció d’avançar amb persones que visitin el web per primera vegada, així com la preferència de moviment reduït.

## 02 / Portada: títol i figura personal

- **Pantalla i evidència:** `index.html#el-meu-proces`; `js/retrat.js`, `js/script.js`, `css/style.css` i `css/theme.css`.
- **Objectiu:** presentar el projecte i donar accés a l’experiència des de la figura d’Ana.
- **Proposta:** «Efecte Dominó» a l’esquerra i figura de píxels a la dreta. Subtítol: «Una operació pot ser la primera peça d’una cadena de canvis.»
- **Observacions:** Ana demana títol més gran, figura més petita, subtítol alineat amb el títol i cama dreta amb fèrula en vermell. El zoom només ha d’activar-se damunt la silueta.
- **Ajustos:** Anton condensada i Jost lleugera; fons crema; ombra al terra; detecció del píxel visible per al microzoom i el clic. La revisió actual conserva el focus real a la figura i el microzoom; Ana demana retirar el CTA explícit, el botó de pausa i l’aura vermella en escriptori i mòbil. La figura conserva el moviment de píxels i la rotació de portada.
- **Prova i resultat:** càrrega del títol, subtítol, fonts i figura en escriptori i mòbil. L’enllaç va a `experiencia.html`. La reorganització dels fitxers es contrasta amb els estils i dimensions previs.
- **Aprenentatge i següent volta:** la figura dona continuïtat a l’origen personal. Comprovar si el públic identifica que és un accés clicable i revisar-lo manualment amb teclat i dispositius tàctils.

## 03 / Preparar-me: triar què portes

- **Pantalla i evidència:** `experiencia.html#comencem`; `js/experiencia.js`, `js/retrat.js` i `css/experiencia.css`.
- **Objectiu:** fer visible que transportar objectes condiciona les mans disponibles.
- **Proposta:** comparar Normalitat i Lesió simultàniament. Sis opcions: bossa, motxilla, mòbil, got, caixa i paraigua; les claus van sempre a la butxaca.
- **Observacions:** Ana demana conseqüències reals de la selecció, objectes amb contorns més clars, una sola crossa, menys text repetit i que els objectes no se superposin.
- **Ajustos:** les seleccions apareixen a les figures; el còmput de mans considera la crossa i la càrrega. La motxilla es representa al terra a l’esquerra; les claus, en un cercle sota la informació de mans. Qualsevol primera selecció completa aquest punt i desbloqueja el següent.
- **Prova i resultat:** la selecció de la motxilla actualitza la figura i permet avançar; el recorregut es completa en les dues amplades. Referències de les sis opcions comprovades al codi. La revisió recent no prova totes les combinacions possibles d’objectes.
- **Aprenentatge i següent volta:** la tria s’entén millor quan té una resposta visible. Provar combinacions de càrrega amb participants i preguntar què interpreten dels objectes al terra i de les mans lliures.

## 04 / Escales: dos ritmes, tres graons

- **Pantalla i evidència:** `experiencia.html#recorregut`; `js/experiencia.js` i `css/experiencia.css`.
- **Objectiu:** mostrar que el mateix tram pot requerir més coordinació, atenció i temps.
- **Proposta:** un clic inicia dos emplenaments sobre tres graons: Normalitat en 3 segons i Lesió en 12 segons dins la simulació.
- **Observacions:** Ana demana graons junts, números alineats i llegibles, comptadors que sumin durant l’emplenament, un botó més petit i una composició estable. El text ha d’explicar l’esforç, no repetir els temps ni anomenar les condicions pel color.
- **Ajustos:** comptadors a l’esquerra, números sense requadre, amb contorn crema i espai entre dígits; resposta explicativa completa, sense retallar-ne el text. Es retira el desplegable redundant i el còmput repetit sota les figures. El següent punt s’activa en completar el procés més lent.
- **Prova i resultat:** un clic inicia totes dues condicions; al final els comptadors arriben a 3,0 i 12,0 segons i s’activa la fletxa. Estats inicial i final comprovats en escriptori i mòbil amb temporització reproduïble a la còpia de prova.
- **Aprenentatge i següent volta:** posar el ritme en moviment comunica més que un valor aïllat. Els temps són paràmetres narratius, no mitjanes clíniques. Comprovar que no s’interpreten com una cursa ni com una predicció personal.

## 05 / Porta: coordinar suport, pom i pas

- **Pantalla i evidència:** `experiencia.html#canvi`; `js/experiencia.js` i `css/experiencia.css`.
- **Objectiu:** representar la dificultat de travessar una porta quan cal mantenir un suport i gestionar la càrrega.
- **Proposta:** primer clic compartit. Normalitat pot completar l’obertura en una acció; Lesió requereix tres passos. Portar objectes pot exigir deixar les mans lliures o demanar ajuda.
- **Observacions:** Ana assenyala que les portes eren massa petites, tapaven objectes i que un únic missatge no permetia entendre l’avanç de cada condició. La nova volta afegeix el recompte al botó, la nota de desbloqueig i el pas de la figura a través de la porta. També demana que el botó no canviï de lloc.
- **Ajustos:** portes més altes, figura i crossa reposicionades; dues barres amb els seus missatges independents. Accions exclusivament des del botó de l’esquerra; botó de continuació vermell i reinici en acabar. Es retiren les franges redundants sota les figures.
- **Prova i resultat:** sense càrrega a les mans, tres clics completen Lesió; Normalitat es completa al primer. Els dos progressos arriben al final i s’activa la fletxa a Canvis. Comprovat en les dues amplades. La branca amb ajuda i totes les càrregues queda per ampliar en la revisió manual.
- **Aprenentatge i següent volta:** el progrés independent permet comparar gestos. Revisar amb participants si les instruccions i les solucions expressen bé l’esforç de coordinar-se sense prescriure una tècnica de rehabilitació.

## 06 / Canvis: revelar sis cartes

- **Pantalla i evidència:** `experiencia.html#invisible`; `js/experiencia.js` i `css/experiencia.css`.
- **Objectiu:** relacionar les accions anteriors amb preparació, autonomia, temps i esforç que no sempre es veuen.
- **Proposta:** sis cartes grogues amb fitxes de dominó que es giren per descobrir un missatge.
- **Observacions:** Ana rebutja una revelació massa senzilla, demana més de tres cartes, punts de dominó coherents amb el número, alçada constant i absència de scroll innecessari. No vol els missatges també a la dreta ni un botó de barrejar.
- **Ajustos:** sis cartes en dues files; punts d’1 a 6, repartits entre les dues meitats. Text de resposta en espai reservat; gir individual reversible i recompte de cartes descobertes. Cada carta afegeix una marca vermella numerada a la figura, sense repetir la consigna. La crossa queda dibuixada en el mateix llenç que el cos. El botó de barrejar s’elimina.
- **Prova i resultat:** es giren les sis cartes, el comptador arriba a 6/6 i es desbloqueja Empatitza. Composició contrastada abans i després de l’organització dels fitxers. La prioritat de no afegir scroll correspon a escriptori; en pantalles petites preval la llegibilitat.
- **Aprenentatge i següent volta:** cada carta converteix la reflexió en descoberta. Provar si es comprenen i es diferencien els sis missatges, i revisar ordre de focus i lectura amb tecnologies d’assistència.

## 07 / Empatitza: passar de la descoberta al joc

- **Pantalla i evidència:** `experiencia.html#empatitza`; `js/experiencia.js` i `css/experiencia.css`.
- **Objectiu:** connectar la comparació quotidiana amb la participació al minijoc.
- **Proposta:** «El repte és el mateix. Les condicions, no.», «Empatitza jugant!» i una sola acció principal.
- **Observacions:** Ana demana que el botó digui només «Juga», que porti al nivell sense lesió i que el subtítol es mantingui.
- **Ajustos:** una única entrada a `joc.html?mode=normalitat`. Fletxa de retorn, sense una fletxa següent que repeteixi l’acció.
- **Prova i resultat:** l’apartat s’assoleix en completar els quatre punts previs; l’enllaç de joc conserva mode=normalitat i el subtítol continua visible en les dues amplades.
- **Aprenentatge i següent volta:** una acció principal redueix l’ambigüitat. Comprovar si la transició explica prou bé que ara comença una mecànica diferent.

## Proper cicle de validació

1. Contrastar aquestes fitxes amb la plantilla de classe si es facilita; hi ha una volta completa documentada per apartat.
2. Observar participants que no coneguin el projecte: accés des de la figura, selecció d’objectes, comprensió del progrés i finalització dels jocs.
3. Recollir problemes, ajustar una decisió concreta i repetir la prova; anotar qui revisa i què s’ha comprovat sense inventar dades.
4. Fer revisió manual d’accessibilitat, dispositius físics i llegibilitat abans de presentar el conjunt com a validat amb públic.

El propòsit es recull a [SOUL](../SOUL.md), l’estat vigent a [CONTEXT](../CONTEXT.md) i el registre de canvis a [LOG](../LOG.md).



## Iteració confirmada · Accessos de portada (16/12/2026)
Ana demana dos bocadillos al costat del 3D: Recorregut i Joc. Proposta implementada amb dos enllaços explícits, visibles un cop entra la figura, mantenint també l’accés des del cos. Comprovada la visibilitat i la mida tàctil en escriptori i mòbil. Publicació autoritzada per Ana el 16/12/2026.

## Iteració confirmada · Benvinguda i claredat del recorregut (16/12/2026)

- **Observacions:** explicar què es veurà abans del primer accés, unificar els títols i simplificar el resum final.
- **Ajustos:** diàleg inicial en català amb una única acció per començar, recordat al navegador; no es repeteix després de jugar. Navegació «Recorregut», sense lema central. Títols uniformes i menys separació al punt 2.
- **Tancament:** taula de tres dades (mans, temps i porta), sense peu ni fila de cartes; «Empatitza jugant!» centrat damunt de «Juga» al peu dret.
- **Comprovació:** revisió del record persistent independent del joc i de l’accés amb diàleg modal i retorn de focus. Pendents revisió amb tecnologies d’assistència i dispositius físics.
- **Decisió:** canvis autoritzats per publicar el 16/12/2026; no es recupera l’aura de mans lliures descartada.
