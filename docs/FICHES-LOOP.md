# Fitxes del loop — Efecte Dominó

**Autora:** Ana Gahete Aguilar. **Versió documentada:** web vigent publicat, amb actualitzacions fins al 14/12/2026; documentació reorganitzada el 15/12/2026. Iteracions del redisseny: del 9 al 12 de desembre.

Aquest document substitueix les dues fitxes de novembre, que descrivien una portada i una explicació retirades. Les fitxes anteriors continuen disponibles a l’historial de GitHub. Les pantalles inicials ara segueixen una transició horitzontal; els cinc punts de l’experiència avancen amb botons, no amb scroll. Per això les fitxes s’organitzen per pantalla o interacció, i no anomenen scroll vertical allò que ja no ho és.

## Abast de les proves

Les observacions de disseny provenen de les revisions i indicacions d’Ana durant el desenvolupament. Les comprovacions tècniques corresponen a navegador automatitzat en finestres de referència de 1388 × 781 i 390 × 844. S’han recorregut els cinc punts, seleccionat objectes, completat escales i portes i girat les sis cartes; també s’han comprovat càrrega, fonts i referències locals dels jocs i la comparació.

Aquestes proves no equivalen a una avaluació amb participants ni a una revisió completa d’accessibilitat. Els resultats de mostra de la comparació s’injecten només a la còpia temporal de prova. No es desen al codi ni es presenten com a partides reals. Les proves recents de manteniment no tornen a certificar tots els salts i obstacles del joc.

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

## 08 / Joc: Abans de la lesió

- **Pantalla i evidència:** `joc.html?mode=normalitat`; `js/joc.js` i `css/joc.css`.
- **Objectiu:** presentar el primer recorregut i generar les dades d’una partida.
- **Proposta:** moviment automàtic i salt amb espai, fletxa amunt, toc o botó. Quatre escenaris: Carrer, Parc, Esport i Vida activa.
- **Observacions:** Ana demana que tot càpiga a la pantalla, més varietat d’escenaris i obstacles, menys color de fons i la barra d’etapes dins el joc. En acabar, l’acció ha de ser jugar amb lesió.
- **Ajustos:** fons neutres, elements reconeixibles i obstacles propis per etapa; pausa, reinici i punts de control. Personatge i etapa activa amb accent groc. El temps acumula intents i exclou pauses.
- **Prova i resultat:** càrrega de mode, interfície, etapa inicial i fonts sense errors en les dues amplades; comprovació del destí cap a Lesió al controlador. Les comprovacions de manteniment del 12/12 no són una nova partida completa ni una revisió exhaustiva de col·lisions.
- **Aprenentatge i següent volta:** la dificultat ha de servir el missatge i no només posar a prova l’habilitat. Fer sessions de joc amb participants i comprovar salts, punts de control, fatiga i frustració en dispositius reals.

## 09 / Joc: Durant la recuperació

- **Pantalla i evidència:** `joc.html?mode=lesio`; `js/joc.js` i `css/joc.css`.
- **Objectiu:** oferir una segona experiència amb unes condicions de moviment diferents.
- **Proposta:** Hospital, Casa, Rehabilitació i Gimnàs adaptat. Menys velocitat i capacitat de salt, resposta immediata al botó i exactament la mateixa geometria que a Normalitat.
- **Observacions:** Ana vol que el nivell es diferenciï visualment del primer i que els espais tinguin una identitat recognoscible. No vol un altre botó de Lesió a la part inferior que repeteixi la capçalera.
- **Ajustos:** fons gris, terra clar i accent vermell; recorreguts propis. Retirat l’accés duplicat. La comparació queda condicionada a completar tots dos nivells.
- **Prova i resultat:** càrrega de mode i etapa Hospital, fonts i recursos sense errors en les dues amplades. Revisió del guardat de resultat i de la condició de desbloqueig al codi; la pantalla final es prova amb dades de mostra separades.
- **Aprenentatge i següent volta:** la nova volta substitueix els obstacles diferents per un únic recorregut, sense convertir-ne el resultat en una mesura clínica. Valorar dificultat i missatge amb participants sense assumir que totes les persones tindran un resultat més lent.

## 10 / Comparació i reflexió final

- **Pantalla i evidència:** `joc.html?mode=lesio&view=comparacio`, `#resultats`; `js/joc.js` i `css/joc.css`.
- **Objectiu:** donar sentit als resultats i connectar-los amb l’empatia envers una recuperació.
- **Proposta:** taula de temps, intents i progrés de les darreres partides completades; missatge «El repte és el mateix. Les condicions, no.»
- **Observacions:** Ana demana retirar dos paràgrafs explicatius i afegir la intencionalitat del joc. «Torna a jugar» ha de portar al nivell sense lesió i «Inici» a l’experiència.
- **Ajustos:** reflexió «Més enllà del joc» sobre planificació, esforç invisible, ajuda i respecte per cada ritme. Accés disponible només amb tots dos nivells completats; sense dades reals inventades.
- **Prova i resultat:** la taula es representa amb dues partides de mostra exclusivament a l’entorn temporal de prova; es comproven càrrega, reflexió i enllaços. El controlador comprova les dues finalitzacions abans d’obrir la comparació. No és un estudi de l’eficàcia del projecte.
- **Aprenentatge i següent volta:** el resultat necessita una lectura humana i no només una classificació de temps. Preguntar al públic què s’emporta de l’experiència, sense dirigir la seva resposta ni atribuir al joc sentiments no expressats.

## Proper cicle de validació

1. Contrastar aquestes fitxes amb la plantilla de classe si es facilita; hi ha una volta completa documentada per apartat.
2. Observar participants que no coneguin el projecte: accés des de la figura, selecció d’objectes, comprensió del progrés i finalització dels jocs.
3. Recollir problemes, ajustar una decisió concreta i repetir la prova; anotar qui revisa i què s’ha comprovat sense inventar dades.
4. Fer revisió manual d’accessibilitat, dispositius físics i llegibilitat abans de presentar el conjunt com a validat amb públic.

El propòsit es recull a [SOUL](../SOUL.md), l’estat vigent a [README](../README.md) i el registre de canvis a [LOG](../LOG.md).

## Nova volta del loop — Adaptació mòbil, 12/12/2026

- **Observació d’Ana:** la versió mòbil no resulta satisfactòria, tot i les comprovacions prèvies de càrrega. La revisió mostra massa espai buit a la portada, subtítol diminut i un comparador que ocupa gairebé tota la pantalla abans dels controls.
- **Proposta:** composició pròpia per a mòbil, conservant fonts, paleta, contingut i mecàniques.
- **Ajustos:** portada vertical amb figura centrada i accés visible; passos al capdamunt; comparador compacte; zona d’accions amb desplaçament intern quan cal, sense saltar de punt; cartes en dues columnes; botons tàctils més còmodes i comparació final desplaçable. Les escales prioritzen botó, comptadors i graons en el mateix camp visual. També es revisa l’orientació horitzontal.
- **Prova:** emulació tàctil amb viewport de 320 × 667, 390 × 844, 430 × 932 i 844 × 390. Cap desbordament horitzontal de pàgina en les pantalles provades. Flux complet a 390 px: seleccionar motxilla, esperar l’emplenament de les escales, obrir les portes en tres passos i girar les sis cartes; desbloqueig correcte. Joc: inici, salt, pausa i bloqueig de comparació fins a disposar dels dos resultats. Resultats de mostra només al perfil de prova. Revisió visual de portada, escales, portes, cartes, joc i comparació; revisió d’escriptori a 1388 × 781.
- **Resultat:** contingut i controls llegibles en les composicions revisades; figures visibles també en horitzontal. Aquesta comprovació d’emulació no substitueix dispositius físics ni proves amb públic.
- **Següent iteració:** valoració d’Ana des del seu telèfon i proves amb participants abans de considerar validada l’experiència mòbil.

## Nova volta del loop — Prioritats de coherència, 12/12/2026 (només local)

- **Observació:** Ana detecta que els obstacles més fàcils de Lesió i l’aprenentatge del primer nivell contradiuen la formulació literal del repte. També demana resoldre descobriment d’accions, accessibilitat i solapaments.
- **Proposta aplicada:** una geometria compartida, Lesió a mitja velocitat amb salt més curt i retard de 120 ms; pràctica prèvia sense registre; gràfics amb dades reals, sense forçar els intents. CTA, pausa, focus i metadades; cinc passos coherents; porta amb progrés i nota, cartes amb marques i resum final dels quatre punts.
- **Prova física:** nivells complets sense fallades amb el motor real en una còpia temporal: 25,37 s i 50,72 s. Geometria comparada exactament; pràctica de dos obstacles plana, sense temps ni intents afegits als resultats. Entrada retardada entre 116,7 i 125 ms amb pas de 8,33 ms.
- **Prova d’interfície:** flux complet a 1388 × 900 i 375 × 812 amb càrrega que bloqueja la porta, resolució, 3 passos, 6 cartes i resum. Comprovats pausa/represa, moviment reduït i Tab fins a CTA, pausa i figura. Captures amb temps i intents d’exemple separats de les dades de l’usuari; també es comprova que un recompte de Lesió inferior es representa sense manipular-lo.
- **Resultat:** els 19 canvis queden implementats en local; la valoració visual d’Ana i les proves amb participants continuen pendents. No s’ha fet commit ni push. La versió publicada de GitHub es manté com estava.

## Nova volta del loop — Resposta immediata i claredat visual (només local)

- **Observacions:** Ana troba massa difícil el retard del salt i no vol l’expressió «Joc normal». Demana plural al peu de Preparar-me, crossa al lateral, graons sense requadre, marques més visibles i recorregut dret separat de la capçalera.
- **Ajustos:** salt immediat en tots dos modes amb la velocitat i el salt curt conservats; Espai inicia, repeteix o reprèn el joc. Primer mode «Joc sense lesió». Crossa lateral en la capa del darrere; marques DOM de 30 px (25 px en mòbil) que no s’encongeixen amb el dibuix. Recorregut desplaçat 12 px avall i números de graó sense requadre.
- **Proves:** partides completes amb el motor real després de retirar el retard: 25,37 s i 50,72 s, sense fallar. Tecla Espai comprovada per iniciar, saltar i reprendre en els dos modes; l’impuls vertical és immediat abans del pas de física. Comprovació visual a 1388 × 781 i 375 × 812: sis marques visibles amb mida mínima, números sense fons ni vora i nodes per sota de la capçalera.
- **Resultat:** canvis locals pendents de valoració. Cap publicació a GitHub.


### 2026-12-12 · Marge del salt i ajustos de la comparació (local)

Salt amb lesió immediat de 480 px/s: més marge davant els obstacles, amb velocitat de 125 px/s i menys alçada i abast que sense lesió. Geometria compartida conservada. Mans lliures i claus amb la mateixa disposició als tres primers punts. Eliminada la nota sota les cartes i ampliat el marge superior del comptador. Canvis pendents d’aprovació, sense publicar a GitHub.


### 2026-12-12 · Navegació i alineació superior (local)
El logotip d’Interacció i dels jocs torna a index.html sense fragment, per reiniciar el dominó. Eliminada la fletxa del menú Joc. Claus amb cercle de 30 px en escriptori i 24 px en mòbil. El separador del recorregut dret pren l’alçada real dels passos de l’esquerra, sense mínim afegit. Sense publicació.


### 2026-12-12 · Publicació autoritzada de la versió revisada
Ana autoritza pujar totes les modificacions locals a GitHub. Inclou física i pràctica dels jocs, comparació gràfica, recorregut de cinc punts, porta, cartes amb apunts, navegació al dominó inicial, disposició de les claus i ajustos visuals en mòbil i escriptori. Documentació vigent actualitzada; entrades anteriors de treball local conservades com a historial. Comprovacions: càrrega sense errors, recorreguts complets sense fallades en 25,37 s i 50,72 s, pràctica sense cronòmetre, salt immediat i inici amb espai, marques amb apunts al punt 4 i ocultes al punt 5 en 1388 i 375 px.


### 2026-12-12 · Reorganització mòbil en revisió local
Ana demana més llegibilitat, figures més grans i evitar scroll prescindint d’informació secundària. Figures ampliades i etiquetes separades en els punts 1–3. Ocultades explicacions repetides i compactats els controls sense reduir les zones tàctils. Al punt 4, sis cartes en una sola pantalla, amb explicació dinàmica; al 5, resum sense repetir el 3D. A la comparació del joc, gràfics en lloc de duplicar taula i gràfics; textos del marcador més grans. Cinc passos comprovats sense scroll a 375 × 667, 375 × 812 i 390 × 844. Canvis restringits a mòbil, pendents de valoració; sense commit ni publicació.


### 2026-12-12 · Aire i explicació en mòbil
Més marge vertical a la navegació dels cinc punts. Figures amb zona superior reservada per evitar solapes amb les mans lliures. Al punt de la porta, figura desplaçada a una zona pròpia i porta lateral més estreta, conservant una alçada coherent amb el cos. Explicació breu de suport, equilibri i passa al punt Escales. Ajustos només locals, sense publicar.


### 2026-12-12 · Ritme de marges i navegació del joc
Unificats els espais mòbils: marge lateral de 12 px, separació de blocs de 8 px i espai intern de 4 px, amb variant compacta per a pantalles baixes. Navegació superior del joc amb totes les opcions de 52 px d’alçada en mòbil i alineació compartida en escriptori. Verificats els cinc punts sense scroll als tres formats de referència i igualtat d’alçada dels quatre enllaços. Canvis locals, sense publicar.


### 2026-12-12 · Publicació autoritzada dels ajustos mòbils
Ana autoritza pujar tots els canvis mòbils: reorganització sense scroll, espais coherents, retrat de portada més proper al text, figures i porta separades, explicació breu de les escales, cartes i resum simplificats, navegació del joc amb alçades iguals i objectes alineats a l’esquerra. Es conserven les entrades locals anteriors com a historial.


### 2026-12-12 · Ajustos a partir de captures del telèfon
El peu de navegació mòbil dels punts 1–3 segueix el contingut en lloc de quedar separat per una fila flexible buida. Les cartes fan servir icones SVG de gir, sense glifs que puguin representar-se com emoji. Entrada del retrat de portada des de baix en mòbil, lateral en escriptori. Punt del logotip del joc dibuixat com a quadrat vermell independent de la font. Marca d’Interacció amb la mateixa alçada que els botons de navegació. Canvis locals pendents de publicar.


### 2026-12-12 · Contingut adaptatiu amb fletxes al peu
Ana corregeix la interpretació anterior: les fletxes es mantenen al marge inferior. Restaurada la fila flexible de contingut i aprofitada l’alçada disponible amb objectes més grans, tipografia i separacions ampliades i explicacions addicionals d’escales i porta en pantalles altes. En pantalles baixes es manté la versió compacta. Verificats els cinc punts sense scroll als tres formats de referència. Només local.


### 2026-12-12 · Cabecera de escritorio unificada
Definida en theme.css una cabecera compartida por Interacció, ambos juegos y comparación: ancho completo y márgenes de 4vw, altura de 84 px, logo y enlaces de 44 px y misma tipografía de marca. El lema central se oculta en tamaños intermedios para evitar solapes. Solo escritorio; ajuste local pendiente de publicación.


### 2026-12-12 · Publicació d’escriptori i mòbil autoritzada
Ana autoritza publicar la versió vigent de totes dues vistes. Consolidats els ajustos: fletxes al peu i contingut adaptatiu, icones SVG de cartes, entrada vertical del retrat en mòbil, punt de marca vermell i cabeceres coherents. Eliminades 44 declaracions duplicades dels últims ajustos mòbils i les regles de disposició descartades que acostaven les fletxes al contingut. Documents vigents actualitzats; el registre anterior és històric, no una còpia activa del web.


### 2026-12-14 · Publicació autoritzada del batec de portada
Ana autoritza publicar el batec del retrat. Implementat a style.css, sense duplicar el controlador de la figura. Cicle de 3,2 s amb dos impulsos suaus (màxim 1,028); en hover sobre el cos o focus de l’enllaç, animació aturada i microzoom estable d’1,045. El gir es conserva; moviment reduït desactiva el batec. Verificats en navegador repòs, hover, sortida del cursor i moviment reduït. README i fitxes actualitzats.


### 2026-12-14 · Publicació del botó Juga al peu
Ana autoritza publicar el botó Juga únic al peu del punt 5. Verificada l’alineació de centres amb Anterior en escriptori i l’absència de l’enllaç duplicat; també comprovat el recorregut mòbil. README i fitxes actualitzats.
