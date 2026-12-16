<!-- Supuesto del Bloque III: SQL, git, CSS, JavaScript, PHP, servlets y REST | B3-T1.2, T3, T5.2, T6, T7 y T9 -->
> [!abstract] Qué vas a leer
> Veinte preguntas de **leer código y elegir**: un modelo de datos, una consulta con `HAVING`, git, selectores CSS, JavaScript, PHP, servlets y REST. Aquí tienes el **motivo** de cada respuesta, con el código mínimo.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Los temas están en tus notas del Bloque III.

## 1. Modelo de datos

**La entidad Deuda.** Un ayuntamiento debe a varios acreedores en varios años. ¿Qué identifica una deuda? Las tres cosas juntas:

`Deuda (`**`idAyuntamiento, idAcreedor, ejercicio`**`, importeDeuda)`

Está en 3FN: el importe depende de **toda** la clave.

**Que cada auxiliar tenga interventor.** La clave primaria de **Interventor** pasa a ser **clave ajena en Auxiliar**, con `NOT NULL`.

> [!tip] La clave viaja al lado «muchos»
> Un interventor tiene muchos auxiliares → la clave ajena va en **Auxiliar**.

**Cursos y profesores.** `Cursos (IDCurso, …, IDDepartamento, NombreDepartamento, IDProfesor, ProfesorNombre)` está en **2FN**, porque la clave es simple y no puede haber dependencias parciales. **No en 3FN**: `NombreDepartamento` depende de `IDDepartamento`, que no es clave (**transitiva**).

## 2. WHERE o HAVING

Deuda total de los ayuntamientos con **al menos 2 acreedores** en 2015:

```sql
select Ayuntamiento.idAyuntamiento, sum(Deuda.importeDeuda)
from Ayuntamiento
inner join Deuda on Ayuntamiento.idAyuntamiento = Deuda.idAyuntamiento
where Deuda.ejercicio = 2015
group by Ayuntamiento.idAyuntamiento
having count(*) > 1;
```

> [!important] La diferencia
> **WHERE** filtra **filas**, antes de agrupar. **HAVING** filtra **grupos**, después. Una condición con `count`, `sum` o `avg` va en **HAVING**.

Basta `count(*)` porque, fijado el año, cada fila es un acreedor distinto: lo garantiza la clave primaria.

## 3. Git: deshacer

| Comando | Qué hace | ¿Reescribe el historial? |
|---|---|---|
| **`git revert <hash>`** | Crea un commit **nuevo** que anula el otro | **No**: seguro si ya está compartido |
| **`git reset --hard <hash>`** | Vuelve atrás y **descarta** lo posterior | **Sí**: peligroso |

`--soft` conserva los cambios preparados; `--mixed` (por defecto), en el directorio de trabajo. `git rollback` no existe.

## 4. CSS: qué selector gana

- `p strong` (**espacio**): un `strong` **dentro** de un `p`, a cualquier nivel.
- `strong.destacado` (**sin espacio**): un `strong` **que tiene** esa clase.
- `strong.destacado .destacado2`: un elemento `.destacado2` **dentro** de un `strong.destacado`.

| Especificidad | Ejemplo | Puntos |
|---|---|---|
| Etiqueta | `strong` | 0-0-1 |
| Clase, atributo, pseudoclase | `.destacado` | 0-1-0 |
| Id | `#menu` | 1-0-0 |

Gana la **más específica**; si empatan, **la última** escrita.

> [!example] Resuelto
> `strong {color: blue}` · `p strong {color: red}` · `p strong b {color: green}`
> Un `strong` suelto sale **azul**; dentro de un párrafo, **rojo**; un `b` dentro de ese `strong`, **verde**.

**Hoja externa**: `<link rel="stylesheet" href="estilo.css">`. El orden de los atributos **da igual** y `type="text/css"` es opcional, por eso en el test hay más de una correcta.

## 5. JavaScript y Python

Para escribir en la página: `document.getElementById("mensajeSaludo").textContent = "Hola";`. El error típico es calcular el texto y no asignarlo, o llamar con un `id` distinto.

`{1,2,3,4,5,6}.symmetric_difference({4,5,6,7,8,9})` → **`{1, 2, 3, 7, 8, 9}`**: lo que está en **uno de los dos, pero no en ambos**.

| Operación | Símbolo en Python |
|---|---|
| Unión | `a \| b` |
| Intersección | `a & b` |
| Diferencia | `a - b` |
| Diferencia simétrica | `a ^ b` |

## 6. PHP

> [!important] Tres signos distintos
> **`=`** asigna · **`==`** compara el valor · **`===`** compara valor **y tipo**. `if ($edad = 18)` **asigna** y siempre es verdadero.

Las condiciones van **entre paréntesis** y las variables empiezan por **`$`**.

**Contraseñas**: `password_hash($clave, PASSWORD_BCRYPT)` para guardar, o con `PASSWORD_ARGON2ID`; **`password_verify()`** para comprobar. Nunca MD5 ni SHA-1.

| Herramienta PHP | Equivale en Java a |
|---|---|
| **Composer** (dependencias) | Maven, Gradle |
| **PHPUnit** (pruebas) | JUnit |
| **Monolog** (registro) | Log4j |
| **Doctrine** (ORM) | Hibernate |

> [!warning] Desfasado
> `php bin/console server:run` es de **Symfony 4 o anterior**. Hoy se usa **`symfony server:start`**.

## 7. Java en el servidor

- **Servlet**: clase que extiende **`HttpServlet`**, anotada con **`@WebServlet("/ruta")`**, con **`doGet(request, response)`**. Se fija el tipo con `response.setContentType("text/html")` y se escribe con `response.getWriter()`.
- Desde **Jakarta EE 9**, los paquetes son **`jakarta.servlet`**, no `javax.servlet`.
- **`java.net.Authenticator`**: obtiene credenciales para una conexión de red.

**De texto a decimal**

| Lenguaje | Código |
|---|---|
| Java | `Float.parseFloat("123.45")` |
| C# | `float.Parse("123.45")` |
| C | `atof("123.45")` |
| C++ | `std::stringstream` o `std::stof` |

## 8. HTTP y REST

| Método | Uso | ¿Idempotente? |
|---|---|---|
| **GET** | Leer | Sí |
| **POST** | Crear | **No** |
| **PUT** | Sustituir **entero**, o crear si no existe | **Sí** |
| **PATCH** | Cambiar **una parte** | No necesariamente |
| **DELETE** | Borrar | Sí |

**Content-Type**: `text/plain`, `application/json`, `video/webm`… Para subir archivos es **`multipart/form-data`**. El test lo invierte (`data-form`) para despistar.

**UML**: el diagrama **funcional** de comportamiento es el de **casos de uso**.

## 🔑 Resumen ultra-rápido

- Clave de Deuda = ayuntamiento + acreedor + ejercicio. La clave ajena va en el lado «muchos».
- Clave simple → al menos **2FN**; dependencia transitiva → no 3FN.
- **WHERE** filas; **HAVING** grupos.
- **revert** añade; **reset --hard** reescribe.
- CSS: id > clase > etiqueta; a igualdad, la última. Con espacio = dentro de.
- PHP: `=`, `==`, `===`; `password_hash` y `password_verify`.
- **PUT** sustituye o crea, idempotente; **PATCH** cambia una parte. `multipart/form-data`.
