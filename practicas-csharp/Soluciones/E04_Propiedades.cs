// E04 · Propiedades: get, private set, init y =>  | ficha: propiedades
namespace Practicas;

public class Cuenta
{
    public string Titular { get; init; } = "";

    public decimal Saldo { get; private set; }

    public bool EnNumerosRojos => Saldo < 0;

    public void Ingresar(decimal importe)
    {
        if (importe <= 0) throw new ArgumentException("El importe tiene que ser positivo", nameof(importe));
        Saldo += importe;
    }

    public void Retirar(decimal importe) => Saldo -= importe;
}
