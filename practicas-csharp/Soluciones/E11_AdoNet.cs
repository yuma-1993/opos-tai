// E11 · De JDBC a ADO.NET | ficha: ado
using Microsoft.Data.Sqlite;

namespace Practicas;

public class RepoCursos
{
    private readonly SqliteConnection _con;

    public RepoCursos(SqliteConnection con) { _con = con; }

    public void CrearTabla()
    {
        using var cmd = new SqliteCommand("CREATE TABLE curso (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, plazas INTEGER NOT NULL)", _con);
        cmd.ExecuteNonQuery();
    }

    public int Insertar(string nombre, int plazas)
    {
        using var cmd = new SqliteCommand("INSERT INTO curso (nombre, plazas) VALUES (@nombre, @plazas)", _con);
        cmd.Parameters.AddWithValue("@nombre", nombre);
        cmd.Parameters.AddWithValue("@plazas", plazas);
        return cmd.ExecuteNonQuery();
    }

    public long Contar()
    {
        using var cmd = new SqliteCommand("SELECT COUNT(*) FROM curso", _con);
        return (long)cmd.ExecuteScalar()!;
    }

    public List<string> ConPlazas(int minimo)
    {
        using var cmd = new SqliteCommand("SELECT nombre FROM curso WHERE plazas >= @minimo ORDER BY nombre", _con);
        cmd.Parameters.AddWithValue("@minimo", minimo);
        using var reader = cmd.ExecuteReader();
        var l = new List<string>();
        while (reader.Read()) l.Add(reader.GetString(0));
        return l;
    }

    public int QuitarPlazas(string nombre, int n)
    {
        using var cmd = new SqliteCommand("UPDATE curso SET plazas = plazas - @n WHERE nombre = @nombre", _con);
        cmd.Parameters.AddWithValue("@n", n);
        cmd.Parameters.AddWithValue("@nombre", nombre);
        return cmd.ExecuteNonQuery();
    }
}
