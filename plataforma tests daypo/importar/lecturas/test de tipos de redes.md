<!-- Tipos de redes, jerarquía de switches y conceptos básicos | B4-T10 Redes LAN, B4-T7.2 y B4-T9 (VPN) -->
> [!abstract] Qué vas a leer
> El vocabulario básico de redes: los nombres según **tamaño** (PAN, LAN, WAN…), la **jerarquía de switches**, las **VPN**, los protocolos y siglas del día a día y unas pocas preguntas de hardware.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes las redes en **B4-T10**, los protocolos en **B4-T7.2** y las VPN en **B4-T9**. La lectura de **networking 0** trata lo mismo con más detalle.

## 1. Las redes, de menor a mayor

| Sigla | Significado | Alcance | Ejemplo |
|---|---|---|---|
| **BAN** | *Body* | El **cuerpo** | Reloj, pulsómetro |
| **PAN** | *Personal* | Tu espacio, cerca de 1 m | Móvil y auriculares **Bluetooth** |
| **LAN** | *Local* | Casa, oficina, edificio | **Ethernet** |
| **WLAN** | *Wireless LAN* | Como la LAN, **sin cables** | **Wi-Fi** |
| **CAN** | *Campus* | Varios edificios **propios** | Universidad, base militar |
| **MAN** | *Metropolitan* | Barrio o ciudad | Fibra municipal |
| **WAN** | *Wide* | País, continente | Red de un operador |
| **GAN** | *Global* | El mundo | Internet, satélites |

Y las que no van por tamaño:

| Sigla | Qué es |
|---|---|
| **VLAN** | LAN **lógica**: divide una red física en varias aisladas |
| **SAN** | *Storage Area Network*: red **dedicada a discos** |
| **VPN** | Red privada **sobre** una pública, cifrada |
| **EPN** | *Enterprise Private Network*: une las **sedes** de una empresa |
| **SOHO** | *Small Office / Home Office* |

> [!tip] El orden
> **B P L C M W G**: cuerpo, persona, local, campus, metrópoli, amplia, global.

### Dos VPN

- **Acceso remoto**: un **trabajador** se conecta a la empresa desde casa.
- **Sitio a sitio** (*site-to-site*): une **dos sedes** de forma permanente, de router a router.

## 2. La jerarquía de switches

| Capa | Misión | Palabras clave |
|---|---|---|
| **Núcleo** (*core*) | Transportar **rápido** entre zonas y hacia el exterior | Velocidad, alta disponibilidad |
| **Distribución** | **Políticas**: enrutar entre VLAN, filtrar, QoS | Control |
| **Acceso** | Conectar los **equipos finales** y los puntos de acceso | Usuarios |

En redes pequeñas, núcleo y distribución se unen: ***collapsed core***.

## 3. OSI y TCP/IP

| OSI | TCP/IP |
|---|---|
| 7 Aplicación, 6 Presentación, 5 Sesión | 4 **Aplicación** |
| 4 Transporte | 3 **Transporte** |
| 3 Red | 2 **Internet** |
| 2 Enlace, 1 Física | 1 **Acceso a la red** |

**OSI** = *Open Systems Interconnection*.

## 4. Protocolos y siglas

| Sigla | Para qué |
|---|---|
| **ARP** | De **IP** a **MAC**, en la LAN |
| **DNS** | De **nombre** a IP, y al revés |
| **DHCP** | Da la configuración de red **automáticamente** |
| **Telnet** / **SSH** | Terminal remota **sin cifrar** / **cifrada** |
| **SMTP** | **Enviar** correo |
| **FTP** | Transferir archivos |
| **HTTP** / **HTTPS** | Web sin cifrar / sobre **TLS** |
| **ISP** | Proveedor de Internet |
| **CDN** | *Content Delivery Network*: copias del contenido **cerca del usuario** para reducir el retardo |

| | **MAC** | **IP** |
|---|---|---|
| Tipo | Física, de la tarjeta (**NIC**) | Lógica |
| ¿Cambia? | Normalmente no | Con facilidad |

### Retardo y ancho de banda

- **Retardo** o latencia: cuánto **tarda** un paquete. Se mide en **segundos** (en la práctica, ms). Si es alto: ***lag***.
- **Ancho de banda**: cuánto **cabe** por segundo. Se mide en **bps**.

> [!example] Son independientes
> Un camión lleno de discos duros tiene un ancho de banda enorme y un retardo pésimo.

## 5. Hardware suelto

- **RJ45**: el conector de plástico de 8 pines del cable Ethernet. El test llama **RJ49** al metálico (blindado).

> [!note] Matiz
> En la práctica, al conector metálico se le llama **RJ45 apantallado** (STP o FTP). RJ49 es una denominación poco usada.

- **NVMe** (*Non-Volatile Memory Express*): **protocolo** para SSD sobre **PCIe** (*Peripheral Component Interconnect Express*). **M.2 y U.2 son formatos**, no protocolos.
- **Volátil**: solo la **RAM**. No volátiles: HDD, SSD, ROM, CD, DVD, Blu-ray, pendrive (memoria **flash**).
- **Periféricos de entrada y salida a la vez**: **pantalla táctil** e **impresora multifunción**.
- **IrDA** (*Infrared Data Association*): infrarrojos, con visión directa y unos **5 a 60 cm** según el test. El alcance nominal del estándar llega a 1 m.

## 🔑 Resumen ultra-rápido

- BAN < PAN < LAN < CAN < MAN < WAN < GAN. WLAN = Wi-Fi; PAN = Bluetooth.
- VLAN = división lógica; SAN = almacenamiento; EPN = sedes de empresa.
- VPN: **acceso remoto** (persona) o **sitio a sitio** (sedes).
- Switches: **núcleo** (velocidad), **distribución** (políticas), **acceso** (usuarios).
- Retardo en segundos, ancho de banda en bps. **CDN** acerca el contenido.
- NVMe es protocolo; M.2 y U.2, formatos. PCIe = *Peripheral Component Interconnect Express*.
