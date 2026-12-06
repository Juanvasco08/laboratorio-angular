// ============================================================
// app.component.ts - COMPONENTE RAÍZ (LÓGICA)
// ============================================================
// EJERCICIO 1: ahora el componente está repartido en 3 archivos:
//   1) app.component.ts   -> LÓGICA: datos y métodos (este archivo)
//   2) app.component.html -> VISTA: lo que se ve en pantalla
//   3) app.component.css  -> ESTILO: cómo se ve
//
// En el @Component ya NO escribimos "template" ni "styles" inline.
// En su lugar le decimos a Angular DÓNDE están esos archivos:
//   - templateUrl: ruta del HTML
//   - styleUrl:    ruta del CSS
// ============================================================

import { Component, signal } from '@angular/core';
// EJERCICIO 2: FormsModule es el que trae la directiva [(ngModel)]
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
// EJERCICIO 3: importamos el nuevo componente y su "forma" de datos
import { ListaComponent, Reto } from './lista/lista.component';

@Component({
  selector: 'app-root',                    // <app-root> en index.html
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent],
  templateUrl: './app.component.html',     // 👈 la vista vive aquí
  styleUrl: './app.component.css'          // 👈 los estilos viven aquí
})
export class AppComponent {
  // -------- DATOS (estado del componente) --------

  // Signal reactivo del contador (igual que en el proyecto base)
  contador = signal(0);

  // EJERCICIO 2: este texto está unido al <input> con [(ngModel)]
  titulo = 'Mi Laboratorio Angular';

  // Mensaje con la hora de la última actualización del título
  // (vacío al inicio: todavía no se ha cambiado nada)
  mensajeTitulo = '';

  // EJERCICIO 4: mensaje corto que aparece al reiniciar el contador
  mensajeReset = '';
  private temporizadorReset?: ReturnType<typeof setTimeout>;

  // EJERCICIO 5: color que se envía a la variable CSS --color-fondo-app
  colorFondo = '#4f46e5';

  // Colores para cambiar el fondo con un clic (uno de cada tono, sin repetir)
  paleta = [
    { nombre: 'Morado', color: '#4f46e5' },
    { nombre: 'Verde', color: '#15803d' },
    { nombre: 'Naranja', color: '#c2410c' },
    { nombre: 'Rosado', color: '#be185d' }
  ];

  // EJERCICIO 3: este arreglo se le pasa a <app-lista> con @Input
  retos: Reto[] = [
    { id: 1, emoji: '🧩', nombre: 'Separar en 3 archivos', detalle: '.ts para lógica, .html para vista y .css para estilos' },
    { id: 2, emoji: '✍️', nombre: 'Two-way binding', detalle: 'El título cambia mientras escribes con [(ngModel)]' },
    { id: 3, emoji: '📋', nombre: 'ListaComponent', detalle: 'Recibe un arreglo con @Input() y lo recorre con @for' },
    { id: 4, emoji: '♻️', nombre: 'Botón de reset', detalle: 'Devuelve el contador exactamente a 0' },
    { id: 5, emoji: '🎨', nombre: 'Variable CSS', detalle: 'El padre cambia --color-fondo-app y todo se pinta' }
  ];

  // Títulos para el botón "Título sorpresa"
  private titulosSorpresa = [
    'Estudio Creativo 🚀',
    'Taller de Ideas Locas 💡',
    'Base de Operaciones ⚡',
    'Zona de Código 🔥',
    'Laboratorio Nocturno 🌙'
  ];

  // -------- MÉTODOS (comportamiento) --------

  // Escoge un título al azar (reemplaza al antiguo "cambiarTitulo")
  tituloSorpresa() {
    const posicion = Math.floor(Math.random() * this.titulosSorpresa.length);
    this.titulo = this.titulosSorpresa[posicion];
    this.registrarCambioTitulo('Has hecho clic');
  }

  // Guarda la hora exacta en que cambió el título.
  // "accion" cambia el texto según si escribiste o hiciste clic.
  registrarCambioTitulo(accion: string) {
    const hora = new Date().toLocaleTimeString();   // ej: 19:39:15
    this.mensajeTitulo = '¡El título ha cambiado! ' + accion + ' a las ' + hora;
  }

  // Se ejecuta cuando <app-saludo> emite "incrementar" o "decrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }

  // EJERCICIO 4: se ejecuta cuando <app-saludo> emite "reiniciar"
  reiniciarContador() {
    this.contador.set(0);
    this.mensajeReset = '♻️ ¡Contador reiniciado! Volvimos a 0';

    // Si ya había un mensaje pendiente de cerrarse, cancelamos ese aviso
    clearTimeout(this.temporizadorReset);
    // A los 2.5 segundos el mensaje desaparece solo
    this.temporizadorReset = setTimeout(() => this.mensajeReset = '', 2500);
  }

  // EJERCICIO 5: cambia el color que se manda a la variable CSS
  cambiarFondo(color: string) {
    this.colorFondo = color;
  }
}
