<!-- Certificados, MIME, encapsulamiento y disparadores | B4-T7, B3-T2 y B3-T3 -->
> [!abstract] Qué vas a leer
> Los últimos fallos: la mitad son de **certificados y correo seguro**, y el resto, de programación, SQL y redes.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Certificados

Un **certificado digital** une una **identidad** con su clave **pública** y lo firma una autoridad (CA). La **privada** nunca va dentro.

> [!important] Si cae la CA
> El navegador comprueba los certificados con la clave de la CA. Quien controle esa clave puede **emitir certificados falsos** que parecerán válidos: se rompe toda la cadena de confianza.

> [!warning] Matiz al enunciado
> El test habla de que se comprometa la clave **pública** de la CA. La pública la conoce todo el mundo: lo grave es que roben la **privada**, o que te cuelen una pública falsa en el almacén de confianza.

## 2. Mensaje firmado y cifrado

| Quién | Orden |
|---|---|
| **Emisor** | **Firma** (su privada) → **cifra** (pública del receptor) |
| **Receptor** | **Descifra** (su privada) → **comprueba** la firma (pública del emisor) |

> [!tip] El sobre
> Primero firmas la carta y luego cierras el sobre. Quien la recibe abre el sobre y después mira la firma.

## 3. MIME y S/MIME

| | MIME | S/MIME |
|---|---|---|
| Qué da | **Formato**: adjuntos, tildes, HTML | Formato + **cifrado y firma** |
| ¿Certificado? | **No** | **Sí** |

Tipos que se preguntan: `text/css` para hojas de estilo, `text/html`, `application/pdf`, `image/png`.

## 4. Programación

| Modificador | Visible desde |
|---|---|
| `public` | Cualquier sitio |
| `protected` | El paquete y las **subclases** |
| *default* (sin nada) | El **paquete** |
| `private` | Solo la **clase** |

> [!important] Los intrusos
> `static` y `abstract` **no** son de acceso: dicen cómo es el miembro, no quién lo ve.

**Sobrecarga**: varias funciones con el **mismo nombre** y **distintos parámetros** (número, tipo u orden). Cambiar solo el tipo devuelto no vale. No la confundas con **sobrescribir** (*override*), que es redefinir un método heredado.

## 5. Un disparador en SQL estándar

`CREATE TRIGGER Validar_salario BEFORE UPDATE OF Salario ON Empleados …`

| Pieza | Por qué |
|---|---|
| `BEFORE` | **Validar** es antes de guardar |
| `UPDATE OF Salario` | Solo si cambia **esa columna** |
| `ON Empleados` | La tabla |

## 6. Dos sueltas

- **Título V** de la Constitución: «De las relaciones entre el Gobierno y las Cortes Generales» (108 a 116).
- **Principio extremo a extremo**: la inteligencia está en los equipos finales; los **routers** solo **transportan** paquetes, sin mirar su contenido.

## 🔑 Resumen ultra-rápido

- Certificado = identidad + clave **pública**, firmado por una CA.
- Emisor firma y cifra; receptor descifra y comprueba.
- MIME sin certificado; S/MIME con él. CSS: `text/css`.
- Acceso: `public`, `protected`, *default* y `private`.
- Validar = `BEFORE UPDATE OF columna ON tabla`.
