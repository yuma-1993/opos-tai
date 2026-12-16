<!-- Niveles Tier, disponibilidad y eficiencia de un CPD | B4-T5 Seguridad y CPD (apartado 3) -->
> [!abstract] Qué vas a leer
> Los cuatro niveles **Tier** de un centro de datos (disponibilidad, horas de parada y redundancia), cómo elegir el nivel mínimo para un porcentaje dado, y las dos medidas de eficiencia: **PUE** y **DCiE**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La tabla está también en tu nota **B4-T5**, apartado 3.2.

## 1. Los cuatro niveles

| | **Tier I** | **Tier II** | **Tier III** | **Tier IV** |
|---|---|---|---|---|
| Nombre | **Básico** | Componentes **redundantes** | **Mantenimiento concurrente** | **Tolerante a fallos** |
| Disponibilidad | **99,671 %** | **99,741 %** | **99,982 %** | **99,995 %** |
| Parada al año | **28,8 h** | **22,7 h** | **1,6 h** | **26 min** |
| Redundancia | Ninguna (N) | Parcial (componentes) | **N+1** | **2(N+1)** |
| Vías de distribución | 1 | 1 | 1 activa + 1 alternativa | 2 activas a la vez |

> [!tip] Cómo recordar los porcentajes
> Los decimales: **671, 741, 982, 995**. Hay un escalón pequeño entre I y II, y un **salto** de II a III: de casi un día de parada a hora y media.

**Qué significa cada nombre:**

- **Tier II**: hay piezas de repuesto (SAI, climatización), pero una sola vía. Para mantener esa vía hay que **parar**.
- **Tier III**: se puede hacer **cualquier mantenimiento sin parar**. Una avería imprevista aún puede tumbarlo.
- **Tier IV**: soporta **un fallo imprevisto** sin interrupción.

### De porcentaje a horas

Un año tiene 8.760 horas. **Parada = 8.760 × (100 − disponibilidad) ÷ 100.**

> [!example] Tier III
> 8.760 × 0,018 ÷ 100 = **1,58 horas** ≈ 1 h 35 min.

> [!note] Redundancia: el lenguaje de la N
> **N** = lo justo para funcionar. **N+1** = uno de repuesto. **2N** = todo duplicado. **2(N+1)** = duplicado y, además, con repuesto en cada lado. Tu nota atribuye **N+1 también a Tier II**: es lo habitual, aplicado a los componentes; el test lo llama «redundancia parcial».

## 2. Elegir el nivel mínimo

Se coge el **primer Tier cuya disponibilidad llegue** a lo pedido:

| Piden | Respuesta | Por qué |
|---|---|---|
| 99,670 | **Tier I** | 99,671 llega |
| 99,672 | **Tier II** | El I se queda corto por una milésima |
| 99,742 | **Tier III** | El II llega a 99,741 |
| 99,981 | **Tier III** | 99,982 llega |
| 99,990 | **Tier IV** | El III no llega |
| 99,996 | **Ninguno** | El máximo es 99,995 |

## 3. Quién los define

- **Uptime Institute**: creó los **Tier** (en números romanos) y los certifica.
- **ANSI/TIA-942**: norma de telecomunicaciones para centros de datos. Usa niveles equivalentes; en las ediciones actuales los llama ***Rated*** **1 a 4**. Los distractores cambian el número (932, 952, 962).

## 4. Eficiencia: PUE y DCiE

| | **PUE** (*Power Usage Effectiveness*) | **DCiE** (*Data Center infrastructure Efficiency*) |
|---|---|---|
| Fórmula | **Total del CPD ÷ equipos TIC** | **Equipos TIC ÷ total del CPD** |
| Ideal | **1** | **1** (100 %) |
| Se acerca | Desde **arriba** (nunca baja de 1) | Desde **abajo** |

Son **inversas**: DCiE = 1 ÷ PUE.

> [!example] Un CPD real
> Consume 1.500 kW, y 1.000 van a los equipos. PUE = 1.500 ÷ 1.000 = **1,5**. DCiE = 1.000 ÷ 1.500 = **0,67** (67 %). Los otros 500 kW son sobre todo **refrigeración**.

No confundas **DCiE** con **DCIM** (*Data Center Infrastructure Management*), que es el software para gestionar el CPD.

## 🔑 Resumen ultra-rápido

- **I 99,671 %** (28,8 h) · **II 99,741 %** (22,7 h) · **III 99,982 %** (1,6 h) · **IV 99,995 %** (26 min).
- Básico, redundante, **concurrentemente mantenible**, **tolerante a fallos**.
- N · parcial · **N+1** · **2(N+1)**.
- Nivel mínimo = el primero que **llega**. Por encima de 99,995 no hay ninguno.
- Uptime Institute (Tier) y **ANSI/TIA-942** (*Rated*).
- **PUE** = total ÷ TIC (≥ 1). **DCiE** = TIC ÷ total (≤ 1). Inversas.
