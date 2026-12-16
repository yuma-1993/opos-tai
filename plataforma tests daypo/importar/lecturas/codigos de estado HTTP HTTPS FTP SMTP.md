<!-- Códigos de respuesta de HTTP, FTP y SMTP | B4-T8 (códigos HTTP), B4-T7.2 (FTP) y B4-T3.1 (SMTP) -->
> [!abstract] Qué vas a leer
> Qué significa la **primera cifra** de los códigos de respuesta en **HTTP**, **FTP** y **SMTP**. Los tres usan tres cifras, pero **no significan lo mismo**: esa es toda la dificultad del test.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los códigos HTTP en **B4-T8**, apartado 3.

## 1. Los tres, en paralelo

| Cifra | **HTTP** | **FTP** | **SMTP** |
|---|---|---|---|
| **1xx** | **Informativo** | **Preliminar positiva**: empiezo, espera otra respuesta | No se usa en la práctica |
| **2xx** | **Éxito** | **Terminación positiva**: hecho | **Positiva**: hecho |
| **3xx** | **Redirección** | **Intermedia positiva**: bien, **dame más datos** | **Intermedia positiva**: bien, **dame más datos** |
| **4xx** | **Error del cliente** | **Negativa transitoria**: inténtalo luego | **Negativa transitoria**: inténtalo luego |
| **5xx** | **Error del servidor** | **Negativa permanente**: no insistas | **Negativa permanente**: no insistas |

> [!important] La diferencia clave
> En HTTP, 4 y 5 dicen **de quién es la culpa**: cliente o servidor. En FTP y SMTP dicen **si tiene arreglo**: **4 = temporal**, **5 = definitivo**.

> [!tip] Y el 3
> En HTTP te mandan **a otro sitio**. En FTP y SMTP te piden **que sigas**: das el usuario y te contestan 331, «ahora la contraseña».

## 2. HTTP: los que más caen

| Código | Nombre | Cuándo |
|---|---|---|
| **100** | Continue | Sigue enviando |
| **101** | Switching Protocols | Cambio a WebSocket |
| **200** | OK | Todo bien |
| **201** | Created | Recurso creado (POST) |
| **204** | No Content | Bien, pero sin cuerpo (DELETE) |
| **301** | Moved Permanently | Cambió de URL **para siempre** |
| **302** | Found | Cambió **temporalmente** |
| **304** | Not Modified | Usa tu **caché** |
| **307 / 308** | Temporary / Permanent Redirect | Como 302 / 301, **sin cambiar el método** |
| **400** | Bad Request | Petición mal formada |
| **401** | Unauthorized | **No te has autenticado** |
| **403** | Forbidden | Sé quién eres y **no puedes** |
| **404** | Not Found | No existe |
| **405** | Method Not Allowed | Ese método no vale aquí |
| **418** | I'm a teapot | Broma del 1 de abril de 1998 |
| **429** | Too Many Requests | Demasiadas peticiones |
| **500** | Internal Server Error | Falló el servidor |
| **502** | Bad Gateway | El proxy recibió una respuesta **inválida** |
| **503** | Service Unavailable | Saturado o en mantenimiento |
| **504** | Gateway Timeout | El proxy **no recibió** respuesta a tiempo |

> [!tip] 401 y 403
> **401** = enseña el carné. **403** = lo he visto y no entras.

HTTPS usa **los mismos códigos**: solo añade TLS por debajo.

## 3. FTP

| Código | Significado |
|---|---|
| **150** | Abro la conexión de datos |
| **220** | Servicio listo |
| **226** | Transferencia completada |
| **230** | Usuario dentro |
| **331** | Usuario correcto, **falta la contraseña** |
| **425** | No puedo abrir la conexión de datos |
| **530** | No has iniciado sesión |
| **550** | Archivo no disponible |

## 4. SMTP

| Código | Significado |
|---|---|
| **220** | Servidor listo |
| **221** | Cierro la conexión |
| **250** | Acción completada |
| **354** | Empieza a escribir el mensaje (tras DATA) |
| **421** | Servicio no disponible ahora |
| **450** | Buzón ocupado (temporal; típico del *greylisting*) |
| **550** | El buzón **no existe** o se rechaza |

> [!example] Una conversación SMTP
> `220` listo → `HELO` → `250` → `MAIL FROM` → `250` → `RCPT TO` → `250` → `DATA` → **`354`** adelante → mensaje y un punto → `250` aceptado → `QUIT` → `221`.

## 🔑 Resumen ultra-rápido

- **HTTP**: 1 informa, 2 éxito, 3 redirige, 4 culpa del **cliente**, 5 culpa del **servidor**.
- **FTP y SMTP**: 2 hecho, 3 **faltan datos**, 4 fallo **temporal**, 5 fallo **permanente**. FTP añade 1 = preliminar.
- 301 permanente, 302 temporal, 304 caché. 401 sin autenticar, 403 prohibido, 404 no existe. 500, 502, 503, 504.
- FTP **331** = falta contraseña; **226** = transferido. SMTP **354** = escribe el mensaje; **250** = OK; **550** = no existe.
