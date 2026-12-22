// E07 · int?, ??, ??= y ?. | ficha: nulos
namespace Practicas;

public class Direccion
{
    public string? Ciudad { get; set; }
}

public class Ciudadano
{
    public string Nombre { get; set; } = "";
    public Direccion? Direccion { get; set; }
    public DateTime? FechaBaja { get; set; }
}

public static class Nulos
{
    public static string Ciudad(Ciudadano? c) => c?.Direccion?.Ciudad ?? "Desconocida";

    public static int? DiasDeBaja(Ciudadano c, DateTime hoy) => c.FechaBaja.HasValue ? (hoy - c.FechaBaja.Value).Days : null;

    public static int ConBaja(List<Ciudadano> l) => l.Count(c => c.FechaBaja.HasValue);

    public static string Saludo(string? nombre)
    {
        nombre ??= "invitado";
        return "Hola, " + nombre;
    }
}
