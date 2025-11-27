import { ConexionDB } from "./class/ConexionDB";

export function runSingleton() {
  console.log("\n=== SINGLETON: ConexionDB de Inventario ===");

  const db1 = ConexionDB.getInstance("localhost", 5432, "inventario_user");
  db1.connect();

  const db2 = ConexionDB.getInstance("localhost", 5432, "otro_user");
  db2.connect(); // * devuelve la misma instancia, no crea otra

  db1.disconnect();
}
