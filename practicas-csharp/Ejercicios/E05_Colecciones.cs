// E05 · List, Dictionary, TryGetValue y foreach | ficha: colecciones
//
// En Java:
//   public class Almacen {
//       private final Map<String, Integer> stock = new HashMap<>();
//       public void agregar(String p, int n) { stock.put(p, stock.getOrDefault(p, 0) + n); }
//       public int cantidad(String p) { Integer n = stock.get(p); return n == null ? 0 : n; }
//       public void retirar(String p, int n) {
//           if (!stock.containsKey(p)) throw new NoSuchElementException(p);
//           stock.put(p, stock.get(p) - n);
//       }
//       public List<String> agotados() {
//           List<String> l = new ArrayList<>();
//           for (Map.Entry<String, Integer> e : stock.entrySet()) if (e.getValue() == 0) l.add(e.getKey());
//           Collections.sort(l);
//           return l;
//       }
//       public static int sumar(int[] datos) { int s = 0; for (int d : datos) s += d; return s; }
//   }
namespace Practicas;

public class Almacen
{
    private readonly Dictionary<string, int> _stock = new();

    // TODO: suma n a lo que haya (si no hay nada, empieza en 0).
    public void Agregar(string producto, int n) => throw new NotImplementedException();

    // TODO: con TryGetValue; 0 si el producto no está.
    public int Cantidad(string producto) => throw new NotImplementedException();

    // TODO: si el producto no está, lanza KeyNotFoundException (el indexador de Dictionary ya lo hace).
    public void Retirar(string producto, int n) => throw new NotImplementedException();

    // TODO: los productos con 0, en orden alfabético, en una List<string>.
    public List<string> Agotados() => throw new NotImplementedException();

    // TODO: con foreach.
    public static int Sumar(int[] datos) => throw new NotImplementedException();
}
