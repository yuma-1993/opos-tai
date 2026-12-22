// E06 · De los Streams de Java a LINQ | ficha: linq
//
// En Java:
//   List<String> aprobados(List<Matricula> l) {
//       return l.stream().filter(m -> m.getNota() >= 5)
//               .sorted(Comparator.comparing(Matricula::getNombre))
//               .map(Matricula::getNombre).collect(Collectors.toList());
//   }
//   Map<String, Double> mediaPorCurso(List<Matricula> l) {
//       return l.stream().collect(Collectors.groupingBy(Matricula::getCurso, Collectors.averagingDouble(Matricula::getNota)));
//   }
//   boolean hayMatriculaDeHonor(List<Matricula> l) { return l.stream().anyMatch(m -> m.getNota() == 10); }
//   Optional<Matricula> mejor(List<Matricula> l) { return l.stream().max(Comparator.comparing(Matricula::getNota)); }
//   long cuantosDe(List<Matricula> l, String curso) { return l.stream().filter(m -> m.getCurso().equals(curso)).count(); }
//
// Pistas: filter → Where, map → Select, sorted → OrderBy, anyMatch → Any, count → Count,
// groupingBy → GroupBy (y después ToDictionary(g => g.Key, g => g.Average(...))), la flecha es =>.
namespace Practicas;

public class Matricula
{
    public string Nombre { get; init; } = "";
    public string Curso { get; init; } = "";
    public double Nota { get; init; }
}

public static class Consultas
{
    // TODO: los nombres de los que tienen 5 o más, en orden alfabético.
    public static List<string> Aprobados(List<Matricula> l) => throw new NotImplementedException();

    // TODO: la nota media de cada curso.
    public static Dictionary<string, double> MediaPorCurso(List<Matricula> l) => throw new NotImplementedException();

    // TODO: ¿alguien tiene un 10?
    public static bool HayMatriculaDeHonor(List<Matricula> l) => throw new NotImplementedException();

    // TODO: la de nota más alta, o null si la lista está vacía (OrderByDescending y FirstOrDefault).
    public static Matricula? Mejor(List<Matricula> l) => throw new NotImplementedException();

    // TODO: cuántas son del curso (las cadenas se comparan con ==).
    public static int CuantosDe(List<Matricula> l, string curso) => throw new NotImplementedException();
}
