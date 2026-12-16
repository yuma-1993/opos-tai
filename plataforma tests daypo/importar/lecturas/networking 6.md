<!-- Criptografía, hash, firma, TLS y certificados | B4-T8 HTTP, SSL y TLS (apartados 5 a 9) y B1-T8 (ENS) -->
> [!abstract] Qué vas a leer
> Es el test más completo de **criptografía**: simétrica y asimétrica, quién usa qué clave, **hash** y **firma**, **Diffie-Hellman**, **RSA** y **curva elíptica**; después, cómo lo combina todo **TLS**, y por último los **certificados X.509** con sus formatos (DER, PEM, PKCS).

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La base está en tu nota **B4-T8** (apartados 5 a 9); las dimensiones de seguridad, en **B1-T8** (ENS).

## 1. Simétrico y asimétrico

| | **Simétrico** (clave **secreta**) | **Asimétrico** (clave **pública**) |
|---|---|---|
| Claves | **Una**, compartida por los dos | **Dos por usuario**: pública y privada |
| Velocidad | **Rápido**: grandes volúmenes | **Lento**: datos pequeños |
| Fuerza a igual longitud | **Mayor** | Menor (AES-128 ≈ RSA de 3072 bits) |
| Punto débil | **Hacer llegar la clave** sin que la roben | Hay que saber de quién es cada clave pública |
| Claves para *n* usuarios | **n·(n − 1)/2** | **2·n** |

> [!example] Un millón de usuarios
> Simétrico: 1.000.000 × 999.999 / 2 = **499.999.500.000** claves. Asimétrico: **2.000.000**. La primera fórmula es la misma que la de los cables de una **malla completa** (*full mesh*).

El cifrado se apoya en dos principios de **Claude Shannon**, padre de la teoría de la información: **confusión** (ocultar la relación entre clave y texto cifrado) y **difusión** (que un cambio pequeño se reparta por todo el resultado). A mayor longitud de clave, mayor fortaleza.

**De bloque o de flujo.** El de **bloque** cifra trozos de tamaño fijo (AES, 128 bits). El de **flujo** cifra bit a bit o byte a byte (**ChaCha20**, RC4).

> [!tip] Passphrase
> Una **frase de paso** («el perrito comía comida rica») suele ser más larga que una contraseña y más fácil de recordar. La longitud pesa más que los símbolos raros.

## 2. Qué clave se usa en cada caso

Es la pregunta que más se repite:

| Quiero… | El emisor usa | El receptor usa |
|---|---|---|
| **Confidencialidad** (secreto) | La **pública del receptor** | Su **privada** |
| **Firma** | **Su privada** (la del emisor) | La **pública del emisor** |

> [!tip] Cómo razonarlo
> - **Secreto**: solo debe abrirlo el receptor → hace falta algo que **solo él tiene**, su privada. Las claves del emisor no intervienen.
> - **Firma**: solo pudo hacerla el emisor → se hace con **su** privada. Cualquiera la comprueba con su pública.
> - La **privada no se da nunca a nadie**.

## 3. Hash y firma digital

Un **hash** (resumen) convierte una entrada de cualquier tamaño en una cadena de **longitud fija**. No es un cifrado: no tiene clave ni vuelta atrás. Propiedades:

- **Determinista**: la misma entrada da siempre el mismo hash.
- **Eficiente**: rápido de calcular.
- **Resistente a preimágenes**: del hash no se puede volver a la entrada.
- **Resistente a colisiones**: es inviable encontrar dos entradas con el mismo hash.
- **Efecto avalancha**: cambiar una letra cambia todo el hash.

**Firmar** un mensaje:

1. El emisor calcula el **hash** del mensaje.
2. Aplica **su clave privada** a ese hash: eso es la firma.
3. Envía el mensaje y la firma.
4. El receptor calcula el hash por su cuenta y lo compara con el que recupera con la **pública del emisor**.

La firma da **integridad**, **autenticidad** y **no repudio**. **No da confidencialidad**: si además se quiere secreto, se cifra aparte con la pública del receptor.

## 4. Los algoritmos asimétricos

| Algoritmo | Año | Se basa en | ¿Cifra? | ¿Firma? |
|---|---|---|---|---|
| **Diffie-Hellman** | 1976 | **Logaritmo discreto** | No | No: solo **acuerda una clave** por un canal inseguro |
| **RSA** (Rivest, Shamir, Adleman) | 1977 | **Factorizar** números grandes | **Sí** | **Sí** |
| **DSA** (*Digital Signature Algorithm*) | 1991 | Logaritmo discreto | **No** | **Sí** |
| **ECC** (*Elliptic Curve Cryptography*) | 1985 | Logaritmo discreto en curvas elípticas | Sí, combinado (ECIES) | Sí (**ECDSA**) |

- **DH** fue la primera idea pública de clave asimétrica; **RSA**, el primer sistema **práctico y general**.
- **DSA frente a RSA**: DSA crea firmas **más rápido** y las verifica **más lento**. RSA, al revés.
- **ECC** da la misma seguridad con claves mucho más cortas: 256 bits ≈ RSA de 3072. Por eso es más rápida.
- El **algoritmo de Shor** (**Peter Shor**, 1994), en un ordenador cuántico suficientemente grande, rompería RSA, DSA, DH **y también ECC**.

> [!note] Actualización
> El NIST ya no aprueba **DSA** para crear firmas nuevas (FIPS 186-5, 2023). En 2024 publicó los primeros estándares **poscuánticos**: ML-KEM (FIPS 203), ML-DSA (204) y SLH-DSA (205).

La guía del CCN sobre criptografía en el ENS es la **CCN-STIC 807, «Criptología de empleo en el ENS»**.

## 5. TLS: las dos criptografías juntas

**TLS** (*Transport Layer Security*) sustituyó a **SSL** (*Secure Sockets Layer*), que está roto y no se debe negociar, ni siquiera en su versión 3.0. La última versión es **TLS 1.3**. La idea es usar **asimétrica para empezar** y **simétrica para lo demás**, porque es rápida.

### Las fases

1. **Negociar** los algoritmos (*handshake*).
2. **Autenticar** con certificados (casi siempre, solo al servidor).
3. Acordar la **clave simétrica**.
4. **Cifrar** el tráfico con cifrado simétrico.
5. **Cerrar** la sesión.

| Subprotocolo | Qué hace |
|---|---|
| **TLS Handshake Protocol** | Negocia algoritmos, autentica e intercambia las claves |
| **TLS Record Protocol** | Transporta los datos ya protegidos: confidencialidad e integridad |

- El ***master secret*** **no es** la clave con la que se cifra: de él se **derivan** las claves de sesión. Algunas preguntas del test lo simplifican y otra lo matiza bien.
- **PFS** (*Perfect Forward Secrecy*): con claves efímeras (DHE, ECDHE), robar mañana la clave privada del servidor **no permite descifrar lo grabado ayer**. TLS 1.3 lo hace obligatorio en el intercambio con certificados, y por eso eliminó el intercambio con RSA.
- Da **integridad, confidencialidad y autenticidad**. No da disponibilidad ni trazabilidad.
- El test lo sitúa de la **capa 4 a la 7**.

### ¿Se autentica el cliente?

Normalmente **no**: la web demuestra quién es con su certificado, y tú te identificas **en la aplicación**, con usuario y contraseña. Si el cliente también presenta certificado, es **TLS mutuo (mTLS)**.

> [!tip] Handshake no es handover
> ***Handshake*** = negociar al empezar la conexión. ***Handover* o *handoff*** = pasar una llamada de una antena a otra sin cortarla.

BEAST, CRIME, POODLE, FREAK, Heartbleed, Logjam, DROWN y SLOTH son ataques contra SSL/TLS, sobre todo contra las versiones viejas. Están explicados uno a uno en la lectura de **networking 1**.

## 6. Certificados y PKI

**PKI** = *Public Key Infrastructure*. Resuelve la duda de «¿esta clave pública es de quien dice?»: una **autoridad de certificación (CA)** lo garantiza **firmando con su clave privada**.

Un certificado **X.509** une una identidad con una clave pública. Contiene:

- **Subject**: el **titular**. **Issuer**: la **CA** que lo emite.
- La **clave pública** del titular. **Nunca la privada.**
- Periodo de validez, número de serie y la firma de la CA.

### ¿Sigue siendo válido?

| Mecanismo | Cómo funciona |
|---|---|
| **CRL** (*Certificate Revocation List*) | **Lista** de revocados que se descarga cada cierto tiempo |
| **OCSP** (*Online Certificate Status Protocol*) | **Pregunta en línea** por un certificado concreto |

Que OCSP conteste «good» **no basta**: hay que mirar también la vigencia, la cadena de confianza, el nombre y el uso permitido. Un certificado **autofirmado** no es de confianza por sí mismo; hay que confiar en él por otra vía.

### Formatos

| Nombre | Qué es |
|---|---|
| **ASN.1** | Lenguaje para describir la estructura de los datos |
| **BER**, **CER**, **DER** | Reglas para codificar ASN.1 en binario (**ITU-T X.690**) |
| **PEM** (*Privacy-Enhanced Mail*) | El DER pasado a **Base64**, entre `-----BEGIN…` y `-----END…` |

- **BER**: la más flexible; un valor se puede escribir de varias formas.
- **DER**: subconjunto de BER con **una única** forma. Es la de los certificados, porque una firma exige que los bytes sean siempre iguales.
- **CER**: también única, pensada para cadenas largas. No es lo mismo que la extensión de archivo `.cer`.

> [!important] Base64 no cifra
> Solo **codifica**. Cualquiera puede leer un PEM.

| Estándar | Contenido |
|---|---|
| **PKCS #1** | **RSA** |
| **PKCS #7** | Mensajes firmados o cifrados (base de CMS) |
| **PKCS #10** | Solicitud de certificado (**CSR**) |
| **PKCS #11** | Interfaz con tarjetas y tokens criptográficos |
| **PKCS #12** | Contenedor con **certificado y clave privada**: `.p12` o `.pfx` |

PKCS = *Public-Key Cryptography Standards*, de RSA Laboratories.

## 🔑 Resumen ultra-rápido

- Simétrico: 1 clave, rápido, problema de reparto, **n(n−1)/2** claves. Asimétrico: 2 por usuario, lento, **2n**.
- Secreto → **pública del receptor**. Firma → **privada del emisor** sobre el **hash**.
- Firma = integridad + autenticidad + no repudio, **sin** confidencialidad.
- **DH** (1976) solo acuerda claves, logaritmo discreto. **RSA** (1977) cifra y firma, factorización. **DSA** solo firma. **ECC**: claves cortas. **Shor** rompe todos ellos.
- Confusión y difusión: **Shannon**. Guía del CCN: **807**.
- TLS: handshake (asimétrica) + record (simétrica). Del *master secret* se derivan las claves. PFS protege el pasado. **mTLS** = certificado también en el cliente. Última versión: **1.3**.
- X.509: clave **pública** + Subject + Issuer, firmado con la **privada de la CA**. Revocación: **CRL** (lista) y **OCSP** (en línea).
- **DER** binario único; **PEM** = DER en Base64, sin cifrar. PKCS **#1** RSA, **#10** CSR, **#12** certificado + privada.
