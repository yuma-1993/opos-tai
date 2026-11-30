# Temario complementario: análisis (30-11-2026)

Análisis de la carpeta `Temario complementario/` (fuera de git, ver `.gitignore`) frente a la bóveda en la **v1.0** (tag `v1.0` en GitHub). **No se ha cambiado ninguna nota todavía.**

Reglas acordadas: no inventar (solo lo que dice la fuente, con su archivo de origen), no duplicar, no borrar nada de lo que ya hay. Solo se complementa, y lo decide el usuario.

## 1. Qué es

39 archivos (142 MB) en 4 carpetas, que encajan con los bloques de la bóveda:

| Carpeta | Bloque | Contenido útil |
|---|---|---|
| TECNOLOGÍA | B2 | `Tema 1`–`Tema 5.docx` + `Tecnología.docx` (apuntes sueltos) |
| DESARROLLO DE SOFTWARE | B3 | `Temario completo B3.docx` (contiene enteros los `Tema 2`–`Tema 9.docx`), `DESARROLLO DE SOFTWARE.docx` |
| BASE DE DATOS | B3 (T1, T3) | `BASES DE DATOS.docx` (un 25 % ya está en `Temario completo B3`) |
| SISTEMAS | B4 | `Tema 1`–`Tema 10.docx`, `Sistemas.docx`, `Sistemas(1).docx` |

- **9 PDF grandes** (10–15 MB cada uno) son **presentaciones de NotebookLM**: imágenes sin texto, generadas por IA a partir de esos mismos apuntes. No son una fuente nueva; no se usan.
- **Duplicados internos:** `Tema 2`–`Tema 9.docx` de Desarrollo están al 89–100 % dentro de `Temario completo B3.docx`; `Programación orientada a objetos.pdf` está al 83 % en `Tema 4.docx`.
- **Calidad de la fuente:** son apuntes de autor desconocido con erratas («ROOLBACK», «Referancial», «REKOVE»), trozos copiados de Wikipedia (con «[1]»), preguntas de repaso mezcladas y alguna parte hecha con NotebookLM. No es una fuente oficial. Todo lo que se integre irá marcado con su origen.

## 2. Cuánto aporta

Comparación automática, párrafo a párrafo, de los términos técnicos de cada párrafo con toda la bóveda (los 4 bloques y `notas/`):

- **El 85–95 % de los párrafos no trae ningún término que no esté ya en la bóveda.** La mayor parte es lo mismo explicado de otra forma.
- **Ningún párrafo está copiado ya en la bóveda** (salvo 28 de `TECNOLOGÍA/Tema 2`, sobre RAID, que ya se usaron).
- Lo nuevo de verdad son conceptos concretos. La tabla siguiente los recoge, verificados a mano en la bóveda (también con otros nombres) y cruzados con los exámenes reales 2018–2025 (`examenes/_banco/texto`).

## 3. Candidatos a complementar

«Exámenes» = el concepto aparece en una pregunta oficial. Ordenados por prioridad.

| # | Concepto nuevo | Fuente (archivo, línea) | Nota de destino | ¿En la bóveda? | Exámenes |
|---|---|---|---|---|---|
| 1 | Bases de datos orientadas a objetos (definición, ventajas, migración; ZODB, Gemstone, db4o) | TECNOLOGÍA/Tema 5 L35–40 | B2-T5 | No | 2022 LI, 2024 LI (×2), 2025 LI (×2) |
| 2 | Cifradores simétricos (Blowfish, Twofish, Serpent, RC5, Camelia, Kasumi, CAST) y rondas de AES/Rijndael | SISTEMAS/Sistemas(1) L94–118 | B4-T5 o T9 | No | 2018 PI, 2019 LI, 2019 PI |
| 3 | Álgebra de Boole: XNOR, NOR y propiedades | TECNOLOGÍA/Tema 1 L154–266 | B2-T1 | XNOR no | 2018 LI, 2018 PI |
| 4 | Exchange ActiveSync | TECNOLOGÍA/Tema 4 L359–365 | B2-T4.2 | No | 2018 LI |
| 5 | DQL como sublenguaje; RENAME; GRANT/REVOKE con ejemplos | DESARROLLO/Temario completo B3 L343–368 | B3-T3 | DQL no | 2025 LI |
| 6 | Comandos `net` que faltan (file, print, localgroup, group, accounts, computer, session, statistics, helpmsg…) | TECNOLOGÍA/Tecnología L95–118 | B2-T4.2 | Parcial: la tabla de B2-T4.2 L276–290 ya tiene user, view y start/stop/pause/continue | Los preguntados (net user 2018 y 2022, net start 2019) ya están cubiertos |
| 7 | SMP / UMA / NUMA | TECNOLOGÍA/Tema 1 L7+ | B2-T1 | No | — |
| 8 | .NET: WPF, WF, UWP, CoreCLR, CoreRT, TFM, NGen | DESARROLLO/Temario completo B3 L766–918 | B3-T5.3 | No | — (CLR sí sale; ya está) |
| 9 | Mensajería: STOMP, MQTT, AMQP, OpenWire; JAAS | DESARROLLO/Temario completo B3 L1020 | B3-T5.2 | No | — |
| 10 | Correo seguro: S/MIME, OpenPGP; IMAPS/POP3S | SISTEMAS/Tema 3 L3–6, Tema 5 L10–12 | B4-T3.1 | Puertos 993/995 sí; OpenPGP no | 2025 LI (IMAPS: ya cubierto) |
| 11 | IPv6: NAT64 (64:ff9b::/96), ULA, FEC0::/10 y ejercicios resueltos de subredes | SISTEMAS/Sistemas L397–525, Sistemas(1) L154 | B4-T7.1 | No | — |
| 12 | Ataques: malvertising, RAM scraper, NotPetya; NGFW | SISTEMAS/Tema 9 L26–54 | B4-T9 | No | — |
| 13 | TLS 1.3: ChaCha20-Poly1305, AES-GCM, RSA-PSS | SISTEMAS/Tema 8 L33 | B4-T8 | Parcial | — |
| 14 | DevSecOps; Waterfall vs Scrum | DESARROLLO/DESARROLLO DE SOFTWARE L157–197 | B3-T9 | DevSecOps no | — |
| 15 | Arquitectura hexagonal, MVVM | DESARROLLO/Temario completo B3 L746–752 | B3-T4.1 | No | — |
| 16 | MTBF, 3D XPoint; BSON; HQL; F2FS, Timeshift; PowerShell `Get-Service`, S.M.A.R.T.; licencias FSF/EULA; CODASYL; corrutinas | varias | varias | No | — |

**Ya cubierto (descartado como nuevo tras comprobarlo a mano):** cableado Cat 6a/7 y GG-45 (B4-T6.1 L348 y L465; solo faltarían el conector TERA y Cat 7a a 1000 MHz), TAD/TDA (B2-T3), niveles de aislamiento (B3-T3 y su nota), 4FN/5FN (B3-T1.2), SLC/MLC/TLC (B2-T2), RGB/CMYK (B2-T2), IMAPS 993 (B4-T3.1, B4-T7.2), ORM/Hibernate (B3-T5.1).

**Límite honesto en el n.º 1:** los exámenes de 2024–2025 preguntan por **OQL, OID y constructores de tipos** de las BDOO, y la fuente complementaria **no trae eso**. Integrarla añade la base (qué son, ventajas, ejemplos), pero no responde a esas preguntas. Para cubrirlas haría falta otra fuente, o marcarlo como conocimiento general.

## 3b. Estado

**Integrados el 30-11-2026** (un commit por tema, solo añadidos, callout naranja `[!complemento]`):

| # | Nota | Líneas añadidas | Líneas borradas |
|---|---|---|---|
| 1 | B2-T5, nuevo apartado «6. Bases de datos orientadas a objetos» | 48 | 0 |
| 2 | B4-T8, apartado 6 (algoritmos) y resumen | 26 | 0 |
| 3 | B2-T1, apartado 9 (operaciones lógicas) y resumen | 37 | 0 |
| 4 | B2-T4.2, nuevo apartado «3.5 Exchange ActiveSync» y resumen | 19 | 0 |
| 5 | B3-T3, Parte II (sublenguajes) y resumen | 15 | 0 |

Cada nota distingue lo que viene del Temario complementario (con su archivo) de lo que es conocimiento general de Claude. Lo segundo se añadió a petición del usuario, para cubrir lo que preguntan los exámenes y la fuente no trae (OQL, OID, constructores de colección, DENY, WBXML, Blowfish/Twofish, NAND/NOR). Las 5 notas están sincronizadas en la colección `notas` de la web.

**Integrados también el 30-11-2026** (segunda tanda, elegida por cuánto se pregunta cada área en los exámenes 2018–2025):

| # | Nota | Líneas añadidas | Líneas borradas | Observaciones |
|---|---|---|---|---|
| 8 | B3-T5.3 .NET | 49 | 0 | Glosario de la fuente y, de conocimiento general, POCO (2022), MAUI (2022, 2024), Blazor y ensamblados (2025) |
| 10 | B4-T3.1 Correo | 25 (+3 cambiadas) | 0 | **Discrepancia resuelta el 30-11-2026 a petición del usuario:** la nota dice que el puerto 465 «ha quedado obsoleto»; la fuente lo da como SMTPS (TLS implícita) y la RFC 8314 (2018) lo vuelve a recomendar. Corregidas la tabla de 3.1 y el resumen, conservando lo que decía el PDF. |
| 11 | B4-T7.1 TCP/IP | 32 | 0 | **Corrección del informe:** las ULA (FC00::/7) ya estaban en la nota; lo nuevo es NAT64/DNS64, las direcciones especiales y FEC0::/10. **Erratas de la fuente corregidas:** 222.111.232.123 → 2002:DE6F:E87B (no «DD6F»); FF02::FB es mDNS (no «All DNS Servers»). |
| 9 | B3-T5.2 JEE | 28 | 0 | ActiveMQ y sus protocolos (fuente); JAAS, JMX y la tabla AMQP/MQTT/STOMP (conocimiento general) |

**Descartados por ahora** (sin respaldo en los exámenes; quedan aquí por si se quieren recuperar): n.º 6, 7, 12, 13, 14, 15 y 16.

## 4. Cómo se integraría (cuando el usuario lo apruebe)

- Por tema y en un commit por tema, para poder deshacer cada uno por separado.
- Solo se **añade**: nunca se reescribe ni se borra texto que ya esté.
- Cada añadido va en un callout `> [!note] Complemento (Temario complementario: <archivo>)`, con lo que dice la fuente (corrigiendo solo las erratas evidentes).
- Si la fuente contradice la nota, **no se toca nada**: se apunta aquí para que lo decida el usuario.
- Lo que la fuente no dice no se rellena.
- Después: sincronizar la colección `notas` de la web para que lo vean ✨ Claude, Primera lectura, Al límite, etc.
