<!-- DES, Triple DES, AES y los algoritmos simétricos y asimétricos | B4-T8 HTTP, SSL y TLS (apartado 6) -->
> [!abstract] Qué vas a leer
> El test trata sobre **cifrado simétrico por bloques**: cómo funciona **DES** por dentro, por qué se quedó corto, qué es **AES** y en qué se diferencia de **Rijndael**. Además, hay que **clasificar una lista larga de algoritmos** en simétricos y asimétricos.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Los algoritmos están en tu nota **B4-T8**, apartado 6.

## 1. Criptología = criptografía + criptoanálisis

- **Criptografía**: **crear** códigos y cifrados para proteger la información.
- **Criptoanálisis**: **romperlos**, es decir, descifrar sin conocer la clave.
- **Criptología**: la ciencia que abarca las dos.

## 2. Bloque y clave no son lo mismo

| Concepto | Qué mide | Si crece… |
|---|---|---|
| **Tamaño de bloque** | Cuántos bits se cifran **de un golpe** | Se puede cifrar más volumen con la misma clave sin que se repitan bloques |
| **Tamaño de clave** | Longitud del **secreto** | Más combinaciones que probar: **más seguro** por fuerza bruta |

Cada bit de clave **duplica** el trabajo del atacante: 57 bits cuestan el doble que 56, no un poco más.

## 3. DES

**DES** (*Data Encryption Standard*, 1977) también se llama **DEA** (*Data Encryption Algorithm*): DES es el estándar y DEA, el algoritmo.

| Dato | Valor |
|---|---|
| Bloque | **64 bits** |
| Clave | **64 bits teóricos, 56 reales** (8 son de paridad) |
| Rondas | **16** |
| Estructura | **Red de Feistel** |
| S-cajas | **8**, cada una de **6 bits de entrada a 4 de salida** |

### Cómo cifra un bloque

1. Permutación inicial de los 64 bits.
2. El bloque se parte en dos **mitades de 32 bits**: izquierda y derecha.
3. En cada una de las 16 rondas, la mitad derecha pasa por una función con la subclave de esa ronda, se combina con la izquierda (XOR) y las mitades **se intercambian**. Ese cruce es el **esquema de Feistel**.
4. Permutación final, inversa de la primera.

Dentro de la función, los 32 bits se **expanden a 48**, se mezclan con una subclave de 48 y se reparten en 8 grupos de 6 (8 × 6 = 48). Cada grupo entra en una **S-caja** (caja de sustitución) y salen 4 bits (8 × 4 = 32).

> [!important] Por qué importan las S-cajas
> Son la única parte **no lineal**. Sin ellas, DES sería un sistema de ecuaciones lineales, fácil de resolver.

> [!tip] La ventaja de Feistel
> Para descifrar se usa **el mismo algoritmo** con las subclaves **en orden inverso**. AES no es Feistel: usa una red de **sustitución y permutación**.

### Cómo se ataca

| Ataque | Idea |
|---|---|
| **Fuerza bruta** | Probar las 2⁵⁶ claves. En 1998, una máquina de la EFF lo hizo en menos de 3 días. **Es lo que lo mató en la práctica** |
| **Criptoanálisis diferencial** | Cifrar parejas de textos con una diferencia conocida y ver cómo se propaga. Es un método general contra cifrados de bloque |
| **Criptoanálisis lineal** | Buscar aproximaciones lineales entre texto, cifrado y clave |
| **Ataque mejorado de Davies** | Específico de DES; teórico |
| **Boomerang** | Extensión del **diferencial** |

**Claves débiles**: unas pocas claves que generan subclaves repetidas. Con ellas, cifrar dos veces devuelve el texto original. DES tiene **4**.

### Triple DES

Aplica DES tres veces (**cifrar, descifrar, cifrar**) con 2 o 3 claves. Con tres claves suma 168 bits, aunque su fortaleza efectiva es de unos **112**.

> [!warning] El test está desfasado
> Da por buena la frase «Triple DES se considera seguro a día de hoy». **Ya no**: el NIST lo retiró y desde el 1 de enero de 2024 no permite cifrar con él; solo descifrar datos antiguos. Además, su bloque de 64 bits lo expone a **Sweet32**. Si cae en el examen, lee bien el enunciado: lo seguro hoy es **AES**.

## 4. AES y Rijndael

En 1997, el NIST convocó un concurso para sustituir a DES. Ganó **Rijndael**, de los belgas **Vincent Rijmen y Joan Daemen**, y en 2001 se publicó como **AES** (FIPS 197). AES es Rijndael **con menos opciones**:

| | Bloque | Clave |
|---|---|---|
| **AES** | **Siempre 128** | **128, 192 o 256** |
| **Rijndael** | 128, 160, 192, 224 o 256 | 128, 160, 192, 224 o 256 |

> [!tip] Regla para Rijndael
> De 128 a 256 **en saltos de 32**. Por eso 64, 96, 288 y 300 son siempre falsos.

| Clave AES | Rondas |
|---|---|
| **128** | **10** |
| **192** | **12** |
| **256** | **14** |

**Truco**: rondas = clave ÷ 32 + 6. «AES de 160» no existe: es una trampa.

Cada ronda hace cuatro pasos: **SubBytes** (sustituir), **ShiftRows** (desplazar filas), **MixColumns** (mezclar columnas) y **AddRoundKey** (sumar la subclave). La última ronda se salta MixColumns.

## 5. Clasificar: simétrico o asimétrico

| Simétricos (una clave secreta) | Asimétricos (pareja de claves) |
|---|---|
| **DES**, **3DES**, **AES/Rijndael**, **IDEA** | **RSA** (Rivest, Shamir y Adleman) |
| **Blowfish**, **Twofish**, **Serpent** | **DSA** (*Digital Signature Algorithm*: solo firma) |
| **RC5**, RC4 (de flujo), **CAST** | **Diffie-Hellman** (acuerdo de clave), **ElGamal** |
| **Camellia**, **Kasumi** (telefonía 3G) | **Curva elíptica** (ECC) |
| ChaCha20 (de flujo) | **Merkle-Hellman**, **Paillier**, **Cramer-Shoup**, **Goldwasser-Micali-Rivest**, YAK |

> [!tip] Cómo adivinar los raros
> Los **apellidos de matemáticos unidos con guion** (Diffie-Hellman, Merkle-Hellman, Cramer-Shoup) son **asimétricos**. Los que tienen nombre «de producto» (**Blowfish, Serpent, Camellia, Twofish**) son **simétricos**.

Twofish y Serpent fueron finalistas del concurso AES. **IDEA** = *International Data Encryption Algorithm*: bloque de 64 bits y clave de 128.

## 🔑 Resumen ultra-rápido

- Criptología = criptografía (crear) + criptoanálisis (romper).
- **DES = DEA**: bloque 64, clave 56 reales (64 con paridad), 16 rondas, **Feistel**, 8 S-cajas de 6 → 4 bits (lo no lineal).
- Ataques a DES: fuerza bruta, diferencial, lineal, Davies. Boomerang deriva del diferencial.
- **3DES** ya **no** se considera seguro (retirado por el NIST desde 2024), aunque el test diga lo contrario.
- **AES** = Rijndael simplificado: bloque **siempre 128**; claves 128/192/256 → **10/12/14** rondas. No es Feistel.
- Rijndael: de 128 a 256 en saltos de 32, en clave y en bloque.
- Simétricos: DES, AES, IDEA, RC5, CAST, Serpent, Kasumi, Blowfish, Twofish, Camellia. Asimétricos: RSA, DSA, DH, ElGamal, ECC, Merkle-Hellman, Paillier, Cramer-Shoup.
