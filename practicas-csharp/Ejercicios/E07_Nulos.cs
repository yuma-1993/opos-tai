// E07 · int?, ??, ??= y ?. | ficha: nulos
//
// En Java:
//   String ciudad(Ciudadano c) {
//       if (c == null || c.getDireccion() == null || c.getDireccion().getCiudad() == null) return "Desconocida";
//       return c.getDireccion().getCiudad();
//   }
//   Integer diasDeBaja(Ciudadano c, LocalDate hoy) {           // null si no está de baja
//       return c.getFechaBaja() == null ? null : (int) ChronoUnit.DAYS.between(c.getFechaBaja(), hoy);
//   }
//   long conBaja(List<Ciudadano> l) { return l.stream().filter(c -> c.getFechaBaja() != null).count(); }
//   String saludo(String nombre) { if (nombre == null) nombre = "invitado"; return "Hola, " + nombre; }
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
    // TODO: en una línea, con ?. y ??.
    public static string Ciudad(Ciudadano? c) => throw new NotImplementedException();

    // TODO: null si FechaBaja no tiene valor; si lo tiene, los días entre la baja y hoy ((hoy - fecha).Days).
    public static int? DiasDeBaja(Ciudadano c, DateTime hoy) => throw new NotImplementedException();

    // TODO: cuántos tienen FechaBaja (HasValue).
    public static int ConBaja(List<Ciudadano> l) => throw new NotImplementedException();

    // TODO: con ??= antes de construir el saludo.
    public static string Saludo(string? nombre) => throw new NotImplementedException();
}
