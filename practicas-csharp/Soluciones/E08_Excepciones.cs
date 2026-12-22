// E08 · using, IDisposable, throw; y las excepciones de C# | ficha: excepciones
namespace Practicas;

public class Conexion : IDisposable
{
    public bool Abierta { get; private set; } = true;
    public void Dispose() => Abierta = false;
}

public static class Recursos
{
    public static string? PrimeraLinea(string ruta)
    {
        try
        {
            using var sr = new StreamReader(ruta);
            return sr.ReadLine();
        }
        catch (FileNotFoundException)
        {
            return null;
        }
    }

    public static int Usar(Conexion c, Func<Conexion, int> trabajo)
    {
        using (c)
        {
            return trabajo(c);
        }
    }

    public static void ValidarEdad(int edad)
    {
        if (edad < 0 || edad > 150) throw new ArgumentOutOfRangeException(nameof(edad), "La edad va de 0 a 150");
    }

    public static int LeerNumero(string s, List<string> log)
    {
        try
        {
            return int.Parse(s);
        }
        catch (FormatException)
        {
            log.Add("No es un número: " + s);
            throw;   // throw ex; reiniciaría la traza en esta línea
        }
    }
}
