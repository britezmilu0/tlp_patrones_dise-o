import { Professor } from "./class/Professor";
import { Student } from "./class/Student";

export function runObserver() {
  console.log("=== OBSERVER: Profesor -> Alumnos ===");

  const profe = new Professor();
  const ailin = new Student("Ailin");
  const mariano = new Student("Mariano");

  profe.subscribe(ailin);
  profe.subscribe(mariano);

  profe.publish("TP1: Patrones - entrega miercoles 13:00hs");

  // * Dar de baja a Mariano
  profe.unsubscribe(mariano);

  profe.publish("TP2: Patrones - entrega martes 13:00hs");
}
