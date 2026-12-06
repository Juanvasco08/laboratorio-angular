// ============================================================
// main.ts - PUNTO DE ENTRADA de la aplicación Angular
// ============================================================
// Este archivo es lo PRIMERO que se ejecuta cuando arranca Angular.
// Su trabajo es muy simple: tomar el componente raíz (AppComponent)
// y "montarlo" dentro del <app-root></app-root> que está en index.html.
//
// Analogía: si la app fuera una casa, main.ts sería el albañil
// que coloca el primer ladrillo (AppComponent) en los cimientos (index.html).
// ============================================================

// Importamos la función "bootstrapApplication" desde @angular/platform-browser.
// Esta función es la que arranca la app en el navegador.
import { bootstrapApplication } from '@angular/platform-browser';

// Importamos el componente raíz que vamos a mostrar.
import { AppComponent } from './app/app.component';

// Llamamos a bootstrapApplication pasando:
//   1) El componente raíz (AppComponent)
//   2) Un objeto de configuración (vacío por ahora)
// Angular busca en index.html la etiqueta <app-root> y la reemplaza
// por todo lo que define la plantilla (template) de AppComponent.
bootstrapApplication(AppComponent)
  .catch((err) => console.error('Error al iniciar la app:', err));
