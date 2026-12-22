// E09 · async, await y Task | ficha: async
//
// En Java:
//   CompletableFuture<Integer> doble(int x) {
//       return CompletableFuture.supplyAsync(() -> { sleep(100); return x * 2; });
//   }
//   int sumaDeDobles(List<Integer> nums) {
//       List<CompletableFuture<Integer>> fs = nums.stream().map(this::doble).toList();
//       CompletableFuture.allOf(fs.toArray(new CompletableFuture[0])).join();
//       return fs.stream().mapToInt(CompletableFuture::join).sum();
//   }
//   CompletableFuture<Void> guardar(List<String> destino, String texto) { ... destino.add(texto) ... }
namespace Practicas;

public static class Asincrono
{
    // TODO: async Task<int>: espera 100 ms con await Task.Delay(100) y devuelve x * 2.
    public static Task<int> DobleAsync(int x) => throw new NotImplementedException();

    // TODO: lanza todos los DobleAsync a la vez y espéralos juntos con await Task.WhenAll(...): no uno detrás de otro.
    public static Task<int> SumaDeDoblesAsync(IEnumerable<int> nums) => throw new NotImplementedException();

    // TODO: async Task (no devuelve nada): espera 10 ms y añade el texto.
    public static Task GuardarAsync(List<string> destino, string texto) => throw new NotImplementedException();
}
