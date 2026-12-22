namespace Practicas.Pruebas;

public class E06_LinqPruebas
{
    static readonly List<Matricula> L = new()
    {
        new() { Nombre = "Luis", Curso = "DAW", Nota = 4 },
        new() { Nombre = "Ana", Curso = "DAW", Nota = 8 },
        new() { Nombre = "Eva", Curso = "ASIR", Nota = 10 },
        new() { Nombre = "Iker", Curso = "ASIR", Nota = 6 },
    };

    [Test] public void Aprobados() => Assert.That(Consultas.Aprobados(L), Is.EqualTo(new List<string> { "Ana", "Eva", "Iker" }));

    [Test]
    public void MediaPorCurso()
    {
        var m = Consultas.MediaPorCurso(L);
        Assert.That(m["DAW"], Is.EqualTo(6));
        Assert.That(m["ASIR"], Is.EqualTo(8));
        Assert.That(m.Count, Is.EqualTo(2));
    }

    [Test]
    public void HayMatriculaDeHonor()
    {
        Assert.That(Consultas.HayMatriculaDeHonor(L), Is.True);
        Assert.That(Consultas.HayMatriculaDeHonor(L.Take(2).ToList()), Is.False);
    }

    [Test]
    public void Mejor()
    {
        Assert.That(Consultas.Mejor(L)?.Nombre, Is.EqualTo("Eva"));
        Assert.That(Consultas.Mejor(new List<Matricula>()), Is.Null, "FirstOrDefault devuelve null si no hay ninguno; First lanzaría una excepción");
    }

    [Test] public void CuantosDe() => Assert.That(Consultas.CuantosDe(L, "ASIR"), Is.EqualTo(2));
}
