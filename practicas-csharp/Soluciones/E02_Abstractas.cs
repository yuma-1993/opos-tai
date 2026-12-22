// E02 · abstract, virtual, override y sealed | ficha: override
namespace Practicas;

public abstract class Figura
{
    public abstract double Area();

    public virtual string Describir() => $"Figura de área {Math.Round(Area())}";
}

public sealed class Circulo : Figura
{
    public double Radio { get; }
    public Circulo(double radio) { Radio = radio; }
    public override double Area() => Math.PI * Radio * Radio;
}

public class Rectangulo : Figura
{
    public double Base { get; }
    public double Altura { get; }
    public Rectangulo(double b, double a) { Base = b; Altura = a; }
    public override double Area() => Base * Altura;
    public override string Describir() => $"Rectángulo de {Base} × {Altura}";
}
