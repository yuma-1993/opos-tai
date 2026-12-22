// E02 · abstract, virtual, override y sealed | ficha: override
//
// En Java:
//   public abstract class Figura {
//       public abstract double area();
//       public String describir() { return "Figura de área " + Math.round(area()); }
//   }
//   public final class Circulo extends Figura {
//       private final double radio;
//       public Circulo(double radio) { this.radio = radio; }
//       @Override public double area() { return Math.PI * radio * radio; }
//   }
//   public class Rectangulo extends Figura {
//       private final double base, altura;
//       public Rectangulo(double base, double altura) { this.base = base; this.altura = altura; }
//       @Override public double area() { return base * altura; }
//       @Override public String describir() { return "Rectángulo de " + (int) base + " × " + (int) altura; }
//   }
namespace Practicas;

// TODO: Figura no se puede instanciar, y cada figura calcula su propia área.
public class Figura
{
    public double Area() => throw new NotImplementedException();

    // TODO: "Figura de área 13" (el área redondeada con Math.Round). Las hijas pueden sobrescribirlo.
    public string Describir() => throw new NotImplementedException();
}

// TODO: Circulo hereda de Figura y nadie puede heredar de Circulo (el final de Java).
public class Circulo
{
    public double Radio { get; }
    public Circulo(double radio) { Radio = radio; }
    // TODO: el área es Math.PI * Radio * Radio
}

// TODO: Rectangulo hereda de Figura.
public class Rectangulo
{
    public double Base { get; }
    public double Altura { get; }
    public Rectangulo(double b, double a) { Base = b; Altura = a; }
    // TODO: el área es Base * Altura, y Describir() devuelve "Rectángulo de 2 × 3"
}
