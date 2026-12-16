<!-- Tablas hash, AH, RAM-CMOS, VPN y servicios web | B2-T3, B4-T7 y B3-T6 -->
> [!abstract] Qué vas a leer
> Diez fallos de temas distintos. Cada apartado es corto y va a la **idea que evita repetir el error**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Tablas hash

| Técnica | Dónde va lo que colisiona |
|---|---|
| **Direccionamiento abierto** | En **otra casilla** del array principal |
| **Encadenamiento separado** | En una **lista externa** |

**Sondeo lineal**: se prueba la posición actual **más un incremento constante**, normalmente 1. La búsqueda promedio es **O(1)**.

## 2. AH en modo transporte

**AH** (*Authentication Header*) firma también la **cabecera IP**. Si un router con **NAT** cambia la dirección, la comprobación falla: por eso «las direcciones IP **no pueden ser traducidas**».

| | AH | ESP |
|---|---|---|
| Cifra | **No** | **Sí** |
| Integridad y autenticación | Sí, incluida la cabecera IP | Sí, solo de lo suyo |
| Con NAT | **Incompatible** | Funciona con *NAT traversal* |

> [!tip] Precinto
> AH es un precinto que abarca también la **etiqueta** del paquete. Si Correos cambia la etiqueta, el precinto se rompe.

## 3. RAM-CMOS

Pequeña memoria que guarda la **configuración** del sistema: fecha, velocidad de buses, discos. Es volátil, pero la mantiene viva la **pila** de la placa.

## 4. VPN de nivel de enlace

| Protocolo | De quién |
|---|---|
| **PPTP** | Microsoft (TCP 1723 y GRE) |
| **L2F** | Cisco |
| **L2TP** | Unión de los dos anteriores |

> [!warning] El inventado
> «**P2TP**, *Point Two Tunneling Protocol*» **no existe**. Se parece a PPTP a propósito. El test también escribe «L2L» donde quiere decir L2F.

## 5. Servicios web

| Pieza | Papel |
|---|---|
| **SOAP** | Protocolo de **mensajes** en XML |
| **WSDL** | **Describe** qué hace el servicio y cómo llamarlo |
| **UDDI** | **Directorio** donde se publican y se buscan |
| **Tim Berners-Lee** | Creador de la WWW y fundador del W3C |

> [!example] El restaurante
> UDDI es la guía de restaurantes, WSDL es la carta y SOAP es la comanda que va a cocina.

## 6. Dos de derecho

- **Avocar**: el **Consejo de Ministros** puede quedarse un asunto de una Comisión Delegada, a propuesta del **Presidente del Gobierno** (Ley 50/1997).
- **Senadores de las comunidades** (art. 69.5): **1** y otro más **por cada millón** de habitantes.

> [!tip] Avocar y delegar
> **Delegar** baja el asunto; **avocar** lo sube.

## 🔑 Resumen ultra-rápido

- Abierto: mismo array. Encadenamiento: lista externa. Lineal: +1.
- AH protege la IP → no admite NAT. ESP cifra.
- RAM-CMOS: configuración, con pila.
- PPTP, L2F y L2TP existen; P2TP no.
- SOAP mensaje, WSDL describe, UDDI directorio.
