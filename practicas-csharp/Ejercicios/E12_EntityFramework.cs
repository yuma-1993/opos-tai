// E12 · Entity Framework Core frente a JPA | ficha: ef
//
// En Java (Spring Data JPA):
//   @Entity public class Expediente { @Id @GeneratedValue Long id; String titulo; boolean cerrado; LocalDate fecha; }
//   public interface ExpedienteRepository extends JpaRepository<Expediente, Long> {
//       List<Expediente> findByCerradoFalseOrderByFecha();
//       long countByTituloContaining(String texto);
//   }
//   @Transactional public Long crear(String titulo, LocalDate fecha) { return repo.save(new Expediente(titulo, fecha)).getId(); }
//   @Transactional public boolean cerrar(Long id) {
//       return repo.findById(id).map(e -> { e.setCerrado(true); return true; }).orElse(false);
//   }
//
// En EF Core la entidad es una clase normal (POCO), el DbContext tiene un DbSet por entidad y las consultas son LINQ.
// Nada se guarda hasta SaveChangesAsync().
using Microsoft.EntityFrameworkCore;

namespace Practicas;

// Ya están hechos: la entidad y el contexto.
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

    // TODO: añádelo al DbSet, guarda con await _db.SaveChangesAsync() y devuelve el Id que ha generado la base de datos.
    public Task<int> CrearAsync(string titulo, DateTime fecha) => throw new NotImplementedException();

    // TODO: los no cerrados, del más antiguo al más reciente, con Where, OrderBy y ToListAsync().
    public Task<List<Expediente>> AbiertosAsync() => throw new NotImplementedException();

    // TODO: búscalo con FindAsync(id); si no existe, false. Si existe, Cerrado = true, guarda y true.
    public Task<bool> CerrarAsync(int id) => throw new NotImplementedException();

    // TODO: cuántos tienen el texto en el título (Contains, que EF traduce a LIKE '%texto%'), con CountAsync.
    public Task<int> ContarConAsync(string texto) => throw new NotImplementedException();
}
