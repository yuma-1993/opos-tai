// E10 · Func, Action, lambdas y eventos | ficha: delegados
//
// En Java:
//   int[] aplicar(int[] datos, IntUnaryOperator f) { return Arrays.stream(datos).map(f).toArray(); }
//   Function<Integer, Integer> componer(Function<Integer, Integer> f, Function<Integer, Integer> g) { return f.andThen(g); }
//   List<String> filtrar(List<String> l, Predicate<String> p) { return l.stream().filter(p).toList(); }
//
//   public class Termometro {                               // patrón observador a mano
//       private final List<Consumer<Double>> oyentes = new ArrayList<>();
//       private double grados;
//       public void addListener(Consumer<Double> o) { oyentes.add(o); }
//       public void removeListener(Consumer<Double> o) { oyentes.remove(o); }
//       public void poner(double g) { if (g != grados) { grados = g; oyentes.forEach(o -> o.accept(g)); } }
//   }
namespace Practicas;

public static class Funciones
{
    // TODO: aplica f a cada elemento (con un bucle o con Select(...).ToArray()).
    public static int[] Aplicar(int[] datos, Func<int, int> f) => throw new NotImplementedException();

    // TODO: devuelve una función nueva que hace f y después g.
    public static Func<int, int> Componer(Func<int, int> f, Func<int, int> g) => throw new NotImplementedException();

    // TODO: Func<string, bool> es el Predicate de Java.
    public static List<string> Filtrar(List<string> l, Func<string, bool> p) => throw new NotImplementedException();
}

public class Termometro
{
    // En C# el patrón observador ya viene en el lenguaje: los demás se suscriben con += y se quitan con -=.
    public event Action<double>? Cambio;

    public double Grados { get; private set; }

    // TODO: si los grados cambian, guárdalos y avisa a los suscritos: Cambio?.Invoke(g).
    public void Poner(double g) => throw new NotImplementedException();
}
