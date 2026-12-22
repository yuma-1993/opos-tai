// E01 · Herencia: los dos puntos, base y override | ficha: clases
namespace Practicas;

public interface ISaludable
{
    string Saludar();
}

public class Persona : ISaludable
{
    public string Nombre { get; }

    public Persona(string nombre) { Nombre = nombre; }

    // En C# los métodos no son virtuales por defecto: sin virtual, el hijo no puede sobrescribirlo.
    public virtual string Saludar() => "Hola, soy " + Nombre;
}

public class Alumno : Persona
{
    public int Curso { get; }

    // La llamada al constructor del padre va detrás de la firma, con base(...).
    public Alumno(string nombre, int curso) : base(nombre)
    {
        Curso = curso;
    }

    public override string Saludar() => base.Saludar() + $" y estoy en {Curso}º";
}
