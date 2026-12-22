using Microsoft.Extensions.Logging;

namespace Practicas.Pruebas;

/// Un logger falso que apunta lo que recibe: nivel, plantilla, mensaje y excepción.
public class LoggerFalso<T> : ILogger<T>
{
    public readonly List<(LogLevel Nivel, string Plantilla, string Mensaje, Exception? Ex)> Trazas = new();
    public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
    public bool IsEnabled(LogLevel logLevel) => true;
    public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
    {
        var plantilla = (state as IEnumerable<KeyValuePair<string, object?>>)?.FirstOrDefault(kv => kv.Key == "{OriginalFormat}").Value?.ToString() ?? "";
        Trazas.Add((logLevel, plantilla, formatter(state, exception), exception));
    }
}

public class E15_ILoggerPruebas
{
    [Test]
    public void FirmarRegistraInformationOWarning()
    {
        var log = new LoggerFalso<ServicioFirma>();
        var s = new ServicioFirma(log);
        Assert.That(s.Firmar("EXP-1", true), Is.True);
        Assert.That(s.Firmar("EXP-2", false), Is.False);
        Assert.That(log.Trazas.Select(t => t.Nivel), Is.EqualTo(new[] { LogLevel.Information, LogLevel.Warning }));
        Assert.That(log.Trazas[0].Mensaje, Is.EqualTo("Expediente EXP-1 firmado"));
        Assert.That(log.Trazas[1].Mensaje, Is.EqualTo("Expediente EXP-2 sin certificado válido"));
    }

    [Test]
    public void LaPlantillaLlevaHuecosConNombre()
    {
        var log = new LoggerFalso<ServicioFirma>();
        new ServicioFirma(log).Firmar("EXP-1", true);
        Assert.That(log.Trazas[0].Plantilla, Is.EqualTo("Expediente {Id} firmado"), "Pasa el expediente como argumento, no con $\"…\"");
    }

    [Test]
    public void EnviarRegistraElErrorYRelanza()
    {
        var log = new LoggerFalso<ServicioFirma>();
        var fallo = new TimeoutException("sin respuesta");
        Assert.Throws<TimeoutException>(() => new ServicioFirma(log).Enviar("EXP-3", () => throw fallo));
        Assert.That(log.Trazas, Has.Count.EqualTo(1));
        Assert.That(log.Trazas[0].Nivel, Is.EqualTo(LogLevel.Error));
        Assert.That(log.Trazas[0].Ex, Is.SameAs(fallo), "LogError(ex, \"…\", …): la excepción va la primera");
        Assert.That(log.Trazas[0].Mensaje, Is.EqualTo("Fallo al enviar EXP-3"));
    }

    [Test]
    public void EnviarSinFallosNoRegistraNada()
    {
        var log = new LoggerFalso<ServicioFirma>();
        var hecho = false;
        new ServicioFirma(log).Enviar("EXP-4", () => hecho = true);
        Assert.That(hecho, Is.True);
        Assert.That(log.Trazas, Is.Empty);
    }
}
