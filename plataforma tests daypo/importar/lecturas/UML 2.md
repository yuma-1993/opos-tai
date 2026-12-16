<!-- Los diagramas de UML, estructurales y de comportamiento | B3-T4 -->
> [!abstract] Qué vas a leer
> La clasificación de los **diagramas de UML**. Casi todas las preguntas son «¿cuál no es de este grupo?», así que basta con tener clara la lista y lo que enseña cada uno.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Las dos familias

| Estructurales (cómo **es**) | De comportamiento (qué **hace**) |
|---|---|
| Clases | Casos de uso |
| Objetos | Actividades |
| Componentes | Máquina de estados |
| Despliegue (o **implementación**) | **Secuencia** |
| Paquetes | **Comunicación** |
| Estructura compuesta | **Temporización** (tiempos) |
| Perfiles | **Visión global de la interacción** (panorama) |

Los cuatro últimos de la derecha son un subgrupo: los diagramas de **interacción**.

> [!tip] Para decidir rápido
> Si puedes hacerle una **foto**, es estructural. Si necesitas un **vídeo**, es de comportamiento.

> [!note] Nombres
> «Implementación», «despliegue» y *deployment* son el mismo diagrama. Los de **perfiles** llegaron con UML 2.

## 2. Estructurales, uno a uno

| Diagrama | Qué enseña |
|---|---|
| **Clases** | Clases, atributos, métodos y relaciones. Es la **base** de la orientación a objetos |
| **Objetos** | Instancias concretas, con **ejemplos del mundo real** |
| **Componentes** | Piezas de software y sus **interfaces** |
| **Despliegue** | El **hardware** y el software que corre en él |
| **Paquetes** | Agrupaciones y dependencias; muestra las capas |
| **Estructura compuesta** | El **interior** de una clase |

> [!important] Cómo se dibuja una clase
> Un **rectángulo** de tres partes: nombre, atributos y operaciones. Solo el **nombre** es obligatorio. La **herencia** es una línea continua con **triángulo hueco** que apunta al **padre**.

Otras relaciones que conviene tener a mano:

| Relación | Símbolo |
|---|---|
| Asociación | Línea continua |
| Agregación | Rombo **hueco** en el todo |
| Composición | Rombo **relleno** en el todo |
| Dependencia | Flecha **discontinua** |
| Realización | Discontinua con triángulo hueco |

## 3. De comportamiento, uno a uno

| Diagrama | Qué enseña |
|---|---|
| **Casos de uso** | Funcionalidad y **actores**, internos y externos |
| **Actividades** | Flujo de trabajo de una parte del sistema; **alternativa** al de estados |
| **Máquina de estados** | Estados de un objeto y qué los cambia |
| **Secuencia** | Mensajes entre objetos en **orden temporal**, para un caso concreto |
| **Comunicación** | Lo mismo, destacando los **enlaces** entre objetos |
| **Temporización** | Cambios con **tiempos** exactos |

> [!warning] Las dos trampas
> **Componentes**: se comunican por **interfaces**, no por clases. **Objetos** no es de comportamiento: es una foto del sistema, así que es estructural.

## 🔑 Resumen ultra-rápido

- Dos familias: **estructurales** y **de comportamiento**.
- Estructurales: clases, objetos, componentes, despliegue, paquetes, estructura compuesta, perfiles.
- Interacción: secuencia, comunicación, temporización y visión global.
- Herencia: triángulo hueco hacia el padre. Solo el nombre de la clase es obligatorio.
- Secuencia = orden. Componentes = interfaces. Despliegue = hardware.
