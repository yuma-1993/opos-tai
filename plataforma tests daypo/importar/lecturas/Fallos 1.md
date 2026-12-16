<!-- Linux, puertos, normas IEEE, impresoras y complejidad | B2-T1, B2-T2, B4-T5 y B4-T10 -->
> [!abstract] Qué vas a leer
> Un repaso de fallos con muchos **datos sueltos**: puertos, normas IEEE, direcciones especiales de IPv6, sistemas de archivos, impresoras y complejidad. Van en tablas para aprenderlos por grupos.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Puertos y normas

| Puerto | Servicio | | Puerto | Servicio |
|---|---|---|---|---|
| 194 | IRC | | 636 | LDAPS |
| 220 | IMAP3 | | 993 | IMAP seguro |
| 389 | LDAP | | 995 | POP3 seguro |

| Norma | Qué es |
|---|---|
| **802.3ae** | Ethernet a **10 Gbit/s** |
| **802.4** | *Token bus* |
| **802.5** | *Token Ring* (anillo) |
| **802.11** | Wifi (WLAN) |
| **802.15** | Bluetooth (WPAN) |
| **802.16** | WiMAX |
| **802.17** | *Resilient Packet Ring* |
| **802.18** | Asesoría sobre normativa de radio |
| **ISO 19005** | PDF/A |
| **ISO 9075** | SQL |
| **TIA-942** | Centros de datos |

> [!warning] Errata corregida
> El test decía que 802.3ae es «Ethernet a 2 Gbit/s». Son **10**: por eso la llama «ten giga».

## 2. Direcciones multicast de IPv6

| Dirección | Destino |
|---|---|
| `FF01::1` | Todas las interfaces del propio **equipo** |
| `FF02::1` | Todos los **nodos** del enlace |
| `FF02::2` | Todos los **routers** del enlace |
| `FF02::FB` | mDNS (DNS multicast) |

> [!tip] 1 y 2
> **1** = todos. **2** = los routers. `FF01` es el equipo; `FF02`, el enlace.

## 3. Sistemas de archivos y arranque

- Windows usa **NTFS**; **ReFS** es el *Resilient File System*. **ext4** tiene *journaling*.
- El kernel de **Android** no trae NTFS de serie, según el test.
- **UEFI** necesita **GPT** y una **EFI System Partition**.
- **Linux Mint** se basa en **Ubuntu**.

## 4. Impresora láser

| Pieza | Qué hace |
|---|---|
| **Unidad de revelado** | Pasa el **tóner al tambor** |
| **Fusor** | Lo **fija** al papel con **calor y presión** |

## 5. Complejidad

| Operación | Promedio | Peor caso |
|---|---|---|
| Insertar en un árbol binario de búsqueda | O(log n) | **O(n)** si está desequilibrado |
| **QuickSort** | O(n log n) | O(n²) |

## 6. Seguridad y redes

La **firma digital** da **integridad, autenticidad y no repudio**. **Cifrar** da **confidencialidad**. Ninguna de las dos da disponibilidad ni trazabilidad.

> [!important] ARP
> Va de **IP a MAC**: pregunta «¿quién tiene esta IP?» y recibe la dirección física. **DHCP** es quien reparte las IP.

## 7. Sueltas

- **UTF-8**: de 1 a **4 bytes** por carácter.
- **Integración**: SSI y MSI (pocos componentes) frente a **LSI y VLSI** (muchos).
- **RMAN**: copias de Oracle. **Intune**: gestión de móviles de Microsoft.
- **Mini USB** fue el primer USB reducido; **micro USB**, el predecesor del C.
- **Horizontal**, más nodos; **vertical**, más recursos en uno.
- Diagrama de **componentes**: se comunican por **interfaces**.

> [!note] Versiones
> El test da **PCI Express 5.0** como la última. La especificación ya ha publicado la 6.0 y la 7.0. iOS 26 es la de 2025. Este tipo de dato caduca.

## 🔑 Resumen ultra-rápido

- 802.3ae 10 Gb; 802.4 bus; 802.5 anillo; 802.15 Bluetooth; 802.16 WiMAX.
- FF02::1 nodos; FF02::2 routers.
- UEFI = GPT + partición EFI. Fusor = calor y presión.
- Firma: integridad, autenticidad y no repudio. ARP: IP → MAC.
