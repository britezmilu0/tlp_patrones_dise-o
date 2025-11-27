import { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
  private static instance: ConexionDB;
  private connected: boolean = false;

  private constructor(
    private host: string,
    private port: number,
    private user: string
  ) {}

  static getInstance(host: string, port: number, user: string): ConexionDB {
    if (!ConexionDB.instance) {
      ConexionDB.instance = new ConexionDB(host, port, user);
    }
    return ConexionDB.instance;
  }

  connect(): void {
    if (!this.connected) {
      this.connected = true;
      console.log(`Conectado a la  DB -> ${this.user}@${this.host}:${this.port}`);
    } else {
      console.log("DB ya está conectada");
    }
  }

  disconnect(): void {
    if (this.connected) {
      this.connected = false;
      console.log("Desconectado de la DB");
    }
  }
}
