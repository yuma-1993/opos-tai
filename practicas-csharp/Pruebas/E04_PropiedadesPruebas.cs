using System.Runtime.CompilerServices;

namespace Practicas.Pruebas;

public class E04_PropiedadesPruebas
{
    [Test]
    public void IngresarYRetirar()
    {
        var c = new Cuenta { Titular = "Ana" };
        c.Ingresar(100m);
        c.Retirar(150m);
        Assert.That(c.Saldo, Is.EqualTo(-50m));
        Assert.That(c.EnNumerosRojos, Is.True);
        Assert.That(c.Titular, Is.EqualTo("Ana"));
    }

    [Test]
    public void IngresarCeroLanzaArgumentException() =>
        Assert.Throws<ArgumentException>(() => new Cuenta().Ingresar(0m));

    [Test]
    public void SaldoSoloSeCambiaPorDentro() =>
        Assert.That(typeof(Cuenta).GetProperty("Saldo")!.GetSetMethod(), Is.Null, "{ get; private set; }");

    [Test]
    public void TitularSoloSeAsignaAlCrearla()
    {
        var set = typeof(Cuenta).GetProperty("Titular")!.SetMethod!;
        Assert.That(set.ReturnParameter.GetRequiredCustomModifiers(), Does.Contain(typeof(IsExternalInit)), "{ get; init; }");
    }

    [Test]
    public void EnNumerosRojosNoTieneSet() =>
        Assert.That(typeof(Cuenta).GetProperty("EnNumerosRojos")!.CanWrite, Is.False);
}
