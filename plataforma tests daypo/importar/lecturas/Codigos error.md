<!-- Los códigos de estado HTTP de la 1xx a la 5xx | B3-T6 y B3-T7 -->
> [!abstract] Qué vas a leer
> Los **códigos de estado HTTP** que pregunta el test, familia a familia. La primera cifra ya te dice quién tiene que hacer algo: seguir, nada, ir a otra URL, corregir la petición o arreglar el servidor.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. La primera cifra

| Familia | Significado | En una frase |
|---|---|---|
| **1xx** | Informativo | «Sigue, voy bien» |
| **2xx** | Éxito | «Hecho» |
| **3xx** | Redirección | «Está en otro sitio» |
| **4xx** | Error del **cliente** | «Lo has pedido mal» |
| **5xx** | Error del **servidor** | «He fallado yo» |

> [!tip] Truco
> 4 = la culpa es de **quien pide**. 5 = la culpa es de **quien sirve**.

## 2. 1xx: informativos

| Código | Nombre | Qué dice |
|---|---|---|
| 100 | Continue | Continúa enviando la petición |
| 101 | Switching Protocols | Cambio de protocolo (por ejemplo, a **WebSocket**) |
| 102 | Processing | Se está procesando |
| 103 | Early Hints | Adelanta cabeceras para precargar recursos |

## 3. 2xx: éxito

| Código | Nombre | Cuándo |
|---|---|---|
| 200 | OK | Petición correcta |
| 201 | Created | Recurso **creado** (típico de POST) |
| 202 | Accepted | Aceptada, pero se procesará **después** |
| 204 | No Content | Correcta, **sin cuerpo** en la respuesta |
| 206 | Partial Content | Solo una parte (descargas por **rangos**) |

> [!important] 200, 201, 202 y 204
> **200** hecho y te lo devuelvo. **201** creado. **202** lo haré luego. **204** hecho, pero no hay nada que enseñarte.

## 4. 3xx: redirecciones

| Código | Nombre | ¿Permanente? | ¿Mantiene el método? |
|---|---|---|---|
| 301 | Moved Permanently | Sí | No garantizado |
| 302 | Found | No | No garantizado |
| 303 | See Other | No | Pasa a **GET** (tras un POST) |
| 304 | Not Modified | — | Usa la copia en **caché** |
| 307 | Temporary Redirect | No | **Sí** |
| 308 | Permanent Redirect | Sí | **Sí** |

> [!tip] Las parejas
> 301 y **308** son permanentes; 302 y **307** son temporales. Los que acaban en 7 y 8 son los «estrictos»: no dejan cambiar el método.

## 5. 4xx: error del cliente

| Código | Nombre | Qué pasa |
|---|---|---|
| 400 | Bad Request | Petición mal formada |
| 401 | Unauthorized | Falta **autenticarse** |
| 403 | Forbidden | Sé quién eres, pero **no tienes permiso** |
| 404 | Not Found | El recurso no existe |
| 405 | Method Not Allowed | Método no permitido en ese recurso |
| 429 | Too Many Requests | Demasiadas peticiones (*rate limit*) |

> [!important] 401 frente a 403
> **401**: no te has identificado (el nombre engaña, dice *Unauthorized*). **403**: identificado o no, no puedes pasar. Es como la puerta de un edificio: 401 es «enséñeme el carné»; 403 es «con este carné no entra».

## 6. 5xx: error del servidor

| Código | Nombre | Qué pasa |
|---|---|---|
| 500 | Internal Server Error | Error genérico |
| 501 | Not Implemented | El servidor no soporta esa función |
| 502 | Bad Gateway | El proxy recibió una respuesta **inválida** del servidor de detrás |
| 503 | Service Unavailable | Sobrecarga o mantenimiento |
| 504 | Gateway Timeout | El servidor de detrás **no contestó a tiempo** |
| 505 | HTTP Version Not Supported | Versión de HTTP no soportada |

> [!warning] Parejas que se confunden
> **405 y 501**: en 405 el servidor conoce el método, pero ese recurso no lo admite; en 501 el servidor ni siquiera lo implementa. **502 y 504**: mala respuesta frente a ninguna respuesta.

## 🔑 Resumen ultra-rápido

- 1 informa, 2 éxito, 3 redirige, 4 cliente, 5 servidor.
- 101 cambio de protocolo. 201 creado. 202 luego. 204 sin cuerpo. 206 rangos.
- 301/308 permanentes; 302/307 temporales; 303 va a GET; 304 caché.
- 401 falta autenticación; 403 falta permiso; 405 método; 429 demasiadas.
- 500 genérico; 501 no implementado; 502 mala respuesta; 503 caído; 504 sin respuesta; 505 versión.
