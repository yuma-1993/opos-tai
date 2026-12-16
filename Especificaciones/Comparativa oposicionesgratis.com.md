# Comparativa con oposicionesgratis.com (10-12-2026)

Informe previo: **no se ha tocado ninguna nota**. Web: <https://oposicionesgratis.com/temario/tai>.

## Cómo se ha hecho (y qué no)

- Descargados los **34 temas** (unos 2,4 MB de texto). Su `robots.txt` permite las páginas de tema; los tests (`/tema-*/test`) y `/api/` están vetados y no se han tocado. El aviso legal permite el estudio personal.
- **Leídos y comparados con la nota**: B2-T6 (entero salvo las secciones 9 y 10), y las partes nuevas de 2026 de B1-T8 (guías CCN-STIC), B2-T2 (videoconferencia), B3-T9 (clásicos/ágiles e integración continua) y B4-T3 (cloud). De B1-T7, su apartado del RIA entero y el nuestro en parte.
- **Comparados solo por términos** (palabras suyas que no están en ninguna nota nuestra): el resto. Detecta lo que falta por completo, no un dato suelto dentro de algo que ya tenemos.
- **Regla al incorporar**: no copiar su texto. Se usa para detectar el hueco y se redacta desde la ley, la documentación oficial o conocimiento general, en `[!complemento]`.

## 1. Lo más valioso: un examen oficial que no teníamos

El **llamamiento extraordinario de julio de 2026** (ingreso libre, convocatoria 2025): 80 preguntas + 2 supuestos de 20. El INAP confirma que publicó el cuestionario (noticia del 29-07-2026) y la plantilla definitiva (30-09-2026). No está en `examenes/`. Lo suyo es bajar el PDF oficial y meterlo en el banco, en Exámenes reales y en 🎯 Prioridades.

> Ojo con los años: su «2026» es nuestro «2025» y su «2023» es nuestro «2022».

Huecos nuestros vistos en ese examen (0 apariciones en la bóveda):

| Pregunta de julio | Tema |
|---|---|
| Angular: enlace bidireccional `[(ngModel)]` y formato de fechas (supuesto I) | B3-T7.4 |
| SQL Server: reiniciar la identidad de una tabla, `DBCC CHECKIDENT … RESEED` (supuesto I) | B3-T3 |
| Tipos de disparador en SQL Server: DML, DDL y **LOGON** | B3-T3 |
| Matriz **RACI** | B3-T9 |
| IIS: copias de seguridad con `appcmd` | B2-T4.2 |
| SELinux: herramienta que analiza un bloqueo | B2-T4.3 |
| Gestión de móviles solo de Apple (**Jamf**) | B2-T4.2 |
| Monitorización y seguridad integradas (**Datadog**) | B4-T4 |

## 2. Temas nuevos de 2026

| Tema | Nuestra nota | Veredicto |
|---|---|---|
| **B2-T6** IA, BI, OLTP/OLAP | Bien, pero corta: 33 KB frente a 107 KB | **Ampliar: prioridad 1** |
| **B1-T8** guías CCN-STIC 800 | Tabla incompleta (faltan 815, 824, 852, 881, 890, 891, 896, 897) | **Ampliar: prioridad 2** |
| **B3-T9** integración continua | Bien; faltan piezas | Ampliar un poco |
| **B4-T3** cloud | Muy completa | Retoques |
| **B2-T2** videoconferencia | Muy completa | Retoques |
| **B1-T7** Reglamento de IA | Igual o mejor (letra del DOUE, proyecto de ley caducado) | Casi nada |

### B2-T6: qué añadir

- **IA**: agentes inteligentes (reactivo, por objetivos, por utilidad), DBSCAN, *bagging* frente a *boosting*, validación cruzada, regularización, *dropout*, fuga de datos, especificidad y ROC/AUC, funciones de activación, *embedding*, temperatura, RLHF, destilación, cuantización, MLOps y deriva, lógica difusa y algoritmos genéticos, partes de un sistema experto.
- **Uso responsable**: ISO/IEC 42001, los 4 principios éticos (tenemos los 7 requisitos), OCDE, UNESCO y Consejo de Europa, sentencia BOSCO (TS 1119/2025) y la **guía del Gobierno de noviembre de 2026** para usar IA en las Administraciones (publicada el 19-11-2026: candidata a pregunta).
- **SQL Server ML Services**: `sp_execute_external_script`, RevoScaleR (ya preguntado).
- **BI**: CRISP-DM (6 fases), KDD, SEMMA, calidad del dato, indicadores adelantados y retardados, KRI.
- **OLAP**: Codd y sus 12 reglas, FASMI, *drill-across* y *drill-through*, aditividad, tipos de tabla de hechos, *factless*, tabla puente, SCD tipo 0, `GROUP BY ROLLUP` y `CUBE`, índices de mapa de bits, MPP.

### Los demás

- **B1-T8**: valor jurídico (la **ITS obliga**, la **guía orienta**; disposición adicional segunda del RD 311/2022, a comprobar en el BOE), guía → fase → herramienta (INES, AMPARO, PILAR, LUCIA), quién certifica (ENAC u OAT).
- **B3-T9**: GitOps (empuje frente a extracción), métricas DORA, puerta de calidad, «construir una vez, desplegar muchas», tipos de mantenimiento (perfectivo), deuda técnica, puntos de historia y velocidad, criterios de aceptación frente a definición de terminado.
- **B4-T3**: FaaS y CaaS **no** son modelos del NIST; medida op.nub.1 del ENS; Estrategia de nube híbrida de 2022; DBaaS y DaaS.
- **B2-T2**: perfiles Bluetooth A2DP y HFP, potencias PoE, obligatorios en WebRTC (Opus, G.711, VP8, H.264), SFU frente a MCU (ya está), DSCP EF 46 y AF41.
- **B1-T7**: evaluación de impacto en derechos fundamentales (art. 27) frente a EIPD, cambio de papel a proveedor (art. 25), si se confirma que no están.

## 3. Resto del temario: huecos confirmados

Comprobado con búsquedas: 0 apariciones en la bóveda.

| Tema | Falta | Valor |
|---|---|---|
| B4-T8 | **RFC 9846**: desde julio de 2026 sustituye a la 8446 como norma de TLS 1.3 (confirmado en el IETF). Nuestra nota cita la 8446. También HPACK/QPACK y mTLS | **Alto (desactualizado)** |
| B4-T5 / T9 | **NIS2**, CVSS, RBAC, SOAR | **Alto** |
| B4-T3.3 | Kubernetes: ConfigMap, CronJob, RoleBinding | Alto |
| B2-T4.2 | Roles **FSMO** de Active Directory, WinRE, `Get-WinEvent`, `wbadmin` | Alto |
| B3-T3 | `NULLIF`, consultas recursivas, `RANK`, `INFORMATION_SCHEMA` | Alto (supuesto I) |
| B3-T5 | Tomcat por dentro (Coyote, Jasper), `@PostConstruct`, consultas derivadas de Spring Data | Medio (supuesto I) |
| B3-T6 / T7.3 | Webhooks, modelo de Richardson, XQuery, XSL-FO, RELAX NG | Medio |
| B2-T5 | Cypher, Memcached, NewSQL | Medio |
| B4-T4 | NetFlow/IPFIX, MRTG | Medio |
| B4-T10 / T6 | T568A/B, BNC, QSFP, VXLAN, autonegociación | Medio |
| B4-T7.1 | FCAPS, MACsec, Teredo | Medio |
| B4-T1.1 / B2-T4.3 | initramfs, rsyslog, XFS, superbloque, udev | Medio |
| B4-T2.1 | IOPS, VSS | Medio |
| B2-T1 | Ley de Amdahl, 80 Plus, DIKW | Bajo |
| B3-T1.2 / T2 | Axiomas de Armstrong, BNF/EBNF | Bajo |

El **Bloque 1** casi no tiene huecos por términos: lo nuestro, desde el BOE, es más sólido.

## 4. Fiabilidad de su temario

Bueno, pero no infalible: su tema de IA (B2-T6) se contradice con su propio tema de protección de datos. Da el 2-08-2026 como fecha límite de los espacios controlados de pruebas (es el **2-08-2027** tras el Ómnibus, como dice nuestra nota) e incluye una prohibición del Ómnibus entre las vigentes desde febrero de 2025 (se aplica desde el **2-12-2026**). Hay que contrastar todo lo que se incorpore.

## 5. Ideas de formato

- Cerrar cada tema con «lo que ya ha preguntado el tribunal», «errores típicos» y «cuadro de cifras». Tenemos los datos (colección `examenes_q`) para hacerlo por tema.
- Un **supuesto resuelto** al final del tema (B2-T6): útil ahora que el Bloque II entra en el supuesto.
- Página de **cambios normativos**: encaja con «cuenta la ley vigente el día del examen». No se ha analizado por dentro.

## 6. Estética

Sacada de su CSS (no se ha visto en pantalla: Chrome no estaba conectado).

| | Claro | Oscuro |
|---|---|---|
| Fondo | `#fbfaf5` crema | `#141210` |
| Tarjeta | `#ffffff` | `#1d1b16` |
| Texto | `#2b2622` | `#f1ece3` |
| Verde principal | `#6fb42c` | `#7ac23c` |
| Dorado | `#ffc83d` | `#ffce4d` |
| Coral | `#e5694b` | `#f0795b` |

Letra **Nunito** (texto) y **Baloo 2** (títulos); botones en píldora; tarjetas de esquina redondeada (16 px) con un borde fino en vez de sombra; cabecera fija translúcida. Se puede adoptar ese aire sin copiar su marca ni la mascota.

## Qué se ha hecho (10-12-2026)

- **Notas:** 36 ampliadas con la sección «🧩 Ampliación (10-12-2026)».
- **Examen de julio de 2026:** en `_banco` y preparado para la web (135 preguntas).
- **Web v74:** estilo nuevo y sección 📍 Cáceres.
