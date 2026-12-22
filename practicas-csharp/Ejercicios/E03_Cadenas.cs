// E03 · string, ==, PascalCase, TryParse y const | ficha: tipos
//
// En Java:
//   public static final String CARPETA = "C:\\datos\\expedientes";
//   public static String iniciales(String nombre) {          // "juan garcía pérez" -> "J.G.P."
//       StringBuilder sb = new StringBuilder();
//       for (String p : nombre.trim().split("\\s+")) sb.append(Character.toUpperCase(p.charAt(0))).append('.');
//       return sb.toString();
//   }
//   public static boolean mismoTexto(String a, String b) { return a.equals(b); }
//   public static int aEntero(String s) {
//       try { return Integer.parseInt(s); } catch (NumberFormatException e) { return 0; }
//   }
//   public static int letras(String s) { return s.length(); }
namespace Practicas;

public static class Cadenas
{
    // TODO: una constante de compilación con la ruta C:\datos\expedientes, escrita sin duplicar las barras.
    public static string Carpeta = "";

    // TODO: con Trim(), Split(' ', StringSplitOptions.RemoveEmptyEntries), ToUpper() y la interpolación $"…".
    public static string Iniciales(string nombre) => throw new NotImplementedException();

    // TODO: en C#, == entre cadenas compara el contenido.
    public static bool MismoTexto(string a, string b) => throw new NotImplementedException();

    // TODO: con int.TryParse(s, out int n), sin try ni catch. Si no es un número, 0.
    public static int AEntero(string s) => throw new NotImplementedException();

    // TODO: el número de caracteres (en C# es una propiedad, sin paréntesis).
    public static int Letras(string s) => throw new NotImplementedException();
}
