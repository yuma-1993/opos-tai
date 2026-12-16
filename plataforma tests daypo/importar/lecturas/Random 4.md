<!-- MIME, criptografía, Codd, .NET y aislamiento | B4-T7, B4-T6, B3-T3 y B3-T5.3 | Random 4... -->
> [!abstract] Qué vas a leer
> Dos tercios del test son **correo (MIME)** y **criptografía asimétrica**. El resto: reglas de Codd, *triggers*, .NET y niveles de aislamiento.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. MIME

SMTP solo llevaba texto **ASCII**. **MIME** (*Multipurpose Internet Mail Extensions*) permite tildes, HTML y adjuntos.

| Cabecera | Dice |
|---|---|
| `Content-Type` | **Qué** es |
| `Content-Transfer-Encoding` | **Cómo** va codificado |
| `Content-Disposition` | **Qué hacer**: mostrarlo o tratarlo como adjunto |

| Tipo | Para |
|---|---|
| `text/plain`, `text/html`, `text/css` | Texto, HTML, CSS |
| `application/json`, `/pdf`, `/xml` | JSON, PDF, XML |
| `image/png`, `image/jpeg` | Imágenes |
| `multipart/mixed` | Varias partes **independientes** |
| `multipart/form-data` | Formularios con **archivos** |
| `application/octet-stream` | Binario sin especificar: se descarga |

**Base64** codifica binarios. **Quoted-printable** va mejor con texto casi ASCII y respeta el límite de línea de SMTP (998 caracteres).

> [!note] JavaScript
> El test da `application/javascript`. Desde el RFC 9239 (2022) el recomendado es **`text/javascript`**.

**S/MIME** añade **cifrado y firma**, y necesita un certificado **X.509**.

## 2. Qué clave uso

| Quiero… | Uso | Lo deshace |
|---|---|---|
| **Secreto** | **Pública del receptor** | Su privada |
| **Firmar** | **Mi privada** | Mi pública, cualquiera |

> [!tip] Regla
> Para **ti**, con la **tuya** pública. **Mío**, con la **mía** privada.

Firmar = hash + mi privada. Da **autenticidad, integridad y no repudio**, pero **no confidencialidad**. Orden completo: firmar y luego cifrar.

## 3. Cifrado híbrido

Lo asimétrico es **lento**, así que solo se usa para acordar una **clave de sesión**; los datos van con cifrado **simétrico** (AES). Es lo que hace HTTPS.

- **PFS** (secreto perfecto hacia delante): claves **efímeras**. Si roban una, solo cae esa sesión.
- **Diffie-Hellman**: acuerda una clave por un canal inseguro. Se basa en el **logaritmo discreto**; RSA, en **factorizar**.
- ***Harvest now, decrypt later***: guardar hoy lo cifrado para romperlo con un ordenador cuántico.
- ***Man-in-the-middle***: cambiar las claves públicas por otras. Lo evitan los **certificados**.

> [!warning] ECC y RSA, clave corregida
> ECC de **256** bits equivale a RSA de unos **3072**. El test daba por cierto que «RSA-1024 ya equivale a ECC-256», y es **falso**. La respuesta buena es que RSA sigue en uso por **implantación y madurez**.

## 4. Revocación

| | CRL | OCSP |
|---|---|---|
| Qué es | **Lista** completa de revocados | Consulta de **un** certificado |
| Cuándo | Se descarga cada cierto tiempo | **En el momento** |

Una firma **anterior** a la revocación puede seguir siendo válida si hay **sello de tiempo** que lo demuestre.

## 5. Bases de datos

- **Codd 2**, acceso garantizado: tabla + columna + **clave primaria**.
- `BEFORE` valida; `AFTER` audita. `FOR EACH ROW` por fila; `FOR EACH STATEMENT` una vez.
- Lo no repetible lo evita **`REPEATABLE READ`**; los fantasmas, **`SERIALIZABLE`**.
- Dependencia en **existencia**: la débil se identifica sola. En **identificación**: necesita la clave de la fuerte.

## 6. Programación

- .NET: el **CLR** ejecuta; los **espacios de nombres** agrupan tipos.
- Python no es ideal para rendimiento extremo o tiempo real.
- WCAG: 4 **principios** → pautas → **criterios** → técnicas suficientes y recomendables.
- WSDL describe operaciones; **no** aloja el servicio.

## 🔑 Resumen ultra-rápido

- `Content-Type` qué, `Transfer-Encoding` cómo, `Disposition` adjunto.
- Secreto: pública del receptor. Firma: mi privada.
- Híbrido: asimétrico para la clave, AES para los datos.
- RSA factoriza; DH logaritmo discreto; ECC-256 ≈ RSA-3072.
- CRL lista; OCSP consulta.
