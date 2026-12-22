namespace Practicas.Pruebas;

public class E03_CadenasPruebas
{
    [Test]
    public void CarpetaEsUnaConstante()
    {
        var f = typeof(Cadenas).GetField("Carpeta")!;
        Assert.That(f.IsLiteral, Is.True, "Usa const, no static");
        Assert.That(f.GetValue(null), Is.EqualTo("C:\\datos\\expedientes"));
    }

    [TestCase("juan garcía pérez", "J.G.P.")]
    [TestCase("  ana   luz ", "A.L.")]
    public void Iniciales(string nombre, string esperado) => Assert.That(Cadenas.Iniciales(nombre), Is.EqualTo(esperado));

    [Test]
    public void MismoTextoComparaElContenido() =>
        Assert.That(Cadenas.MismoTexto("hola", new string("hola".ToCharArray())), Is.True);

    [TestCase("42", 42)]
    [TestCase("4x", 0)]
    [TestCase("", 0)]
    public void AEntero(string s, int esperado) => Assert.That(Cadenas.AEntero(s), Is.EqualTo(esperado));

    [Test]
    public void Letras() => Assert.That(Cadenas.Letras("expediente"), Is.EqualTo(10));
}
