// E14 · De JUnit a NUnit: escribe tú las pruebas | ficha: tests
//
// En Java (JUnit 5):
//   class CalculadoraTest {
//       private Calculadora calc;
//       @BeforeEach void preparar() { calc = new Calculadora(); }
//       @Test void sumaDosNumeros() { assertEquals(5, calc.sumar(2, 3)); }
//       @Test void dividirEntreCeroFalla() { assertThrows(DivideByZeroException.class, () -> calc.dividir(1, 0)); }
//       @ParameterizedTest @CsvSource({"6, 3, 2", "10, 2, 5"})
//       void divide(int a, int b, int esperado) { assertEquals(esperado, calc.dividir(a, b)); }
//   }
//
// Escribe esas pruebas en NUnit dentro de la clase E14_CalculadoraPruebas. Las pruebas de
// Pruebas/E14_NUnitPruebas.cs comprueban que la clase tiene lo que pide la kata; tus propias pruebas
// también se ejecutan con dotnet test, y tienen que salir en verde.
namespace Practicas;

// Ya está hecha: es lo que vas a probar.
public class Calculadora
{
    public int Sumar(int a, int b) => a + b;
    public int Dividir(int a, int b) => a / b;   // con b = 0 lanza DivideByZeroException
}

// TODO: la clase de pruebas (el atributo de clase de NUnit), con:
//   - un método que se ejecuta antes de cada prueba y crea la Calculadora;
//   - una prueba de Sumar con Assert.That(…, Is.EqualTo(…));
//   - una prueba de que Dividir(1, 0) lanza DivideByZeroException (Assert.Throws<…>);
//   - una prueba de Dividir con dos casos: (6, 3, 2) y (10, 2, 5).
public class E14_CalculadoraPruebas
{
}
