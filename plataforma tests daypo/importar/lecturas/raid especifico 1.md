<!-- RAID: reconocer cada nivel y calcular su capacidad | B2-T2 Periféricos y almacenamiento (Parte III) -->
> [!abstract] Qué vas a leer
> Cómo **reconocer** cada RAID en un dibujo y cómo **calcular la capacidad** útil y la total. La mitad del test son cuentas: salen todas con la tabla del apartado 2.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los niveles en **B2-T2**, Parte III.

## 1. Las tres técnicas

- ***Striping*** (división): los datos se reparten en trozos entre los discos. Da **velocidad**, no seguridad.
- ***Mirroring*** (espejo): se guarda lo mismo en dos discos.
- **Paridad**: un cálculo (**XOR**) que permite **reconstruir** el disco perdido.

> [!example] Cómo se recupera un disco con paridad
> Disco 1 = `1010`, disco 2 = `0110`, paridad = XOR = `1100`. Si se rompe el disco 2: `1010` XOR `1100` = `0110`. Recuperado.

## 2. La tabla que hay que saberse

*n* = número de discos, todos iguales.

| RAID | Técnica | Discos mínimos | **Discos útiles** | Puede perder |
|---|---|---|---|---|
| **0** | *Striping* | 2 | **n** | **0** |
| **1** | Espejo | 2 | **1** (n/2 por parejas) | 1 de cada pareja |
| **2** | Bits + código **Hamming** | — | — | En desuso |
| **3** | **Bytes** + disco de paridad | 3 | **n − 1** | 1 |
| **4** | **Bloques** + disco de paridad **fijo** | 3 | **n − 1** | 1 |
| **5** | Bloques + paridad **repartida** | 3 | **n − 1** | 1 |
| **6** | Bloques + **doble** paridad repartida | 4 | **n − 2** | 2 |
| **10** (1+0) | Espejos, y encima *striping* | 4 | **n/2** | 1 por espejo |
| **01** (0+1) | *Stripings*, y encima espejo | 4 | **n/2** | 1 seguro |
| **50** (5+0) | Varios RAID 5 en *striping* | 6 | **n − nº de grupos** | 1 por grupo |
| **100** (1+0+0) | RAID 10 en *striping* | 8 | **n/2** | 1 por espejo |

> [!important] Capacidad bruta y neta
> **Neta o útil** = solo datos. **Bruta o total** = todos los discos, con paridad y espejos. Lee bien cuál piden: es la trampa principal del test.

## 3. Cuentas resueltas

| Enunciado | Cálculo | Resultado |
|---|---|---|
| RAID 0, 2 discos de 1 TB, neta | 2 × 1 | **2 TB** |
| RAID 1, 2 discos de 1 TB, neta | 1 | **1 TB** |
| RAID 5, 3 discos de 2 TB, neta | (3 − 1) × 2 | **4 TB** |
| RAID 5, 4 discos de 2 TB, neta / bruta | 3 × 2 / 4 × 2 | **6 / 8 TB** |
| RAID 6 con 3 discos **para datos**, 1 TB, bruta | 3 + 2 de paridad | **5 TB** |
| RAID 01 con conjuntos internos de 2 discos de 1 TB, neta | El espejo no suma | **2 TB** |
| RAID 10, 4 discos de 2 TB, neta | 4 ÷ 2 × 2 | **4 TB** |
| RAID 50, 6 discos de 2 TB (2 grupos), neta / bruta | 4 × 2 / 6 × 2 | **8 / 12 TB** |
| RAID 100, 8 discos de 1 TB, neta | 8 ÷ 2 | **4 TB** |

Si los discos son de distinto tamaño, todos cuentan como **el más pequeño**.

## 4. Reconocer el dibujo

En los gráficos, A1, A2… son bloques de datos y **Ap** es paridad.

| Si ves… | Es |
|---|---|
| A1, A2, A3… sin repetir y sin «p» | **RAID 0** |
| Lo mismo en los dos discos | **RAID 1** |
| Todas las «p» **en el mismo disco** | **RAID 4** (o 3, si son bytes) |
| Las «p» **en diagonal** | **RAID 5** |
| Dos paridades por fila (**p y q**) en diagonal | **RAID 6** |
| Arriba pone RAID 0 y abajo hay RAID 1 | **RAID 10** |
| Arriba pone RAID 1 y abajo hay RAID 0 | **RAID 01** |

> [!tip] El nombre se lee de abajo arriba
> **10** = primero **1** (abajo, en los discos) y luego **0** (arriba). Por eso el 10 aguanta mejor que el 01: al romperse un disco solo se degrada su espejo, no media cabina.

## 5. Detalles que pregunta

- **RAID 4 y 5** solo se diferencian en dónde está la paridad. En el 4, el disco de paridad es un **cuello de botella** al escribir.
- **RAID 6**: la segunda paridad usa el código **Reed-Solomon**, con cuentas en un **campo de Galois**. Con un simple XOR repetido no bastaría para recuperar dos discos.
- **Penalización**: en RAID 5 y 6 cada escritura pequeña obliga a leer y recalcular la paridad.

> [!warning] RAID no es una copia de seguridad
> Protege de que **se rompa un disco**, no de un borrado, un virus o un incendio. Y **RAID 0 es peor** que un disco solo: si falla uno, se pierde todo.

## 🔑 Resumen ultra-rápido

- Útiles: RAID 0 → **n**; 1 → **1**; 3, 4 y 5 → **n − 1**; 6 → **n − 2**; 10 y 01 → **n/2**; 50 → **n − grupos**.
- Mínimos: 2, 2, 3, 3, 3, **4** (RAID 6), **4** (RAID 10), **6** (RAID 50).
- RAID 2 = **bits** y Hamming; 3 = **bytes**; 4, 5 y 6 = **bloques**.
- Paridad fija = 4; repartida = 5; doble = 6 (**Reed-Solomon**).
- Neta = datos; bruta = todos los discos.
