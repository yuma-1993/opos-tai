> [!abstract] Qué vas a leer
> «USB y FireWire» es un test de **cifras**: la velocidad de cada versión de **USB** (en **Mb/s** y en **MB/s**) con sus nombres liosos (Gen 1x1, Gen 2x2…), las velocidades de **FireWire** (S100 a S3200) y qué significa **IEEE**. La clave para no memorizar dos tablas es saber pasar de bits a bytes.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. FireWire, Thunderbolt y USB ya están en **B2-T2 Periféricos y almacenamiento** (Parte V, conectividad). Lo que faltaba (la tabla completa de nombres de USB, las velocidades en MB/s y las de FireWire) se ha añadido ahí como complemento naranja.

## 1. Bits y bytes: la única cuenta que hace falta

| Unidad | Qué es |
|---|---|
| **Mb/s**, **Gb/s** (b minúscula) | Mega/giga**bits** por segundo. Así se anuncian los buses |
| **MB/s** (B mayúscula) | Mega**bytes** por segundo. Así se mide lo que copias |

> [!tip] La regla
> **1 byte = 8 bits** → **MB/s = Mb/s ÷ 8**. Y para pasar de Gb/s a MB/s: **× 1.000 ÷ 8 = × 125**. Ejemplos: 480 Mb/s ÷ 8 = **60 MB/s**; 5 Gb/s × 125 = **625 MB/s**; 80 Gb/s × 125 = **10.000 MB/s**.

Son velocidades **teóricas** de la señal: en la práctica se copia más despacio.

## 2. Las versiones de USB

USB (*Universal Serial Bus*) lo gestiona el **USB-IF** (*USB Implementers Forum*). Lo que más lía son los **nombres**: con cada versión nueva, el USB-IF **rebautizó las anteriores**. Por eso el mismo USB de 5 Gb/s tiene tres nombres.

| Nombre(s) | Apodo | Año | Velocidad | En MB/s |
|---|---|---|---|---|
| **USB 1.x Low-Speed** | — | 1996 | **1,5 Mb/s** | **0,19 MB/s** |
| **USB 1.x Full-Speed** | — | 1996 | **12 Mb/s** | **1,5 MB/s** |
| **USB 2.0 High-Speed** | — | 2000 | **480 Mb/s** | **60 MB/s** |
| **USB 3.0** = **USB 3.1 Gen 1** = **USB 3.2 Gen 1x1** | ***SuperSpeed*** | 2008 | **5 Gb/s** | **625 MB/s** |
| **USB 3.1 Gen 2** = **USB 3.2 Gen 2x1** | ***SuperSpeed+*** | 2013 | **10 Gb/s** | **1.250 MB/s** |
| **USB 3.2 Gen 1x2** | — | 2017 | **10 Gb/s** (2 carriles × 5) | **1.250 MB/s** |
| **USB 3.2 Gen 2x2** | — | 2017 | **20 Gb/s** (2 carriles × 10) | **2.500 MB/s** |
| **USB4** | — | 2019 | **20 o 40 Gb/s** | **2.500 o 5.000 MB/s** |
| **USB4 v2** | — | 2022 | **80 Gb/s** | **10.000 MB/s** |
| **USB4 v2, modo asimétrico** | — | 2022 | **120 Gb/s en un sentido / 40 en el otro** | **15.000 / 5.000 MB/s** |

> [!important] Cómo se leen los nombres de USB 3.2
> **Gen** dice la velocidad **de cada carril**: **Gen 1 = 5 Gb/s**, **Gen 2 = 10 Gb/s**. El número tras la **x** dice **cuántos carriles**: **x1** o **x2**. Así que la velocidad es **Gen × carriles**:
> - Gen 1x1 = 5 × 1 = **5 Gb/s**
> - Gen 2x1 = 10 × 1 = **10 Gb/s**
> - Gen 1x2 = 5 × 2 = **10 Gb/s**
> - Gen 2x2 = 10 × 2 = **20 Gb/s**
>
> Los modos **x2** necesitan conector **USB-C**, que tiene cables para dos carriles.

> [!tip] Las dos trampas del test
> - **10 Gb/s** tiene **dos** respuestas correctas: **Gen 2** (Gen 2x1) y **Gen 1x2**.
> - **USB4** tiene **dos** velocidades: **20 y 40 Gb/s** (por eso «hay 2 correctas»). Las de 80 y 120 son ya de **USB4 v2**.

**USB4 v2** es **simétrico** a 80 Gb/s (80 de ida y 80 de vuelta). En **modo asimétrico** usa tres carriles para un sentido y uno para el otro: **120 Gb/s** en un sentido y **40** en el otro. Sirve, por ejemplo, para mandar mucho vídeo a una pantalla. Desde USB4, el estándar se basa en **Thunderbolt 3** y solo usa conector **USB-C**.

> [!tip] La serie de cabeza
> **1,5 → 12 → 480 Mb/s**, y luego en Gb/s: **5 → 10 → 20 → 40 → 80 → 120**. Desde USB 3.0, cada salto **duplica** (salvo el último, que es el modo asimétrico).

## 3. FireWire (IEEE 1394)

**FireWire** es el nombre que le dio **Apple** al estándar **IEEE 1394** (Sony lo llamaba **i.LINK**). Hoy está **obsoleto**, desplazado por USB y Thunderbolt. Se usaba sobre todo para **cámaras de vídeo**. Frente al USB de su época, **no necesitaba pasar por la CPU** y podía conectar dos aparatos **entre sí**, sin ordenador (*peer to peer*).

El nombre de cada versión **ya dice la velocidad**: **S100 = 100 Mb/s**.

| Versión | Velocidad | En MB/s (÷ 8) | Nombre comercial |
|---|---|---|---|
| **S100** | **100 Mb/s** | **12,5 MB/s** | — |
| **S200** | **200 Mb/s** | **25 MB/s** | — |
| **S400** | **400 Mb/s** | **50 MB/s** | **FireWire 400** (IEEE 1394, 1995) |
| **S800** | **800 Mb/s** | **100 MB/s** | **FireWire 800** (IEEE 1394b, 2002) |
| **S1600** | **1,6 Gb/s** | **200 MB/s** | Definida, casi sin productos |
| **S3200** | **3,2 Gb/s** | **400 MB/s** | Definida, casi sin productos |

> [!tip] Para no fallar
> **S + número = Mb/s.** Para los MB/s, divide entre 8: S800 → 100 MB/s. Y el estándar es **1394**, no 1395 ni 1094.

## 4. IEEE

**IEEE** = ***Institute of Electrical and Electronics Engineers*** (**Instituto de Ingenieros Eléctricos y Electrónicos**). Se pronuncia «**I triple E**». Es la asociación que publica muchos estándares que caen en el examen: **IEEE 1394** (FireWire), **802.3** (Ethernet), **802.11** (Wi-Fi), **802.15.1** (Bluetooth)… Los distractores cambian una palabra: *Endogroups*, «Índice».

## 🔑 Resumen ultra-rápido

- MB/s = Mb/s ÷ 8; de Gb/s a MB/s, × 125.
- USB 1.x Low-Speed **1,5 Mb/s** (0,19 MB/s); Full-Speed **12 Mb/s** (1,5 MB/s); USB 2.0 High-Speed **480 Mb/s** (60 MB/s).
- USB 3.0 = 3.1 Gen 1 = 3.2 Gen 1x1 (*SuperSpeed*) **5 Gb/s** (625 MB/s). 3.1 Gen 2 = 3.2 Gen 2x1 (*SuperSpeed+*) **10 Gb/s** (1.250). 3.2 Gen 1x2 **10 Gb/s**. 3.2 Gen 2x2 **20 Gb/s** (2.500).
- Gen = velocidad por carril (1 = 5, 2 = 10 Gb/s); x = nº de carriles. Los x2 necesitan USB-C.
- **USB4** = **20 o 40 Gb/s** (2.500 / 5.000 MB/s). **USB4 v2** = **80 Gb/s** (10.000 MB/s); asimétrico **120/40 Gb/s** (15.000 / 5.000 MB/s).
- FireWire = **IEEE 1394** (Apple; i.LINK en Sony), obsoleto. **S100/200/400/800/1600/3200** = esos Mb/s → **12,5 / 25 / 50 / 100 / 200 / 400 MB/s**. FireWire 400 = S400; FireWire 800 = S800 (1394b).
- IEEE = *Institute of Electrical and Electronics Engineers*, «I triple E».
