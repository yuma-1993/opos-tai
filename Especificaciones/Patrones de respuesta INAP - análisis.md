# Patrones de respuesta del INAP — análisis antes de cambiar los tests

> [!abstract] Qué es este documento
> Análisis de **cómo redacta el INAP las preguntas y, sobre todo, las 4 opciones** en los 11 exámenes de TAI (2018–2026, LI y PI), y comparación con **todas las preguntas tipo test de la plataforma**: test por tema, simulacros web y en PDF, derivadas, cambios legislativos, Casi iguales y Daypo. Lo pidió el usuario el 20-12-2026: «se sabe sí o sí que es la C o la D por intuición»; antes de cambiar nada, analizar a fondo los patrones de los exámenes para imitarlos, también en la redacción.
> **No se ha cambiado ningún test.** Este documento solo diagnostica y propone reglas. Las decisiones pendientes están en el apartado 8.
> Fecha: 20-12-2026. Material de detalle: `examenes/_banco/patrones/` (7 informes de los agentes, scripts y datos).

## 1. Qué se ha analizado y cómo

| Fuente | Preguntas de 4 opciones | Qué es |
|---|---|---|
| **Exámenes reales INAP** | **1.258** (795 de la 1ª parte y 463 de supuestos), sin las 15 anuladas | `examenes/_banco/web/examenes/*.json`, con la plantilla oficial |
| Test por tema, versión antigua (`web_tema_e1`) | 643 | Colección `preguntas` de la web |
| Test por tema con la guía INAP (`web_tema_e2`, `estilo:2`) | 115 | Colección `preguntas` |
| Simulacros web (`sim_web`) | 325 | `simulacros/<id>/q`: 02-11, 01-12 y 20-12-2026 |
| Simulacro en PDF (`opos-simulacro`) | 73 | `examenes/simulacros/2026-10-13_B1-B2/examen.json` |
| Derivadas | 594 | Colección `derivadas` |
| Test de cambios legislativos | 27 | `datos/cambios_test.json` |
| Casi iguales («elige») | 105 | `datos/pares.json` |
| Daypo (banco + importados) | 1.504 + 430 | `respaldo-plataforma/daypo_*.json` |

Se ha medido de cuatro formas:

1. **Por código, sobre todas las preguntas** (`scripts/metricas.py`, `redaccion.py`, `estrella.py`). Cada «pista de forma» se convierte en una regla que elige una opción sin saber el tema (la más larga, la más parecida a las demás, la única con paréntesis…), y se mide cuánto acierta. Por azar se acierta el 25 %.
2. **Un «listillo automático»**: un modelo estadístico que aprende a la vez todas esas pistas y se evalúa con validación cruzada. Es la medida global de lo adivinable que es cada fuente.
3. **8 agentes, a mano y pregunta a pregunta**: uno por bloque (I, II, III y IV), uno para los supuestos, dos para las preguntas de la web y uno para Daypo. Los informes completos, con ejemplos literales y su referencia, están en `examenes/_banco/patrones/informes/`.
4. **Experimento a ciegas**: 160 preguntas mezcladas (80 reales y 80 nuestras), sin decir de dónde sale cada una (`datos/ciego_*`).

> [!note] El ejemplo pegado no llegó
> En el mensaje solo aparecía «[Pasted text #1 +12 lines]». El análisis no lo necesita, pero si se vuelve a pegar se comprueba contra estas reglas.

## 2. Resultado en una frase

**Las preguntas del INAP casi no se pueden adivinar por la forma; las nuestras sí, y por una causa concreta: fabricamos los distractores mutando la correcta.**

| Medida (por azar, 25 %) | INAP real | Test por tema e1 | Test por tema e2 | Simulacros web | Derivadas | Daypo banco | Daypo importados |
|---|---|---|---|---|---|---|---|
| **Listillo automático** (todas las pistas de forma juntas) | **28,8 %** | 41,2 % | 33,0 % | 37,8 % | 41,1 % | 39,7 % | 44,4 % |
| A mano: se acierta o se reduce a 2 solo por la forma | 22–40 % (según el revisor) | 83 % | 62 % | 58 % | 52 % | 50 % | 56 % (simulacros de 80: 80 %) |

- **La medida de referencia es la del código.** La revisión a mano depende mucho del criterio de quien revisa: un mismo agente puede dar al INAP de 2024–2026 hasta un 63 % en el Bloque I. Por eso solo vale para comparar dentro del mismo informe y para encontrar ejemplos.

- El experimento a ciegas no sirve para medir cuánto se adivina: el agente sabía la materia y acertó el 98 % de las reales que contestó. Sí sirve para la redacción: **distinguió quién había escrito cada pregunta en el 81 % de los casos**. Detectó como IA 58 de las 80 nuestras. La pista que más usó para acertar las nuestras fue la convergencia (16 de 43 aciertos), y con las reales solo le sirvió en 2 de 45.

## 3. Cómo son de verdad las preguntas del INAP

### 3.1 Enunciados (redacción)

| Rasgo | 1ª parte | Supuestos | Nuestras (para comparar) |
|---|---|---|---|
| Terminan en «:», con una frase que completa la opción | **53 %** (LI 2024–2026: 45 %) | 15 % | e1 7 %, e2 8 %, sim_web 29 %, derivadas 41 % |
| Terminan en «?» | 45 % | 78 % | e1 93 % |
| Empiezan con «¿» | 24 % | 10 % | e1 38 % |
| **Negativas** | **18 %** (2018–2022: ~28 %; 2025–2026: 8–13 %) | 2–3 % | e1 **1,6 %**, e2 11 %, sim_web 12 %, derivadas 15 % |
| La negación, siempre en MAYÚSCULAS (NO, INCORRECTA, FALSA) | 98 % de las negativas | Igual | — |
| Citan un artículo concreto | 10 % (Bloque I: ~45 %) | 0 % | derivadas 43 %, cambios 100 % |
| Ley con número, fecha y título completo («Ley 19/2013, de 9 de diciembre, de…») | 8 % (Bloque I desde 2022: siempre) | 0 % | e1 0,2 % |
| Mediana de palabras | 16 | 28 | 19–25 |
| «Según la nota», «el temario» | **0 %** | 0 % | e2 10 %, sim_web 5 % |
| Comillas invertidas (`código`) | **0 %** | 0 % | sim_web 6 % |

**Fórmulas de arranque más frecuentes (1ª parte):** «Señale la respuesta correcta/INCORRECTA…», «¿Cuál de los/las siguientes…?», «De acuerdo con…», «Indique cuál de…», «Según (establece) el artículo N de…», «En el contexto de…», «En relación con/a…», «¿Cuál es la…?». En el Bloque I, el 55 % empieza citando la norma, y lo más frecuente es «Según…». En el Bloque III, la mitad lleva un marco delante («En Java,», «Según Métrica v3,»).

**Regla fija:** «?» solo si la pregunta empieza con «¿». Si es una orden («Señale…», «Indique…») o una frase para completar, termina en «:».

### 3.2 Opciones (forma)

| Rasgo | INAP 1ª parte | INAP LI 2024–2026 | Nuestras |
|---|---|---|---|
| **Punto final** en la opción | **77 %** | **90 %** (también los términos sueltos) | e1 2 %, e2 **0 %**, sim_web 9 %, derivadas 17 % |
| Puntuación mezclada dentro de una pregunta | 1,5 % | 0 % | 0 % |
| Mayúscula inicial | 89 % | 90 % | 83–90 % |
| Mediana de palabras por opción | 6 | 7 | e2 3, sim_web 4, e1 8 |
| Variación de longitud entre las 4 (CV) | **0,20** | 0,18 | **0,11–0,15**: igualamos longitudes artificialmente |
| Coletilla tras coma («, que…», «, ya que…», «, al día siguiente de…») | 1,6 % | 2 % | e1 **10 %** |
| «;» o «:» dentro de la opción | 3,6 % | 2,6 % | e1 15 % |
| «Todas / ninguna de las anteriores» | 0,4 % (retirado al reutilizar en 2026) | 0 % | ~0 % |

- **Sin punto final** solo van los comandos, las IP, los fragmentos de código, las versiones y los códigos desnudos («401»). Nunca se mezcla dentro de una pregunta.
- **Tipos de opción (1ª parte):** frases largas 42 %, términos o siglas 27 %, frases cortas 20 %, código o comando 6 %, cifras 5 %. En los supuestos, el código o comando sube al 27 %.

### 3.3 Cómo construye el INAP los distractores

La idea central, que aparece en los cuatro bloques: **el INAP casi no inventa frases falsas. Usa cosas que son verdad en otro sitio, o la frase verdadera con una sola pieza cambiada.**

| Técnica | B1 | B2 | B3 | B4 | S1 / S2 |
|---|---|---|---|---|---|
| Elementos **reales** de la misma familia (otro órgano, otra sigla, otro patrón, otro puerto) | 23 % | 37 % | 26 % | 30 % | 35 % / 32 % |
| Definición **literal** del concepto vecino, o texto de otro precepto | 9 % | 22 % | 11 % | 10 % | 11 % / 13 % |
| La frase con **una pieza cambiada** (cifra, plazo, órgano, mayoría, antónimo, papeles invertidos) | 9–16 % | 26 % (con 2×2 y cifras) | 26 % + 10 % | 4–8 % | 22 % / 18 % |
| Matriz 2×2 (dos rasgos cruzados) | 5 % | incl. arriba | 7 % | 3 % | 14 % / 13 % |
| Nombre **inventado verosímil**, gemelo de uno real | Raro (sobre todo en negativas) | incl. arriba | 5 % (23 % de los distractores de término) | 18 % de las preguntas | 14 % / 15 % |
| Absurdos u otro ámbito | ~0 % | 3 % | 3 % | 6 % de los distractores | Casi solo en 2018 |

**La pieza que se cambia**, por frecuencia (Bloque I): cifra o plazo, un absoluto añadido («solo», «obligatorio»), un elemento añadido o quitado de una lista, el órgano, la excepción invertida y una palabra por su parónimo (Secretaría/Subsecretaría, coordinación/cooperación). El cambio «podrá/deberá» casi no aparece.

**Los inventados del INAP siempre se parecen a un nombre real:** RETURNBACK, RECOVERPOINT, JPaX, Mockete, «Ruby Hibernation», `docker play`, `ntport`, FGSO, P2TP, «TLS 1.4», «SNMP v4», «Registro Común de Actividades del Personal… (RCAP)». Nunca «Protocolo XYZ-9000».

**En las negativas**, los tres distractores son verdaderos (a menudo copiados de la ley). La falsa puede ser:

- inventada con palabras de las reales: 46 % en el Bloque I;
- un elemento real de una lista vecina;
- casi real, con una palabra cambiada.

### 3.4 Relación entre la correcta y los distractores (medido por código)

| Pista | INAP | Nuestras | Qué significa |
|---|---|---|---|
| **«Par gemelo»**: dos opciones casi idénticas y dos claramente distintas. ¿Está la correcta en el par? (azar, 50 %) | Aparece en el 8 % de las preguntas; la correcta está en el par el **60 %** | e1 **89 %**, derivadas **81 %**, sim_web 65 %, Bloque I generado **88 %** | Es exactamente el «es la C o la D». En el INAP casi no ayuda; en las nuestras, casi siempre. |
| **Convergencia**: la correcta es la opción más parecida a las otras tres | **30 %** (1ª parte 29 %, supuestos 33 %) | e1 37 %, sim_web 37 %, derivadas 40 %, sim_pdf 47 %, Bloque I generado **46 %** | Sacamos los 3 distractores de la correcta, una pieza cada uno, y la correcta queda en el centro. |
| **Estrella** clara (una opción en el centro y las otras tres mutaciones suyas): ¿el centro es la correcta? | 14 % en la 1ª parte; 43 % en los supuestos | e1 88 %, e2 100 %, derivadas 91 %, sim_web 67 % | Es raro (1–2 % de las preguntas), pero en las nuestras delata casi siempre. Ejemplo: «Basically Available, Soft state, Eventually consistent» con tres variantes de una palabra. |
| La correcta es **la única con paréntesis** | 16 % en la 1ª parte (Bloque I: 0 de 7) | e1 **54 %**, e2 **67 %**, derivadas 48 %, Bloque I generado **75 %** | Ponemos la sigla desarrollada o la aclaración solo en la correcta. |
| Una opción con **absoluto** («solo», «nunca», «siempre», «únicamente», «exclusivamente»…) es la correcta | 19 % | sim_web **5 %**, e2 11 % | El INAP también lo usa en distractores, pero de vez en cuando lo pone en la correcta cuando es literal de la ley. Nosotros casi nunca. |
| La correcta tiene **más comas** que las demás | 34 % | e1 43 %, e2 49 %, cambios 70 % | Las nuestras recogen más matices en la correcta. |
| Con **cifras**, la correcta es la menor o la mayor (azar, 50 %) | **42 %** (casi nunca la menor: 15 %) | sim_web 12 %, derivadas 17 %, e1 21 % | Rodeamos la cifra buena con una por encima y otra por debajo. |
| La correcta es la **más larga** | 29 % (LI 2024–2026: 33 %) | e1 33 %, e2 26 %, sim_web 23 %, derivadas 27 %, Daypo banco **41 %**, cambios **50 %** | La longitud nos delata poco, salvo en Daypo y en cambios. |
| La correcta es **la rara** (la menos parecida a las demás) | **20 %** | 13–22 % | En el INAP, la opción que más se diferencia del resto suele ser un distractor. |

Los agentes, contando a mano, confirman lo mismo: el par gemelo no es pista en el INAP (B1: 9 de 14, B3: 24 de 42, B4: 14 de 31), y **la correcta central es rara salvo en un tipo**: el código o los comandos con una pieza mutada. Ahí el INAP sí la pone en el centro, en el 50–54 % de los casos en los supuestos y en 6 de 7 conjuntos de sintaxis SQL del B3. En el resto, el INAP **neutraliza la convergencia** con matrices 2×2 completas o con diseños en los que tres mutaciones de un mismo texto son falsas y la correcta es otra (`2025LI|P1|2`, `2019LI|P1|1`).

### 3.5 Pistas que sí existen en el INAP y trampas (útil como técnica de examen)

**Pistas reales:**

| Pista | Datos | Fiabilidad |
|---|---|---|
| **Absolutos restrictivos** («solo», «únicamente», «exclusivamente», «automática», «obligatorio», «sin ninguna limitación») en una afirmativa | B1: 31 apariciones y ninguna en la correcta; B3: el 79 % están en frases falsas; B4: 28 de 32 | Muy alta. **Excepción:** cuando el absoluto es literal de la ley («siempre por escrito, quedando prohibida…», «por cualquier medio»), o en las verdaderas de una negativa |
| **Opciones «meta»**: «No existe…», «En Java no es posible…», «Dará error.» | B3: 0 de 7 correctas | Alta (muestra pequeña) |
| **En las negativas, la respuesta casi nunca es la a)** | 130 negativas distintas: **a 10 %**, b 25 %, c 30 %, d 35 % (por azar: p ≈ 0,00001). Se repite en todos los años | Alta. El INAP escribe primero las verdaderas y deja la falsa al final |
| En las afirmativas, la **d** es la que menos sale | a 29 %, b 25 %, c 27 %, **d 19 %** | Débil |
| Cifras: la correcta casi nunca es la menor | 15 % (B2: 0 de 12) | Media |
| **Negativa con un término inventado**: el inventado es la respuesta | B4: 5 de 5 | Media (muestra pequeña) |
| **Pareja espejo** (dos opciones que se intercambian una propiedad): las dos son falsas | B4: 7 de 8 | Media |
| La sigla o el nombre en inglés describe la función («Hop Limit» → saltos, PCP → prioridad, «Jakarta Persistence» → persistencia) | B4: 10 % de las preguntas; B3: 5 casos, todos correctos | Media: saber inglés técnico es una ventaja real |
| **Erratas** solo en los distractores (aria-cheked, ifconifg, Reddis) | Supuestos | Pista accidental |
| Dos distractores absurdos (deja un 50/50) | Solo en 2025–2026: 7 preguntas del B4 | El «C o D» existe en el INAP, pero es rarísimo |

**Trampas: lo que suena bien es el distractor.** Aparecen en el 13–21 % de las preguntas.

1. **El eco del enunciado es un cebo.**
   - Medido por script, la opción que más repite el enunciado es la correcta solo el 19 % de las veces (B3).
   - A mano, el eco va a un distractor en 13 casos frente a 5 en el B3, y en 18 frente a 7 en el B4.
   - Ejemplos: «interactúan» → «Pruebas de interacción»; «punto de retorno» → «RETURNBACK»; «crear un alias» → «create-alias»; «personalización» → tres opciones con «personaliz-».
2. **La traducción literal del verbo** (supuestos, 13 casos): «descargar» → `docker download`, «eliminarlo» → `docker eliminate`, «nuevo sitio» → `New-ADSite`.
3. **Lo familiar es lo falso.** Algunos casos:
   - el «Registro Central de Personal»;
   - Firefox en vez de Gecko;
   - «Cardinalidad», cuando Métrica dice «Tipo de correspondencia»;
   - ARP frente a RARP;
   - 401 frente a 403;
   - «HttpOnly» con la definición de Secure.
4. **La tríada famosa de otra norma** (el «Marco organizativo, operacional y medidas de protección» del ENS en una pregunta del ENI).
5. **«El último»/«el más nuevo» que no lo es** (PoE 802.3at, TLS 1.4).
6. **El comando real que no hace exactamente lo pedido** (`docker container ls` sin `-a`, `systemctl restart tomcat` cuando el servicio es `tomcat9.service`).

**Lo que NO sirve en el INAP:** elegir la más larga o la más corta, elegir dentro del par gemelo, la opción central (salvo en código mutado), los matices («podrá», «en su caso»), la «más completa» y repetir palabras del enunciado.

### 3.6 Letra correcta

- **En conjunto:** a 26,5 %, b 25,8 %, c 26,1 %, d 21,7 %.
- **Rachas:** dos seguidas con la misma letra el 23 % de las veces y nunca más de 5 iguales seguidas. El INAP no evita las rachas.
- **Reutilización:** cuando reutiliza una pregunta (LI→PI, 2022→2026), mantiene la letra.
- **La única desviación fuerte es la de las negativas** (apartado 3.5).

### 3.7 Supuestos (resumen del informe `informe_SUP.md`)

- **Escenario** de 1.400–2.200 caracteres: un ministerio, un proyecto y un stack con versiones exactas. En el S1 incluye el modelo de datos. Cierra con «Usted forma parte del equipo técnico… suponga que tiene todos los permisos necesarios…».
- **Datos decisivos sembrados en el escenario:** sufijo del servicio, separador del CSV, versión (`.NET 10` → `dotnet package add`). Cada distractor incumple una restricción del enunciado.
- **Enunciados** de unas 30 palabras: una frase de contexto y la pregunta.
  - Arrancan con un circunstancial («En el servidor web01…», 42–55 %), con «Se necesita…» (14–19 %) o con «Le piden…» (10–15 %).
  - Usan el condicional: «¿Qué comando utilizaría?».
- **Opciones:** un error plantado por distractor, distinto en cada uno. El INAP marca como correcta «la que no tiene el error plantado», aunque a veces tenga otro.

## 4. Cómo son las nuestras y por qué se adivinan

### 4.1 Las pistas, de más a menos frecuente (auditoría a mano de 696 preguntas de la web)

| # | Pista | Nuestras | INAP | Ejemplo |
|---|---|---|---|---|
| 1 | **La correcta es la central**: los distractores salen de cambiar una pieza de la correcta | 19 % | 6 % | `[sim3.txt:P36]` BASE: «Basically Available, Soft state, Eventually consistent» frente a tres variantes de una sola palabra |
| 2 | **El enunciado da la respuesta** (define el concepto o resuelve la sigla) | 19 % | 13 % | Supuestos «de definición disfrazada de caso»; DAS → «directa», TLS → «Transporte» |
| 3 | **Par gemelo con la correcta dentro** («es la C o la D») | 8 % (la correcta dentro el 73–89 %) | 3 % (dentro el 60 %) | `[sim1.txt:P18]`, `[sim3.txt:P11]` |
| 4 | Distractores **inventados o de otro ámbito** | 8 % | 2 % | «Método Bertini», Kelvin en el color de impresión, INSERTED en Oracle |
| 5 | **Cifra buena en el medio** | 75–88 % de las de cifras | 58–64 % | — |
| 6 | **Coletillas** que explican la opción y solo encajan en la correcta | e1: 7 % | 0 % | «El 29 de diciembre de 1978, el mismo día de su publicación en el BOE» |
| 7 | **Pistas cruzadas o preguntas repetidas** dentro del mismo test | e2: 10 %; Base64 «Ma» y el filtro de PowerShell salen 3 veces en los simulacros | 0 % | — |
| 8 | **Absolutos solo en los distractores** | 4 % | 2 % | — |
| 9 | **Paréntesis o sigla desarrollada** solo en la correcta | 48–75 % de esos casos | 16 % | — |

- **Por origen:**

  | Origen | Con alguna pista de forma | Acertable solo por la forma |
  |---|---|---|
  | `web_tema_e1` | **83 %** | 56 % |
  | `cambios` | **93 %** | 52 % |
  | `web_tema_e2` | 62 % | 35 % |
  | `sim_pdf` | 62 % | 27 % |
  | `sim_web` | 58 % | 32 % |

  - En `sim_web`, el simulacro de noviembre tenía pistas en el 79 % de las preguntas y los de diciembre en el 54 %: la guía INAP de la web mejoró las cosas, pero no basta.
  - Los supuestos generados están peor que la 1ª parte: el 41 % se acierta solo por la forma, frente al 28 %.

### 4.2 Redacción «de IA» que el INAP no usa

- **Opciones:**
  - sin punto final (el 88 % de nuestras opciones, frente al 23 % del INAP);
  - con «;», «→» o «↔» dentro;
  - con «, que…», «, porque…» o «, sin necesidad de…».
- **Enunciados:**
  - siempre como pregunta «¿…?», casi nunca para completar con «:»;
  - pocas negativas (e1: 1,6 %);
  - casos con personaje en la 1ª parte («Un ciudadano…», «Una empresa…»: 16 %, frente al 2 % del INAP);
  - «Según la nota», «Se le pide…» y «El equipo técnico necesita…» fijos en todos los supuestos.
- **Vocabulario:** «a la vez», «sin necesidad de», «de forma activa», «orientado a decisiones estratégicas», «en cascada».
- **Longitud:** igualada a propósito (CV 0,11–0,15 frente al 0,20 del INAP). En el INAP las opciones cortas y largas se mezclan sin que eso delate nada.
- **Parecido:** las opciones son clones unas de otras (similitud media 0,36 frente a 0,26).

### 4.3 Derivadas

- **Por código:**
  - el listillo automático acierta el 41,1 %;
  - con par gemelo, la correcta está en el par el 81 %;
  - la central es la correcta el 40 % (42 % en las afirmativas);
  - con cifras, la correcta es un extremo solo el 17 %.
- **Fallo de colocación de la letra**:
  - **Lo que pasa:** la correcta está en la **a o la b el 60 %** de las veces (a 30,1 %, b 30,1 %, c 21,4 %, d 18,4 %), y la pestaña de Exámenes reales no baraja al mostrarlas.
  - **La causa:** `colocar()` reparte la letra con `i%4` dentro de cada lote de 10 derivadas, así que la a y la b reciben 3 posiciones cada una y la c y la d solo 2.
  - **El mismo riesgo** existe en las otras funciones que usan `i%4` por lote: el simulacro web y el test por tema. En el test por tema no importa, porque baraja al mostrar.

- **Revisión a mano** (439 de 594, informe `informe_generadas_derivadas.md`):
  - **Adivinanza por la forma:** el **51,7 %** se acierta o se queda en 2 solo por la forma, y el 30,5 % se acierta directamente. En el Bloque I es el 57 % y en el Bloque II, el 39 %. Las de clase `forma` dan un 55 % y las de `vecino`, un 48 %.
  - **Bloque I, la opción central** (el 40 % de las adivinables). La causa está escrita en el prompt: `reglaLey` (web v99, línea 7061) dice «Los distractores son ese MISMO texto con una pieza cambiada». Como cada distractor cambia una pieza distinta, basta quedarse con la pieza que más se repite para reconstruir la correcta. Así, la central es la correcta el 47,5 % en las que salen de la ley, frente al 29 % de las reales. Con par gemelo, la correcta está dentro el 91 %.
  - **Bloque II, el eco** (el 54 % de las adivinables). Al convertir «¿qué es X?» en «¿cómo se llama lo que hace X?», el enunciado describe el nombre, a menudo con la sigla desplegada (HAL, MFLOPS, s-TESTA).
  - **Fugas:**
    - el 30 % de las revisadas tiene la respuesta en otra pregunta del mismo tema o la repite (RAID 6 sale 5 veces);
    - por código, 70 de las 594 tienen la misma correcta que otra de su tema;
    - 26 comparten 3 o más opciones con su pregunta real de origen.
  - **Cifras:** la web las ordena de menor a mayor y la correcta queda en medio el **83 %** de las veces.
  - **Qué se aprende practicando con ellas:** a quedarse con la pieza que más se repite. El INAP casi no deja ese centro: en las parejas comparadas, el centro sale en 3 de 43 reales frente a 78 de 227 derivadas. Ese truco no sirve en el examen.

### 4.4 Otros tests

- **Cambios legislativos (27):**
  - la correcta es la más larga el 50 %, la única con matiz el 67 % y la que tiene más comas el 70 %;
  - la letra guardada está en b o c en 25 de 27, aunque la web baraja al mostrar;
  - la pregunta gira en torno a «la novedad», y los distractores son la redacción antigua.
- **Daypo** (informe `informe_daypo.md`):
  - **Adivinanza por la forma:** en las preguntas que no son copias del INAP, el 56 % se acierta o se deja entre dos solo por la forma, frente al 22 % del INAP con el mismo criterio. Los dos simulacros de 80 preguntas llegan al 80 %.
  - **Sus pistas:** la correcta más larga o matizada, la central, absolutos solo en distractores, eco del enunciado y distractores de broma («Netflix Interface Card»).
  - **Errores encontrados:** 6 claves que parecían erróneas (`ad34eb0e16`, `2d69189e3c`, `055c3aa89d`, `ab1a81ab00`, `c3a1c2d4c3`, `e620d8d27d`; al revisarlas el 21-12, las 4 primeras ya estaban corregidas en `DPFIX` desde la web v94, la del Senado es correcta tras la reforma del art. 69.3 CE de 2026 —209 de elección directa— y la de LVM coincidía con la nota B4-T1.1, pero la secuencia tenía un `mkfs.ext4` que borraría los datos: el 21-12 se añadió un [!complemento] a la nota y a `notas/LVM`, y la pregunta se rehízo en `DPFIX` con `lvextend` → `resize2fs`, como en B2-T4.3), 10 preguntas con opciones idénticas, 18 que dicen «según el texto» sin texto, 7 del tipo «A y C son correctas» que pierden el sentido al barajar, y 177 enunciados repetidos.
  - **Lo que está bien:** las copias del INAP, las factuales de opción corta (cifras, artículos, comandos, puertos), los cálculos y las de matriz 2×2.
- **Casi iguales:** la correcta es la más larga el 36 % y la única con matiz el 50 %, pero la muestra es pequeña (105) y las opciones se barajan.

## 5. Causas en cómo generamos

| # | Hábito del generador | Pistas que produce |
|---|---|---|
| 1 | **Los distractores salen de mutar la correcta**, una pieza cada uno. Es la forma más fácil de que sean «del mismo dato» y de que la cita se verifique. **En el Bloque I lo pide el propio prompt** (`reglaLey`: «Los distractores son ese MISMO texto con una pieza cambiada»), que usan el test por tema, el repaso, el simulacro web y las derivadas | Correcta central, par gemelo, estrella |
| 2 | **El distractor estrella es un clon de la correcta** con una palabra cambiada, y los otros dos son de relleno | «Es la C o la D» |
| 3 | **El enunciado copia la definición de la nota** para que la pregunta «salga de la nota». En los supuestos se pide «describir el caso» | Eco del enunciado, siglas que se resuelven solas |
| 4 | **La nota no trae 3 alternativas reales** de la misma categoría, así que se inventa o se tira de otro ámbito | Distractores absurdos, de otro SGBD o SO |
| 5 | **La cifra buena se rodea** de una por encima y otra por debajo | Cifra en el medio |
| 6 | **Se pide fidelidad literal a la cita y una justificación**, y se cuela en la opción: la correcta lleva el texto entero y los distractores el recortado | Coletillas, paréntesis y más comas en la correcta |
| 7 | **Los absolutos se usan para asegurar que el distractor es falso**, y las salvedades para que la correcta sea cierta | Absolutos solo en distractores |
| 8 | **Se genera por lotes y por apartado** sin ver el resto del test | Preguntas repetidas y pistas cruzadas |
| 9 | **El molde de la web**: «¿…?», sin punto, «la nota», casos con personaje, casi sin negativas y plantillas fijas en los supuestos | Redacción reconocible como IA |
| 10 | **`colocar()` con `i%4` por lote** | Derivadas: a/b el 60 % |
| 11 | **Las cifras se ordenan de menor a mayor por código**, y los distractores rodean la correcta | Derivadas: la correcta en medio el 83 % |
| 12 | **El listillo de IA, la guía INAP y las comprobaciones por código** no miran ni la central, ni el par gemelo, ni las fugas | Nada de lo anterior se detectaba |

## 6. Reglas propuestas para todos los generadores

Valen para la web (test por tema, repaso de fallos, simulacro, mini-tests, derivadas, supuestos, ★ Imprescindibles, ★★ A fondo, cambios) y para `opos-simulacro` y `opos-examen`. Los objetivos numéricos son los del INAP.

### 6.1 Construcción de los distractores

1. **Que sean verdad en otro sitio**: elementos reales de la misma familia, la definición literal del concepto vecino o el texto de otro apartado o de una norma hermana. **Al menos la mitad** de los distractores, como en el INAP.
2. **Si se muta, que no sea en estrella.** Para dos rasgos, matriz 2×2 completa (cada valor en 2 opciones). Para tres rasgos, un cuadrado latino. Si no, al menos uno de los distractores debe salir **de otro distractor** (dos errores combinados) o de una alternativa real, no de la correcta.
3. **Inventados**, como mucho uno por pregunta, y siempre gemelos de un nombre real (una letra cambiada, un sufijo real, un anagrama). Ningún absurdo. Nunca dos absurdos en la misma pregunta.
4. **Negativas**: los tres distractores, verdaderos y literales. La falsa puede ser:
   - inventada con palabras de las reales (~45 %);
   - un elemento real de una lista vecina (~25 %);
   - una palabra cambiada (~15 %).
5. **Cifras**: valores reales vecinos (otros plazos de la misma ley, puertos o versiones reales). La correcta también en los extremos (≈ 40 %). Ordenadas de menor a mayor en la mitad de los casos. La web ya las ordena por código (`colocar`, `normCiega`), así que el puesto de la correcta tiene que decidirlo el código: pide distractores por encima o por debajo según toque.
6. **Absolutos en las dos direcciones**: aparecen en los distractores, pero alguna vez también en la correcta, cuando es la letra de la ley o de la especificación (≈ 1 de cada 4 o 5 apariciones).
7. **El eco del enunciado, en los distractores**: la correcta no puede ser la única que repite una palabra clave del enunciado. En ~5 % de las preguntas, un distractor repite o traduce la palabra del enunciado como trampa.
8. **Opciones «meta»** («No existe…», «Dará error.»), solo como distractor y en ≤ 3 %.
9. **Supuestos**: un error plantado y distinto en cada distractor, que se dice explícitamente al generar («b: falta GROUP BY; c: SUM en vez de COUNT»). En cada pregunta de código o comando hay al menos un distractor «real que no hace lo pedido» o de otro lenguaje o SO. La versión del escenario decide la sintaxis.

### 6.2 Forma de las 4 opciones

10. **Mismo molde**: misma categoría, mismo arranque gramatical y mismo registro. Si una lleva paréntesis, sigla desarrollada, coletilla o sufijo, **lo llevan todas o ninguna**.
11. **Punto final** en las frases y en los términos sueltos; sin punto en comandos, código, IP y versiones. Nunca mezclado dentro de una pregunta. Mayúscula inicial salvo identificadores.
12. **Sin «;», «→», «↔» ni coletillas explicativas** («, que…», «, porque…», «, ya que…», «, lo que permite…»). La explicación va en la justificación, no en la opción.
13. **Longitud natural**, sin igualar: la correcta es la más larga en ≤ 30–35 % y la más corta en ≥ 15 %. Si hay que precisarla, se alarga también un distractor con un detalle igual de técnico (el INAP añade la misma cola a las 4 en `2026LI|P1|11`).

### 6.3 Enunciado

14. **Reparto de cierres**:
    - 1ª parte: ~50 % frases para completar con «:», ~45 % «¿…?»;
    - supuestos: ~80 % «¿…?».
15. **Negativas**: 12–18 % en la 1ª parte y ≤ 3 % en los supuestos. Siempre NO, INCORRECTA o FALSA en mayúsculas, nunca «excepto» y nunca una doble negación.
16. **Bloque I**: «Según el artículo N de la Ley…, de [fecha], [título completo], …», con la frase literal de la ley cortada justo antes del dato. La Constitución es siempre «Constitución Española de 1978».
17. **Prohibido** en el texto que ve el usuario: «la nota», «el temario», «la fuente», comillas invertidas y casos con personaje en la 1ª parte.
    - Los supuestos varían las fórmulas de arranque: circunstancial, «Se necesita…», «Le piden…».
    - Los verbos van en condicional.

### 6.4 Comprobación automática por lote: el «listillo automático»

Antes de guardar cada lote, el código mide lo siguiente. Si se supera un límite, las preguntas culpables se rehacen. Ya existe el «opositor listillo» de IA; esto sería su versión por código, que no se deja engañar.

| Medida por lote | Límite (≈ INAP) | Hoy |
|---|---|---|
| Listillo automático (todas las pistas juntas) | ≤ 30 % | 33–41 % |
| La correcta es la opción más parecida a las otras tres | 25–32 % | 37–46 % |
| Con par gemelo, la correcta está en el par | ≤ 60 % | 65–89 % |
| La correcta es la única con paréntesis, coletilla o sufijo | ≤ 20 % de esos casos | 48–75 % |
| Con cifras, la correcta en un extremo | ≥ 35 % | 12–21 % |
| Absoluto en la correcta respecto a los distractores | razón ≥ 0,7 | 0,2–0,5 |
| Raíz o sigla del enunciado solo en la correcta | ≤ 10 % | 17–24 % (a mano) |
| Preguntas repetidas o con pista cruzada en el mismo test | 0 | 2–10 % |
| Negativas (1ª parte) | 12–18 % | 2–12 % |
| Enunciados terminados en «:» (1ª parte) | ≥ 40 % | 7–29 % |
| Opciones con punto final (frases y términos) | ≥ 75 % | 0–17 % |
| Letra | 22–28 % cada una, sin `i%4` por lote | derivadas: a/b 60 % |

> [!important] No pasarse al otro lado
> El objetivo es **igualar al INAP, no bajar de él**. Si la correcta nunca fuera la central, la que más se parece a las demás, o nunca la más larga, eso sería otra pista al revés. Por eso los límites son rangos alrededor de la cifra del INAP.

## 7. Lo que ya sirve para el examen (técnica de examen)

Son pistas del INAP real comprobadas en los 11 exámenes. Sirven **solo para desempatar cuando dudas entre 2**, nunca para contestar sin saber:

1. **En las negativas («¿cuál NO…?», «INCORRECTA»), la respuesta casi nunca es la a)**: solo el 10 % de 130 preguntas. Tira hacia la c o la d (65 %).
2. **«Solo», «únicamente», «exclusivamente», «automáticamente», «obligatorio»** en una afirmativa casi siempre son falsos, salvo que sea la letra de la ley que reconoces.
3. **«No existe…», «Dará error», «No es posible…»**: nunca han sido la correcta en el Bloque III.
4. **Desconfía de la opción que repite la palabra del enunciado** o que traduce el verbo al inglés (`docker download`). Es la trampa favorita del INAP.
5. **Lo que no sirve**: la más larga, la de en medio del par parecido, la «más completa». En el INAP no ayudan.
6. **Desconfía también de las dos opciones espejo** (dos que se intercambian una propiedad): en el B4 son las dos falsas en 7 de 8.

## 8. Decisiones tomadas y estado (21-12-2026, web v100)

El usuario aprobó las tres propuestas el 20-12:

- **Letra:** se reparte de forma equilibrada por código, sin imitar el sesgo de las negativas. El sesgo se enseña en 💡 Técnica de examen.
- **Técnica de examen:** se añadieron las pistas medidas.
- **Orden de trabajo:** el propuesto.

### Hecho

1. **Listillo automático por código:**
   - `patrones/scripts/listillo.py` es la referencia. Acierta el 29,8 % de las reales y el 33,8–47,2 % de las nuestras.
   - La versión JS de la web coincide pregunta a pregunta en 5.073 de 5.074.
   - Pistas **duras** (se reescriben siempre): el eco solo en la correcta, «todas/ninguna de las anteriores» o «A y C», nombrar la nota o el apartado, opciones iguales y fugas entre preguntas del mismo lote.
   - Pistas **blandas** (central, par gemelo, paréntesis o coletilla única, cifra en medio, más comas, sin absolutos, más larga y muy larga): cupo con saldo. Cada una gana n × su tasa en el INAP en cada lote, y solo se reescribe lo que la pasa. El saldo se guarda en el navegador, en `opos_forma_cupo`.
   - **Por qué un saldo y no un cupo por lote:** el cupo por lote recortaba también los lotes que se pasan por azar y dejaba la pista por debajo del INAP. Habría reescrito el 11 % de unas preguntas iguales a las reales; con el saldo, el 5 %.
   - **Dónde funciona:** en `window.antiAdivina`, que ya usaban el test por tema, el repaso de fallos, el simulacro y las derivadas. Desde la v100 también lo usan los supuestos del simulacro y del 💻 Calendario del supuesto, los mini-tests del curso, «Crear 5 preguntas» de Lo que me cuesta, las variantes del cuaderno y el test de ★ Imprescindibles. Los tres últimos usan `formaMala`, que pide otra versión si se adivina.
   - **Fuera de la web:** `.claude/scripts/simulacro.py forma` y `colocar` aplican el mismo filtro para `opos-simulacro`, `opos-examen` y `opos-memoriza`.
2. **Prompts:**
   - `GUIA_INAP` reescrita con las reglas del §6: distractores verdaderos en otro sitio, nada de estrella (molde 4, ahora con piezas cruzadas), paréntesis en todas o en ninguna, longitud natural, cierres en «:», negativas del 12 al 18 % y nada de «excepto».
   - `reglaLey` y `FUENTE_LEY`: los distractores ya no son «el mismo texto con una pieza cambiada», sino el artículo vecino o una norma hermana, o piezas cruzadas en 2×2.
   - Fuera «la correcta no puede ser la más larga», que creaba la pista contraria: ahora es la más larga «cuando le toca».
3. **Código:**
   - `letrasEq` sustituye al `i%4` en `colocarCheck`, `equilibrar` y `colocar`.
   - `colocaOps` pone la correcta en la letra que decide el código y ordena las cifras de menor a mayor.
   - `puntoFinal` pone el punto como el INAP: en las frases siempre; en los términos sueltos, el 65 %; en el código y las cifras, como vengan; nunca mezclado.
   - Las derivadas guardadas se reordenan al mostrarlas con `ordenDer`, un orden fijo por pregunta, porque el motor de exámenes no baraja.
4. **Lo guardado:** botón «🧹 Revisar la forma de lo guardado», en 📝 Exámenes reales → Derivadas. Revisa el test por tema y las derivadas: reescribe solo lo marcado y pone `forma:1`. **Falta pulsarlo.** El test de 🆕 Cambios legislativos (27 preguntas) se rehízo a mano con el texto del BOE: 10 tenían pistas y ahora no tiene ninguna.
5. **Daypo:**
   - 13 arreglos en `DPFIX`: opciones repetidas, 2 erratas y 2 ambiguas.
   - Las opciones que nombran letras no se barajan, y «Todas/Ninguna de las anteriores» se queda la última.
   - Se quita «según el texto/la nota».
   - Botón «Revisar Daypo», que empieza por los dos simulacros de 80 y las explicativas. Va a `daypo_banco/forma` y no toca las copias del INAP. **Falta pulsarlo.**
6. **Técnica de examen:** tabla nueva con las pistas medidas. Sustituye a la anterior, que decía que de dos opuestas suele ser buena una (en el Bloque IV, las dos son falsas en 7 de 8 casos).

### Pendiente

- Pulsar los dos botones 🧹. Después, exportar los bancos a `patrones/datos/` y volver a medir con `normalizar.py`, `metricas.py` y `listillo.py`, y con 🕵️ ¿Real o IA?.
- El cierre del enunciado en «:» y el porcentaje de negativas no se pueden normalizar por código: dependen de los prompts. Hay que medir si los lotes nuevos se acercan al 50 % y al 12–18 %.
- ⚖️ Casi iguales (`pares.json`) no se ha tocado: el par casi igual es justo lo que entrena.

## 9. Archivos

| Archivo | Qué es |
|---|---|
| `examenes/_banco/patrones/informes/informe_B1.md` … `informe_B4.md` | Patrones del INAP por bloque: fórmulas, distractores, pistas, trampas y checklist de 20 reglas |
| `examenes/_banco/patrones/informes/informe_SUP.md` | Supuestos I y II |
| `examenes/_banco/patrones/informes/informe_generadas_tema_sim.md` | Auditoría del test por tema, los simulacros y cambios, con ejemplos de cada pista |
| `examenes/_banco/patrones/informes/informe_generadas_derivadas.md` | Auditoría de las derivadas |
| `examenes/_banco/patrones/informes/informe_daypo.md` | Auditoría de Daypo, con lo que hay que reescribir primero |
| `examenes/_banco/patrones/scripts/` | `normalizar.py` (junta todas las fuentes en `all.jsonl`), `metricas.py` (pistas de forma y listillo automático), `redaccion.py`, `estrella.py`, `ciego.py` y `puntuar_ciego.py` |
| `examenes/_banco/patrones/datos/` | `all.jsonl` (todas las preguntas normalizadas), resultados en JSON y el experimento a ciegas |

**Para volver a medir después de los cambios:**

1. Exportar de la base de datos de la web `preguntas`, `derivadas` y `simulacros/<id>/q` a `datos/`.
2. Ejecutar desde `datos/` estos dos comandos:
   - `py -X utf8 ..\scripts\normalizar.py`
   - `py -X utf8 ..\scripts\metricas.py`
