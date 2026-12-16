<!-- Qué es UML, quién lo mantiene y sus especificaciones | B3-T4 -->
> [!abstract] Qué vas a leer
> La parte «de historia y siglas» de **UML**: quién lo creó, qué es la **OMG**, qué hacen MOF, OCL, XMI y CWM, y los dos **niveles de cumplimiento**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Qué es UML

Lenguaje Unificado de Modelado: un lenguaje **visual** para **especificar, construir y documentar** sistemas, sobre todo orientados a objetos. Se compara con los **planos** de un edificio.

> [!important] Lo que NO es
> No es un lenguaje de **programación** ni una **metodología**. Es una notación.

## 2. Quién lo creó

Los «tres amigos»:

| Autor | Método de partida |
|---|---|
| Grady **Booch** | Método Booch (diseño orientado a objetos) |
| James **Rumbaugh** | **OMT** (técnica de modelado de objetos) |
| Ivar **Jacobson** | **OOSE** (ingeniería del software orientada a objetos) |

> [!warning] Errata del test
> La respuesta dada es «Grady, Booch y Rumbaugh». Grady es el **nombre** de Booch, así que cuenta dos veces a la misma persona y falta **Jacobson**. Para el examen: **Booch, Rumbaugh y Jacobson**.

Los enfoques que pregunta el test son justo esos tres métodos. Ni la metodología ágil ni los patrones son su origen.

## 3. La OMG y sus especificaciones

La **OMG** (*Object Management Group*) es un **consorcio sin ánimo de lucro** que define y mantiene UML.

| Sigla | Qué es | Para qué |
|---|---|---|
| **MOF** | *Meta Object Facility* | Base para definir **metamodelos** en MDA |
| **OCL** | Lenguaje de restricciones | Reglas **precisas** que el lenguaje natural deja ambiguas |
| **XMI** | Formato basado en **XML** | **Intercambiar** modelos entre herramientas |
| **CWM** | Metamodelo de almacén común | Metadatos de ***data warehouse*** e inteligencia de negocio |
| **MDA** | Arquitectura dirigida por modelos | Del modelo al código |

> [!tip] Para recordarlas
> MO**F**: los **f**undamentos. **O**CL: **o**bliga, pone reglas. **X**MI: **X**ML. C**W**M: ***w**arehouse*.

Un **metamodelo** define el lenguaje con el que se escribe un modelo: es la gramática; el modelo es la frase.

## 4. Infraestructura y cumplimiento

| Nivel | Nombre | Permite |
|---|---|---|
| **L0** | Nivel 0 | Modelar estructuras basadas en **clases**, como las de los lenguajes orientados a objetos. Una sola unidad de lenguaje |
| **LM** | Constructos de metamodelos | Construir **metamodelos**, como el propio UML |

- **Núcleo** (*Core*): metamodelo completo, pensado para reutilizarse.
- **Unidad de lenguaje**: grupo de conceptos de modelado muy relacionados, según un paradigma.
- **Compatibilidad con la sintaxis concreta**: poder mover modelos entre herramientas con la **misma notación visual**.

## 5. Tres maneras de mirar un sistema

| Modelo | Diagramas |
|---|---|
| **Funcional** | Casos de uso: lo que ve el **usuario** |
| **De objetos** (estático) | Clases: **estructura** |
| **Dinámico** | Interacción, actividades y máquina de estados: **comportamiento** |

## 🔑 Resumen ultra-rápido

- UML: lenguaje visual de modelado, ni programación ni metodología.
- Booch, Rumbaugh (OMT) y Jacobson (OOSE).
- OMG: consorcio sin ánimo de lucro.
- MOF metamodelos; OCL restricciones; XMI intercambio en XML; CWM almacenes de datos.
- Dos niveles: **L0** (clases) y **LM** (metamodelos).
