// E15 · Trazas con ILogger | ficha: logger
//
// En Java (SLF4J):
//   private static final Logger log = LoggerFactory.getLogger(ServicioFirma.class);
//   public boolean firmar(String expediente, boolean certificadoValido) {
//       if (certificadoValido) log.info("Expediente {} firmado", expediente);
//       else log.warn("Expediente {} sin certificado válido", expediente);
//       return certificadoValido;
//   }
//   public void enviar(String expediente, Runnable envio) {
//       try { envio.run(); }
//       catch (RuntimeException e) { log.error("Fallo al enviar {}", expediente, e); throw e; }
//   }
//
// En .NET el logger se inyecta por el constructor (ILogger<ServicioFirma>), hay un método por nivel
// (LogTrace, LogDebug, LogInformation, LogWarning, LogError, LogCritical) y los huecos de la plantilla
// llevan nombre: "Expediente {Id} firmado". No construyas el mensaje con $"…".
using Microsoft.Extensions.Logging;

namespace Practicas;

public class ServicioFirma
{
    private readonly ILogger<ServicioFirma> _logger;

    public ServicioFirma(ILogger<ServicioFirma> logger) { _logger = logger; }

    // TODO: Information "Expediente {Id} firmado" si es válido; Warning "Expediente {Id} sin certificado válido" si no.
    public bool Firmar(string expediente, bool certificadoValido) => throw new NotImplementedException();

    // TODO: llama a envio(); si lanza una excepción, regístrala con LogError (la excepción va la primera)
    // y la plantilla "Fallo al enviar {Id}", y relánzala.
    public void Enviar(string expediente, Action envio) => throw new NotImplementedException();
}
