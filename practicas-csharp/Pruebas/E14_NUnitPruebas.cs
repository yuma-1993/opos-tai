using System.Reflection;

namespace Practicas.Pruebas;

public class E14_NUnitPruebas
{
    static readonly Type T = typeof(E14_CalculadoraPruebas);
    static MethodInfo[] Con<A>() where A : Attribute => T.GetMethods().Where(m => m.GetCustomAttributes<A>().Any()).ToArray();

    [Test] public void LaClaseLlevaTestFixture() => Assert.That(T.GetCustomAttribute<TestFixtureAttribute>(), Is.Not.Null, "[TestFixture]");

    [Test] public void TieneUnSetUp() => Assert.That(Con<SetUpAttribute>(), Has.Length.EqualTo(1), "[SetUp]: el @BeforeEach de JUnit");

    [Test] public void TieneAlMenosDosTest() => Assert.That(Con<TestAttribute>(), Has.Length.GreaterThanOrEqualTo(2), "[Test]: el @Test de JUnit");

    [Test]
    public void TieneUnaPruebaConDosTestCase() =>
        Assert.That(Con<TestCaseAttribute>().Any(m => m.GetCustomAttributes<TestCaseAttribute>().Count() >= 2), Is.True, "[TestCase(6, 3, 2)] y [TestCase(10, 2, 5)]");

    [Test]
    public void LosMetodosDePruebaSonPublicos()
    {
        Assert.That(Con<TestAttribute>(), Is.Not.Empty, "Aún no hay ninguna prueba");
        Assert.That(T.GetMethods(BindingFlags.NonPublic | BindingFlags.Instance).Where(m => m.GetCustomAttributes<TestAttribute>().Any()), Is.Empty,
            "En NUnit los métodos de prueba son public (en JUnit 5 pueden no serlo)");
    }
}
