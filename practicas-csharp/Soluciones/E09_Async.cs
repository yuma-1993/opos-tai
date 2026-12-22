// E09 · async, await y Task | ficha: async
namespace Practicas;

public static class Asincrono
{
    public static async Task<int> DobleAsync(int x)
    {
        await Task.Delay(100);
        return x * 2;
    }

    public static async Task<int> SumaDeDoblesAsync(IEnumerable<int> nums)
    {
        int[] r = await Task.WhenAll(nums.Select(DobleAsync));
        return r.Sum();
    }

    public static async Task GuardarAsync(List<string> destino, string texto)
    {
        await Task.Delay(10);
        destino.Add(texto);
    }
}
