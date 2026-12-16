<!-- Redundancia, anomalías, dependencias funcionales e integridad | B3-T1.2 Diseño de BBDD (normalización) y B3-T3 SQL -->
> [!abstract] Qué vas a leer
> Por qué guardar todo en una sola tabla da problemas, cómo se llaman esos problemas (**anomalías**), cómo se arreglan separando tablas según las **dependencias funcionales** y qué reglas de **integridad** vigilan el resultado. Todo con un único ejemplo de productos y marcas.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La teoría está en tu nota **B3-T1.2**, Parte II (normalización).

## 1. El problema: una sola tabla

| id_producto | nombre_producto | stock | nombre_marca | dirección_marca | teléfono_marca |
|---|---|---|---|---|---|
| 1 | Leche entera | 50 | Lácteos Sur | C/ Mayor, 1 | 924 000 001 |
| 2 | Yogur | 30 | Lácteos Sur | C/ Mayor, 1 | 924 000 001 |
| 3 | Galletas | 80 | Trigo Real | C/ Nueva, 9 | 927 000 002 |

Los datos de la marca se repiten en cada producto. Esa **redundancia** provoca tres anomalías:

| Anomalía | Qué pasa |
|---|---|
| **De inserción** | No puedes dar de alta una marca **sin ningún producto** |
| **De actualización** | Si Lácteos Sur se muda, hay que cambiar **todas** sus filas; si olvidas una, quedan dos direcciones |
| **De borrado** | Si borras las Galletas, **pierdes** la dirección de Trigo Real |

> [!tip] Cómo reconocerlas en el enunciado
> «No puedo **añadir** porque me falta…» → inserción. «Tengo que cambiarlo **en varios sitios**» → actualización. «Al quitar una cosa **se va otra**» → borrado.

**Normalizar** es organizar las tablas para **reducir la redundancia**. La técnica es la **descomposición**: cada concepto, en su tabla.

## 2. Dependencias funcionales

**X → Y** («X determina Y») significa que, si conoces X, el valor de Y es **único**. Con el DNI sabes el nombre; con el nombre no sabes el DNI.

En el ejemplo hay dos:

- `{id_producto} → {nombre_producto, nombre_marca, stock_producto}`
- `{nombre_marca} → {dirección_marca, teléfono_marca}`

> [!warning] La dirección importa
> `{nombre_marca} → {id_producto}` es **falsa**: una marca tiene muchos productos.

Cada dependencia da una tabla, y su lado izquierdo es la **clave**:

| marcas | | productos |
|---|---|---|
| **id_marca** (PK) | ← | **id_producto** (PK) |
| nombre_marca | | nombre_producto |
| dirección, teléfono | | stock, **id_marca** (FK) |

> [!important] Qué forma normal se ha aplicado
> La dirección dependía del producto **a través de** la marca: `id_producto → nombre_marca → dirección`. Es una **dependencia transitiva**, y quitarla es la **tercera forma normal (3FN)**. La 2FN quita las dependencias **parciales** (de un trozo de una clave compuesta).

Se usa `id_marca` en vez del nombre porque un número corto no cambia aunque la marca se rebautice.

## 3. Las tres integridades

En el modelo relacional, una **tabla** se llama **relación**; una fila, **tupla**; una columna, **atributo**.

| Integridad | Regla | También llamada |
|---|---|---|
| **De entidad** | La **clave primaria** no se repite **ni es NULL** | Restricción de clave primaria |
| **Referencial** | La **clave foránea** coincide con un valor **existente** de la clave referenciada **o es NULL** | Restricción de clave foránea |
| **De dominio** | Cada valor es del **tipo y rango** permitidos | Restricción de dominio |

> [!example] ¿Qué inserciones se aceptan?
> En `marcas` solo existe la 10 (y no la 16 ni la 20):
> - `values (4, 'Leche con Vainilla', 10, 100)` → **sí**: la 10 existe.
> - `values (4, 'Leche con Vainilla', null, 100)` → **sí**: la clave foránea puede ser nula.
> - `values (4, 'Leche con Vainilla', 20, 100)` → **no**: la marca 20 no existe.

La foránea deja de admitir NULL si la columna se declara `NOT NULL` o si forma parte de la clave primaria.

### Qué pasa al borrar una marca con productos

| Opción | Efecto |
|---|---|
| `ON DELETE RESTRICT` / `NO ACTION` | No deja borrarla |
| `ON DELETE CASCADE` | Borra también sus productos |
| `ON DELETE SET NULL` | Deja `id_marca` a NULL |

## 🔑 Resumen ultra-rápido

- Redundancia → anomalías de **inserción, actualización y borrado**. Solución: **descomponer** (normalizar).
- **X → Y**: cada X tiene un único Y. El lado izquierdo es la clave de la nueva tabla.
- Separar la marca quita una dependencia **transitiva** = **3FN**.
- `id_marca`: **primaria** en marcas, **foránea** en productos.
- Entidad: PK única y no nula. Referencial: FK existente **o NULL**. Dominio: tipo correcto.
- Tabla = relación; fila = tupla; columna = atributo.
