namespace Practicas.Pruebas;

public class E01_HerenciaPruebas
{
    [Test]
    public void AlumnoEsUnaPersonaYSaluda()
    {
        object a = new Alumno("Ana", 2);
        Assert.That(a, Is.InstanceOf<Persona>(), "Alumno tiene que heredar de Persona: class Alumno : Persona");
        Assert.That(a, Is.InstanceOf<ISaludable>());
    }

    [Test]
    public void ElConstructorPasaElNombreAPersona()
    {
        var p = (object)new Alumno("Ana", 2) as Persona;
        Assert.That(p?.Nombre, Is.EqualTo("Ana"), "Usa : base(nombre) detrás de la firma del constructor");
        Assert.That(new Alumno("Ana", 2).Curso, Is.EqualTo(2));
    }

    [Test]
    public void PersonaSaluda() => Assert.That(new Persona("Luis").Saludar(), Is.EqualTo("Hola, soy Luis"));

    [Test]
    public void AlumnoSobrescribeSaludar()
    {
        var s = (object)new Alumno("Ana", 2) as ISaludable;
        Assert.That(s?.Saludar(), Is.EqualTo("Hola, soy Ana y estoy en 2º"));
    }

    [Test]
    public void SaludarEsVirtualEnPersonaYOverrideEnAlumno()
    {
        var m = typeof(Alumno).GetMethod("Saludar");
        Assert.That(m!.DeclaringType, Is.EqualTo(typeof(Alumno)), "Alumno tiene que tener su propio Saludar()");
        Assert.That(m.GetBaseDefinition().DeclaringType, Is.EqualTo(typeof(Persona)),
            "Marca Saludar() como virtual en Persona y como override en Alumno (con new solo lo ocultas)");
    }
}
