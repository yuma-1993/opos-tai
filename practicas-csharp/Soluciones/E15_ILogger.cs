// E15 · Trazas con ILogger | ficha: logger
using Microsoft.Extensions.Logging;

namespace Practicas;

public class ServicioFirma
{
    private readonly ILogger<ServicioFirma> _logger;

    public ServicioFirma(ILogger<ServicioFirma> logger) { _logger = logger; }

    public bool Firmar(string expediente, bool certificadoValido)
    {
        if (certificadoValido) _logger.LogInformation("Expediente {Id} firmado", expediente);
        else _logger.LogWarning("Expediente {Id} sin certificado válido", expediente);
        return certificadoValido;
    }

    public void Enviar(string expediente, Action envio)
    {
        try
        {
            envio();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Fallo al enviar {Id}", expediente);
            throw;
        }
    }
}
