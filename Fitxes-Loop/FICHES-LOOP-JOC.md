# Fitxes del loop · Jocs i comparació

Autora: Ana Gahete Aguilar. Estat vigent revisat el 15 de desembre de 2026.

Aquest document recull les tres fitxes dels jocs i la comparació final. La portada i el recorregut interactiu són a [FICHES-LOOP-EXPERIENCIA.md](FICHES-LOOP-EXPERIENCIA.md). El context és a [CONTEXT.md](../CONTEXT.md), els criteris a [INSTRUCTIONS.md](../INSTRUCTIONS.md) i el procés cronològic a [LOG.md](../LOG.md).

## Abast de les comprovacions
La revisió inclou càrrega, controls, modes, punts de control, desbloqueig de comparació i distribució en escriptori i mòbil. Les partides de demostració no són dades personals ni clíniques. Els valors i les decisions posteriors es descriuen a CONTEXT.md; el detall de cada iteració es conserva a LOG.md.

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

El propòsit es recull a [SOUL](../SOUL.md), l’estat vigent a [CONTEXT](../CONTEXT.md) i el registre de canvis a [LOG](../LOG.md).



## Iteració confirmada · Joc ampli i àudio (16/12/2026)

- **Observació:** la professora proposa donar més protagonisme al joc i agrupar els marcadors; Ana concreta la posició dels controls i els marges.
- **Ajust final:** títol en majúscules fora del marc, marcador dins a dalt a la dreta i Pausa al peu amb Saltar i Reiniciar. Marc, títol i controls alineats amb els marges de la capçalera.
- **Pràctica:** fons propi amb quadrícula, marques grogues i guies de salt; només efecte sonor de salt, sense música ni xoc.
- **Àudio:** salt arcade, efecte de xoc i dues melodies originals diferents, de volum baix; la de Lesió també és dinàmica. La música s’atura fora de la partida activa.
- **Decisió visual:** prova del retrat 3D petit descartada per Ana; es conserva el personatge original. Física i col·lisions conservades.
- **Comprovacions:** distribució revisada en dues amplades d’escriptori i dues de mòbil en la iteració de joc ampli. Revisió del codi d’àudio i dels estats. L’escolta real i la prova en dispositius físics continuen pendents.
- **Publicació:** Ana autoritza publicar el conjunt el 16/12/2026. Següent volta: valorar comprensió, dificultat i àudio amb persones usuàries.
