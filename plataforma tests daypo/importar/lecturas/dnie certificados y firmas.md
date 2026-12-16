<!-- DNI electrónico, tipos de firma y certificados cualificados | B1-T6.1 Sociedad de la información (DNIe) y B1-T8 (firma) -->
> [!abstract] Qué vas a leer
> Tres capas que se apoyan una en otra: el **DNIe** como tarjeta (plazos, chip, zonas), los **certificados** que lleva dentro y los tipos de **firma electrónica** según eIDAS. Además, las diez cosas que debe llevar un **certificado cualificado**.

> [!warning] Parte del test está desfasada
> Se basa en el **RD 1553/2005, ya derogado**. Rige el **RD 255/2025**. Lo que ha cambiado está marcado abajo; para el examen, vale lo nuevo.

> [!note] De dónde sale cada cosa
> Los plazos salen de tu nota **B1-T6.1** (que cita el RD 255/2025 y la Ley 6/2020). El chip, eIDAS y las explicaciones son **conocimiento general** de Claude.

## 1. Las normas

| Norma | Regula |
|---|---|
| **Reglamento (UE) 910/2014 (eIDAS)** | Identificación electrónica y servicios de confianza en la UE |
| **Ley 6/2020** | Determinados aspectos de los servicios electrónicos de confianza, en España |
| **RD 255/2025** | El DNI (sustituye al RD 1553/2005) |

## 2. Los plazos

| Edad del titular | Validez del **DNI** |
|---|---|
| Menos de 5 años | **2 años** |
| De 5 a 30 | **5 años** |
| De 30 a 70 | **10 años** |
| 70 o más | **Más de 10 años**, con fecha. *Antes: «permanente»* |

> [!important] La tarjeta y los certificados caducan por separado
> - Certificados **del DNIe**: **2 años** (art. 11.3 RD 255/2025).
> - Certificados **cualificados** en general: **5 años** como máximo (art. 4 **Ley 6/2020**). El test lo atribuye a eIDAS, pero el límite está en la ley española.

## 3. Identificar, autenticar, autorizar

1. **Identificación**: digo quién soy.
2. **Autenticación**: lo **demuestro** (el DNIe y su PIN).
3. **Autorización**: el sistema me da **permisos**.

Las tres juntas son el ***login*** o acceso.

## 4. El chip

Datos del **DNIe 3.0** que pregunta el test: chip **SLE78CLFX408AP** de **Infineon**; **400 KB** de memoria flash; **8 KB** de RAM; **doble interfaz**, con contactos y sin ellos (**NFC**); librería **RSA**; certificación **Common Criteria EAL5+**.

### Las tres zonas

| Zona | Quién la lee | Qué hay |
|---|---|---|
| **Pública** | **Cualquiera**, sin restricciones | Certificado de la **CA intermedia**, claves **Diffie-Hellman**, certificado **de componente** |
| **Privada** | El ciudadano, **con su PIN** | Certificados de **firma** y de **autenticación** |
| **De seguridad** | El ciudadano, en los **Puntos de Actualización** | **Filiación**, **fotografía**, imagen de la **firma manuscrita** |

> [!tip] Para situar cada dato
> ¿Sirve para abrir el canal? → pública. ¿Es **mío para actuar** en Internet? → privada. ¿Son **mis datos personales**? → seguridad.

- **Claves del ciudadano**: cuatro RSA, pública y privada **de autenticación** y pública y privada **de firma**. Las privadas **nunca salen del chip**.
- **Datos de gestión**: traza de fabricación y número de serie del soporte.

### Los tres certificados

| Certificado | Para qué |
|---|---|
| **De componente** | Autentica **la tarjeta** y crea un canal cifrado con el lector (**CWA 14890**). No es accesible por PKCS#11 ni CSP |
| **De autenticación** | Demostrar **quién eres** en una sede |
| **De firma** | **Firmar**, con efecto de no repudio |

Los del ciudadano son **X.509 v3**.

## 5. Los tipos de firma (eIDAS)

| Firma | Requisitos | Efecto |
|---|---|---|
| **Electrónica** (simple) | Datos electrónicos asociados a otros, usados para firmar | No se le pueden negar efectos solo por ser electrónica |
| **Avanzada** | Vinculada al firmante de **manera única**, lo **identifica**, bajo su **control exclusivo** y **detecta cambios** posteriores | Más prueba |
| **Cualificada** | **Avanzada** + **certificado cualificado** + **dispositivo cualificado** de creación | **Equivale a la manuscrita** |

> [!tip] Suma, no memorices
> **Cualificada = avanzada + certificado cualificado + dispositivo cualificado.** El DNIe cumple las tres, así que firmar con él es firma cualificada.

> [!important] Dos clasificaciones distintas
> **Firmas** hay tres: simple, avanzada y cualificada. **Certificados** de firma, dos: simple y **cualificado**. No existe el «certificado avanzado».

**Firma o sello**: la firma es de una **persona física**; el sello, de una **persona jurídica**. Un certificado de firma vincula los datos de validación con una persona física y confirma su **nombre o seudónimo**.

**No repudio**: el firmante **no puede negar** que firmó, porque solo él controla su clave privada. El test lo explica como «garantía de que el documento se muestra antes de firmar»; eso es una medida que lo apoya, no su definición.

## 6. El certificado cualificado: diez datos (anexo I de eIDAS)

**Quién y qué**

1. Indicación de que es **cualificado**, al menos en formato automatizable.
2. El **prestador** que lo expide, con su **Estado miembro** (y, si es persona jurídica, nombre y número de registro).
3. Nombre del **firmante** o **seudónimo**, indicando claramente que lo es.
4. Datos de **validación** (la clave **pública**).
5. **Inicio y fin** de la validez.

**Cómo comprobarlo**

6. **Código de identidad** único para ese prestador.
7. Firma o sello **avanzado** del prestador.
8. Dónde obtener **gratis** el certificado que respalda esa firma.
9. Dónde consultar el **estado de validez**.
10. Si la clave privada está en un **dispositivo cualificado**, indicarlo.

> [!tip] Los cambiazos del test
> «Onerosamente» por **gratuitamente**; «simple» por **avanzado**; «puede repetirse» por **único**; clave **privada** por pública.

## 🔑 Resumen ultra-rápido

- Normas: **eIDAS** (910/2014), **Ley 6/2020**, **RD 255/2025** (deroga el 1553/2005).
- DNI: 2 / 5 / 10 / **más de 10** años (cortes en 5, 30 y 70). Certificados del DNIe: **2 años**. Cualificados: máximo **5**.
- Zonas: **pública** (canal), **privada** (certificados, con PIN), **seguridad** (filiación, foto, firma manuscrita).
- Certificados: componente (CWA 14890), autenticación y firma. X.509 v3, RSA.
- Firma: simple, avanzada, **cualificada = manuscrita** (avanzada + certificado + dispositivo cualificados).
- Firma = persona física; sello = jurídica.
