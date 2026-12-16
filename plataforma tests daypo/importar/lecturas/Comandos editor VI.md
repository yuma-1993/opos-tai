<!-- Los modos de vi y sus órdenes básicas | B2-T4.3 -->
> [!abstract] Qué vas a leer
> El editor **vi** (hoy casi siempre **vim**). Desconcierta porque una tecla hace cosas distintas según el **modo**. Con eso claro, quedan unas quince órdenes.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Los tres modos

| Modo | Cómo se entra | Para qué |
|---|---|---|
| **Comando** (normal) | Es el **inicial**; se vuelve con **Esc** | Moverse, borrar, copiar |
| **Inserción** | `i`, `a`, `o`… | **Escribir** texto |
| **Ex** (última línea) | `:` desde el modo comando | Guardar, salir, sustituir |

> [!important] Si te pierdes
> Pulsa **Esc**: siempre vuelves al modo comando.

## 2. Entrar en inserción

| Tecla | Dónde escribe |
|---|---|
| `i` | A la **izquierda** del cursor (*insert*) |
| `a` | A la **derecha** del cursor (*append*) |
| `I` | Al **principio** de la línea |
| `A` | Al **final** de la línea |
| `o` | En una línea nueva **debajo** |
| `O` | En una línea nueva **encima** |

> [!tip] Minúscula y mayúscula
> Minúscula actúa junto al **cursor**; mayúscula, en el extremo de la **línea**.

## 3. Borrar, copiar y pegar

| Orden | Efecto |
|---|---|
| `x` | Borra el **carácter** bajo el cursor |
| `dw` | Borra la **palabra** (*delete word*) |
| `dd` | Borra la **línea** entera |
| `D` | Borra hasta el final de la línea |
| `yy` | **Copia** la línea (*yank*) |
| `p` | **Pega** detrás |
| `u` | **Deshace** |

> [!example] Los números multiplican
> `3dd` borra tres líneas y `5x` borra cinco caracteres.

## 4. Guardar y salir

| Orden | Efecto |
|---|---|
| `:w` | Guarda |
| `:q` | Sale, si no hay cambios |
| `:q!` | Sale **sin guardar** |
| `:wq`, `:x` o `ZZ` | Guarda y sale |

La **exclamación** significa «hazlo aunque protestes».

## 5. Moverse y buscar

| Orden | Efecto |
|---|---|
| `h` `j` `k` `l` | Izquierda, abajo, arriba, derecha |
| `gg` y `G` | Principio y final del archivo |
| `/texto` | Busca hacia delante (`n`, siguiente) |
| `:%s/a/b/g` | Sustituye en todo el archivo |

> [!warning] Abrir en una línea concreta
> El test acepta `vi [número] fichero`. La sintaxis real lleva un **más**: `vi +25 fichero` abre en la línea 25, y `vi + fichero`, en la última.

## 🔑 Resumen ultra-rápido

- Comando (inicial, Esc), inserción (`i`, `a`…) y Ex (`:`).
- `i` izquierda, `a` derecha, `A` final de línea, `o` línea debajo.
- `x` carácter, `dw` palabra, `dd` línea, `u` deshace.
- `:w` guarda, `:q!` sale sin guardar, `:wq` guarda y sale.
