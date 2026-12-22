// E05 · List, Dictionary, TryGetValue y foreach | ficha: colecciones
namespace Practicas;

public class Almacen
{
    private readonly Dictionary<string, int> _stock = new();

    public void Agregar(string producto, int n) => _stock[producto] = Cantidad(producto) + n;

    public int Cantidad(string producto) => _stock.TryGetValue(producto, out int n) ? n : 0;

    public void Retirar(string producto, int n) => _stock[producto] -= n;

    public List<string> Agotados()
    {
        var l = new List<string>();
        foreach (var par in _stock)
            if (par.Value == 0) l.Add(par.Key);
        l.Sort(StringComparer.Ordinal);
        return l;
    }

    public static int Sumar(int[] datos)
    {
        int s = 0;
        foreach (var d in datos) s += d;
        return s;
    }
}
