// E06 · De los Streams de Java a LINQ | ficha: linq
namespace Practicas;

public class Matricula
{
    public string Nombre { get; init; } = "";
    public string Curso { get; init; } = "";
    public double Nota { get; init; }
}

public static class Consultas
{
    public static List<string> Aprobados(List<Matricula> l) =>
        l.Where(m => m.Nota >= 5).OrderBy(m => m.Nombre).Select(m => m.Nombre).ToList();

    public static Dictionary<string, double> MediaPorCurso(List<Matricula> l) =>
        l.GroupBy(m => m.Curso).ToDictionary(g => g.Key, g => g.Average(m => m.Nota));

    public static bool HayMatriculaDeHonor(List<Matricula> l) => l.Any(m => m.Nota == 10);

    public static Matricula? Mejor(List<Matricula> l) => l.OrderByDescending(m => m.Nota).FirstOrDefault();

    public static int CuantosDe(List<Matricula> l, string curso) => l.Count(m => m.Curso == curso);
}
