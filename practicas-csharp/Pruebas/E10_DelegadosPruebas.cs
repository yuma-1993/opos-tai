namespace Practicas.Pruebas;

public class E10_DelegadosPruebas
{
    [Test] public void Aplicar() => Assert.That(Funciones.Aplicar(new[] { 1, 2, 3 }, x => x * x), Is.EqualTo(new[] { 1, 4, 9 }));

    [Test]
    public void Componer()
    {
        var f = Funciones.Componer(x => x + 1, x => x * 10);
        Assert.That(f(2), Is.EqualTo(30), "Primero f (2 + 1) y después g (× 10)");
    }

    [Test]
    public void Filtrar() =>
        Assert.That(Funciones.Filtrar(new List<string> { "DAW", "ASIR", "DAM" }, s => s.StartsWith("DA")), Is.EqualTo(new List<string> { "DAW", "DAM" }));

    [Test]
    public void ElEventoAvisaALosSuscritos()
    {
        var t = new Termometro();
        var avisos = new List<double>();
        Action<double> anotar = g => avisos.Add(g);
        t.Cambio += anotar;
        t.Poner(20); t.Poner(20); t.Poner(22);
        t.Cambio -= anotar;
        t.Poner(25);
        Assert.That(avisos, Is.EqualTo(new List<double> { 20, 22 }), "Solo avisa si cambia, y después de -= ya no avisa");
        Assert.That(t.Grados, Is.EqualTo(25));
    }
}
