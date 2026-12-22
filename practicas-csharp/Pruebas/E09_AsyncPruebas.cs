using System.Diagnostics;

namespace Practicas.Pruebas;

public class E09_AsyncPruebas
{
    [Test]
    public async Task DobleAsync() => Assert.That(await Asincrono.DobleAsync(21), Is.EqualTo(42));

    [Test]
    public async Task SumaDeDoblesEnParalelo()
    {
        var t = Stopwatch.StartNew();
        Assert.That(await Asincrono.SumaDeDoblesAsync(Enumerable.Range(1, 10)), Is.EqualTo(110));
        Assert.That(t.ElapsedMilliseconds, Is.LessThan(700), "Uno detrás de otro tardaría 1 s: usa Task.WhenAll");
    }

    [Test]
    public async Task GuardarAsync()
    {
        var l = new List<string>();
        await Asincrono.GuardarAsync(l, "hecho");
        Assert.That(l, Is.EqualTo(new List<string> { "hecho" }));
    }

    [Test]
    public void SonMetodosAsync()
    {
        foreach (var n in new[] { "DobleAsync", "SumaDeDoblesAsync", "GuardarAsync" })
            Assert.That(typeof(Asincrono).GetMethod(n)!.GetCustomAttributes(typeof(System.Runtime.CompilerServices.AsyncStateMachineAttribute), false), Is.Not.Empty, n + " tiene que llevar async");
    }
}
