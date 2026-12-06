// ============================================================
// saludo.component.ts - COMPONENTE HIJO (LÓGICA)
// ============================================================
// EJERCICIO 1: separado en 3 archivos (.ts / .html / .css).
// Este componente muestra cómo:
//   - Recibir datos del padre (con @Input)
//   - Enviar eventos al padre (con @Output + EventEmitter)
// EJERCICIO 4: ahora también emite "reiniciar" para volver a 0.
// ============================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saludo',                    // Se usa como <app-saludo></app-saludo>
  standalone: true,
  templateUrl: './saludo.component.html',    // 👈 vista
  styleUrl: './saludo.component.css'         // 👈 estilos
})
export class SaludoComponent {
  // @Input -> el PADRE nos manda el valor del contador
  @Input() contador: number = 0;

  // @Output -> eventos que enviamos al PADRE
  @Output() incrementar = new EventEmitter<number>();   // manda el nuevo valor (+1)
  @Output() decrementar = new EventEmitter<number>();   // manda el nuevo valor (-1)
  @Output() reiniciar = new EventEmitter<void>();       // solo avisa: "reinicia"

  sumar() {
    this.incrementar.emit(this.contador + 1);
  }

  restar() {
    // No dejamos que baje de 0
    if (this.contador > 0) {
      this.decrementar.emit(this.contador - 1);
    }
  }

  // EJERCICIO 4: le pedimos al padre que ponga el contador en 0.
  // El hijo NO cambia el dato: el dueño del dato (el padre) decide.
  resetear() {
    this.reiniciar.emit();
  }

  // Texto divertido según el valor del contador (getter = se lee como propiedad)
  get nivel(): string {
    if (this.contador === 0) return 'En reposo 😴';
    if (this.contador < 3) return 'Calentando 🔥';
    if (this.contador < 10) return 'En racha ⚡';
    return 'Leyenda 🏆';
  }

  // Porcentaje de la barra de energía (llega al 100% en 10 clics)
  get energia(): number {
    return Math.min(this.contador * 10, 100);
  }
}
