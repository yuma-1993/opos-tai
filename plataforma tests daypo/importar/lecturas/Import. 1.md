<!-- Criptografía, correo, copias, DNS, APIPA y licencias | B4-T3, B4-T5, B4-T7 y B2-T4 -->
> [!abstract] Qué vas a leer
> Sobre todo **redes, correo y seguridad**, con algo de derecho y un final de **APIPA** y **licencias libres**. Dos claves del original estaban mal.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Criptografía

| Simétricos (una clave) | Asimétricos (dos) |
|---|---|
| DES, 3DES, **AES**, GOST (Rusia) | RSA, DSA, ECDSA, ElGamal, Diffie-Hellman |

> [!warning] AES y DES, clave corregida
> El test decía que AES usa una clave **más corta**. Es al revés: DES, **56** bits; AES, **128, 192 o 256**. La respuesta buena es que AES **se creó para reemplazar** a DES.

**Última versión** de TLS: **1.3**. De SNMP: **v3**. **Kerberos**: autenticación con *tickets*, puerto **88**.

## 2. El viaje de un correo

| Tramo | Protocolo |
|---|---|
| Mi equipo → mi servidor | **SMTP** |
| Mi servidor → el suyo | **SMTP** |
| Su servidor → su equipo | **POP3 o IMAP** |

> [!warning] Clave corregida
> El test daba la respuesta invertida. **SMTP empuja; POP3 e IMAP recogen.** POP3 **descarga**; IMAP **sincroniza**.

**SPF**: `v=spf1 a include:_spf.google.com -all` autoriza al registro A y a Google, y **rechaza** a los demás (`-all`). `mx` autoriza a los servidores de correo del dominio.

## 3. Copias de seguridad

| Copia | Guarda desde… | Restaurar |
|---|---|---|
| **Completa** | Todo | 1 juego |
| **Diferencial** | La última **completa** | 2 juegos |
| **Incremental** | La última copia, **del tipo que sea** | Todos |

**RAID 5**: acceso independiente con **paridad distribuida**. ***Thin provisioning***: el espacio se asigna cuando se **usa**.

## 4. DNS y encaminamiento

| Registro | Da |
|---|---|
| **A / AAAA** | IPv4 / IPv6 |
| **PTR** | **Inverso**: de IP a nombre |
| **MX** | Servidores de correo |
| **SOA** | Datos básicos de la **zona** |

| Vector de distancia | Estado de enlace |
|---|---|
| RIP, **IGRP** | **OSPF**, OLSR |

**CIDR** abandona las clases y usa `/prefijo`. **PPTP**: túnel con IP privadas.

## 5. APIPA

Si no hay servidor **DHCP**, el equipo se asigna solo una IP de **169.254.0.0/16** y lanza un **ARP gratuito** para ver si está libre.

> [!tip] Diagnóstico
> Ves 169.254.x.x → **DHCP no ha contestado**.

## 6. Wifi y web

- **WEP** (RC4) roto → WPA (TKIP) → **WPA2** (AES) → **WPA3**. Wi-Fi 5 = ac; Wi-Fi 6 = **ax**.
- 5 GHz: más rápida, **menos alcance**.
- 500 genérico, 501 no implementado, 502 mala respuesta, 503 no disponible.
- **Clickjacking**: te roban el **clic**. **Cryptojacking**: te roban la **CPU** para minar.

## 7. Sistemas y empresa

| Sigla | Idea |
|---|---|
| **COPE** | De la **empresa**, con uso personal |
| **BYOD** | Del **empleado** |
| **VDI persistente** | Conserva tu configuración |
| **VDI no persistente** | Se reinicia al cerrar sesión |
| **ITIL** | Buenas prácticas de servicios TI |

`net start` lista los servicios en marcha. Microservicios: **orquestación** (hay director) o **coreografía** (por eventos). `UNION` exige columnas **compatibles**. `READ UNCOMMITTED` permite lecturas **sucias**.

> [!note] Dos matices
> `nmap` escanea puertos; para ver los tuyos, en Linux también sirve `ss -tuln`. ARP traduce **IP a MAC**.

## 8. Derecho

- Vida, art. **15**. Organización territorial, Título **VIII**.
- Mesa del Congreso: Presidente, **4** Vicepresidentes y **4** Secretarios.
- Diputaciones Permanentes: representan a los **grupos**.
- Copias auténticas de documentos **privados**: solo efectos **administrativos**.
- RGPD, art. 65: el **Comité** adopta una decisión **vinculante**.

## 9. Licencias

| Licencia | Obliga a liberar… |
|---|---|
| **GPL** | Todo lo **derivado** que distribuyas |
| **LGPL** | Solo los cambios de la **biblioteca** |
| **AGPL** | También si lo ofreces **por red** (SaaS) |
| **MIT, BSD** | Nada: permisivas |

## 🔑 Resumen ultra-rápido

- SMTP envía y entre servidores; POP3 e IMAP recogen.
- Diferencial: desde la completa. Incremental: desde la última.
- PTR inverso; SOA zona. OSPF enlace; IGRP vector.
- 169.254 = sin DHCP.
- AGPL alcanza al SaaS; LGPL, solo a la biblioteca.
