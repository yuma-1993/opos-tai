<!-- Subredes, capas OSI, Java, SQL y seguridad | B4-T5, B4-T7, B3-T2 y B3-T3 -->
> [!abstract] Qué vas a leer
> La mitad del test es **cálculo de subredes** y capas **OSI**. Aquí tienes un método que sirve para todas, y luego lo demás.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Subredes: la tabla

| Prefijo | Máscara (último octeto) | Salto | Hosts útiles |
|---|---|---|---|
| /24 | 0 | 256 | 254 |
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | **248** | 8 | 6 |
| /30 | 252 | 4 | 2 |

**Hosts** = 2^(32 − prefijo) − 2. **Salto** = 256 − máscara.

> [!warning] Clave corregida
> El test daba 255.255.255.192 para un /29. Es **255.255.255.248**, como decía su propia explicación.

> [!example] 172.16.5.70/27
> Salto 32: 0, 32, **64**, 96. El 70 cae en la red **64**. *Broadcast* = siguiente red − 1 = **95**. Hosts: 65 a 94.

> [!example] 172.16.5.200/22
> El prefijo corta en el **tercer** octeto. Máscara 252, salto 4: 0, **4**, 8. Red **172.16.4.0** y *broadcast* 172.16.7.255.

| Necesito… | Prefijo |
|---|---|
| **6 subredes** de una /24 | 3 bits (8 subredes): **/27** |
| **50 hosts** | 62 caben: **/26** |
| **126 hosts** | **/25** |

Subredes = 2^(prefijo nuevo − viejo): de /24 a /26 salen 4; de /16 a /20, 16. **Superred**: 192.168.0.0/24 + 192.168.1.0/24 = **/23**.

## 2. Capas

| Capa OSI | Unidad | Aparato o protocolo |
|---|---|---|
| 6 Presentación | | Formatos, **cifrado** |
| 5 Sesión | | Abre y cierra sesiones |
| 4 **Transporte** | Segmento | TCP, UDP; fiabilidad extremo a extremo |
| 3 **Red** | Paquete | IP, **ICMP**; **router** |
| 2 **Enlace** | Trama | **ARP**, MAC; **switch**, puente |
| 1 **Física** | Bit | **Hub** |

TCP/IP tiene cuatro: acceso a red, internet, transporte y aplicación. **Socket** = IP + puerto.

## 3. Seguridad

- **Smurf**: `echo request` a la dirección de **difusión** con la IP de la **víctima** como origen. Se **amplifica** porque responden todos.
- **DoS**: dejar sin servicio. **Portal cautivo**: la web que sale antes de navegar.
- En HTTPS, el navegador usa la clave **pública** del certificado.
- **WPA** = *Wi-Fi Protected **Access***. Bluetooth: **802.15**.
- TIER I: 28,82 h al año; II, 22; III, 1,6; IV, 0,4.

## 4. Java y otros lenguajes

> [!example] Conversión a entero
> `(int)(272.895 - 0.9)` = `(int)271.995` = **271**: trunca, no redondea. En cambio `(int)272.895 - 0.9` = 272 − 0,9 = **271.1**: primero convierte y luego resta.

| Lenguaje | «Si no, si» |
|---|---|
| **Python** | `elif` |
| Java, C, C#, JavaScript | `else if` |
| **PHP** | `else if` y `elseif` |

`switch` clásico: `char`, `byte`, `short`, `int`; después se añadieron cadenas y enumerados. *Servlets*: **`HttpServletRequest`**.

## 5. Bases de datos

- ANSI/SPARC: **externo, conceptual e interno**. Independencia **lógica** y **física**.
- Orden de evaluación: `NOT`, `AND`, `OR`.
- Para el diseño **físico** hay que haber elegido el **SGBD**.
- En SQL Server, una **función** no modifica tablas; un **procedimiento**, sí.
- Dominio: valores posibles. Cardinalidad de un atributo: cuántos valores tiene.

> [!warning] Codd, clave corregida
> La clave primaria es cosa de la **regla 2** (acceso garantizado). La «regla 3: integridad de la clave» no existe: la 3 trata los **nulos**.

**CVS**: `annotate` dice quién cambió cada línea, `diff` compara y `release` indica que dejas de usar un módulo.

**Factory Method** evita que el cliente conozca la creación de objetos. **POP3** descarga; **IMAP** no.

## 🔑 Resumen ultra-rápido

- Salto = 256 − máscara. Hosts = 2^bits − 2. Broadcast = siguiente red − 1.
- /29 = 248, 6 hosts. /26 = 62. /27 = 30.
- ARP en enlace; ICMP en red. Router 3, switch 2, hub 1.
- `(int)` trunca. Python `elif`.
- ANSI: externo, conceptual e interno.
