# Importar tests de Daypo a la web (subpestañas en «Test Daypo»)

Pedido el 25-11-2026. Objetivo: cada test de Daypo, con sus respuestas y **sin erratas**,
como subpestaña propia dentro de «Test Daypo», con el **título que pone en Daypo**
(no «TAI 1», «TAI 2»…). Regla: no pasar del 75 % de la ventana diaria; se hace por tandas.

## Estado

| Paso | Estado |
|---|---|
| 1. Enlaces guardados (`enlaces.txt`, 47 sin repetidos) | ✅ |
| 2. XML descargados con respuestas (`xml/`, `estado.json`, ~1.600 preguntas) | ✅ 47/47 |
| 3. TAI 0 convertido y revisado a mano (162 erratas) | ✅ `../tai0/` |
| 4. Página: subpestañas genéricas + letras A–Z + tipo escrita `w` | ✅ **publicada el 26-11-2026** (versión 43). Copia de la anterior en `respaldo-plataforma/web/tests-opos-tai_2026-11-26_antes-de-daypo-subpestanas.html` |
| 5. Convertir + revisar erratas de los 47 | ✅ **47/47 revisados (1.470 preguntas)** el 25-11-2026, en 5 tandas. `examen-1-151` cotejado entero con las plantillas INAP: preguntas 1-88 = 2018 LI (1ª parte), 89-129 = 2018 PI (1ª parte + reserva); se corrigieron 3 claves (107, 111 y 123) y 3 distractores copiados mal (15, 63, 66); el resto de claves coincide. Las erratas aceptan `si_hay: true` (no falla si no aparece), útil en `n: 0`. `tecnologia-1-desordenado` repite casi todo `tecnologia-1-4`: se quitaron sus 3 preguntas duplicadas |
| 6. Subir a `daypo_banco` (docs aparte, `f:[título]`) | ✅ **subidos el 26-11-2026**: `i00`…`i11` (1.791 preguntas, TAI 0 incluido) |

## Auditoría 26-11-2026: «Relaciona» al revés

Un test de TAI 0 mostró que las «Relaciona» se veían al revés (la respuesta como pregunta). `reorientar.py` las transforma (1.141 → opción múltiple, 191 → Correcta/Incorrecta, 654 invertidas, 132 de clasificar sin cambios) en los 22 documentos de `daypo_banco` y en las copias de `respaldo-plataforma/`. `preparar_subida.py` ya lo aplica solo. La página (v44) muestra «Ninguna de ellas» solo si alguna fila no tiene pareja.

## Cómo seguir (en orden) — actualizado el 26-11-2026

**Hecho el 26-11-2026**: publicada la página y subidos los datos. Solo queda el paso 3 (comprobarlo en la web). Los pasos se dejan como receta para futuros tests.

1. **Publicar la página** (cara: la herramienta exige leer las ~6.480 líneas de la versión en vivo, ~180 k tokens; hacerlo en una sesión con margen).
   - `Artifact publish` a https://claude.ai/artifact/1gX5KT2M8enHpRABNEhDTX → lo rechaza y guarda la versión en vivo en un archivo; leerlo entero (Read por trozos).
   - `python parchear_pagina.py <ese_archivo> <scratchpad>/index.html` (falla con assert si algún trozo ya no casa: entonces ajustar el parche).
   - Publicar `<scratchpad>/index.html` con `url`.
   - Qué cambia: subpestañas «Banco Daypo» + una por test importado (campo `s` de cada pregunta, sin volver a publicar al añadir tests);
     letras A–Z; tipo `w` (respuesta escrita, compara sin mayúsculas/tildes/espacios); resultados y «mis fallos» por subpestaña (`sec` en `daypo_res`); Anki y dudosas para `w`.
2. **Subir los datos** (solo DESPUÉS de publicar: la página vieja mezclaría los tests nuevos en el banco y las `w` la romperían).
   - `python preparar_subida.py <scratchpad>/up` → 12 documentos `i00`…`i11` (1.791 preguntas, `orden` 100–111).
   - `ArtifactData batch` a `daypo_banco` en 2 tandas de 6 (`op:set`, `file_path`; son nuevos, sin `if_version`; el cuerpo ≤ 1 MiB).
   - Copia ya hecha en `respaldo-plataforma/daypo_importados.json`.
3. Comprobar en la web una subpestaña con escritas (p. ej. «comandos windows 2»), una con >4 opciones y el Banco Daypo de siempre.
4. Actualizar el apartado «Test Daypo» de `CLAUDE.md` (48 tests importados en subpestañas, 1.791 preguntas, tipo escrita) y marcar los pasos 4 y 6 aquí.

## Frases para arrancar una sesión nueva

- Revisión: «Sigue con la importación de Daypo: lee plataforma tests daypo/importar/PLAN.md y estado.json y haz la siguiente tanda de revisión completa de erratas, test a test, guardando al terminar cada uno. Para cuando acabes la tanda o cuando te diga "para".»
- Publicar y subir: «Sigue con Daypo: haz los pasos 1 a 4 de "Cómo seguir" de plataforma tests daypo/importar/PLAN.md (publicar la página ya parcheada y subir los 12 documentos).»

## Herramientas (tanda 1, 25-11-2026)

- `convertir.py <slug> --volcar` imprime el test en texto compacto para revisarlo; sin `--volcar` escribe `revisado/<slug>.json`.
- `guardar.py <slug>…` convierte, guarda y marca «revisado» (fecha, título Daypo, nº de arreglos) en `estado.json`.
- `revisado/<slug>_erratas.json`: lista de arreglos `{n, de, a, re?}` (n = 0 → todo el test), `{n, quitar:"e"}`,
  `{n, poner:{…}}`, `{n, quitar_d:"texto"}` (quita un elemento repetido de relacionar), `{n, fuera:true}`, `{titulo}` y `{n, aviso}` (dudas de contenido que **no** se cambian, para que las vea el usuario).
- Título de cada test = `<p><t>` del XML (p. ej. «networking 1», «simulacro b3»), en `f:[título]`; id `<slug>-NNN`.

## Pendiente para la página (paso 1)

- **Tipo nuevo `t:'w'` (respuesta escrita, `t=2` de Daypo)**: `{q, a:[respuestas válidas], e?, img?}`. Hay ~130 en
  9 tests (comandos-windows-2-1/3/4/5, comandos-powershell, chicas-ccn-cert, networking-2-1, tipos-joins, virtualizacion).
  La página debe corregirlas comparando sin mayúsculas, espacios dobles ni tildes, o filtrarlas si no se implementa.
  Casi todas llevan `img:true` (en Daypo tenían captura), pero el enunciado se entiende sin ella.

## Decisiones ya tomadas (TAI 0)

- Relacionar con un elemento que va a varias opciones → se pregunta cada pareja «Correcta/Incorrecta».
- Opción múltiple con varias correctas → cada opción «Correcta/Incorrecta».
- Preguntas con gráfico (no viene en el XML) → `img:true`, ocultas por defecto.
- Explicaciones pegadas en la pregunta equivocada → se quitan y se avisa.

## Lecturas por test (botón «📖 Leer la teoría de este test») — 30-11-2026

Cada subpestaña puede llevar una lectura desarrollada. La fuente es `lecturas/<título exacto de la subpestaña>.md` y en la web va en el documento `daypo_banco/lecturas` (`orden: 999`, `items: []`, `info: [{sec, titulo, boton, nota, md}]`), con copia en `respaldo-plataforma/daypo_lecturas.json`. **Para añadir una lectura no hay que volver a publicar la página**: basta con añadir el `.md` y reescribir ese documento.

| Paso | Estado |
|---|---|
| Lectura de «libertades del software libre» | ✅ escrita y subida (`daypo_banco/lecturas`, v1) |
| Lectura de «programacion 2» (sentencias, firmware, programa/proceso, BIOS/UEFI, Secure Boot, WSUS) | ✅ escrita y subida el 30-11-2026 (`daypo_banco/lecturas`, v2) |
| Lectura de «bases de datos y sql 2» (XAMPP/LAMP, licencias, σ/π, WHERE, DELETE/TRUNCATE/DROP, FULL JOIN en MySQL, mysqldump) | ✅ escrita y subida el 30-11-2026 (`daypo_banco/lecturas`, v3) |
| Lectura de «TAI 0» (321 preguntas de todos los bloques, ordenadas por bloque, con tabla de errores del test) | ✅ escrita y subida el 30-11-2026 (`daypo_banco/lecturas`, v4). El documento pesa unos 83 KB; el límite es de 256 KiB, así que caben pocas lecturas largas más: si se llena, partir `info` en un segundo documento (la página solo se suscribe a `lecturas`) |
| Lectura de «test wifi específico» (generaciones, bandas, QAM/OFDMA, MIMO, BSS Coloring, MLO, BSS/ESS/SSID/BSSID, WiGig, handover) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v5, ~98 KB) |
| Lectura de «chicas del CCN-CERT» (herramientas del CCN por familias, EPP/EDR/XDR, SIEM, CERT/CSIRT, INCIBE-CERT 017) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v6, ~109 KB) |
| Lectura de «networking 0» (componentes de una red, PAN…GAN, SAN/NAS, SOHO y ONT, MAC/IPv4/IPv6, Bluetooth y sus clases, SAI, DSL/script/VBA) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v7, ~122 KB) |
| Lectura de «networking 1» (MAC/IPv4/IPv6 en bits, máscaras de clase, versiones SSL/TLS, cada ataque y Heartbleed, biblioteca/librería, protocolos por capa OSI, LDAP) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v8, ~135 KB). Complementos en B4-T7.1 y B4-T8 |
| Lectura de «networking 2» (siglas de ~30 protocolos con sus distractores, HTTPS/S-HTTP, puerto sw/hw, ARP/RARP y su capa, LDAP y X.500, versiones de SNMP, CVE) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v9, ~148 KB). Complementos en B4-T4, B4-T5 y B4-T7.2 |
| Lectura de «tecnologia 1» (memoria primaria/secundaria, ROM, Intel Optane, IDE/PATA/SCSI/SATA/SAS, conector SAS, NVMe, PCIe con cálculo de ancho de banda, claves de M.2) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v10, ~164 KB). Complemento en B2-T2 |
| Lectura de «Virtualización, hipervisor, tipo 1, tipo 2» (tipos y sinónimos, catálogo de productos, completa/parcial/paravirtualización/emulación, anillos, sabores, Docker, orquestación/coreografía, VDI/escritorio remoto, consolidación, temas colados) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v11, ~187 KB). Complemento en B4-T3.2.1 |
| Lectura de «usb y firewire» (todas las versiones de USB con sus nombres Gen NxM, Mb/s y MB/s, FireWire S100-S3200, IEEE) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v12, ~193 KB). Complemento en B2-T2 |
| Lectura de «prefijos ip-6» (interoperabilidad, PDU, loopback, abreviatura con `::`, direcciones especiales, multicast en vez de broadcast, 6to4 y NAT64) | ✅ escrita y subida el 01-12-2026 (`daypo_banco/lecturas`, v13, ~203 KB). Complemento en B4-T7.1 |
| Página con el botón (`parche_leer.py`: 3 trozos; carga `info`, añade el botón y la vista de lectura con `mdNota`, más «Volver» y «Hacer el test») | ✅ publicada el 30-11-2026 (versión 59 de la web) |
| Comprobarlo en la web: Test Daypo → «libertades del software libre» → «📖 Leer la teoría de este test» | ⏳ falta que lo pruebe el usuario |
| Lectura de «preparacion tai bloque 3 numero 2» (UML y últimas versiones, framework, MAUI/Blazor Hybrid/JavaFX/WebView, apps híbridas, HTML5/CSS3/JS, Java ≠ JavaScript, usabilidad/accesibilidad, Nielsen, UI/UX, Directiva 2016/2102 y RD 1112/2018 y 1494/2007, EN 301 549 y UNE 139803, Hedy Lamarr) | ✅ escrita y subida el 01-12-2026 (**`daypo_banco/lecturas2`**, v1, ~15 KB). Complementos en B3-T8, B3-T7.4, B3-T5.1 y B2-T4.2 |

### Segundo documento de lecturas (01-12-2026)

El documento `daypo_banco/lecturas` está casi lleno (~203 KB de 256 KiB, 13 lecturas). **Las lecturas nuevas van en `daypo_banco/lecturas2`** (`orden: 1000`, `items: []`, `info: [...]`, copia en `respaldo-plataforma/daypo_lecturas2.json`); `lecturas3` (`orden: 1001`) queda de reserva.

**Versión 61 de la web (01-12-2026)**, publicada con el cambio de `parche_lecturas2.py`: la página escucha `lecturas`, `lecturas2` y `lecturas3` y junta sus lecturas (si una subpestaña está en dos, gana la del documento posterior). Falta comprobar en la web que salen las de los dos documentos.

`parche_leer.py` ya incluye esta suscripción, por si hay que reaplicar el botón entero.

Para añadir la lectura de otro test: escribir `lecturas/<título exacto de la subpestaña>.md` y añadir un objeto más al array `info` del documento `daypo_banco/lecturas2` (y a su copia `respaldo-plataforma/daypo_lecturas2.json`). No hace falta publicar la página.

Versión 60 (30-11-2026): la página se suscribe además al documento `daypo_banco/lecturas` (`onSnapshot`), así que una lectura nueva aparece aunque el banco venga de una copia antigua. Se vio que, tras subir dos lecturas nuevas, solo salía la primera.

Si algún día se pierde el parche (por ejemplo, al publicar una versión hecha sin él), se vuelve a aplicar así: `python parche_leer.py <archivo_en_vivo> <salida>.html`. Conserva los CRLF y avisa con un assert si algún trozo no casa.

### Lecturas de los 95 tests (16-12-2026, web v94)

Todos los tests tienen ya su lectura: las 14 de antes, 34 importadas nuevas y las 47 del banco. Las 81 nuevas están en `lecturas4` (45) y `lecturas5` (36), con copia en `respaldo-plataforma/`. La página escucha `lecturas` … `lecturas5`.

- **Construir:** `python "plataforma tests daypo/importar/construir_lecturas.py"` (desde la raíz) lee `lecturas/*.md` y genera los documentos y `respaldo-plataforma/web/datos/sync.json`. La primera línea de cada `.md` es `<!-- título | notas -->`; si el nombre del test no vale como nombre de archivo, lleva un tercer campo con el nombre exacto.
- **Subir:** publicar `datos/sync.json` y la página con otra `MARCA`. Los documentos se escriben la primera vez que el usuario abre la web. Si el script crea un `lecturas6`, hay que añadirlo a la suscripción de `cargarDaypo()`.
- **Claves corregidas:** en `DPFIX` (`cargarDaypo()`), que admite `q`, `c`, `o1`, `m` (emparejamientos) y `ox` (`[índice, texto]`). Los archivos del banco no se tocan.
- **Probado** en Edge sin ventana con una base simulada: 95 de 95 se abren, sin errores. Falta verlo en la web real.
