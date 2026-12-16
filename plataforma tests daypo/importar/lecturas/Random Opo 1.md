<!-- Constitución, plazos, algoritmos, red y almacenamiento | los cuatro bloques -->
> [!abstract] Qué vas a leer
> Un simulacro mezclado de los **cuatro bloques**. Primero el derecho, que pesa la mitad, y luego la informática por temas.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Gobierno y Cortes

| Cuestión | Respuesta |
|---|---|
| Segundo periodo de sesiones | **Febrero** a junio |
| Cuestión de confianza | El **Presidente**, previa **deliberación** del Consejo |
| Si la pierde | **Dimite**; no convoca elecciones sin más |
| Censura fallida | Sus **firmantes** no presentan otra en el mismo periodo |
| Investidura sin éxito | Disolución a los **2 meses** |
| Senadores de las comunidades | **1 + 1** por millón |
| Islas mayores | **3** |
| Presidente del TC | **3 años** |
| Fiscal General | El **Rey**, a propuesta del **Gobierno**, oído el CGPJ |
| Deliberaciones del Consejo de Ministros | **Secretas** |
| Negociar tratados | Lo acuerda el **Consejo**, no el Presidente |
| Avocar asuntos de una Comisión Delegada | El Consejo, a propuesta del **Presidente** |
| Iniciativa popular: admisión por la Mesa | **15 días** |

> [!important] Art. 103
> Eficacia, jerarquía, descentralización, desconcentración y coordinación. **Eficiencia** no está: es la intrusa habitual.

**Defensor del Pueblo**: alto comisionado de las **Cortes**, con **2 adjuntos**. **Tribunales de honor** (26): prohibidos en la Administración **civil** y en las organizaciones **profesionales**.

## 2. Empleo público, datos y dependencia

- Las **sanciones** por faltas **leves** prescriben al **año** (las **faltas** leves, a los 6 meses).
- Edad para consentir el uso de datos: los Estados pueden bajarla hasta **13 años**; en España es **14**.
- Más de **dos consejos** de administración: solo si lo autoriza el **Gobierno**.
- Intervalos de niveles que da el test: **A1** hasta 30; **A2** 20 a 26; **C1** 16 a 22; **C2** desde 14.

> [!note] Niveles
> Tu nota B1-T4.1 recoge otros mínimos (A2 18, C1 15), los del reglamento anterior. El test aplica la disposición transitoria sexta del Real Decreto-ley 6/2023.

> [!warning] Dependencia, enunciado corregido
> El test preguntaba en qué principios se inspira la Ley 39/2006 y daba **uniformidad**. Los que aparecen en la ley son **universalidad, equidad y accesibilidad**: uniformidad es el que **no** está. He cambiado el enunciado en la web para que pida el que no es.

## 3. Algoritmos y arquitectura

| Orden | Ejemplo |
|---|---|
| O(log n) | Búsqueda **binaria** |
| O(n) | Recorrer, búsqueda lineal |
| O(n log n) | **Merge sort** |
| O(n²) | **Burbuja** |

**CISC**: instrucciones complejas, **microprogramación**. **RISC**: reducidas y rápidas. *Fork* en UNIX: **-1** error, **0** en el hijo y el **PID del hijo** en el padre. Kernel **monolítico**: más rendimiento que un microkernel.

## 4. Software y web

- JavaScript: funciones de **primera** clase, prototipos, tipado débil.
- `$a = $b = $c` asigna de **derecha a izquierda**: todos valen 7.
- **RDF** describe recursos en la web semántica.
- SOA: **SOAP** (mensajes), **WSDL** (describe), **UDDI** (directorio).
- Oracle se organiza en **tablespaces**: SYSTEM, SYSAUX, TEMP, UNDO y USERS. **Data Guard** da protección y disponibilidad.

## 5. Redes y seguridad

| Concepto | Dato |
|---|---|
| MAC | 3 primeros bytes, **fabricante**; 3 últimos, dispositivo |
| NAT | Traduce entre IP privada y pública |
| WPA / WPA2 | TKIP / **AES** |
| **AH** en IPsec | Protege la IP: **incompatible con NAT** |
| Asociación de seguridad | Parámetros para **un sentido** del tráfico |
| PPTP / L2F | Microsoft, TCP 1723 / Cisco |
| *Piconet* / *scatternet* | 1 maestro y 7 esclavos / varias *piconets* |
| Norte-sur / este-oeste | Entra o sale del centro de datos / entre servidores |
| `nslookup IP servidor` | Resolución **inversa** preguntando a ese servidor |

DES está obsoleto por su clave **corta** (56 bits). PowerShell **Restricted** impide ejecutar *scripts*.

## 🔑 Resumen ultra-rápido

- Confianza perdida = dimisión. Investidura = 2 meses. Eficiencia no está en el 103.
- Datos: mínimo 13, España 14. Sanción leve: un año.
- Binaria log n; merge n log n; burbuja n².
- Fork: -1, 0 o PID del hijo.
- SOAP mensaje, WSDL describe, UDDI directorio.
- AH no convive con NAT. MAC: mitad fabricante.
