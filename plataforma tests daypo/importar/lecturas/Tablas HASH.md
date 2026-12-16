<!-- TDA, función hash, colisiones y sondeos | B2-T3 -->
> [!abstract] Qué vas a leer
> Cómo funciona una **tabla hash**, qué es una **colisión** y las dos formas de resolverla. Ojo a los nombres: «abierto» y «cerrado» se cruzan según hables de *hashing* o de *direccionamiento*.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Antes: el TDA

| Concepto | Qué es |
|---|---|
| **TDA** | Modelo matemático: unos datos y las **operaciones** sobre ellos |
| **Abstracción** | Proceso mental que separa el **qué** del **cómo** |
| **Clase** | Implementa un TDA: estado (atributos) y comportamiento (métodos) |
| **Encapsulación** | Oculta los detalles internos |
| **Interfaz** | El contrato: qué operaciones hay |

La tabla hash implementa el TDA **diccionario** (o mapa). No es una pila.

## 2. Cómo funciona

Asocia **clave → valor**. Clave y valor pueden ser de tipos distintos.

1. Se aplica la **función hash** a la **clave** (siempre lo primero).
2. El resultado se pasa por el **módulo**: `índice = hash(clave) % tamaño`.
3. Se guarda en esa casilla.

> [!important] Para qué sirve el módulo
> Garantiza que el índice **cae dentro** de la tabla.

| Caso | Búsqueda |
|---|---|
| Promedio, bien diseñada | **O(1)** |
| Peor caso, todo colisiona | O(n) |

Operaciones básicas: insertar, buscar y eliminar. «Clonar» no lo es.

## 3. La colisión

Dos claves **distintas** dan el **mismo índice**. No es un error: es inevitable si hay más claves posibles que casillas. Hay dos soluciones:

| | Encadenamiento separado | Direccionamiento abierto |
|---|---|---|
| Otros nombres | *Hashing* **abierto**, direccionamiento **cerrado** | *Hashing* **cerrado** |
| Dónde va lo que colisiona | En una **lista enlazada** de esa casilla | En **otra casilla** del mismo array |
| Crecimiento | Sin límite | Hasta llenar el array |
| Caché del procesador | Peor, por los punteros | Mejor |

> [!warning] El cruce de nombres
> *Hashing* **abierto** = direccionamiento **cerrado**. *Hashing* **cerrado** = direccionamiento **abierto**. Piensa en si la clave puede salir **fuera** de la tabla (abierto, lista) o se queda **dentro** (cerrado).

## 4. Los tres sondeos (direccionamiento abierto)

| Sondeo | Siguiente intento |
|---|---|
| **Lineal** | Intervalo fijo, normalmente +1 |
| **Cuadrático** | El intervalo crece: +1, +4, +9… |
| **Doble hash** | El salto lo da **otra función hash** |

> [!example] Lineal
> Tabla de 10. Entran 15 (casilla 5) y 25 (también 5). El 25 prueba la 6; si está libre, se queda. El defecto es el **agrupamiento**: se forman bloques llenos que alargan las búsquedas.

## 5. Factor de carga

`factor = elementos guardados / casillas`

- **Alto**: tabla casi llena, más colisiones.
- **Bajo**: tabla holgada, pero gasta memoria.

Cuando pasa de un umbral (0,75 en Java), la tabla se amplía y se recolocan las claves (*rehashing*).

> [!warning] La última pregunta está mal planteada
> El test asocia factor **alto** con *hashing* cerrado. Es al revés: el cerrado se degrada mucho cerca de 1, y por encima de 1 ni siquiera es posible. El **abierto** (listas) aguanta mejor una carga alta. «Bajo = vacía» y «alto = llena» sí es correcto.

## 🔑 Resumen ultra-rápido

- Hash de la clave → módulo → casilla. Promedio **O(1)**.
- Colisión: claves distintas, mismo índice.
- Encadenamiento = lista = *hashing* abierto. Sondeo = mismo array = *hashing* cerrado.
- Lineal +1; cuadrático crece; doble hash usa otra función.
- Factor de carga alto = más colisiones.
