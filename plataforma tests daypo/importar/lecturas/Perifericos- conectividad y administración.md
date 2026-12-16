<!-- USB, Thunderbolt, interrupciones y celdas flash | B2-T2 | Perifericos: conectividad y administración -->
> [!abstract] Qué vas a leer
> Cómo se **conectan** los periféricos (USB y Thunderbolt) y cómo los **atiende** la CPU: sondeo, interrupciones, *buffering*, caché y *spooling*. Al final, las celdas flash.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Periféricos y sistema de E/S

Un periférico es un intermediario entre el usuario y el ordenador: entrada, salida o almacenamiento. El sistema de E/S debe **direccionar** cada dispositivo, **comunicar** la CPU con los controladores y **sincronizar** velocidades distintas.

## 2. Conectores USB

| Conector | Lo que hay que saber |
|---|---|
| **Tipo A** | El más **antiguo** y extendido en ordenadores |
| **Tipo B** | Impresoras y escáneres. Tiene forma distinta en 1.0/2.0 y en 3.0 |
| **Mini USB** | El primer USB reducido; cámaras y móviles antiguos |
| **Micro USB** | **Predecesor** del tipo C |
| **Tipo C** | **Reversible**; lo usa Thunderbolt desde la versión 3 |

## 3. Velocidades USB

| Versión | Velocidad |
|---|---|
| 1.0 | 1,5 Mbit/s |
| 1.1 | 12 Mbit/s |
| 2.0 | 480 Mbit/s |
| 3.0 | 5 Gbit/s |
| 3.1 | 10 Gbit/s |
| 3.2 | 20 Gbit/s |
| 4 | 40 Gbit/s |

> [!tip] Truco
> Desde la 3.0 se va **doblando**: 5, 10, 20, 40. Para pasar a bytes, divide entre 8: 480 Mbit/s = 60 MB/s.

> [!note] Matiz
> Los nombres comerciales han cambiado (*3.2 Gen 1* es la antigua 3.0). USB4 versión 2.0 llega a 80 Gbit/s.

## 4. Thunderbolt

- Interfaz creada por **Intel** con **Apple**.
- Combina **PCI Express** y **DisplayPort** en un solo cable: datos y vídeo.
- Admite hasta **6** dispositivos **en cadena** (*daisy chain*).
- Las versiones **3, 4 y 5** usan el conector **USB-C**. La 3 llega a 40 Gbit/s: cuatro veces el Thunderbolt original.

## 5. Cómo se entera la CPU

| Concepto | Qué es |
|---|---|
| **Polling** (sondeo) | La CPU pregunta en **bucle** si hay datos (*busy waiting*). Gasta CPU |
| **IRQ** | La **señal** del controlador: «¡tengo algo!» |
| **Offset** | El **índice** en la tabla de vectores de interrupción |
| **ISR** | El **código** (del driver) que atiende esa interrupción |

> [!example] El timbre
> *Polling*: abrir la puerta cada minuto por si hay alguien. Interrupción: esperar al timbre. El **timbre** es la IRQ, la **lista** de qué hacer según quién llame es la tabla, y **lo que haces** es la ISR.

## 6. Tres técnicas con nombre parecido

| Técnica | Idea |
|---|---|
| **Caching** | **Copia** de lo muy usado en memoria rápida |
| **Buffering** | Memoria intermedia que compensa **velocidades** distintas |
| **Spooling** | **Cola** para dispositivos que hacen un trabajo cada vez (impresora) |

## 7. Datos sueltos

**ISO 9660** es el sistema de archivos de los **CD-ROM**.

| Celda flash | Bits por celda |
|---|---|
| **S**LC | 1 (*single*) |
| **M**LC | 2 (*multi*) |
| **T**LC | 3 (*triple*) |
| **Q**LC | 4 (*quad*) |

> [!important] Cuantos más bits, peor aguante
> Más bits por celda es más capacidad y más barato, pero **más lento** y con **menos** ciclos de escritura.

## 🔑 Resumen ultra-rápido

- USB: 1,5 · 12 · 480 Mbit/s y 5 · 10 · 20 · 40 Gbit/s.
- Tipo C reversible; micro USB es su predecesor; tipo B, impresoras.
- Thunderbolt = PCIe + DisplayPort, 6 en cadena, USB-C desde la 3.
- IRQ señal, offset índice, ISR código, polling preguntar en bucle.
- Caché copia, búfer iguala velocidades, spool encola.
- SLC 1, MLC 2, TLC 3, QLC 4.
