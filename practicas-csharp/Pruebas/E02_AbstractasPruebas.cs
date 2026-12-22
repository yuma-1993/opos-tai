namespace Practicas.Pruebas;

public class E02_AbstractasPruebas
{
    [Test]
    public void FiguraEsAbstractaYAreaTambien()
    {
        Assert.That(typeof(Figura).IsAbstract, Is.True, "abstract class Figura");
        Assert.That(typeof(Figura).GetMethod("Area")!.IsAbstract, Is.True, "public abstract double Area();");
    }

    [Test]
    public void CirculoEsUnaFiguraSellada()
    {
        Assert.That(typeof(Circulo).IsSubclassOf(typeof(Figura)), Is.True);
        Assert.That(typeof(Circulo).IsSealed, Is.True, "El final de Java es sealed en C#");
    }

    [Test]
    public void CadaFiguraCalculaSuArea()
    {
        var c = (object)new Circulo(2) as Figura;
        var r = (object)new Rectangulo(2, 3) as Figura;
        Assert.That(c?.Area(), Is.EqualTo(Math.PI * 4).Within(1e-9));
        Assert.That(r?.Area(), Is.EqualTo(6));
    }

    [Test]
    public void DescribirSeHeredaOSeSobrescribe()
    {
        var c = (object)new Circulo(2) as Figura;
        var r = (object)new Rectangulo(2, 3) as Figura;
        Assert.That(c?.Describir(), Is.EqualTo("Figura de área 13"));
        Assert.That(r?.Describir(), Is.EqualTo("Rectángulo de 2 × 3"), "Describir tiene que ser virtual en Figura y override en Rectangulo");
    }
}
