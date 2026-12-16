<!-- Ficheros, permisos con chmod y procesos | B2-T4.3 -->
> [!abstract] Qué vas a leer
> Los comandos básicos de **UNIX** y, sobre todo, los **permisos**: cómo se lee un número como 635 sin dudar.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Comandos del test

| Comando | Qué hace |
|---|---|
| `cat` | Muestra un archivo en la salida estándar, de golpe |
| `less` | Lo muestra **interactivo**: avanzas, retrocedes y buscas |
| `touch` | Crea un archivo **vacío** o actualiza sus **fechas** |
| `pwd` | Directorio de trabajo **actual** |
| `du` | Espacio que ocupa un **fichero o directorio** |
| `df` | Espacio libre en los **sistemas de archivos** |
| `umount` | **Desmonta** un sistema de archivos (sin la «n» de *un-*) |
| `chown` | Cambia el **propietario** |
| `chgrp` | Cambia el **grupo** |
| `chmod` | Cambia los **permisos** |

> [!tip] `du` y `df`
> **du** = *disk usage*, lo usado por esto. **df** = *disk free*, lo libre en el disco.

## 2. Los permisos

Cada archivo tiene tres grupos de tres permisos, siempre en este orden: **usuario, grupo, otros**.

| Letra | Permiso | Valor |
|---|---|---|
| `r` | Lectura | 4 |
| `w` | Escritura | 2 |
| `x` | Ejecución | 1 |

Se **suman**. Las ocho posibilidades:

| Número | Permisos | Número | Permisos |
|---|---|---|---|
| 7 | `rwx` | 3 | `-wx` |
| 6 | `rw-` | 2 | `-w-` |
| 5 | `r-x` | 1 | `--x` |
| 4 | `r--` | 0 | `---` |

> [!example] `chmod 635 file.txt`
> - 6 = 4+2 → usuario `rw-` (110)
> - 3 = 2+1 → **grupo** `-wx` (011): **escritura y ejecución**
> - 5 = 4+1 → otros `r-x` (101)
>
> Resultado: `rw--wxr-x`.

> [!example] `chmod 770`
> Usuario `rwx`, grupo `rwx`, otros nada: `rwxrwx---` (111 111 000).

## 3. La forma simbólica

| Quién | | Operación | |
|---|---|---|---|
| `u` | Usuario, el dueño | `+` | Añade |
| `g` | Grupo | `-` | Quita |
| `o` | **Otros** | `=` | Deja exactamente eso |
| `a` | Todos (*all*) | | |

`chmod g+w informe` da escritura al grupo y no toca lo demás.

> [!warning] La «o» no es *owner*
> El dueño es `u` (*user*) y `o` es *others*. Es la trampa clásica.

## 4. Modificadores de `chmod`

| Opción | Efecto |
|---|---|
| `-R` | **Recursivo**: carpeta y todo lo de dentro |
| `-v` | Lista **todo** lo que procesa (*verbose*) |
| `-c` | Como `-v`, pero solo lo que **cambia** |
| `-f` | Calla los errores (*force*) |

## 5. Procesos con `ps`

| Opción | Qué hace |
|---|---|
| `ps` | Solo los de tu terminal |
| `ps -e` | **Todos** los procesos (*every*) |
| `ps -f` | Formato **completo** (*full*): más columnas |
| `ps -ef` | Todos, con formato completo |

> [!warning] Clave corregida
> Una pregunta del test daba `ps -f` como la opción que «lista todos los procesos». Eso lo hace **`-e`**; `-f` solo cambia las columnas. Está corregida en la web.

## 🔑 Resumen ultra-rápido

- `cat` de golpe, `less` interactivo, `touch` crea vacío, `du` ocupa, `pwd` dónde estoy.
- r 4, w 2, x 1; orden usuario, grupo, otros. 635 = `rw- -wx r-x`.
- `u` dueño, `g` grupo, `o` otros, `a` todos.
- `-R` recursivo, `-v` todo, `-c` solo cambios, `-f` sin errores.
- `ps -e` todos; `ps -f` formato completo.
