// E13 · De Spring Boot a ASP.NET Core (Web API) | ficha: web
//
// En Java (Spring Boot):
//   @RestController
//   @RequestMapping("/api/cursos")
//   public class CursosController {
//       private final RepoCursosWeb repo;
//       public CursosController(RepoCursosWeb repo) { this.repo = repo; }      // inyección por constructor
//       @GetMapping public List<Curso> todos() { return repo.todos(); }
//       @GetMapping("/{id}") public ResponseEntity<Curso> buscar(@PathVariable int id) {
//           Curso c = repo.buscar(id);
//           return c == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(c);
//       }
//       @PostMapping public ResponseEntity<Curso> crear(@RequestBody Curso c) {
//           Curso nuevo = repo.crear(c);
//           return ResponseEntity.created(URI.create("/api/cursos/" + nuevo.getId())).body(nuevo);
//       }
//   }
//   @Configuration class Config { @Bean RepoCursosWeb repo() { return new RepoCursosMemoria(); } }   // un singleton
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace Practicas;

// Ya están hechos: el modelo, la interfaz del repositorio y uno en memoria.
public class Curso
{
    public int Id { get; set; }
    public string Nombre { get; set; } = "";
}

public interface IRepoCursosWeb
{
    List<Curso> Todos();
    Curso? Buscar(int id);
    Curso Crear(Curso c);
}

public class RepoCursosMemoria : IRepoCursosWeb
{
    private readonly List<Curso> _l = new();
    public List<Curso> Todos() => _l.ToList();
    public Curso? Buscar(int id) => _l.FirstOrDefault(c => c.Id == id);
    public Curso Crear(Curso c) { c.Id = _l.Count + 1; _l.Add(c); return c; }
}

// TODO: es un controlador de API (atributo), con la ruta "api/[controller]" (atributo), y hereda de ControllerBase.
public class CursosController
{
    private readonly IRepoCursosWeb _repo;

    public CursosController(IRepoCursosWeb repo) { _repo = repo; }

    // TODO: responde a GET api/cursos con Ok(lista).
    public ActionResult<List<Curso>> Todos() => throw new NotImplementedException();

    // TODO: responde a GET api/cursos/5: Ok(curso), o NotFound() si no existe.
    public ActionResult<Curso> Buscar(int id) => throw new NotImplementedException();

    // TODO: responde a POST api/cursos con el curso en el cuerpo JSON:
    // return CreatedAtAction(nameof(Buscar), new { id = nuevo.Id }, nuevo);
    public ActionResult<Curso> Crear(Curso curso) => throw new NotImplementedException();
}

public static class Registro
{
    // TODO: el @Bean de Spring: registra IRepoCursosWeb con RepoCursosMemoria, una sola instancia para toda la aplicación.
    public static void Servicios(IServiceCollection servicios) => throw new NotImplementedException();
}
