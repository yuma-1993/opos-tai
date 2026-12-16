<!-- Java, colecciones, DNIe y PL/SQL para el supuesto | B3-T5.1 Java, B3-T3 SQL, B4-T2.1 Oracle y B1-T6.1 DNIe -->
> [!abstract] Qué vas a leer
> Las preguntas salen de un supuesto práctico del Bloque III: **modificadores de acceso** y **colecciones** de Java, **NuGet**, los **certificados del DNIe** y, sobre todo, **PL/SQL**: qué es y qué partes tiene un bloque.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes Java en **B3-T5.1**, .NET en **B3-T5.3**, Oracle en **B4-T2.1** y el DNIe en **B1-T6.1**.

## 1. Los modificadores de acceso de Java

| Modificador | Misma clase | Mismo paquete | Subclase de otro paquete | Cualquiera |
|---|---|---|---|---|
| **`private`** | ✅ | ❌ | ❌ | ❌ |
| *(ninguno)*: *package-private* | ✅ | ✅ | ❌ | ❌ |
| **`protected`** | ✅ | ✅ | ✅ | ❌ |
| **`public`** | ✅ | ✅ | ✅ | ✅ |

> [!tip] Cada línea abre una puerta más
> Nada → **paquete** → paquete **+ hijos** → **todos**. Ojo: `protected` **también** incluye el paquete.

Si el enunciado dice «acceso directo desde **cualquier** otro objeto, **sin mediación de métodos**», la respuesta es **`public`**. Eso no significa que sea buena idea: lo normal es atributos `private` con *getters* y *setters* (**encapsulación**).

## 2. Colecciones: ¿admiten duplicados?

| Tipo | ¿Duplicados? | Idea |
|---|---|---|
| **`List`** | **Sí** | Ordenada, por índice |
| **`Set`** | **No** | Conjunto |
| **`Queue`** | **Sí** | Cola **FIFO** |
| **`Deque`** | **Sí** | *Double-Ended Queue*: se mete y se saca por **los dos extremos** |
| **`Stack`** | **Sí** | Pila **LIFO** |
| **`Map`** | Claves **no**, valores **sí** | No hereda de `Collection` |
| **`Collection`** | **Depende** | Es la interfaz genérica |

- **LIFO** (*Last In, First Out*): **pila**. Como los platos: sacas el último que pusiste.
- **FIFO** (*First In, First Out*): **cola**. Como en el súper.

`Stack` es una clase antigua; la documentación de Java recomienda usar **`Deque`** (con `ArrayDeque`) como pila.

## 3. PL/SQL

### Por qué existe

**SQL** es un lenguaje **declarativo** y **de dominio específico** (**DSL**, *Domain-Specific Language*): dices qué datos quieres, no cómo obtenerlos, y no sirve para programar un videojuego. No tiene variables ni bucles. **PL/SQL** (*Procedural Language/SQL*) es la extensión **procedimental** de **Oracle** que se los añade: variables, condiciones, bucles y errores. Se **compila y se guarda en la base de datos**.

| Gestor | Su lenguaje procedimental |
|---|---|
| **Oracle** | **PL/SQL** |
| **SQL Server** | **Transact-SQL (T-SQL)** |
| **PostgreSQL** | PL/pgSQL |

Java y **C#** son de **propósito general**. **FORTRAN** (*FORmula TRANslation*, IBM, 1957) fue el primer lenguaje de alto nivel extendido, pensado para cálculo científico.

### El bloque

Todo en PL/SQL se construye con **bloques**, y los bloques forman las **unidades de programa**: procedimientos, funciones, paquetes y disparadores.

| Parte | Contenido | ¿Obligatoria? |
|---|---|---|
| **`DECLARE`** | Variables, cursores, constantes | Opcional |
| **`BEGIN … END;`** | Las instrucciones | **Obligatoria** |
| **`EXCEPTION`** | Qué hacer si algo falla | Opcional |

```sql
DECLARE
  v_total NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_total FROM solicitudes;
  DBMS_OUTPUT.PUT_LINE('Hay ' || v_total);
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
```

> [!important] Dónde va EXCEPTION
> **Dentro** del bloque, antes del `END`. Y ojo a la jerarquía: los **bloques** se agrupan en **unidades de programa**, no al revés.

**Procedimiento o función**: la función **devuelve un valor** con `RETURN` y se puede usar dentro de un `SELECT`.

## 4. .NET y DNIe

- **NuGet**: gestor de paquetes de **.NET**. Equivale a Maven en Java, npm en Node y pip en Python.
- **Vigencia de los certificados cualificados**: como máximo **5 años** (60 meses; art. 4 de la Ley 6/2020). Los del **DNIe**: **2 años** (24 meses; art. 11.3 del RD 255/2025).
- **Algoritmos del DNIe 3.0**: **RSA**, **SHA-256** y cifrado simétrico **Triple DES y AES**. **ElGamal** es **asimétrico**; MD5 está roto y no se usa.

## 🔑 Resumen ultra-rápido

- Acceso: **private** < (paquete) < **protected** (paquete + hijos) < **public**.
- Sin duplicados: **Set** y las claves de Map. Con duplicados: List, Queue, Deque, Stack. `Collection`: depende.
- Pila = **LIFO**; cola = **FIFO**; **Deque** = dos extremos.
- **PL/SQL** = Oracle; **T-SQL** = SQL Server. Extensión procedimental, compilada en la base de datos.
- Bloque: **DECLARE** (opcional), **BEGIN…END** (obligatorio), **EXCEPTION** (opcional, antes del END).
- SQL = DSL; Java y C# = propósito general.
- Certificados: **5 años** máximo; **DNIe, 2**. NuGet = paquetes de .NET.
