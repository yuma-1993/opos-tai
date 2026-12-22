// E10 · Func, Action, lambdas y eventos | ficha: delegados
namespace Practicas;

public static class Funciones
{
    public static int[] Aplicar(int[] datos, Func<int, int> f) => datos.Select(f).ToArray();

    public static Func<int, int> Componer(Func<int, int> f, Func<int, int> g) => x => g(f(x));

    public static List<string> Filtrar(List<string> l, Func<string, bool> p) => l.Where(p).ToList();
}

public class Termometro
{
    public event Action<double>? Cambio;

    public double Grados { get; private set; }

    public void Poner(double g)
    {
        if (g == Grados) return;
        Grados = g;
        Cambio?.Invoke(g);
    }
}
