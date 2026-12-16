<!-- TDA, abstracción y las estructuras básicas | B2-T3 -->
> [!abstract] Qué vas a leer
> Qué es un **tipo de dato abstracto** y las siete estructuras que se preguntan, cada una con su **palabra clave** y sus **métodos**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. TDA y abstracción

| Concepto | Qué es |
|---|---|
| **TDA** | Modelo matemático: un conjunto de datos y las **operaciones** definidas sobre ellos |
| **Abstracción de datos** | Separar **qué hace** algo de **cómo lo hace** |

> [!example] La pila
> El TDA dice «hay `push` y `pop`, y sale el último que entró». No dice si por dentro hay un array o una lista enlazada. Tú usas el mando; el interior puede cambiar.

En orientación a objetos, la abstracción se materializa en **clases** e **interfaces**.

## 2. Las siete estructuras

| Estructura | Palabra clave | Métodos |
|---|---|---|
| **Lista** | Colección **secuencial** | agregar, borrar, recorrer |
| **Pila** (*stack*) | **LIFO**: último en entrar, primero en salir | `push`, `pop` |
| **Cola** (*queue*) | **FIFO**: primero en entrar, primero en salir | `enqueue`, `dequeue` |
| **Diccionario** o mapa | Pares **clave-valor** | `put`, `get` |
| **Conjunto** | Sin repetidos, como en matemáticas | unión, intersección |
| **Árbol** | **Jerárquico**: raíz, padres e hijos | insertar, recorrer |
| **Grafo** | **Vértices** (nodos) y **aristas** | recorrer, camino mínimo |

> [!tip] Pila y cola
> **Pila** de platos: coges el de arriba, el último que pusiste. **Cola** del súper: sale el primero que llegó.

> [!warning] Dos erratas del test
> Define el grafo como «vértices y **nodos**», que son lo mismo. Lo correcto es vértices (o nodos) y **aristas**. Y el método de la cola es *dequeue*, no «dequeque».

## 3. Lineales y no lineales

| Lineales: uno detrás de otro | No lineales: varias conexiones |
|---|---|
| Lista, pila, cola | Árbol, grafo |

Un árbol es un grafo con restricciones: **conexo, sin ciclos** y con una raíz.

## 4. Para qué se usa cada una

| Estructura | Uso típico |
|---|---|
| Pila | Llamadas a funciones, deshacer, recorrido en **profundidad** (DFS) |
| Cola | Impresión, planificación de procesos, recorrido en **anchura** (BFS) |
| Diccionario | Cachés, índices; se implementa con una **tabla hash** |
| Árbol | Sistema de archivos, índices de bases de datos |
| Grafo | Redes, mapas, dependencias |

> [!important] La pareja que cae
> Profundidad va con **pila** y anchura va con **cola**.

## 🔑 Resumen ultra-rápido

- TDA = datos + operaciones, sin decir cómo se implementa.
- Pila LIFO (`push`, `pop`). Cola FIFO (`enqueue`, `dequeue`).
- Diccionario clave-valor (`put`, `get`). Conjunto sin repetidos.
- Árbol jerárquico con raíz. Grafo: vértices y aristas.
- DFS con pila; BFS con cola.
