// E12 · Entity Framework Core frente a JPA | ficha: ef
using Microsoft.EntityFrameworkCore;

namespace Practicas;

public class Expediente
{
    public int Id { get; set; }
    public string Titulo { get; set; } = "";
    public bool Cerrado { get; set; }
    public DateTime Fecha { get; set; }
}

public class AppDb : DbContext
{
    public AppDb(DbContextOptions<AppDb> opciones) : base(opciones) { }
    public DbSet<Expediente> Expedientes => Set<Expediente>();
}

public class ServicioExpedientes
{
    private readonly AppDb _db;

    public ServicioExpedientes(AppDb db) { _db = db; }

    public async Task<int> CrearAsync(string titulo, DateTime fecha)
    {
        var e = new Expediente { Titulo = titulo, Fecha = fecha };
        _db.Expedientes.Add(e);
        await _db.SaveChangesAsync();
        return e.Id;
    }

    public Task<List<Expediente>> AbiertosAsync() =>
        _db.Expedientes.Where(e => !e.Cerrado).OrderBy(e => e.Fecha).ToListAsync();

    public async Task<bool> CerrarAsync(int id)
    {
        var e = await _db.Expedientes.FindAsync(id);
        if (e == null) return false;
        e.Cerrado = true;
        await _db.SaveChangesAsync();
        return true;
    }

    public Task<int> ContarConAsync(string texto) => _db.Expedientes.CountAsync(e => e.Titulo.Contains(texto));
}
