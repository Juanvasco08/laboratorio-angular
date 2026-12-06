// ============================================================
// lista.component.ts - NUEVO COMPONENTE (LÓGICA)
// ============================================================
// EJERCICIO 3:
//   - Recibe un arreglo desde el padre con @Input()
//   - Lo recorre en la vista con el bloque @for (ver el .html)
//   - Extra: puedes marcar cada elemento como "hecho"
// ============================================================

import { Component, Input } from '@angular/core';

// "Forma" que debe tener cada elemento de la lista.
// La exportamos para que el padre también pueda usarla.
export interface Reto {
  id: number;
  emoji: string;
  nombre: string;
  detalle: string;
}

@Component({
  selector: 'app-lista',                   // Se usa como <app-lista></app-lista>
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent {
  // @Input -> el PADRE nos manda el arreglo: <app-lista [items]="retos">
  @Input() items: Reto[] = [];

  // @Input con texto fijo: <app-lista titulo="Mi lista">
  @Input() titulo: string = 'Lista';

  // Guardamos los "id" de los elementos que el usuario marcó como hechos
  completados: number[] = [];

  // Marca o desmarca un elemento
  alternar(id: number) {
    if (this.estaCompletado(id)) {
      // Lo quitamos: nos quedamos con todos los id menos este
      this.completados = this.completados.filter(c => c !== id);
    } else {
      // Lo agregamos: copiamos el arreglo y sumamos el nuevo id
      this.completados = [...this.completados, id];
    }
  }

  estaCompletado(id: number): boolean {
    return this.completados.includes(id);
  }

  // Porcentaje de avance para la barra de progreso
  get progreso(): number {
    if (this.items.length === 0) return 0;
    return Math.round((this.completados.length / this.items.length) * 100);
  }
}
