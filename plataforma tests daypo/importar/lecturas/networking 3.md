<!-- El correo electrónico: agentes, protocolos y recorrido de un mensaje | B4-T3.1 Correo -->
> [!abstract] Qué vas a leer
> El recorrido de un correo desde que pulsas «Enviar» hasta que alguien lo lee: qué **agente** actúa en cada paso (**MUA, MSA, MTA, MDA, MAA**), con qué **protocolo** (SMTP, POP3, IMAP) y qué **programas** hacen cada papel. Además, la diferencia entre comunicación **síncrona**, **asíncrona** y en **tiempo real**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La base está en tu nota **B4-T3.1 Correo**.

## 1. El viaje de un mensaje

Ana (`ana@uno.es`) escribe a Luis (`luis@dos.es`):

| Paso | Quién | Qué hace | Protocolo |
|---|---|---|---|
| 1 | **MUA** de Ana (Thunderbird, Outlook) | Redacta y entrega el mensaje | **SMTP** |
| 2 | **MSA** de uno.es | Comprueba que Ana **puede enviar** | — |
| 3 | **MTA** de uno.es | Busca el servidor de dos.es (registro **MX** del DNS) y se lo manda | **SMTP** |
| 4 | **MTA** de dos.es | Lo recibe y lo pasa al repartidor | — |
| 5 | **MDA** de dos.es | Lo **guarda** en el buzón de Luis | — |
| 6 | **MAA** de dos.es | Lo **lee** del buzón cuando Luis se conecta | **IMAP** o **POP3** |
| 7 | **MUA** de Luis | Lo muestra | — |

> [!tip] Como el correo en papel
> **MUA** = tú con la carta. **MSA** = la ventanilla que la admite. **MTA** = los camiones entre ciudades. **MDA** = el cartero que la mete en el buzón. **MAA** = la llave con la que la sacas.

## 2. Las siglas

| Sigla | Significado | Palabra clave |
|---|---|---|
| **MUA** | Mail **User** Agent | El programa del usuario |
| **MSA** | Mail **Submission** Agent | Admite el envío |
| **MTA** | Mail **Transfer** Agent | Transporta entre servidores |
| **MDA** | Mail **Delivery** Agent | **Escribe** en el buzón |
| **MAA** | Mail **Access** Agent | **Lee** del buzón |

> [!important] MDA escribe, MAA lee
> Es la pareja que más se pregunta. *Delivery* = entregar = escribir. *Access* = acceder = leer. Los mensajes se guardan en un **almacenamiento** (sistema de ficheros en disco, o una base de datos).

**User agent** a secas es el **navegador web**: el programa que actúa en nombre del usuario.

## 3. Los protocolos

| Protocolo | Sirve para | Puerto | Con TLS |
|---|---|---|---|
| **SMTP** (*Simple Mail Transfer Protocol*) | **Enviar** y pasar entre servidores | **25** (entre MTA), **587** (del cliente al MSA) | **465** |
| **POP3** (*Post Office Protocol*) | **Descargar** | **110** | **995** |
| **IMAP** (*Internet Message Access Protocol*) | **Sincronizar**, dejando el correo en el servidor | **143** | **993** |

**POP3** baja los mensajes y, por defecto, los borra del servidor: va bien con un solo dispositivo. **IMAP** mantiene carpetas y estados en el servidor, así que el móvil y el ordenador ven lo mismo.

## 4. Qué programa hace cada papel

| Papel | Programas |
|---|---|
| **MTA** | **Sendmail, Postfix, qmail, Exim** |
| **MDA** | **Procmail, Maildrop**, Dovecot LDA |
| **MAA** (servidor IMAP/POP) | **Dovecot**, Courier, Cyrus, UW IMAP, Qpopper |
| **MUA** | **Thunderbird, Outlook, Apple Mail, Evolution, KMail, Sylpheed** y los webmail (SquirrelMail, Gmail) |
| **MSA** | Los mismos que el MTA (Postfix, Exim, Sendmail), en el puerto 587 |

> [!warning] Matiz sobre el test
> Coloca **Cyrus, Courier y Zimbra** entre los MTA. **Cyrus** es ante todo un servidor IMAP; **Courier** es una suite completa, y **Zimbra**, una solución de grupo que por dentro usa Postfix. Si cae en el examen, los MTA seguros son **Sendmail, Postfix, qmail y Exim**.

## 5. Síncrono, asíncrono y tiempo real

| Concepto | Pregunta que responde | Ejemplo |
|---|---|---|
| **Síncrono** | ¿**Espero** la respuesta para seguir? Sí | Llamada telefónica |
| **Asíncrono** | ¿Espero? **No**, sigo a lo mío | Correo electrónico |
| **Tiempo real** | ¿Llega **dentro del plazo** en que aún sirve? | Airbag, videollamada |

> [!important] Son cosas independientes
> - Una petición que tarda 200 segundos puede ser **síncrona**: lo es porque te quedas esperando, no porque sea rápida.
> - Un sensor puede mandar avisos **asíncronos** y cumplir **tiempo real**.
> - Tiempo real **no significa «muy rápido»**, sino **a tiempo**.

Y los usuarios de un sistema no siempre son personas: muchísimos correos los envían y los leen **procesos automáticos**.

Otras siglas del test: **HTTP** (*Hypertext Transfer Protocol*), **FTP** (*File Transfer Protocol*), **TCP** (*Transmission Control Protocol*) y **RTP** (*Real-time Transport Protocol*, voz y vídeo).

## 🔑 Resumen ultra-rápido

- Camino: **MUA → MSA → MTA → MTA → MDA → buzón → MAA → MUA**.
- **MDA escribe** en el buzón; **MAA lee**.
- **SMTP** envía (25, 587, 465). **POP3** descarga (110/995). **IMAP** sincroniza (143/993).
- El MTA de origen encuentra el de destino con el registro **MX** del DNS.
- MTA: Sendmail, Postfix, qmail, Exim. MDA: Procmail, Maildrop. IMAP/POP: Dovecot. MUA: Thunderbird, Outlook.
- *User agent* = navegador.
- Síncrono = espero; asíncrono = no espero; tiempo real = **dentro del plazo**, no «rapidísimo».
