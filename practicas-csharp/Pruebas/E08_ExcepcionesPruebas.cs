namespace Practicas.Pruebas;

public class E08_ExcepcionesPruebas
{
    [Test]
    public void PrimeraLinea()
    {
        var ruta = Path.Combine(Path.GetTempPath(), "practicas_e08.txt");
        File.WriteAllLines(ruta, new[] { "primera", "segunda" });
        Assert.That(Recursos.PrimeraLinea(ruta), Is.EqualTo("primera"));
        File.Delete(ruta);
        Assert.That(File.Exists(ruta), Is.False, "Si el fichero sigue abierto, Windows no deja borrarlo: usa using");
        Assert.That(Recursos.PrimeraLinea(ruta), Is.Null);
    }

    [Test]
    public void UsarCierraLaConexion()
    {
        var c = new Conexion();
        Assert.That(Recursos.Usar(c, x => 7), Is.EqualTo(7));
        Assert.That(c.Abierta, Is.False);
    }

    [Test]
    public void UsarCierraLaConexionAunqueFalle()
    {
        var c = new Conexion();
        Assert.Throws<InvalidOperationException>(() => Recursos.Usar(c, x => throw new InvalidOperationException()));
        Assert.That(c.Abierta, Is.False, "using llama a Dispose() también cuando hay una excepción");
    }

    [Test]
    public void ValidarEdad()
    {
        Assert.DoesNotThrow(() => Recursos.ValidarEdad(40));
        var e = Assert.Throws<ArgumentOutOfRangeException>(() => Recursos.ValidarEdad(-1));
        Assert.That(e!.ParamName, Is.EqualTo("edad"));
    }

    [Test]
    public void LeerNumeroRelanzaConLaTrazaOriginal()
    {
        var log = new List<string>();
        Assert.That(Recursos.LeerNumero("12", log), Is.EqualTo(12));
        var e = Assert.Throws<FormatException>(() => Recursos.LeerNumero("doce", log));
        Assert.That(log, Is.EqualTo(new List<string> { "No es un número: doce" }));
        Assert.That(e!.StackTrace, Does.Contain("Int32.Parse"), "Relanza con throw; (throw ex; borra la traza original)");
    }
}
