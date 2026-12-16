---
tags:
  - bloque3
  - tema2
  - lenguajes-de-programacion
  - tipos-de-datos
  - operadores
  - estructuras-de-control
  - recursividad
  - paso-de-parametros
bloque: 3
tema: 2
titulo: "Lenguajes de programación. Representación de tipos de datos. Operadores. Instrucciones condicionales. Bucles y recursividad. Procedimientos, funciones y parámetros. Vectores y registros. Estructura de un programa"
estado: por-repasar
importancia: 2   # unas 2 preguntas por examen desde 2019 (17 en los exámenes 2018–2025)
preguntas_examen: 2
---

# 🔥🔥 Tema 2 · Bloque 3 — Lenguajes de programación

> [!abstract] De qué va este tema
> Es el epígrafe III.2: los **fundamentos comunes a cualquier lenguaje**. Qué tipos de lenguajes y de traductores hay; cómo se representan los datos; qué hacen los operadores (con los de bits, que el INAP pregunta con trampa); cómo se controla el flujo con condicionales, bucles y recursividad; cómo se pasan los parámetros a funciones y procedimientos; y cómo se guardan los datos en vectores y registros. El INAP lo pregunta sobre todo con **trazas**: «¿qué valor sale?», «¿cuántas veces se ejecuta?». La sintaxis de cada lenguaje está en [[B3 - T5.1 JAVA]], [[B3 - T5.3 .NET]], [[B3 - T7.4 SCRIPTING FRONT]] y [[B3 - T7.5 SCRIPTING BACK]].

> [!complemento] Conocimiento general de Claude (no hay PDF ni temario de origen)
> Esta nota se escribió el 02-12-2026 porque el epígrafe no tenía nota propia y cae **unas 2 preguntas por examen** (17 preguntas en 2018–2025). **No sale de ninguna fuente de la bóveda**: todo es conocimiento general. Se ha construido a partir de esas 17 preguntas oficiales, citadas como «INAP año», cubriendo también lo que las rodea. Si aparece un temario de este tema, hay que contrastarla con él.

---

## 1. Lenguajes y traductores

### 1.1 Generaciones

| Generación | Qué es | Ejemplos |
|---|---|---|
| **1GL** | **Lenguaje máquina**: binario, depende del procesador | Códigos de operación en binario |
| **2GL** | **Ensamblador**: mnemónicos (`MOV`, `ADD`) uno a uno con el código máquina | x86 assembly |
| **3GL** | **Alto nivel**, procedimentales: independientes de la máquina | **C, C++**, Java, C#, Pascal, COBOL, Fortran, Python |
| **4GL** | Más cerca del problema que del algoritmo: se dice **qué** se quiere | **SQL**, generadores de informes, Natural |
| **5GL** | Basados en restricciones y lógica, asociados a la IA | **Prolog**, Mercury |

> [!important] Trampa de examen
> **C++ es de tercera generación**, no de segunda (INAP 2022). La segunda es el ensamblador.

### 1.2 Paradigmas

| Paradigma | Idea | Ejemplos |
|---|---|---|
| **Imperativo estructurado / procedimental** | Secuencia de órdenes que cambian el estado, con secuencia, selección e iteración | C, **Pascal**, Fortran, COBOL |
| **Orientado a objetos** | Objetos con estado y comportamiento: clases, herencia, polimorfismo | **C++, Objective-C**, Java, C#, Smalltalk, Python, Ruby |
| **Funcional** | Funciones sin efectos secundarios, inmutabilidad | Haskell, Lisp, Erlang, **F#** |
| **Lógico** | Hechos y reglas, el motor deduce | **Prolog** |
| **Multiparadigma** | Mezcla varios | **Oz** (incluye objetos), Python, Scala, JavaScript |

- **Pascal no es orientado a objetos** (respuesta de INAP 2018 PI). Su derivado Object Pascal (Delphi) sí lo es.
- En **F#**, `let` **enlaza un nombre a un valor o a una función** y por defecto es inmutable: no existe `let immutable` (para poder cambiarlo se usa `let mutable`). Los comentarios multilínea van entre `(*` y `*)`. `sbyte` es un entero de 8 bits **con** signo (INAP 2024 PI).

### 1.3 Traductores

| Traductor | Qué hace |
|---|---|
| **Compilador** | Transforma **todo** el código fuente en otro de **más bajo nivel** (objeto o máquina) **antes** de ejecutarlo |
| **Intérprete** | **Ejecuta directamente** las instrucciones, una a una, sin generar un ejecutable |
| **Transpilador** (*source-to-source*) | Traduce entre lenguajes de **nivel parecido**: TypeScript → JavaScript, Babel (ES2022 → ES5). **No** es «intérprete y compilador a la vez» (la FALSA de INAP 2022) |
| **Compilador cruzado** | Genera ejecutable para **otra plataforma** distinta de aquella en la que se ejecuta (compilar en x86 para ARM) |
| **Ensamblador** | Traduce ensamblador a código máquina |
| **Enlazador** (*linker*) | Une los módulos objeto y las bibliotecas en un ejecutable |
| **JIT** (*just in time*) | Compila a código máquina **en tiempo de ejecución** (JVM, CLR de .NET) |

> [!note] El caso de Java
> `javac` compila a **bytecode**, un código **intermedio** que no es el binario de ninguna máquina real. La **JVM** lo interpreta o lo compila con JIT. Por eso «el bytecode es el código binario obtenido tras compilar» es falso (INAP 2022). .NET hace lo mismo con el **CIL**.

### 1.4 Tipado

| | Qué significa | Ejemplos |
|---|---|---|
| **Estático** | El tipo se comprueba **al compilar** | Java, C, C#, C++ |
| **Dinámico** | El tipo se comprueba **al ejecutar**; una variable puede cambiar de tipo | Python, JavaScript, Ruby, PHP |
| **Fuerte** | No mezcla tipos sin conversión explícita | Python (`"a" + 1` da error), Java |
| **Débil** | Convierte solo | JavaScript (`"5" * 2` da `10`), C |

---

## 2. Representación de tipos de datos

### 2.1 Tipos simples (primitivos)

| Tipo | Representación | En Java |
|---|---|---|
| **Entero** | Binario en **complemento a 2** (ver [[B2 - T1 INFORMATICA BASICA]]) | `byte` 8 bits (−128 a 127), `short` 16, `int` 32, `long` 64 |
| **Real** | **Coma flotante IEEE 754** | `float` 32 bits, `double` 64 bits |
| **Carácter** | Código del juego de caracteres (ASCII, Unicode) | `char` 16 bits (UTF-16) |
| **Lógico** | Verdadero o falso | `boolean` |

- Con `n` bits con signo (complemento a 2) se representa de **−2ⁿ⁻¹ a 2ⁿ⁻¹ − 1**. Sin signo, de **0 a 2ⁿ − 1**.
- En C el tamaño de `int` **depende de la plataforma** (normalmente 32 bits); `char` ocupa 1 byte.
- **Desbordamiento**: al pasarse del máximo, el entero «da la vuelta» (en Java, `Integer.MAX_VALUE + 1` = `Integer.MIN_VALUE`).

### 2.2 Tipos estructurados

| Tipo | Elementos | Acceso |
|---|---|---|
| **Vector / array** | **Homogéneos** (todos del mismo tipo), número fijo | Por **índice** |
| **Registro** (*struct*, *record*) | **Heterogéneos**, cada uno con su nombre (campo) | Por **nombre**: `alumno.nombre` |
| **Cadena** | Secuencia de caracteres | Por índice |
| **Conjunto**, **fichero**, **puntero** | Ver [[B2 - T3 ESTRUCTURAS DE DATOS Y ALGORITMOS]] | |

---

## 3. Operadores

### 3.1 Tipos

| Tipo | Operadores (C, Java, JavaScript) | Ojo |
|---|---|---|
| **Aritméticos** | `+ - * / %` | Con dos enteros, `/` es **división entera**: `7 / 2` = 3. `%` = resto: `7 % 2` = 1 |
| **Relacionales** | `== != < > <= >=` | En JS, `===` compara también el tipo |
| **Lógicos** | `&&` (y), `\|\|` (o), `!` (no) | **Cortocircuito**: si con el primer operando ya se sabe el resultado, el segundo no se evalúa |
| **De bits** | `&` (AND), `\|` (OR), **`^` (XOR)**, `~` (NOT), `<<`, `>>` | **`^` no es potencia** en C, Java ni JS |
| **Asignación** | `= += -= *= /= %=` | `x += 2` equivale a `x = x + 2` |
| **Incremento** | `++`, `--` | `i++` usa el valor y **después** suma; `++i` suma **antes** |
| **Ternario** | `condición ? valorSiCierto : valorSiFalso` | |

> [!example] Las dos trazas de operadores del INAP
> - **Java, `x = 6`, `y = 3`, `x ^ y`** (INAP 2019): es XOR bit a bit. 6 = `110`, 3 = `011` → `101` = **5**. No es 216 (potencia) ni 63.
> - **JavaScript, `a = 10`, `b = 4`, `c = 4`: `(a + b) % 2 == 0 ? c + 4 : c - 2`** (INAP 2025): 14 % 2 = 0, la condición es cierta → `c + 4` = **8**.

> [!tip] Potencia en cada lenguaje
> Java: `Math.pow(x, y)`. JavaScript y Python: `x ** y`. C: `pow(x, y)` de `math.h`. En **ningún** caso `^`.

### 3.2 Precedencia (de más a menos, en C, Java y JS)

1. Paréntesis.
2. Unarios: `!`, `++`, `--`, `-` (signo).
3. `*`, `/`, `%`.
4. `+`, `-`.
5. `<<`, `>>`.
6. `<`, `>`, `<=`, `>=`.
7. `==`, `!=`.
8. `&`, luego `^`, luego `|`.
9. `&&`, luego `||`.
10. Ternario `?:`.
11. Asignaciones.

> [!example] Evaluar expresiones lógicas (INAP 2024)
> Con `a = 1, b = 2, c = 3, d = 1`, la única cierta es **`not (a == c) and (c > b)`**: `not(falso)` = cierto, y `3 > 2` = cierto.
> Para las demás, basta con encontrar una parte falsa en un `and`: por ejemplo `(a >= b)` es falso y `(a < d)` es falso, así que su `or` es falso y todo el `and` cae.

---

## 4. Instrucciones condicionales (alternativas)

| Estructura | Cuándo |
|---|---|
| **Simple**: `if (c) { … }` | Hacer algo solo si se cumple |
| **Doble**: `if (c) { … } else { … }` | Una cosa u otra |
| **Múltiple anidada**: `if … else if … else` | Varias condiciones distintas |
| **`switch` / `case`** | Varios valores de **una misma expresión**. En C y Java, sin `break` sigue ejecutando el caso siguiente (*fall-through*). `default` = ningún caso |
| **Ternario** | Una expresión que vale una cosa u otra (sección 3) |

En Python no hay llaves: el bloque se marca con la **sangría**. Ver [[B3 - T7.5 SCRIPTING BACK]].

---

## 5. Bucles y recursividad

### 5.1 Bucles

| Bucle | Dónde evalúa la condición | Veces que se ejecuta el cuerpo |
|---|---|---|
| **`while`** | **Al principio** | **0 o más** |
| **`do … while`** (*repeat … until* en Pascal) | **Al final** | **1 o más**: **se ejecuta una vez antes de evaluar la condición** (INAP 2019 LI y PI) |
| **`for`** | Al principio, con contador | Número conocido de veces |
| **`for each`** | Recorre una colección | Una por elemento |

- `break` sale del bucle. `continue` salta a la siguiente vuelta.
- Ojo: en Pascal, `repeat … until` repite **hasta que** la condición sea cierta; `do … while` repite **mientras** lo sea.

> [!example] Las dos trazas de bucles del INAP
> - **C, `s = 1; n = 5; for (i = 1; i <= n; i++) s = s * i;`** (INAP 2018 PI): calcula 5! → **`s = 120`**. Al salir, **`i = 6`**: la condición `6 <= 5` falla y por eso termina. (Error típico: decir `i = 5`, o `s = 720`, que es 6!.)
> - **`x = 0; while x < 100 do (x = x + 1; print x; x = x - 1;)`** (INAP 2024 LI y PI): en cada vuelta `x` sube a 1, imprime 1 y vuelve a 0, así que nunca llega a 100. **Bucle infinito**.
>
> **Método**: haz una tabla con una columna por variable y apunta su valor tras cada vuelta, incluida la comprobación que hace salir del bucle.

### 5.2 Recursividad

Una función es **recursiva** cuando se llama a sí misma. Necesita:
- **Caso base**: el que se resuelve sin volver a llamarse. Sin él, la recursión es infinita y acaba en **desbordamiento de pila** (*stack overflow*).
- **Caso recursivo**: se llama con un problema **más pequeño** que se acerca al caso base.

```java
int factorial(int n) {
    if (n <= 1) return 1;            // caso base
    return n * factorial(n - 1);     // caso recursivo
}
```

| Concepto | Qué es |
|---|---|
| **Recursión directa** | La función se llama a sí misma |
| **Recursión indirecta (mutua)** | A llama a B y B llama a A |
| **Recursión de cola** | La llamada recursiva es lo último que se hace; algunos compiladores la convierten en un bucle |
| **Pila de llamadas** | Cada llamada guarda sus variables locales y su dirección de retorno en la pila; se deshace al volver |

- Todo algoritmo recursivo se puede pasar a **iterativo**, y al revés.
- La recursión es más clara para problemas recursivos por naturaleza (árboles, divide y vencerás, Torres de Hanói), pero gasta más memoria por la pila. Fibonacci recursivo «ingenuo» repite cálculos: es exponencial.

---

## 6. Procedimientos, funciones y parámetros

### 6.1 Función frente a procedimiento

| | **Función** | **Procedimiento** |
|---|---|---|
| Devuelve un valor | **Sí** (`return valor`) | **No** (en C o Java, `void`) |
| ¿Puede ir **dentro de una expresión**? | **Sí**: `y = 2 * f(x)` | **No**: se llama como una instrucción suelta |
| ¿Necesita `return`? | Sí, con valor | **No es obligatorio** |

Por eso, en INAP 2024 son falsas «una llamada a un procedimiento puede aparecer como operando de una expresión» y «todo procedimiento debe ejecutar `return`».

### 6.2 Parámetros

- **Formales**: los que aparecen en la **definición** (`void f(int a)`). **Actuales o reales**: los valores que se pasan en la **llamada** (`f(5)`).

| Paso | Qué recibe la función | Efecto | Uso |
|---|---|---|---|
| **Por valor** | Una **copia** del valor | Cambiarlo dentro **no afecta** a la variable de fuera | Parámetros de **entrada** |
| **Por referencia** | La **dirección** de la variable | Cambiarlo dentro **sí cambia** la variable de fuera | Parámetros de **entrada/salida** (respuesta de INAP 2024) |

> [!important] Trampa
> «El paso por referencia envía una copia del valor» es **falso**: eso es el paso **por valor**.

| Lenguaje | Cómo pasa los parámetros |
|---|---|
| **C** | Siempre por valor. La referencia se simula pasando un **puntero** (`&x`) |
| **C++** | Por valor, o por referencia con `&` (`void f(int &x)`) |
| **Java** | **Siempre por valor**. En los objetos se copia la **referencia**: se puede cambiar el objeto, pero no sustituirlo por otro |
| **C#** | Por valor, o por referencia con **`ref`** (entrada/salida), **`out`** (solo salida) e `in` (solo lectura) |
| **Pascal** | Por valor, o por referencia con **`var`** |

### 6.3 Ámbito y sobrecarga

- **Ámbito**: una variable **local** solo existe dentro de su función o bloque. Una **global** se ve en todo el programa. Las variables `static` locales de C conservan su valor entre llamadas.
- **Sobrecarga**: **varias funciones con el mismo nombre en el mismo ámbito**, que se distinguen por el **número o el tipo de sus parámetros**. Es lo que permite C++ y se llaman **funciones sobrecargadas** (INAP 2022). Si solo cambia el tipo de retorno, **no** basta. Ver también [[B3 - T4.1 PATRONES DE DISENO Y SOLID]] (POO).

---

## 7. Vectores y registros

### 7.1 Vectores (arrays)

Un **array o vector** es un tipo de dato estructurado que guarda un conjunto de datos **homogéneo**, con cada elemento en **posiciones consecutivas de memoria**, y se accede a ellos por un **índice**. Es la afirmación verdadera de INAP 2022 LI y PI.

- **Índices**: empiezan en **0** en C, C++, Java, C#, JavaScript y Python. En Pascal se elige el rango (`array[1..10]`); en Fortran y COBOL empiezan en 1.
- **Tamaño fijo** en C, Java y C# (estático). Para crecer: listas dinámicas (`ArrayList`, `List<T>`, arrays de JS y Python).
- **Matriz**: array de dos dimensiones (`int m[3][4]`). C la guarda **por filas** y Fortran **por columnas**.

| Lenguaje | Declaración correcta |
|---|---|
| **C / C++** | `int v[5];` · `int v[] = {1, 2, 3, 4, 10, 9, 80, 70, 19};` (**correcta**: el tamaño se deduce de la lista; INAP 2022) |
| **Java** | `int[] v = new int[5];` · `int[] v = {1, 2, 3};` · `int v[] = {1, 2, 3};` (también válida) |
| **C#** | `int[] v = new int[5];` · `int[] v = new int[] {1, 2, 3};` · **`int[] v = new[] {1, 2, 3};`** · `int[] v = {1, 2, 3};` (en C# los corchetes van **detrás del tipo**, nunca detrás del nombre; INAP 2019 supuesto) |
| **JavaScript** | `let v = [1, 2, 3];` |
| **Python** | `v = [1, 2, 3]` (es una lista) |

- **Slice** (rebanada): **una subestructura del array**, es decir, un trozo contiguo de él (INAP 2025 PI). Ejemplos: Python `v[1:3]` (posiciones 1 y 2, la 3 no entra), JavaScript `v.slice(1, 3)`, Go `v[1:3]`. No es su longitud ni su primer o último elemento.
- **Recorrido**: `for (int i = 0; i < v.length; i++)`. El error típico es usar `<=`, que se sale del array (*off-by-one*, `ArrayIndexOutOfBoundsException`).

### 7.2 Registros

Un **registro** agrupa datos **de distinto tipo** con un nombre cada uno:

```c
struct Alumno {          /* C */
    int  id;
    char nombre[50];
    float nota;
};
struct Alumno a;  a.nota = 7.5;
```

- En Pascal es `record`, en C# `struct` (o `record` desde C# 9), en Java una clase (o `record` desde Java 16).
- **Array de registros**: `struct Alumno clase[30];` → `clase[3].nota`. Es la base de las tablas y los ficheros de registros ([[B2 - T3 ESTRUCTURAS DE DATOS Y ALGORITMOS]]).

---

## 8. Estructura de un programa

| Parte | Qué contiene |
|---|---|
| **Cabecera** | El nombre del programa (o de la función) y sus parámetros |
| **Declaraciones** | Constantes, tipos y variables que se van a usar (y, en algunos lenguajes, las bibliotecas: `#include`, `import`) |
| **Cuerpo (instrucciones)** | **Primitivas**: entrada, salida y **asignación**. **De control**: **alternativas** (condicionales) e **iterativas** (bucles). Y las llamadas a subprogramas |

- El bloque donde van las instrucciones **iterativas** (y las alternativas) es el de **control** (INAP 2025 PI).
- **Programación estructurada** (teorema de Böhm-Jacopini): cualquier algoritmo se puede escribir solo con **secuencia, selección e iteración**, sin `goto`.

```c
#include <stdio.h>               /* declaraciones: bibliotecas */
int main(void) {                 /* cabecera */
    int i, s = 1;                /* declaraciones: variables */
    for (i = 1; i <= 5; i++)     /* control: iterativa */
        s = s * i;               /* primitiva: asignación */
    printf("%d\n", s);           /* primitiva: salida */
    return 0;
}
```

En Java el punto de entrada es `public static void main(String[] args)` dentro de una clase. En Python no hace falta: se ejecuta de arriba abajo, y el bloque `if __name__ == "__main__":` hace de `main`.

---

## 🧩 Ampliación (10-12-2026)

> [!complemento] BNF y EBNF · conocimiento general de Claude
> | Notación | Qué es |
> |---|---|
> | **BNF** | Notación para escribir la **gramática** de un lenguaje: `<numero> ::= <digito> \| <digito><numero>` |
> | **EBNF** | BNF ampliada: `[ ]` opcional, `{ }` repetición, `( )` agrupación |

---

## 🔑 Resumen ultra-rápido

- 🧩 EBNF: `[ ]` opcional, `{ }` repetición (0 o más).
- Generaciones: 1GL máquina · 2GL ensamblador · **3GL alto nivel (C, C++, Java, Pascal)** · 4GL (SQL) · 5GL (Prolog).
- **Pascal no es OO**; C++, Objective-C, Java, C# y Oz sí. F#: `let` enlaza un nombre a un valor o función; `let mutable` para cambiarlo; comentarios `(* … *)`.
- Compilador (todo, a más bajo nivel, antes) · intérprete (ejecuta directamente) · **transpilador (fuente a fuente del mismo nivel; NO es intérprete + compilador)** · compilador cruzado (para otra plataforma). **Bytecode = código intermedio**, no binario.
- Estático/dinámico = cuándo se comprueba el tipo; fuerte/débil = si convierte solo.
- Enteros en complemento a 2 (`byte` −128…127), reales en IEEE 754; `char` de Java 16 bits.
- **`^` = XOR**, no potencia: `6 ^ 3 = 5`. `/` entre enteros trunca. `i++` (después) frente a `++i` (antes). `&&` y `||` en cortocircuito. Ternario `c ? a : b`.
- `while` 0+ veces; **`do…while` 1+ veces (ejecuta antes de evaluar)**; `for` con contador.
- Traza `for (i=1; i<=5; i++) s*=i` → **s = 120, i = 6**. `x=x+1; print; x=x-1` dentro de `while x<100` → **bucle infinito**.
- Recursión = caso base + caso recursivo; sin caso base → desbordamiento de pila. Directa, indirecta (mutua), de cola.
- **Función devuelve valor y va en expresiones; procedimiento no, y no necesita `return`.**
- **Por valor = copia (entrada); por referencia = dirección (entrada/salida).** Java siempre por valor; C# `ref`/`out`/`in`; C++ `&`; Pascal `var`.
- **Sobrecarga** = mismo nombre, distinta lista de parámetros (no basta el tipo de retorno).
- **Array: homogéneo, contiguo, por índice** (desde 0). C: `int v[] = {1,2,3};` correcto. C#: `int[] v = new[] {1,2,3};`. **Slice = subestructura del array.** Registro = heterogéneo, por nombre de campo.
- Estructura: cabecera → declaraciones → instrucciones (primitivas: E/S y asignación; **de control: alternativas e iterativas**). Böhm-Jacopini: secuencia, selección, iteración.

**Conexiones:**
- [[B2 - T1 INFORMATICA BASICA]]: complemento a 2, IEEE 754, sistemas de numeración.
- [[B2 - T3 ESTRUCTURAS DE DATOS Y ALGORITMOS]]: listas, pilas, colas, árboles (también los rojo-negro), ordenación.
- [[B3 - T4.1 PATRONES DE DISENO Y SOLID]]: POO, sobrecarga y polimorfismo.
- [[B3 - T5.1 JAVA]], [[B3 - T5.3 .NET]], [[B3 - T7.4 SCRIPTING FRONT]], [[B3 - T7.5 SCRIPTING BACK]]: la sintaxis de cada lenguaje.
