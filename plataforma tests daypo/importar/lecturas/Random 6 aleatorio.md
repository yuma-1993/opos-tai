<!-- TLS 1.3, Constitución, Gobierno y notación Chen | B4-T7, B1-T1, B1-T3 y B3-T1.2 -->
> [!abstract] Qué vas a leer
> Un test corto sobre tus propias notas: el saludo de **TLS 1.3**, la **Constitución** y la **Ley del Gobierno**, y tres detalles de la notación **Chen**.

> [!note] De dónde sale cada cosa
> Escrita por Claude. Los datos legales están contrastados con el **texto consolidado del BOE** de tu colección de leyes, cuando la norma está en ella. El resto es **conocimiento general**.

## 1. TLS 1.3

| Mensaje | Qué lleva | ¿Cifrado? |
|---|---|---|
| **ClientHello** | Versiones, cifrados posibles y clave pública **efímera** | No |
| **ServerHello** | Cifrado **elegido** y su clave pública | No |
| **EncryptedExtensions** | Extensiones adicionales | **Sí, desde aquí** |
| **Certificate** | Certificado del servidor | Sí |
| **CertificateVerify** | **Firma** que demuestra que tiene la privada | Sí |
| **Finished** | Comprueba que nadie alteró el saludo | Sí |

| | TLS 1.2 | TLS 1.3 |
|---|---|---|
| Intercambio | Permitía **RSA** | Solo **Diffie-Hellman** efímero |
| Idas y vueltas | 2 | **1** |

> [!tip] Orden
> Hola, hola, y **a partir de ahí, en privado**.

## 2. Constitución

- Parte final: **4** adicionales, **9** transitorias, **1** derogatoria y **1** final.
- Art. **3**: lenguas oficiales y su protección como **patrimonio cultural**.
- Reforma ordinaria, primera modalidad: **3/5 de cada Cámara**.
- Inelegibles (art. 70): los **miembros del Gobierno no** están.

## 3. Gobierno

| Cuestión | Respuesta |
|---|---|
| Referéndum consultivo | Lo propone el **Presidente** al Rey, con autorización del **Congreso** |
| Crear Comisiones Delegadas | **Real Decreto del Consejo**, a propuesta del Presidente |
| Secretaría de la Comisión General | **Subsecretario de la Presidencia** |
| Subdelegado del Gobierno | Lo nombra el **Delegado**, por resolución; nivel 30 |
| Ministros: en quién delegan (art. 20) | Secretarios de Estado, Subsecretarios, **Delegados del Gobierno** y órganos directivos |

> [!warning] Crear ministerios y crear órganos directivos
> El **Presidente** crea, por Real Decreto, **Ministerios y Secretarías de Estado** (art. 2). El **Consejo de Ministros** crea los **órganos directivos** (art. 5).

> [!note] Comisiones Delegadas
> La pregunta se basa en el RD 399/2020. La lista cambia con cada Gobierno; comprueba la vigente antes del examen.

## 4. Notación Chen

| Elemento | Símbolo |
|---|---|
| Entidad fuerte / débil | Rectángulo / **doble** rectángulo |
| Relación | **Rombo** |
| Atributo identificador | Óvalo, nombre **subrayado** |
| Atributo **discriminante** (entidad débil) | Óvalo, subrayado **discontinuo** |
| Atributo **derivado** | Óvalo de **contorno discontinuo** |
| Atributo multivaluado | **Doble** óvalo |

> [!important] La clave foránea no se dibuja
> En el modelo conceptual **no existe**: la relación entre Libro y Autor se expresa con el **rombo**. La clave ajena aparece al pasar a tablas.

## 5. Tres de cálculo

> [!example] DDR
> 200 MHz × 2 (DDR) × 8 bytes = **3.200 MB/s** → **PC-3200**. El nombre comercial es la velocidad en MB/s.

- «Ma» en Base64: 010011 010110 000100 → **TWE=**.
- **PC**: dirección de la **siguiente** instrucción.

## 🔑 Resumen ultra-rápido

- TLS 1.3: cifrado desde EncryptedExtensions; solo Diffie-Hellman; una ida y vuelta.
- 4, 9, 1, 1. Reforma 167: 3/5.
- Presidente: ministerios. Consejo: órganos directivos.
- Derivado: contorno discontinuo. Discriminante: subrayado discontinuo.
- La clave foránea no se dibuja en Chen.
