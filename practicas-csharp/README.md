# Prácticas de C# para quien sabe Java

15 katas cortas de C# y .NET 8, una por ficha de la pestaña web **🔷 C# y .NET** («En tu PC»). Cada kata trae en comentarios lo que harías en Java, y unas pruebas de NUnit que fallan hasta que lo escribes bien en C#. La web te enseña a reconocer la sintaxis; aquí te equivocas de verdad: el compilador y las pruebas te dicen qué falla.

## Cómo se usa

```
cd "C:\Users\PC\Desktop\Opos tai\practicas-csharp"
dotnet test                        # todas: en rojo las que te faltan
dotnet test --filter E03           # solo una kata
dotnet test -p:Soluciones=true     # contra las soluciones: todas en verde
```

1. Abre `Ejercicios/E01_Herencia.cs` (con Visual Studio, Rider o VS Code).
2. Lee la versión Java del comentario y sustituye cada `throw new NotImplementedException()` y cada `TODO` por el código C#.
3. Lanza `dotnet test --filter E01`. El mensaje de cada prueba roja dice qué le falta (por ejemplo, «Marca Saludar() como virtual en Persona y como override en Alumno»).
4. Cuando esté en verde, márcala en la web, en la pestaña «En tu PC».
5. Si te atascas, mira `Soluciones/`. Es mejor mirar solo la línea que te falta y volver a intentarlo.

Si un cambio en `Ejercicios/` no compila, no compila ninguna kata: arregla primero el error que da `dotnet test` (sale con su número de línea).

## Las katas

| Kata | Qué practicas | Ficha de la web |
|---|---|---|
| E01 | Herencia con `:`, `base(...)`, `virtual` y `override`, interfaces con `I` | Clases, herencia e interfaces |
| E02 | `abstract`, `sealed` (el `final` de Java) y `override` | virtual, override, sealed y abstract |
| E03 | `string`, `==`, PascalCase, `int.TryParse`, `const` y `@"..."` | Tipos, cadenas y nombres |
| E04 | Propiedades: `get`, `private set`, `init` y `=>` | Propiedades |
| E05 | `Dictionary`, `TryGetValue`, `KeyNotFoundException`, `List` y `foreach` | Colecciones |
| E06 | De los Streams a LINQ: `Where`, `Select`, `OrderBy`, `GroupBy`, `Any`, `FirstOrDefault` | LINQ |
| E07 | `int?`, `DateTime?`, `??`, `??=` y `?.` | Valores que pueden faltar |
| E08 | `using`, `IDisposable`, `throw;` y `ArgumentOutOfRangeException` | Excepciones |
| E09 | `async Task<int>`, `await`, `Task.Delay` y `Task.WhenAll` | Asíncrono |
| E10 | `Func`, `Action`, lambdas con `=>` y eventos con `+=` y `-=` | Delegados |
| E11 | ADO.NET: `Command`, parámetros `@`, `ExecuteNonQuery`, `ExecuteScalar` y `ExecuteReader` | De JDBC a ADO.NET |
| E12 | EF Core: `DbContext`, `DbSet`, LINQ, `ToListAsync`, `FindAsync` y `SaveChangesAsync` | Entity Framework Core |
| E13 | ASP.NET Core: `[ApiController]`, `[Route]`, `[HttpGet("{id}")]`, `Ok`, `NotFound`, `CreatedAtAction` y `AddSingleton` | De Spring Boot a ASP.NET Core |
| E14 | Escribir tú las pruebas en NUnit: `[TestFixture]`, `[SetUp]`, `[Test]`, `[TestCase]` y `Assert.Throws` | De JUnit a NUnit |
| E15 | `ILogger<T>`: `LogInformation`, `LogWarning`, `LogError(ex, ...)` y plantillas con `{Id}` | Trazas con ILogger |

## Notas

- **.NET 8** (LTS). La base de datos de E11 y E12 es SQLite en memoria, así que no hay que instalar nada. Con SQL Server, las clases de E11 serían `SqlConnection` y `SqlCommand` (del paquete `Microsoft.Data.SqlClient`), con los mismos métodos.
- Paquetes: NUnit 3.14, Microsoft.Data.Sqlite y Microsoft.EntityFrameworkCore.Sqlite 8.0.11. ASP.NET Core viene con `FrameworkReference Microsoft.AspNetCore.App`. Están en `Practicas.csproj`.
- `-p:Soluciones=true` cambia qué carpeta se compila (`Ejercicios/` o `Soluciones/`). Las pruebas de `Pruebas/` son las mismas para las dos.
- Ninguna kata es una pregunta del examen. Practican lo mismo que ha caído, pero con código tuyo.
- Las katas no son temario. El temario de .NET está en la nota `B3 - T5.3 .NET.md`. Las tablas de «C# para quien sabe Java» están en su apartado 10, como complemento.
- La web lee de aquí la lista de katas: `examenes/_banco/csharp/construir.py` toma la primera línea de cada `Ejercicios/E*.cs` (`// E01 · título | ficha: id`). Si añades una kata, vuelve a ejecutarlo y sube `datos/csharp.json`.
