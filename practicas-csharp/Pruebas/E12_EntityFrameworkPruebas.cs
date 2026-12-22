using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace Practicas.Pruebas;

public class E12_EntityFrameworkPruebas
{
    SqliteConnection _con = null!;

    AppDb NuevoContexto() => new(new DbContextOptionsBuilder<AppDb>().UseSqlite(_con).Options);

    [SetUp]
    public void Preparar()
    {
        _con = new SqliteConnection("Data Source=:memory:");
        _con.Open();
        using var db = NuevoContexto();
        db.Database.EnsureCreated();
    }

    [TearDown] public void Cerrar() => _con.Dispose();

    [Test]
    public async Task CrearGuardaDeVerdad()
    {
        int id;
        using (var db = NuevoContexto()) id = await new ServicioExpedientes(db).CrearAsync("Licencia de obra", new DateTime(2026, 3, 1));
        Assert.That(id, Is.GreaterThan(0), "Devuelve el Id después de SaveChangesAsync");
        using (var db = NuevoContexto()) Assert.That(await db.Expedientes.CountAsync(), Is.EqualTo(1), "Sin SaveChangesAsync no se guarda nada");
    }

    [Test]
    public async Task AbiertosOrdenadosYCerrar()
    {
        using var db = NuevoContexto();
        var s = new ServicioExpedientes(db);
        var a = await s.CrearAsync("Beca", new DateTime(2026, 5, 1));
        var b = await s.CrearAsync("Ayuda", new DateTime(2026, 1, 1));
        await s.CrearAsync("Subvención", new DateTime(2026, 3, 1));
        Assert.That(await s.CerrarAsync(a), Is.True);
        Assert.That(await s.CerrarAsync(999), Is.False);
        Assert.That((await s.AbiertosAsync()).Select(e => e.Titulo), Is.EqualTo(new[] { "Ayuda", "Subvención" }));
        using var otro = NuevoContexto();
        Assert.That((await otro.Expedientes.FindAsync(a))!.Cerrado, Is.True, "Guarda el cambio con SaveChangesAsync");
    }

    [Test]
    public async Task ContarCon()
    {
        using var db = NuevoContexto();
        var s = new ServicioExpedientes(db);
        await s.CrearAsync("Ayuda al alquiler", DateTime.Today);
        await s.CrearAsync("Ayuda a la natalidad", DateTime.Today);
        await s.CrearAsync("Beca", DateTime.Today);
        Assert.That(await s.ContarConAsync("Ayuda"), Is.EqualTo(2));
    }
}
