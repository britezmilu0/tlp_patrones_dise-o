import { NotifierFactory } from "./class/NotifierFactory";

export function runFactory() {
  console.log("\n=== FACTORY: Crear notificaciones (Email/SMS/WhatsApp) ===");

  const email = NotifierFactory.create("email");
  email.send("tati@mail.com", "Recordatorio de clase a las 9:00");

  const sms = NotifierFactory.create("sms");
  sms.send("3700000000", "Tu nota de TP1 ya está disponible");

  const whatsapp = NotifierFactory.create("whatsapp");
  whatsapp.send("3700000000", "Se reprogramó la clase para mañana 10:00");
}
