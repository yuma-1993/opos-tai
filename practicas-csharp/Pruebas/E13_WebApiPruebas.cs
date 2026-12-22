using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace Practicas.Pruebas;

public class E13_WebApiPruebas
{
    static Curso? Valor(ActionResult<Curso> r) => (r.Result as ObjectResult)?.Value as Curso ?? r.Value;

    [Test]
    public void EsUnControladorDeApi()
    {
        var t = typeof(CursosController);
        Assert.That(t.IsSubclassOf(typeof(ControllerBase)), Is.True, "class CursosController : ControllerBase");
        Assert.That(t.GetCustomAttribute<ApiControllerAttribute>(), Is.Not.Null, "[ApiController]");
        Assert.That(t.GetCustomAttribute<RouteAttribute>()?.Template, Is.EqualTo("api/[controller]"), "[Route(\"api/[controller]\")]");
    }

    [Test]
    public void CadaAccionTieneSuVerbo()
    {
        var t = typeof(CursosController);
        Assert.That(t.GetMethod("Todos")!.GetCustomAttribute<HttpGetAttribute>(), Is.Not.Null, "[HttpGet] en Todos");
        Assert.That(t.GetMethod("Buscar")!.GetCustomAttribute<HttpGetAttribute>()?.Template, Is.EqualTo("{id}"), "[HttpGet(\"{id}\")] en Buscar");
        Assert.That(t.GetMethod("Crear")!.GetCustomAttribute<HttpPostAttribute>(), Is.Not.Null, "[HttpPost] en Crear");
    }

    [Test]
    public void BuscarDevuelveOkONotFound()
    {
        var repo = new RepoCursosMemoria();
        repo.Crear(new Curso { Nombre = "DAW" });
        var c = new CursosController(repo);
        Assert.That(Valor(c.Buscar(1))?.Nombre, Is.EqualTo("DAW"));
        Assert.That(c.Buscar(7).Result, Is.InstanceOf<NotFoundResult>(), "return NotFound();");
    }

    [Test]
    public void CrearDevuelve201ConLaRuta()
    {
        var r = new CursosController(new RepoCursosMemoria()).Crear(new Curso { Nombre = "ASIR" });
        var creado = r.Result as CreatedAtActionResult;
        Assert.That(creado, Is.Not.Null, "return CreatedAtAction(nameof(Buscar), new { id = nuevo.Id }, nuevo);");
        Assert.That(creado!.ActionName, Is.EqualTo("Buscar"));
        Assert.That((creado.Value as Curso)?.Id, Is.EqualTo(1));
    }

    [Test]
    public void TodosDevuelveLaLista()
    {
        var repo = new RepoCursosMemoria();
        repo.Crear(new Curso { Nombre = "DAW" }); repo.Crear(new Curso { Nombre = "DAM" });
        var r = new CursosController(repo).Todos();
        var l = (r.Result as ObjectResult)?.Value as List<Curso> ?? r.Value;
        Assert.That(l?.Count, Is.EqualTo(2));
    }

    [Test]
    public void ElRepositorioEsUnSingleton()
    {
        var s = new ServiceCollection();
        Registro.Servicios(s);
        var d = s.Single(x => x.ServiceType == typeof(IRepoCursosWeb));
        Assert.That(d.ImplementationType, Is.EqualTo(typeof(RepoCursosMemoria)));
        Assert.That(d.Lifetime, Is.EqualTo(ServiceLifetime.Singleton), "AddSingleton: una instancia para toda la aplicación");
    }
}
