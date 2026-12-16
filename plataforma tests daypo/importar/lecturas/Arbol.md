<!-- Tipos de árbol, recorridos y balanceo | B2-T3 -->
> [!abstract] Qué vas a leer
> Los **árboles binarios**: qué tipos hay, cómo se hacen los tres **recorridos** con los árboles del test y por qué importa que estén **balanceados**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Clasificación

| Criterio | Ejemplos |
|---|---|
| Por número de hijos | Binario, ternario, n-ario |
| Binarios con una regla especial | **ABB/BST**, **AVL**, rojo-negro, completo, perfecto, degenerado, montículo (*heap*) |
| Para otros usos | B, B+, B*, 2-3, trie, de segmentos, Fenwick, de decisión, sintáctico |

Un **árbol binario** tiene como mucho **dos hijos** por nodo: izquierdo y derecho. Usos típicos: búsqueda, montículos y **codificación de Huffman**.

## 2. Árbol binario de búsqueda (ABB o BST)

> [!important] Su regla
> En cada nodo, **todo** el subárbol izquierdo es **menor** y **todo** el derecho es **mayor**. No basta con mirar a los hijos directos.

Buscar, insertar y borrar son rápidos porque en cada paso se descarta una rama. Lo que **no** hace bien es dar «el elemento de la posición n»: para eso está el array.

## 3. Los tres recorridos

El nombre dice cuándo se visita la **raíz**:

| Recorrido | Orden | Sirve para |
|---|---|---|
| **Preorden** | **Raíz**, izquierda, derecha | Copiar el árbol |
| **Inorden** | Izquierda, **raíz**, derecha | Sacar un ABB **ordenado** |
| **Postorden** | Izquierda, derecha, **raíz** | Borrar, evaluar expresiones |

> [!example] El árbol de los números
> Raíz 5; a la izquierda 2 (hijos 1 y 3); a la derecha 7 (hijos 6 y 8).
> - Preorden: **5**, 2, 1, 3, 7, 6, 8.
> - Inorden: 1, 2, 3, **5**, 6, 7, 8.
> - Postorden: 1, 3, 2, 6, 8, 7, **5**.

> [!example] El árbol de las letras
> Raíz F; izquierda B (hijos A y D, y D tiene C y E); derecha G, cuyo hijo derecho es I, con hijo izquierdo H.
> - Preorden: **F**, B, A, D, C, E, G, I, H.
> - Inorden: A, B, C, D, E, **F**, G, H, I.
> - Postorden: A, C, E, D, B, H, I, G, **F**.

> [!tip] Comprobación en dos segundos
> El preorden **empieza** por la raíz y el postorden **acaba** en ella. Si es un ABB, el inorden sale ordenado. Con eso se descartan casi todas las opciones.

> [!warning] Una errata del test
> En el tercer árbol (raíz M) el inorden aparece como «A, D, C, F, **D**, H…», con la D repetida. Con su preorden y su postorden, lo correcto es **A, C, D, F, H, J, K, L, M, R, T, V**.

## 4. Balanceado o no

| | Balanceado | Degenerado |
|---|---|---|
| Forma | Las alturas de los dos subárboles difieren en **1 como mucho** | Parece una **lista** enlazada |
| Buscar | **O(log n)** | **O(n)** |

Un árbol **autobalanceable** se recoloca solo con **rotaciones** y mantiene O(log n) **incluso en el peor caso**. Los dos clásicos son **AVL** y **rojo-negro**.

> [!note] Matiz
> El test dice que AVL «es lo mismo que» autobalanceado. En rigor, AVL es **un tipo** de árbol autobalanceable; el rojo-negro es otro, con una regla menos estricta.

## 🔑 Resumen ultra-rápido

- Binario: dos hijos como máximo. ABB: izquierda menor, derecha mayor.
- Pre = raíz primero. In = raíz en medio (ABB ordenado). Post = raíz al final.
- Balanceado O(log n); degenerado O(n).
- AVL y rojo-negro se equilibran solos.
- Lo que un ABB no hace bien: acceder a la posición n.
