// E01 · Herencia: los dos puntos, base y override | ficha: clases
//
// En Java:
//   public interface Saludable { String saludar(); }
//   public class Persona implements Saludable {
//       private final String nombre;
//       public Persona(String nombre) { this.nombre = nombre; }
//       public String getNombre() { return nombre; }
//       public String saludar() { return "Hola, soy " + nombre; }
//   }
//   public class Alumno extends Persona {
//       private final int curso;
//       public Alumno(String nombre, int curso) { super(nombre); this.curso = curso; }
//       public int getCurso() { return curso; }
//       @Override public String saludar() { return super.saludar() + " y estoy en " + curso + "º"; }
//   }
//
// Pásalo a C#. La interfaz y la cabecera de Persona ya están: así se implementa una interfaz.
namespace Practicas;

public interface ISaludable
{
    string Saludar();
}

public class Persona : ISaludable
{
    public string Nombre { get; }

    public Persona(string nombre) { Nombre = nombre; }

    // TODO: devuelve "Hola, soy Ana". Tiene que poder sobrescribirse en las clases hijas.
    public string Saludar() => throw new NotImplementedException();
}

// TODO: Alumno hereda de Persona.
public class Alumno
{
    public int Curso { get; }

    // TODO: llama al constructor de Persona con el nombre (el super(nombre) de Java) y guarda el curso.
    public Alumno(string nombre, int curso) => throw new NotImplementedException();

    // TODO: sobrescribe Saludar(): el saludo de Persona + " y estoy en 2º".
}
