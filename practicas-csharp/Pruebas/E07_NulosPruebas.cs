namespace Practicas.Pruebas;

public class E07_NulosPruebas
{
    [Test]
    public void Ciudad()
    {
        Assert.That(Nulos.Ciudad(null), Is.EqualTo("Desconocida"));
        Assert.That(Nulos.Ciudad(new Ciudadano()), Is.EqualTo("Desconocida"));
        Assert.That(Nulos.Ciudad(new Ciudadano { Direccion = new Direccion() }), Is.EqualTo("Desconocida"));
        Assert.That(Nulos.Ciudad(new Ciudadano { Direccion = new Direccion { Ciudad = "Cáceres" } }), Is.EqualTo("Cáceres"));
    }

    [Test]
    public void DiasDeBaja()
    {
        var hoy = new DateTime(2026, 12, 22);
        Assert.That(Nulos.DiasDeBaja(new Ciudadano(), hoy), Is.Null);
        Assert.That(Nulos.DiasDeBaja(new Ciudadano { FechaBaja = new DateTime(2026, 12, 12) }, hoy), Is.EqualTo(10));
    }

    [Test]
    public void ConBaja() =>
        Assert.That(Nulos.ConBaja(new List<Ciudadano> { new(), new() { FechaBaja = DateTime.Today }, new() }), Is.EqualTo(1));

    [Test]
    public void Saludo()
    {
        Assert.That(Nulos.Saludo(null), Is.EqualTo("Hola, invitado"));
        Assert.That(Nulos.Saludo("Eva"), Is.EqualTo("Hola, Eva"));
    }
}
