// E04 · Propiedades: get, private set, init y =>  | ficha: propiedades
//
// En Java:
//   public class Cuenta {
//       private final String titular;          // solo se da al crearla
//       private BigDecimal saldo = BigDecimal.ZERO;
//       public Cuenta(String titular) { this.titular = titular; }
//       public String getTitular() { return titular; }
//       public BigDecimal getSaldo() { return saldo; }           // sin setSaldo: solo cambia por dentro
//       public boolean isEnNumerosRojos() { return saldo.signum() < 0; }
//       public void ingresar(BigDecimal importe) {
//           if (importe.signum() <= 0) throw new IllegalArgumentException("importe");
//           saldo = saldo.add(importe);
//       }
//       public void retirar(BigDecimal importe) { saldo = saldo.subtract(importe); }
//   }
// En C# el dinero va en decimal, y la cuenta se crea con un inicializador: new Cuenta { Titular = "Ana" }.
namespace Practicas;

public class Cuenta
{
    // TODO: Titular solo se puede asignar al crear el objeto.
    public string Titular { get; set; } = "";

    // TODO: Saldo se lee desde fuera, pero solo se cambia desde dentro de la clase.
    public decimal Saldo { get; set; }

    // TODO: que sea una propiedad calculada, sin set: true si el saldo es negativo.
    public bool EnNumerosRojos { get; set; }

    // TODO: si el importe es 0 o negativo, lanza una ArgumentException.
    public void Ingresar(decimal importe) => throw new NotImplementedException();

    // TODO: puede quedar en negativo.
    public void Retirar(decimal importe) => throw new NotImplementedException();
}
