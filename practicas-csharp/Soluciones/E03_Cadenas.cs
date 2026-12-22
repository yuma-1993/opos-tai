// E03 · string, ==, PascalCase, TryParse y const | ficha: tipos
namespace Practicas;

public static class Cadenas
{
    public const string Carpeta = @"C:\datos\expedientes";

    public static string Iniciales(string nombre)
    {
        var r = "";
        foreach (var p in nombre.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries))
            r += $"{p.Substring(0, 1).ToUpper()}.";
        return r;
    }

    public static bool MismoTexto(string a, string b) => a == b;

    public static int AEntero(string s) => int.TryParse(s, out int n) ? n : 0;

    public static int Letras(string s) => s.Length;
}
