<!-- Asignación DHCP, puertos, cabeceras IP y RFC | B4-T5 y B4-T7 -->
> [!abstract] Qué vas a leer
> **Números de red**: qué tipo de asignación hace DHCP, puertos, tamaños de cabecera, MTU y los **RFC** de los protocolos, con su versión actual.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Tres formas de asignar una IP (según el test)

| Tipo | ¿Caduca? | ¿Se puede liberar? |
|---|---|---|
| **Dinámica** | **Sí** | Sí |
| **Permanente** (automática) | No | **Sí** |
| **Estática** (manual) | No | **No** |

> [!tip] Vivienda
> Dinámica es alquiler por meses; permanente, alquiler indefinido; estática, en propiedad.

## 2. Puertos

| Puerto | Servicio | | Puerto | Servicio |
|---|---|---|---|---|
| 23 | Telnet | | 995 | POP3 seguro |
| 25 | SMTP | | 1512 | WINS |
| 79 | Finger | | 1521 | Oracle |
| 389 | LDAP | | 3306 | MySQL |
| 587 | SMTP con STARTTLS | | 5432 | PostgreSQL |
| 636 | LDAPS | | 9418 | Git |
| 993 | IMAP seguro | | 27017 | MongoDB |

> [!tip] Seguros
> LDAP 389 → **636**. IMAP 143 → **993**. POP3 110 → **995**.

## 3. IPv4 e IPv6 en números

| | IPv4 | IPv6 |
|---|---|---|
| Cabecera | Mínimo **20** bytes, máximo 60 | Fija de **40** bytes |
| «MTU mínima» | **576** bytes | **1280** bytes |

> [!note] Matiz del 576
> En IPv4, 576 es el datagrama que todo equipo debe ser capaz de **recibir**. La MTU mínima estricta del enlace es 68. En los tests se usa 576.

## 4. Los RFC

| Protocolo | RFC clásico | RFC vigente |
|---|---|---|
| **UDP** | **768** | 768 |
| **IPv4** | **791** | 791 |
| **ICMP** | 792 | 792 |
| **TCP** | 793 | **9293** (2022) |
| **IPv6** | 2460 | **8200** (2017) |
| **HTTP/1.1** | 2616 | **9110** y **9112** (2022) |

> [!warning] Errata del test
> Empareja IPv6 con el RFC **792**. Ese es **ICMP**. El de IPv6 es el 2460, sustituido por el **8200**.

> [!tip] Secuencia 1981
> 791 IP, 792 ICMP, 793 TCP: seguidos, de abajo arriba.

## 5. Normas

**ISO 19005** PDF/A · **ISO 9075** SQL · **TIA-942** centros de datos.

## 6. Dos sueltas

- **Bluetooth**: canales de **2402 a 2480 MHz**, en la banda de 2,4 GHz.
- **Natural join** en álgebra relacional: **producto cartesiano → selección → proyección**. Se combinan todas, se quedan las que coinciden y se quita la columna repetida.

## 🔑 Resumen ultra-rápido

- Dinámica caduca; permanente no; estática no se libera.
- Cabecera: IPv4 20 a 60; IPv6 40 fija. MTU: 576 y 1280.
- UDP 768, IP 791, ICMP 792, TCP 793 (9293), IPv6 2460 (8200), HTTP 2616 (9110).
- 27017 MongoDB, 5432 PostgreSQL, 3306 MySQL, 1521 Oracle.
