<!-- Almacenamiento, interfaces de disco y PCIe: repaso rápido | B2-T2 Periféricos y almacenamiento -->
> [!abstract] Qué vas a leer
> Este test es **tecnologia 1 con las preguntas en otro orden**: 41 de 44 son iguales. La teoría completa está en la lectura de **tecnologia 1**. Aquí tienes un repaso en tablas y las cuentas de **PCIe**, que es donde están las tres preguntas distintas.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La base está en tu nota **B2-T2**.

## 1. Primaria y secundaria

**Primaria**: alimenta directamente al procesador (**RAM**, ROM). **Secundaria**: guarda los programas y datos con el equipo apagado (HDD, SSD).

**Intel Optane** quedaba en medio: memoria **no volátil** con tecnología **3D XPoint** (Intel y Micron), más rápida que la flash y más barata que la RAM. Intel la **abandonó en 2022**.

## 2. Interfaces de disco

| Interfaz | Significado | Transmisión | Uso |
|---|---|---|---|
| **IDE / PATA** | *Parallel ATA* | **Paralelo**, cable ancho de 40 pines | Antiguo |
| **SCSI** | *Small Computer System Interface* | **Paralelo** | Servidores antiguos |
| **SATA** | *Serial ATA* | **Serie**, semidúplex. 6 Gb/s | PC |
| **SAS** | *Serial Attached SCSI* | **Serie**, **dúplex completo**. 12 Gb/s y más | **Servidores** |
| **NVMe** | *Non-Volatile Memory Express* | Protocolo sobre **PCIe** | SSD rápidos |

> [!tip] SATA y SAS a simple vista
> El SATA tiene un **hueco** entre datos y alimentación. En el SAS ese hueco está **relleno**. Un disco SATA entra en una toma SAS, pero **no al revés**.

## 3. M.2: formato, no velocidad

**M.2** es la **forma** de la tarjeta. Puede hablar **SATA** o **NVMe (PCIe)**. La muesca (*key*) lo indica:

| Muesca | Carriles |
|---|---|
| **B** | PCIe ×2 o SATA |
| **M** | PCIe **×4** |
| **B + M** | Compatible con las dos |

## 4. Las cuentas de PCIe

| Generación | Por carril (GT/s) | **Por carril y sentido** | **×4, un sentido** | **×4, los dos sentidos** |
|---|---|---|---|---|
| 1 | 2,5 | 250 MB/s | 1 GB/s | 2 GB/s |
| 2 | 5 | 500 MB/s | 2 GB/s | 4 GB/s |
| **3** | 8 | **≈ 1 GB/s** | **4 GB/s** | **8 GB/s** |
| **4** | 16 | **≈ 2 GB/s** | **8 GB/s** | **16 GB/s** |
| 5 | 32 | ≈ 4 GB/s | 16 GB/s | 32 GB/s |
| 6 | 64 | ≈ 8 GB/s | 32 GB/s | 64 GB/s |

> [!tip] Solo hay que saber un número
> **Generación 3 = 1 GB/s por carril.** Cada generación **duplica**. Multiplica por los carriles y, si piden el total *full duplex*, otra vez **por 2**.

> [!example] Generación 3, ×4
> Un sentido: 1 × 4 = **4 GB/s**. Los dos: 4 × 2 = **8 GB/s**.

> [!warning] Las dos trampas
> - **GB/s** (bytes) o **Gb/s** (bits): las opciones repiten el número cambiando la b.
> - «En **una** dirección» o «**total** sumando las dos».

## 🔑 Resumen ultra-rápido

- PATA y SCSI: paralelo. **SATA y SAS: serie**. SAS es **dúplex completo** y de servidor.
- SATA entra en SAS; SAS no entra en SATA.
- NVMe = protocolo sobre PCIe; **M.2 = formato** (claves B y M).
- **PCIe 3 = 1 GB/s por carril y sentido**; cada generación, el doble. × carriles; × 2 si es total.
- Optane = 3D XPoint, no volátil, abandonado en 2022.
