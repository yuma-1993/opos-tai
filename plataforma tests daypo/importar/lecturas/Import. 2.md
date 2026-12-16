<!-- Correo, IPsec, Métrica, formas normales, Java y Wi-Fi 7 | B3-T1.2, B4-T5, B4-T7 y B4-T10 -->
> [!abstract] Qué vas a leer
> Cien preguntas de seguridad, correo, Métrica 3, Java y Wi-Fi 7. Agrupadas por tema, con la **palabra** que resuelve cada una.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. IPsec

| Protocolo | Da | ¿Cifra? |
|---|---|---|
| **AH** | Integridad, autenticación y no repudio (con los algoritmos adecuados) | **No** |
| **ESP** | **Confidencialidad** y, opcional, autenticación | **Sí** |
| **IKE** | Acuerda las claves con **Diffie-Hellman** | — |

Integridad: HMAC-SHA-1. Confidencialidad: 3DES-CBC y AES-CBC.

## 2. Correo

| Orden SMTP | Para |
|---|---|
| `HELO` / `EHLO` | Identificarse |
| `MAIL FROM` | Remitente |
| **`RCPT TO`** | **Destinatario** |
| `DATA` | Empieza el contenido |
| `QUIT` | Terminar |
| `STARTTLS` | Pasar a conexión cifrada |
| `EXPN` | Expandir una lista |

| Pieza | Como si fuera… |
|---|---|
| **MUA** | Tú escribiendo la carta (Outlook) |
| **MTA** | El camión (Postfix) |
| **MDA** | El cartero que la deja en el buzón |

Puertos: 25 SMTP, 110 POP3, 143 IMAP, 465 SMTP con SSL, 993 IMAP seguro. **S/MIME** firma y cifra: el **no repudio** lo da la **firma**.

> [!note] Código 250
> El test lo define como «transmisión finalizada». Su sentido general es «**orden completada**».

## 3. Amenazas

| Dimensión | Le afecta la… |
|---|---|
| **Confidencialidad** | **Intercepción** |
| **Integridad** | **Modificación** |
| **Disponibilidad** | **Interrupción** |

- **SACK Panic**: fallo del kernel de **Linux** que lo tumba. Juega con el **tamaño máximo de segmento**.
- ***Spear phishing***: dirigido a **una** persona o empresa.
- **IPS**: por **firmas** (patrones), **anomalías** (lo raro) o **políticas** (reglas).
- **TDE** cifra en **reposo**, no en tránsito.
- **E2EE**: solo emisor y receptor leen. Ejemplo: Signal.

> [!warning] Kerberos, clave corregida
> El **servidor de autenticación** comprueba al usuario y le entrega el **TGT**; no «renueva» *tickets*. La opción correcta es «ninguna». Kerberos usa cifrado **simétrico** (AES).

## 4. Métrica 3 y pruebas

| Elemento del DFD | Es |
|---|---|
| **Entidad externa** | Ajeno al sistema |
| **Proceso** | Transforma datos |
| **Almacén** | Datos en reposo |
| **Proceso de control** | **Coordina** otros procesos |

Pruebas: **unitarias**, **integración** (juntas), **sistema**, **rendimiento** (tiempos), **aceptación** (cliente).

## 5. Formas normales

| Forma | Elimina |
|---|---|
| 1FN | Valores no atómicos |
| 2FN | Dependencias **parciales** |
| 3FN | **Transitivas** |
| FNBC | Determinantes que no son clave |
| 4FN | **Multivaluadas** |
| 5FN | De **reunión** |

## 6. Java y programación

- `abstract`: puede estar sin implementar. XML: **StAX** (cursor), DOM, SAX.
- `6 ^ 3` es **XOR**: 110 y 011 → 101 = **5**. No es potencia.
- **NuGet**: paquetes de .NET (`.nupkg`). **Rails**: Ruby con MVC. **Decorator**: añade funciones.
- Comentario XML: `<!-- … -->`.

## 7. Redes, sistemas y Wi-Fi 7

- IPv4: RFC **791**, 32 bits, sin conexión ni garantía. *Loopback*: todo `127.0.0.0/8`; en IPv6 solo `::1`.
- RAID 0 reparte, 1 espejo, **5 paridad distribuida**, 10 combina (4 discos).
- **GRUB 2** sustituyó a GRUB Legacy. Directivas de grupo: Windows **Pro, Education y Enterprise**.
- Wi-Fi 7: **MLO** (varias bandas a la vez), hasta **16** flujos frente a 8, y ***puncturing***, que esquiva el trozo del canal con interferencias.
- QuickSort usa un **pivote**. Los **cubos** son de *bucket sort*.

## 8. Derecho y accesibilidad

- Congreso: convocado en **25 días**; elecciones entre **30 y 60**. Defensor: **5 años**.
- RGPD: responder al interesado en **un mes**.
- WCAG: «**pronunciación**» es **AAA**. Primera revisión de las **apps**: tres años en el RD 1112/2018, no dos; por eso esa opción es la incorrecta.

## 9. Software libre

**0** usar · **1** estudiar y modificar (exige el **código**) · **2** redistribuir · **3** distribuir **versiones modificadas**.

> [!warning] «La licencia más libre»
> El test responde **GPL**. Depende del criterio: es la que más **protege** la libertad, pero la que menos **condiciones** pone es **MIT**.

## 🔑 Resumen ultra-rápido

- AH no cifra; ESP sí; IKE, claves.
- `RCPT TO` destinatario. MUA, MTA, MDA.
- Interceptar C; modificar I; interrumpir D.
- 2FN parcial; 3FN transitiva; 4FN multivaluada.
- XOR: distintos = 1. Wi-Fi 7: 16 y MLO.
