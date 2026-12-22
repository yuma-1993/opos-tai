namespace Practicas.Pruebas;

public class E05_ColeccionesPruebas
{
    [Test]
    public void AgregarSumaYCantidadNoFalla()
    {
        var a = new Almacen();
        a.Agregar("lapiz", 5);
        a.Agregar("lapiz", 3);
        Assert.That(a.Cantidad("lapiz"), Is.EqualTo(8));
        Assert.That(a.Cantidad("goma"), Is.EqualTo(0), "Con TryGetValue no salta ninguna excepción");
    }

    [Test]
    public void RetirarLoQueNoEstaLanzaKeyNotFound() =>
        Assert.Throws<KeyNotFoundException>(() => new Almacen().Retirar("goma", 1));

    [Test]
    public void Agotados()
    {
        var a = new Almacen();
        a.Agregar("regla", 2); a.Agregar("lapiz", 1); a.Agregar("boli", 4);
        a.Retirar("regla", 2); a.Retirar("lapiz", 1);
        Assert.That(a.Agotados(), Is.EqualTo(new List<string> { "lapiz", "regla" }));
    }

    [Test]
    public void Sumar()
    {
        Assert.That(Almacen.Sumar(new[] { 1, 2, 3 }), Is.EqualTo(6));
        Assert.That(Almacen.Sumar(Array.Empty<int>()), Is.EqualTo(0));
    }
}
