// E08 · using, IDisposable, throw; y las excepciones de C# | ficha: excepciones
//
// En Java:
//   String primeraLinea(String ruta) {
//       try (BufferedReader br = new BufferedReader(new FileReader(ruta))) { return br.readLine(); }
//       catch (FileNotFoundException e) { return null; }
//       catch (IOException e) { throw new UncheckedIOException(e); }
//   }
//   int usar(Conexion c, Function<Conexion, Integer> trabajo) {
//       try (c) { return trabajo.apply(c); }                      // se cierra siempre, aunque falle
//   }
//   void validarEdad(int edad) { if (edad < 0 || edad > 150) throw new IllegalArgumentException("edad"); }
//   int leerNumero(String s, List<String> log) {
//       try { return Integer.parseInt(s); }
//       catch (NumberFormatException e) { log.add("No es un número: " + s); throw e; }
//   }
// En C# no hay excepciones comprobadas: no existe throws en la firma.
namespace Practicas;

// Ya está hecha: un recurso que se cierra con Dispose().
public class Conexion : IDisposable
{
    public bool Abierta { get; private set; } = true;
    public void Dispose() => Abierta = false;
}

public static class Recursos
{
    // TODO: con using y un StreamReader. Si el fichero no existe (FileNotFoundException), devuelve null.
    public static string? PrimeraLinea(string ruta) => throw new NotImplementedException();

    // TODO: con using, para que la conexión se cierre siempre, también si trabajo lanza una excepción.
    public static int Usar(Conexion c, Func<Conexion, int> trabajo) => throw new NotImplementedException();

    // TODO: fuera de 0..150, lanza ArgumentOutOfRangeException con el nombre del parámetro (nameof(edad)).
    public static void ValidarEdad(int edad) => throw new NotImplementedException();

    // TODO: int.Parse(s). Si lanza FormatException, apúntalo en log ("No es un número: x") y relánzala
    // conservando la traza original.
    public static int LeerNumero(string s, List<string> log) => throw new NotImplementedException();
}
