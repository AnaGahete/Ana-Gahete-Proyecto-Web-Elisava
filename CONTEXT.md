# CONTEXT · Efecte Dominó

Context vigent del projecte d’Ana Gahete Aguilar. Revisat el 16 de desembre de 2026.

Efecte Dominó parteix d’una operació de genoll per fer visible com pot canviar l’autonomia quotidiana. Combina una portada animada, cinc interaccions i dos modes d’un joc de plataformes.

Pregunta de projecte: **Com podem fer visible l’esforç que s’amaga darrere d’un gest quotidià durant una recuperació?**

## Què hi ha implementat

| Pantalla | Funcionament vigent |
| --- | --- |
| [Entrada i portada](index.html) | Una ràfega fa caure peces negres. La transició horitzontal porta al títol, que es forma amb les peces, i a la figura de píxels. Un clic a la introducció permet avançar-la. Accés des de la figura i dos bocadillos, «Recorregut» i «Joc», accessibles amb teclat. El retrat gira i fa un batec suau; amb el cursor sobre el cos o focus de teclat, el batec deixa pas al microzoom. Es respecta moviment reduït. |
| [Sortir de casa](experiencia.html) | Comparació simultània Normalitat / Lesió, amb una crossa i cinc punts. L’avanç es fa amb botons i requereix completar la interacció de cada punt. |
| Preparar-me | Sis objectes seleccionables, claus obligatòries a la butxaca i conseqüències sobre les mans lliures. Els objectes apareixen amb les figures. |
| Escales | Un clic inicia l’emplenament dels tres graons i els comptadors: 3 segons i 12 segons dins la simulació. |
| Porta | Acció inicial compartida; la recuperació requereix coordinar tres passos. Progrés al botó i a les barres; nota al costat de la fletxa bloquejada. Les figures travessen la porta en completar el procés. |
| Canvis | Sis cartes reversibles amb punts de dominó. Cada carta descoberta deixa una marca vermella sobre la figura. Cal descobrir-les totes per continuar. |
| Empatitza | Resum de mans lliures, temps de les escales i intents de porta. «Empatitza jugant!» queda centrat sobre «Juga», al peu dret, cap al nivell sense lesió. |
| [Joc sense lesió](joc.html?mode=normalitat) | Carrer, Parc, Esport i Vida activa. Pràctica prèvia amb dos obstacles sense temps ni intents registrats. Moviment automàtic, salt, pausa, reinici i punts de control. En acabar, accés a jugar amb lesió. |
| [Joc amb lesió](joc.html?mode=lesio) | Hospital, Casa, Rehabilitació i Gimnàs adaptat. Mateixes posicions i mides de tots els obstacles, buits i graons. Canvien l’estètica, la velocitat, el salt i la resposta immediata al botó. |
| Comparació | Disponible després de completar tots dos nivells. Taula i barres de temps i intents, progrés i reflexió final. «Inici» porta a index.html; «Torna a jugar» al nivell sense lesió. |

Els resultats es desen només al navegador amb localStorage. El temps de joc acumula els intents fallits i exclou les pauses. Si l’emmagatzematge no està disponible, no s’ha d’interrompre la partida.


## Base de recerca

El projecte s’adreça tant a persones que han viscut una lesió com a persones que no han experimentat una limitació de mobilitat. No exigeix coneixements mèdics ni de videojocs.

La recerca inicial explorava les relacions entre **mobilitat, descans, ús digital i rutines**. La pregunta era: «Com es relacionen els canvis en la meva mobilitat amb els meus hàbits quotidians i digitals després d’una operació de genoll?». El disseny ha evolucionat de la visualització de dades personals cap a la participació, sense abandonar l’origen personal ni l’objectiu d’empatia.

La primera investigació de Figma conté Inici, Pregunta, Dades, Referents, Narrativa, Conclusions i Concepte: [Gahete, entrega de recerca](https://www.figma.com/design/Pqn4S7CzUU6LQPeABQSXGe/Gahete_Entrega1_Investigaci%C3%B3n?node-id=0-1).

Referents documentats: *Bruises — The Data We Don’t See* (Giorgia Lupi i Kaki King), *Dear Data* (Lupi i Stefanie Posavec), *Feltron Annual Reports* (Nicholas Felton), Exist, Gyroscope i *My 2020 in Data (So Far)* (Lupi). Geometry Dash orienta les mecàniques de salt i progressió; els referents de narrativa interactiva han ajudat a evolucionar cap a accions breus i comparació visual. Són antecedents conceptuals, no proves de l’eficàcia del web.

El dominó és una metàfora de connexions possibles. No confondre correlació i causalitat ni inventar registres personals o resultats de recerca. Els temps de les escales són paràmetres narratius, no mesures clíniques. Els nivells comparteixen exactament el traçat, els obstacles i els controls, però les condicions alterades continuen sent una metàfora dissenyada, no un model clínic. Els intents depenen també de la pràctica i de com es juga; no es manipulen per imposar un resultat.


## Estructura del repositori

```text
index.html             Entrada i portada
experiencia.html  Recorregut interactiu
joc.html          Dos nivells i comparació
README.md              Presentació i accés a la documentació
CONTEXT.md             Context i estat vigent
INSTRUCTIONS.md        Criteris i procediment de treball
SOUL.md                Propòsit, valors i col·laboració
LOG.md                 Registre històric
css/                   Estils de cada pàgina i tema compartit
js/                    Controladors i figura compartida
assets/                Anton, Jost, les llicències i el favicon SVG
Fitxes-Loop/                  Fitxes del loop
.agents/               Procediment de continuïtat del projecte
```

Els controladors de les tres pàgines es mantenen separats perquè cadascun gestiona interaccions diferents. La figura i el seu model estan unificats a `js/retrat.js`, compartit entre portada i experiència. No cal instal·lar paquets ni fer una compilació: el web és estàtic. Obrir `index.html` o servir la carpeta amb un servidor estàtic; publicar a GitHub Pages des de la carpeta arrel de main si aquesta és la configuració del repositori.


## Adaptació mòbil

La portada s’organitza verticalment en pantalles estretes, amb subtítol llegible, figura centrada i accés des de la mateixa figura. A l’experiència, els cinc passos es mostren a dalt, la comparació es compacta i la zona d’interacció ocupa l’espai restant. El desplaçament del contingut no canvia de punt; es mantenen els botons i els desbloquejos. Les cartes es distribueixen en tres columnes i els controls principals tenen una alçada tàctil mínima de 44 px. La versió mòbil prioritza els gràfics i adapta l’espai disponible per evitar scroll quan és possible.


## Validació i següents passos

El 12/12/2026 s’ha comprovat en navegador automatitzat la càrrega de portada, experiència, tots dos modes i comparació, les referències locals i el recorregut de cinc punts en finestres de referència de 1388 × 781 i 390 × 844. Les proves de comparació utilitzen dades de mostra separades de les partides reals. Les fitxes especifiquen què s’ha comprovat i què continua pendent.

Després de la valoració negativa d’Ana sobre el mòbil, s’ha revisat la composició amb emulació tàctil i viewport real de 320 × 667, 390 × 844, 430 × 932 i 844 × 390. S’han comprovat amplades, flux complet, desbloqueig dels passos, botons, inici/salt/pausa del joc i comparació amb dades de mostra. Les comprovacions anteriors de càrrega no eren suficients per validar la qualitat visual mòbil.

Pendents: proves amb participants, comprensió del missatge, dificultat i frustració dels jocs, revisió manual amb teclat i tecnologies d’assistència, dispositius físics i contrast dels lliurables amb la plantilla de classe si es facilita.


## Joc: física vigent i comprovació

| Condició | Velocitat | Impuls de salt | Gravetat | Retard d’entrada |
| --- | --- | --- | --- | --- |
| Normalitat | 250 px/s | 520 px/s | 1500 px/s² | 0 ms |
| Lesió | 125 px/s | 480 px/s | 1500 px/s² | 0 ms |

Amb `h = v² / (2g)` i `d = (2v/g) × velocitat`, el salt de Normalitat arriba a 90,13 px d’alçada i 173,33 px d’abast; el de Lesió, a 76,8 px i 80 px. La geometria única limita obstacles a 26 px, esglaons a 24 px i buits a 48 px. Les col·lisions també consideren les dimensions del personatge.

Prova amb la mateixa física i passos de 1/120 s: tots dos nivells es completen sense fallar, en 25,37 s i 50,72 s (relació aproximada 2:1). La pràctica plana amb dos obstacles es completa sense sumar temps i els seus reintents no es desen. La revisió posterior elimina el retard: l’impuls s’aplica en prémer, sense espera afegida. Espai permet començar, repetir o reprendre, i saltar durant la partida. Aquests valors són verificacions del joc, no dades de recuperació de persones.

Els resultats utilitzen `efecte-domino-joc-v3`: no es barregen amb partides de la geometria anterior. Les dues navegacions de l’experiència tenen els mateixos cinc noms. S’eliminen els hashes de passos per mantenir els bloquejos i evitar enllaços profunds que no es puguin complir.

### Ajustos incorporats
Ana demana mantenir el salt immediat també amb Lesió, sense alterar-ne la velocitat ni l’alçada. La navegació anomena el primer mode «Joc sense lesió». El peu de Preparar-me parla de triar diversos objectes. La crossa queda al lateral i dibuixada darrere del cos. Els números dels graons perden el requadre; les sis marques de les cartes passen a etiquetes de mida mínima llegible independent de l’escala del llenç. El recorregut dret es desplaça avall per evitar contacte amb la capçalera. Ajustos inclosos en la versió autoritzada per publicar el 12/12/2026.



## Versió mòbil vigent
Versió mòbil aprovada: passos 1–3 amb figures ampliades i controls essencials, sense explicacions duplicades; cartes del punt 4 i resum del 5 ocupen tota l’àrea de contingut sense repetir la figura. Cinc passos sense scroll en 375 × 667, 375 × 812 i 390 × 844. La comparació dels jocs prioritza els gràfics amb les mateixes dades i omet la taula duplicada en mòbil. Escriptori conservat. Ana autoritza publicar aquests ajustos mòbils el 12/12/2026.


### Distribució i identitat actuals
Les fletxes mòbils es mantenen al peu; el contingut aprofita l’alçada lliure amb objectes ampliats i més explicació en escales i porta en pantalles altes. La portada incorpora el retrat des de baix en mòbil i des de la dreta en escriptori. Les cartes utilitzen icones SVG. El punt del logotip és sempre vermell. Interacció, jocs i comparació comparteixen la cabecera d’escriptori (84 px, marges de 4vw i logo i enllaços de 44 px). No hi ha còpies de versions antigues a la carpeta publicada; es conserven a l’historial de GitHub.


### Accés al joc des d’Empatitza
El punt 5 utilitza un únic botó «Juga →» al peu de navegació, alineat amb «Anterior», tant en escriptori com en mòbil. El text es manté desplegat. Eliminat l’accés duplicat sota el resum. Ajust autoritzat per publicar el 14/12/2026.


## Versió autoritzada del 16/12/2026

- Navegació «Recorregut» i «Joc», sense el lema central de la capçalera. Títols del recorregut amb la mateixa mida i interlineat; Preparar-me combina afirmació i pregunta. Escales perd la instrucció duplicada i aproxima el requadre al títol.
- Benvinguda en català abans del primer accés al recorregut, tant des de portada com des del joc. «Comença el recorregut» desa `efecte-domino-recorregut-benvinguda-v1` a localStorage; les visites posteriors ometen la benvinguda. Aquest record és independent del reinici dels resultats del joc.
- Joc ampli amb el marc alineat als marges de la capçalera (4vw en escriptori, 16px en mòbil). Títol en majúscules a fora; temps, intents i percentatge a dins, a dalt a la dreta; Pausa, Saltar i Reiniciar a fora, al peu.
- Pràctica amb quadrícula, marques grogues i guies de salt pròpies. Personatge original groc/vermell conservat; descartada la prova amb el retrat 3D petit.
- Àudio generat amb Web Audio: salt arcade, xoc diferenciat i dues melodies originals diferents, dinàmiques i de volum baix. La pràctica només té so de salt. Música aturada en pausa, fallada, finalització i pestanya oculta. Sense fitxers ni serveis d’àudio externs.
- Ana autoritza publicar el conjunt de canvis i la documentació el 16/12/2026. Les proves visuals i auditives en dispositius físics continuen pendents.
