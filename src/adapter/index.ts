import { FetchAdapter } from "./class/FetchAdapter";
import { AxiosAdapter } from "./class/AxiosAdapter";
import { SimpleHttpClient } from "./class/SimpleHttpClient";

export async function runAdapter() {
  console.log("\n=== ADAPTER: Fetch y Axios ===");

  const client = new SimpleHttpClient(new FetchAdapter());
  const url = "https://jsonplaceholder.typicode.com/todos/5";

  const withFetch = await client.get<any>(url);
  console.log("Fetch:", withFetch);

  client.setAdapter(new AxiosAdapter());
  const withAxios = await client.get<any>(url);
  console.log("Axios:", withAxios);
}
