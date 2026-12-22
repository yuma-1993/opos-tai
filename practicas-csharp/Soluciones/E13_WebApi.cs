// E13 · De Spring Boot a ASP.NET Core (Web API) | ficha: web
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace Practicas;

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

[ApiController]
[Route("api/[controller]")]
public class CursosController : ControllerBase
{
    private readonly IRepoCursosWeb _repo;

    public CursosController(IRepoCursosWeb repo) { _repo = repo; }

    [HttpGet]
    public ActionResult<List<Curso>> Todos() => Ok(_repo.Todos());

    [HttpGet("{id}")]
    public ActionResult<Curso> Buscar(int id)
    {
        var c = _repo.Buscar(id);
        if (c == null) return NotFound();
        return Ok(c);
    }

    [HttpPost]
    public ActionResult<Curso> Crear([FromBody] Curso curso)
    {
        var nuevo = _repo.Crear(curso);
        return CreatedAtAction(nameof(Buscar), new { id = nuevo.Id }, nuevo);
    }
}

public static class Registro
{
    public static void Servicios(IServiceCollection servicios) => servicios.AddSingleton<IRepoCursosWeb, RepoCursosMemoria>();
}
