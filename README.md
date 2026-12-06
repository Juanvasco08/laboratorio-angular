# 📘 Proyecto Base Angular — Guía para principiantes

## 1. ¿Qué es Angular?

Angular es un **framework de JavaScript/TypeScript** creado por Google para construir **aplicaciones web de una sola página** (SPA — *Single Page Application*).

### ¿Qué significa "una sola página"?
En una web tradicional, cada vez que navegas a otra sección se carga un HTML nuevo desde el servidor. En una SPA **solo existe un único `index.html`** y Angular va cambiando el contenido de la pantalla **sin recargar la página**, dando una sensación mucho más fluida (parecida a una app de móvil).

### ¿Qué tiene de especial Angular?
- **Componentes**: divides la interfaz en piezas reutilizables.
- **TypeScript**: escribes código con tipos (más seguro que JavaScript puro).
- **Reactivo**: la vista se actualiza automáticamente cuando cambian los datos.
- **Inyección de dependencias**: los servicios se inyectan donde se necesitan.
- **Tooling oficial**: una CLI (`ng`) para crear, probar y desplegar.

---

## 2. ¿Cómo se ejecuta este proyecto?

### Requisitos
- **Node.js** 18 o superior → https://nodejs.org
- **npm** (se instala junto con Node)

### Pasos
```bash
# 1) Instalar las dependencias (solo la primera vez, tarda un poco)
npm install

# 2) Arrancar el servidor de desarrollo
npm start
# o equivalentemente:
ng serve

# 3) Abrir el navegador en
# http://localhost:4200
```
Cada vez que guardes un archivo, la página se refresca sola (*hot reload*).

---

## 3. Estructura del proyecto

```
proyecto-base/
├── package.json              ← Lista de librerías y comandos npm
├── angular.json              ← Configuración del CLI de Angular
├── tsconfig.json             ← Configuración del compilador de TypeScript
├── tsconfig.app.json         ← Configuración específica para la app
├── .gitignore                ← Archivos que Git debe ignorar
└── src/
    ├── main.ts               ← Punto de entrada (arranca la app)
    ├── index.html            ← Único HTML real de la app
    ├── styles.css            ← Estilos globales
    └── app/
        ├── app.component.ts  ← Componente raíz
        └── saludo/
            └── saludo.component.ts   ← Componente hijo de ejemplo
```

Cada archivo tiene **comentarios guía** que explican su propósito. ¡Léelos!

---

## 4. El concepto más importante: **el Componente**

Un componente es un **bloque de UI con tres partes**:

| Parte     | Qué hace                              | Dónde vive                |
|-----------|---------------------------------------|---------------------------|
| Lógica    | Datos y comportamiento (funciones)    | archivo `.ts`             |
| Vista     | Lo que se ve en pantalla              | `template` (HTML)         |
| Estilo    | Cómo se ve                            | `styles` (CSS)            |

### Ejemplo mínimo

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo',     // etiqueta HTML que se usará
  standalone: true,
  template: `<h2>Hola {{ nombre }}</h2>`,
  styles: [`h2 { color: tomato; }`]
})
export class EjemploComponent {
  nombre = 'Mundo';
}
```

Y se usa en cualquier plantilla como: `<app-ejemplo></app-ejemplo>`

---

## 5. Los conceptos clave explicados

### 5.1 `selector`
Es el **nombre de la etiqueta HTML** que Angular reconoce.
```typescript
selector: 'app-saludo'   // → <app-saludo></app-saludo>
```
Por convención todos los selectores empiezan por `app-`.

### 5.2 `standalone: true`
A partir de Angular 17 los componentes pueden ser **independientes** (no necesitan módulos). Es la forma moderna y recomendada.

### 5.3 `imports`
Cuando la plantilla de un componente usa **otro componente, directiva o pipe**, debe declararse aquí.
```typescript
imports: [SaludoComponent, CommonModule]   // <- ejemplo
```

### 5.4 **Interpolación** `{{ }}`
Muestra el valor de una variable en el HTML.
```html
<p>Hola {{ nombre }}</p>
```

### 5.5 **Property binding** `[propiedad]`
Envía un dato desde el padre al componente hijo.
```html
<app-saludo [contador]="contador()"></app-saludo>
```

### 5.6 **Event binding** `(evento)`
Escucha un evento del DOM o un `@Output()` del hijo.
```html
<button (click)="saludar()">Saludar</button>
<app-saludo (incrementar)="recibir($event)"></app-saludo>
```

### 5.7 **Two-way binding** `[(ngModel)]`
Une propiedad + evento. Requiere `FormsModule`. Sirve, por ejemplo, para inputs.
```html
<input [(ngModel)]="texto">
```

### 5.8 **Directivas estructurales** (`@if`, `@for`, `*ngIf`...)
Controlan qué se muestra en pantalla.
```html
@if (mostrar) {
  <p>Visible</p>
}

@for (item of lista; track item.id) {
  <li>{{ item.nombre }}</li>
}
```

### 5.9 **Signals** (`signal`, `computed`, `effect`)
Forma moderna y sencilla de manejar **estado reactivo** en Angular.
```typescript
contador = signal(0);                // crea un signal con valor 0
contador();                          // lee el valor
contador.set(5);                      // cambia el valor
contador.update(v => v + 1);          // actualiza basado en el anterior
doble = computed(() => this.contador() * 2);
```
La gran ventaja: cuando llamas a `set` o `update`, **solo se redibuja lo que depende del signal**.

### 5.10 **Comunicación padre → hijo** (`@Input`)
```typescript
// Hijo
@Input() contador: number = 0;
```
```html
<!-- Padre -->
<app-saludo [contador]="contador()"></app-saludo>
```

### 5.11 **Comunicación hijo → padre** (`@Output` + `EventEmitter`)
```typescript
// Hijo
@Output() incrementar = new EventEmitter<number>();

sumar() { this.incrementar.emit(this.contador + 1); }
```
```html
<!-- Padre -->
<app-saludo (incrementar)="recibir($event)"></app-saludo>
```

### 5.12 **Inyección de dependencias** (`inject`)
Para usar servicios (clases con lógica compartida).
```typescript
constructor(private miServicio: MiServicio = inject(MiServicio)) {}
```

---

## 6. Flujo de arranque (lo que pasa cuando abres la app)

```
1. El navegador carga src/index.html
2. Ve la etiqueta <app-root> y pide el bundle JS
3. Se ejecuta src/main.ts
4. main.ts llama a bootstrapApplication(AppComponent)
5. Angular reemplaza <app-root> con la vista del AppComponent
6. AppComponent importa y muestra <app-saludo>
7. ¡Listo! El usuario ya ve la app.
```

---

## 7. Mapa mental de archivos

```
index.html              ◄── Contiene <app-root>
   │
   ▼
main.ts                 ◄── bootstrapApplication(AppComponent)
   │
   ▼
AppComponent            ◄── selector: 'app-root'
   │  ├─ HTML con <app-saludo>
   │  ├─ signal contador()
   │  └─ método cambiarTitulo()
   ▼
SaludoComponent         ◄── selector: 'app-saludo'
      @Input() contador
      @Output() incrementar
```

---

## 8. Ejercicios:

1. mueve la lógica de app.componente y saludo.component a los 3 archivos bases delegando a cada uno su responsabilidad.
2. **Añade un campo de texto** que actualice `titulo` al escribir (two-way binding).
3. **Crea un nuevo componente** `ListaComponent` que reciba un array `@Input()` y lo muestre con `@for`.
4. **Añade un botón de reset** que ponga el `contador` a 0.
5. **Estilos**: cambia el color de fondo desde el padre usando una variable CSS.
---

## 9. Glosario rápido

| Término                  | Significado |
|--------------------------|-------------|
| **Componente**           | Bloque reutilizable de UI (HTML + TS + CSS) |
| **Plantilla (template)**  | HTML que define la vista del componente |
| **Directiva**            | Atributo especial que modifica el DOM (`*ngIf`, `*ngFor`) |
| **Pipe**                 | Transforma valores en la vista (`{{ fecha | date }}`) |
| **Servicio**             | Clase con lógica compartida (se inyecta con `inject`) |
| **Módulo**               | Antigua forma de agrupar componentes (ya no es obligatorio) |
| **Signal**               | Valor reactivo: la vista se actualiza al cambiar |
| **Binding**              | Enlace entre lógica y vista (`{{}}`, `[]`, `()`) |
| **CLI (`ng`)**           | Herramienta de comandos para crear, servir y construir |

---

## 10. Recursos para seguir aprendiendo

- 📖 Documentación oficial: https://angular.dev
- 🎓 Tutorial interactivo: https://angular.dev/tutorial
- 📺 Canal oficial: https://youtube.com/@Angular
- 🧪 Ejemplos pequeños: https://angular.dev/examples

---
