// E11 · De JDBC a ADO.NET | ficha: ado
//
// En Java (JDBC):
//   int insertar(String nombre, int plazas) throws SQLException {
//       PreparedStatement ps = con.prepareStatement("INSERT INTO curso (nombre, plazas) VALUES (?, ?)");
//       ps.setString(1, nombre); ps.setInt(2, plazas);
//       return ps.executeUpdate();
//   }
//   long contar() throws SQLException {
//       ResultSet rs = con.createStatement().executeQuery("SELECT COUNT(*) FROM curso"); rs.next(); return rs.getLong(1);
//   }
//   List<String> conPlazas(int minimo) throws SQLException {
//       PreparedStatement ps = con.prepareStatement("SELECT nombre FROM curso WHERE plazas >= ? ORDER BY nombre");
//       ps.setInt(1, minimo);
//       ResultSet rs = ps.executeQuery(); List<String> l = new ArrayList<>();
//       while (rs.next()) l.add(rs.getString("nombre"));
//       return l;
//   }
//
// Aquí la base de datos es SQLite en memoria (Microsoft.Data.Sqlite): las clases se llaman SqliteConnection y
// SqliteCommand. Con SQL Server serían SqlConnection y SqlCommand, con los mismos métodos.
// Usa siempre parámetros (@nombre), nunca la cadena concatenada.
using Microsoft.Data.Sqlite;

namespace Practicas;

public class RepoCursos
{
    private readonly SqliteConnection _con;

    public RepoCursos(SqliteConnection con) { _con = con; }

    // Ya está hecho: así se ejecuta una orden sin parámetros.
    public void CrearTabla()
    {
        using var cmd = new SqliteCommand("CREATE TABLE curso (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, plazas INTEGER NOT NULL)", _con);
        cmd.ExecuteNonQuery();
    }

    // TODO: INSERT con los parámetros @nombre y @plazas (Parameters.AddWithValue). Devuelve las filas afectadas.
    public int Insertar(string nombre, int plazas) => throw new NotImplementedException();

    // TODO: SELECT COUNT(*) con ExecuteScalar (en SQLite el número llega como long).
    public long Contar() => throw new NotImplementedException();

    // TODO: los nombres con plazas >= @minimo, por orden alfabético, con ExecuteReader y while (reader.Read()).
    public List<string> ConPlazas(int minimo) => throw new NotImplementedException();

    // TODO: UPDATE curso SET plazas = plazas - @n WHERE nombre = @nombre. Devuelve las filas afectadas.
    public int QuitarPlazas(string nombre, int n) => throw new NotImplementedException();
}
