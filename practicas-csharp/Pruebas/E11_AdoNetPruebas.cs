using Microsoft.Data.Sqlite;

namespace Practicas.Pruebas;

public class E11_AdoNetPruebas
{
    SqliteConnection _con = null!;
    RepoCursos _repo = null!;

    [SetUp]
    public void Preparar()
    {
        _con = new SqliteConnection("Data Source=:memory:");
        _con.Open();
        _repo = new RepoCursos(_con);
        _repo.CrearTabla();
    }

    [TearDown] public void Cerrar() => _con.Dispose();

    [Test]
    public void InsertarYContar()
    {
        Assert.That(_repo.Insertar("DAW", 30), Is.EqualTo(1), "ExecuteNonQuery devuelve las filas afectadas");
        _repo.Insertar("ASIR", 20);
        Assert.That(_repo.Contar(), Is.EqualTo(2L));
    }

    [Test]
    public void ConParametrosNoFallanLasComillas()
    {
        Assert.That(_repo.Insertar("Curso de O'Donnell", 5), Is.EqualTo(1), "Con la cadena concatenada, la comilla rompe la SQL: usa @nombre");
        Assert.That(_repo.ConPlazas(0), Is.EqualTo(new List<string> { "Curso de O'Donnell" }));
    }

    [Test]
    public void ConPlazas()
    {
        _repo.Insertar("DAW", 30); _repo.Insertar("ASIR", 20); _repo.Insertar("DAM", 5);
        Assert.That(_repo.ConPlazas(20), Is.EqualTo(new List<string> { "ASIR", "DAW" }));
    }

    [Test]
    public void QuitarPlazas()
    {
        _repo.Insertar("DAW", 30);
        Assert.That(_repo.QuitarPlazas("DAW", 10), Is.EqualTo(1));
        Assert.That(_repo.QuitarPlazas("SMR", 1), Is.EqualTo(0));
        Assert.That(_repo.ConPlazas(20), Is.EqualTo(new List<string> { "DAW" }));
        Assert.That(_repo.ConPlazas(21), Is.Empty);
    }
}
