# INSTRUCTIONS · Efecte Dominó

Criteris vigents per treballar en aquest repositori. Revisats el 16 de desembre de 2026.

## Identitat visual i criteris

| Funció | Valor actual |
| --- | --- |
| Fons | `#F3F0EA` |
| Text principal | `#111111` |
| Accent | `#D51E29` |
| Color secundari | `#F4D900` |
| Gris de suport | `#D9D6D2` |
| Títols i marca | Anton Regular |
| Textos i interfície | Jost; pes 200 al subtítol de portada |

- Paleta i fonts locals centralitzades a `css/theme.css`; llicències conservades a `assets`.
- Fons neutres, contorns nítids i color selectiu. Vermell per a la cama amb fèrula i la condició Lesió; groc per a seleccions i accions destacades.
- Converses amb Ana en castellà; tot el contingut visible del web en català.
- Textos breus, comprensibles i respectuosos. No dramatitzar, infantilitzar ni imposar una resposta emocional.
- Mantenir llegibilitat, contrast, semàntica, accés amb teclat i preferència de moviment reduït. Les comprovacions pendents no s’han de presentar com a superades.
- Conservar les decisions confirmades. No modificar elements conceptuals importants sense acord amb Ana.
- Evitar dependències, serveis i autenticació innecessaris. No desar secrets ni dades personals sensibles al repositori públic.


## Continuïtat i publicació
Llegir [CONTEXT.md](CONTEXT.md), [SOUL.md](SOUL.md) i les darreres entrades de [LOG.md](LOG.md) abans de reprendre el projecte. Consultar [les fitxes de portada i experiència](Fitxes-Loop/FICHES-LOOP-EXPERIENCIA.md) i [les fitxes dels jocs i la comparació](Fitxes-Loop/FICHES-LOOP-JOC.md) per entendre les pantalles.

Respectar les decisions confirmades per Ana i les seves indicacions de treball local. Publicar només quan ho demani explícitament per a la versió corresponent; una publicació anterior no autoritza automàticament canvis futurs. No utilitzar força ni substituir l’historial de GitHub.

Registrar els canvis importants a LOG.md sense reescriure les entrades antigues. Actualitzar CONTEXT.md quan canviï el funcionament del web, les fitxes quan canviï una pantalla i SOUL.md quan evolucionin el propòsit o els criteris, respectant els valors d’Ana.

## Implementació i comprovacions
El web és estàtic: HTML, CSS i JavaScript, sense compilació ni serveis externs necessaris. Les fonts i els recursos compartits són locals. Conservar les geometries compartides dels jocs, la resposta immediata del salt i els bloquejos de navegació de l’experiència. No presentar valors simulats com a dades personals o clíniques.

Comprovar els canvis en escriptori i mòbil quan afectin la distribució. Revisar llegibilitat, solapes, controls, estats interactius, moviments reduïts i enllaços. Documentar què s’ha comprovat i què queda pendent.

## Organització dels documents
Els quatre fitxers exigits per l’entrega es mantenen a la vista a la carpeta arrel: LOG.md, CONTEXT.md, SOUL.md i INSTRUCTIONS.md. Evitar-ne còpies duplicades en altres carpetes. Les versions anteriors es conserven a l’historial de GitHub.

## Decisions confirmades del 16/12/2026
Conservar el personatge original del joc, el salt immediat i les dues melodies diferenciades; la pràctica només té efecte de salt. Música només durant la partida activa. Mantenir Pausa amb Saltar i Reiniciar al peu i el marc alineat amb la capçalera. La benvinguda del recorregut es recorda independentment de les dades de joc.
