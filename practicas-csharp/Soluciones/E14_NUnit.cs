// E14 · De JUnit a NUnit: escribe tú las pruebas | ficha: tests
namespace Practicas;

public class Calculadora
{
    public int Sumar(int a, int b) => a + b;
    public int Dividir(int a, int b) => a / b;
}

[TestFixture]
public class E14_CalculadoraPruebas
{
    private Calculadora _calc = null!;

    [SetUp]
    public void Preparar() => _calc = new Calculadora();

    [Test]
    public void SumaDosNumeros() => Assert.That(_calc.Sumar(2, 3), Is.EqualTo(5));

    [Test]
    public void DividirEntreCeroFalla() => Assert.Throws<DivideByZeroException>(() => _calc.Dividir(1, 0));

    [TestCase(6, 3, 2)]
    [TestCase(10, 2, 5)]
    public void Divide(int a, int b, int esperado) => Assert.That(_calc.Dividir(a, b), Is.EqualTo(esperado));
}
