<!-- Los JOIN de SQL, con el caso de helados y sabores | B3-T3 SQL (Parte IV, consultas) -->
> [!abstract] Qué vas a leer
> Todos los **JOIN** de SQL sobre dos tablas pequeñas: cuáles filas salen con cada uno, cómo se consigue «solo lo que no casa» y cómo se imita el **FULL JOIN** en MySQL, que no lo tiene.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**; las filas de ejemplo son inventadas. Tienes las consultas en **B3-T3 SQL**, Parte IV.

## 1. Las dos tablas

**helados** (la de la izquierda)

| id | sabor_helado |
|---|---|
| 1 | fresa |
| 2 | nata |
| 3 | turrón |

**sabores** (la de la derecha)

| nombre |
|---|
| fresa |
| nata |
| limón |

Coinciden fresa y nata. **Turrón** solo está en la izquierda y **limón**, solo en la derecha. La condición es siempre `on helados.sabor_helado = sabores.nombre`.

## 2. Qué devuelve cada JOIN

| JOIN | Filas | Resultado |
|---|---|---|
| **INNER JOIN** | Solo las que **coinciden** | fresa, nata |
| **LEFT JOIN** | Todas las de la **izquierda** | fresa, nata, turrón–NULL |
| **RIGHT JOIN** | Todas las de la **derecha** | fresa, nata, NULL–limón |
| **FULL OUTER JOIN** | **Todas** | fresa, nata, turrón–NULL, NULL–limón |
| **CROSS JOIN** | Todas con todas (sin ON) | 3 × 3 = **9** |

> [!tip] Izquierda y derecha
> La izquierda es la tabla que va tras **FROM**; la derecha, la que va tras **JOIN**. `OUTER` es opcional: `LEFT JOIN` = `LEFT OUTER JOIN`.

```sql
select *
from helados
left join sabores on helados.sabor_helado = sabores.nombre;
```

## 3. Solo lo que no casa

Se hace el JOIN externo y se filtran las filas que quedaron con **NULL en la otra tabla**:

| Quiero | Consulta |
|---|---|
| Helados **sin** sabor registrado | `left join …` + `where sabores.nombre is null` → turrón |
| Sabores que **nadie** usa | `right join …` + `where helados.sabor_helado is null` → limón |
| Las dos cosas | `full outer join …` + `where sabores.nombre is null or helados.sabor_helado is null` |

> [!important] El NULL se busca en la tabla contraria
> En un LEFT JOIN, la que puede faltar es la **derecha**: ahí se pregunta por NULL. Y siempre con **`IS NULL`**, nunca con `= NULL`, que no es verdadero jamás.

Al revés, si en un RIGHT JOIN exiges que la izquierda **no** sea nula (`where helados.sabor_helado is not null`), lo que queda es un **INNER JOIN**.

## 4. MySQL y MariaDB no tienen FULL JOIN

Se unen un LEFT y un RIGHT:

```sql
select * from helados left join sabores on helados.sabor_helado = sabores.nombre
union
select * from helados right join sabores on helados.sabor_helado = sabores.nombre;
```

| | Duplicados | Efecto aquí |
|---|---|---|
| **UNION** | Los **elimina** | 4 filas, como el FULL JOIN |
| **UNION ALL** | Los **conserva** | 6 filas: fresa y nata salen dos veces |

> [!example] Cuándo interesa UNION ALL
> Para sacar «solo lo que no casa por ningún lado»: LEFT con `is null` **UNION ALL** RIGHT con `is null`. Las dos partes no comparten filas, así que no hay duplicados que quitar, y UNION ALL es más rápido.

> [!note] Matiz
> `UNION` quita **todas** las filas repetidas. Si una tabla tuviera de verdad dos filas idénticas, también las fundiría, cosa que un FULL JOIN no haría.

## 5. INNER es opcional

El test marca como incorrecto `join` a secas «en SQL genérico». **No es así**: en el estándar SQL la palabra `INNER` es **opcional**, y `JOIN` significa `INNER JOIN` en todos los gestores habituales (MySQL, PostgreSQL, Oracle, SQL Server).

## 🔑 Resumen ultra-rápido

- **INNER** = coincidencias. **LEFT** = toda la izquierda (la del FROM). **RIGHT** = toda la derecha. **FULL** = todo. **CROSS** = producto cartesiano.
- Lo que no casa sale con **NULL**. Solo eso: JOIN externo + **`IS NULL`** sobre la **otra** tabla.
- MySQL y MariaDB **no tienen FULL JOIN**: `LEFT … UNION … RIGHT`.
- **UNION** quita duplicados; **UNION ALL** no.
- `JOIN` = `INNER JOIN`, aunque el test diga otra cosa.
