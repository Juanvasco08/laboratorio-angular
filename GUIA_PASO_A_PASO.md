# 🧪 Laboratorio Angular — Guía paso a paso (5 ejercicios)

Esta carpeta es el proyecto base de `danielamq/base_agular` (Angular 17.3) con los **5 ejercicios resueltos**.
Tú creas el repositorio, haces los commits y ejecutas los comandos. Aquí tienes todo en orden.

---

## 0. Qué hay en el ZIP

```
base_agular/
├── GUIA_PASO_A_PASO.md            ← esta guía
├── README.md                      ← README original del profe
├── package.json / angular.json / tsconfig*.json / .gitignore
└── src/
    ├── index.html                 ← + fuente "Outfit"
    ├── main.ts                    ← sin cambios
    ├── styles.css                 ← variables CSS + .tarjeta y .boton globales
    └── app/
        ├── app.component.ts       ← LÓGICA del padre
        ├── app.component.html     ← VISTA del padre
        ├── app.component.css      ← ESTILOS del padre
        ├── saludo/
        │   ├── saludo.component.ts
        │   ├── saludo.component.html
        │   └── saludo.component.css
        └── lista/                 ← NUEVO (ejercicio 3)
            ├── lista.component.ts
            ├── lista.component.html
            └── lista.component.css
```

---

## 1. Crear tu repositorio

1. En GitHub → **New repository** → nombre sugerido: `laboratorio-angular` → **sin** README (ya viene uno) → *Create*.
2. Descomprime el ZIP y abre la carpeta `base_agular` en VS Code.
3. En la terminal de VS Code (dentro de la carpeta):

```bash
git init
git branch -M main
git remote add origin https://github.com/TU_USUARIO/laboratorio-angular.git
```

---

## 2. Instalar y ejecutar

```bash
npm install      # solo la primera vez (Node 18 o superior)
npm start        # equivale a "ng serve"
```

Abre **http://localhost:4200**. Para comprobar que compila sin errores:

```bash
npm run build
```

---

## 3. Commits (uno por cambio)

Hazlos en este orden. El proyecto queda funcionando completo en el commit 4.

```bash
# Commit 1 — base del proyecto y estilos globales
git add package.json package-lock.json angular.json tsconfig.json tsconfig.app.json .gitignore README.md src/main.ts src/index.html src/styles.css
git commit -m "chore: proyecto base con variables CSS y estilos globales"

# Commit 2 — Saludo en 3 archivos + botones -1 y Reset (ejercicios 1 y 4)
git add src/app/saludo
git commit -m "feat(saludo): separar en ts/html/css y agregar reset del contador"

# Commit 3 — nuevo ListaComponent (ejercicio 3)
git add src/app/lista
git commit -m "feat(lista): crear ListaComponent con @Input y @for"

# Commit 4 — App en 3 archivos + ngModel + fondo con variable CSS (ejercicios 1, 2, 4 y 5)
git add src/app/app.component.ts src/app/app.component.html src/app/app.component.css
git commit -m "feat(app): separar en 3 archivos, titulo con ngModel y fondo con variable CSS"

# Commit 5 — guía
git add GUIA_PASO_A_PASO.md
git commit -m "docs: guia paso a paso de los 5 ejercicios"

git push -u origin main
```

---

## 4. Los 5 ejercicios explicados

### ✅ Ejercicio 1 — Delegar a los 3 archivos base

Antes, cada componente tenía **todo** dentro del `.ts` (`template: \`...\`` y `styles: [...]`).
Ahora cada parte tiene su archivo:

| Archivo | Responsabilidad |
|---|---|
| `*.component.ts` | Datos (propiedades) y comportamiento (métodos) |
| `*.component.html` | Lo que se ve: interpolación, bindings, `@if`, `@for` |
| `*.component.css` | Cómo se ve ese componente |

El cambio clave está en el decorador:

```ts
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent],
  templateUrl: './app.component.html',   // antes: template: `...`
  styleUrl: './app.component.css'        // antes: styles: [`...`]
})
```

`templateUrl` y `styleUrl` le dicen a Angular **dónde buscar** la vista y los estilos.
Se hizo lo mismo en `SaludoComponent` y el nuevo `ListaComponent` nació así.

Además, lo que se repite en varios componentes (la tarjeta blanca `.tarjeta` y el botón `.boton`) se movió a `src/styles.css`, que es **global**. Así no se copia el mismo CSS en tres sitios.

### ✅ Ejercicio 2 — Campo de texto con two-way binding

En `app.component.ts`:

```ts
import { FormsModule } from '@angular/forms';   // trae ngModel
...
imports: [FormsModule, ...]
titulo = 'Mi Laboratorio Angular';
```

En `app.component.html`:

```html
<h1>{{ titulo || 'Escribe un título ✍️' }}</h1>
<input id="titulo" type="text" [(ngModel)]="titulo" placeholder="Ej: Laboratorio de ideas 🚀" maxlength="40" />
<small>{{ titulo.length }}/40 caracteres</small>
```

- `[(ngModel)]` = `[ngModel]` (la propiedad baja al input) + `(ngModelChange)` (lo que escribes sube a la propiedad). Por eso el `<h1>` cambia **mientras escribes**.
- `titulo || '...'` muestra una pista cuando borras todo.
- Sin `FormsModule` en `imports`, Angular da el error *"Can't bind to 'ngModel'..."*.
- Extra: el botón **🎲 Sorpréndeme** llama a `tituloSorpresa()`, que elige un título al azar. Como el input está unido a `titulo`, el input también se actualiza solo.

#### ➕ Hora de actualización del título

Cada vez que el título cambia aparece: *"🕒 ¡El título ha cambiado! Lo actualizaste a las 19:39:15"*.
Si el cambio viene del botón 🎲, dice *"Has hecho clic a las ..."*.

```html
<input [(ngModel)]="titulo" (ngModelChange)="registrarCambioTitulo('Lo actualizaste')" />

@if (mensajeTitulo) {
  <p class="hora">🕒 {{ mensajeTitulo }}</p>
}
```

```ts
registrarCambioTitulo(accion: string) {
  const hora = new Date().toLocaleTimeString();
  this.mensajeTitulo = '¡El título ha cambiado! ' + accion + ' a las ' + hora;
}
```

- `(ngModelChange)` es el evento que `[(ngModel)]` usa por dentro: se dispara en cada tecla. Agregarlo aparte no rompe el two-way binding, solo suma otra acción.
- `new Date().toLocaleTimeString()` da la hora actual (igual que el `cambiarTitulo()` original del proyecto base).
- `@if (mensajeTitulo)` oculta el mensaje hasta el primer cambio.

```bash
git add src/app/app.component.ts src/app/app.component.html src/app/app.component.css GUIA_PASO_A_PASO.md
git commit -m "feat(app): mostrar la hora en que se actualiza el titulo"
```

### ✅ Ejercicio 3 — `ListaComponent` con `@Input()` y `@for`

`lista.component.ts`:

```ts
export interface Reto { id: number; emoji: string; nombre: string; detalle: string; }

export class ListaComponent {
  @Input() items: Reto[] = [];        // el padre manda el arreglo
  @Input() titulo: string = 'Lista';  // y un título
  completados: number[] = [];         // ids marcados como hechos
  ...
}
```

- La `interface Reto` define la forma de cada elemento; con `strict: true` TypeScript avisa si falta un campo.
- `alternar(id)` agrega o quita el id de `completados` (creando un arreglo nuevo con `filter` o `[...arr, id]`).
- El getter `progreso` calcula el % para la barra.

`lista.component.html`:

```html
@for (item of items; track item.id; let i = $index) {
  <li> ... {{ i + 1 }} {{ item.emoji }} {{ item.nombre }} ... </li>
} @empty {
  <li class="vacio">No hay elementos todavía 👀</li>
}
```

- `track item.id` es **obligatorio** en `@for`: le dice a Angular cómo reconocer cada fila para no redibujarla entera.
- `$index` da la posición (empieza en 0, por eso `i + 1`).
- `@empty` se muestra si el arreglo llega vacío.

Uso desde el padre (`app.component.html`):

```html
<app-lista [items]="retos" titulo="🧪 Retos del laboratorio"></app-lista>
```

`[items]` lleva corchetes porque mandamos una **variable**; `titulo` sin corchetes porque es **texto fijo**. El arreglo `retos` son los mismos 5 ejercicios: puedes ir marcándolos y, al llegar a 5/5, aparece la celebración 🏆.

### ✅ Ejercicio 4 — Botón de reset

El dato `contador` vive en el **padre**, así que el hijo no lo cambia: **avisa** con un `@Output`.

`saludo.component.ts`:

```ts
@Output() incrementar = new EventEmitter<number>();
@Output() decrementar = new EventEmitter<number>();
@Output() reiniciar = new EventEmitter<void>();   // no manda dato, solo avisa

resetear() { this.reiniciar.emit(); }
```

`app.component.html`:

```html
<app-saludo
  [contador]="contador()"
  (incrementar)="contadorActualizado($event)"
  (decrementar)="contadorActualizado($event)"
  (reiniciar)="reiniciarContador()">
</app-saludo>
```

`app.component.ts`:

```ts
reiniciarContador() {
  this.contador.set(0);                                  // exactamente 0
  this.mensajeReset = '♻️ ¡Contador reiniciado! Volvimos a 0';
  clearTimeout(this.temporizadorReset);
  this.temporizadorReset = setTimeout(() => this.mensajeReset = '', 2500);
}
```

Toques dinámicos:
- Aparece un aviso flotante 2.5 s (`@if (mensajeReset)`). `clearTimeout` evita que un reset anterior cierre el aviso antes de tiempo si das varios clics seguidos.
- La pantalla del contador se pone oscura con `[class.cero]="contador === 0"`.
- Los botones **−1** y **Reset** se desactivan en 0 con `[disabled]`.
- Getter `nivel`: *En reposo 😴 → Calentando 🔥 → En racha ⚡ → Leyenda 🏆*, y una barra de energía.

### ✅ Ejercicio 5 — Fondo desde el padre con variable CSS

1. **Se define** la variable con un valor por defecto en `styles.css`:

```css
:root { --color-fondo-app: #4f46e5; }
```

2. **Se usa** en el CSS del padre:

```css
.escenario { background-color: var(--color-fondo-app); transition: background-color 0.6s ease; }
```

3. **El padre la controla** desde su HTML:

```html
<div class="escenario" [style.--color-fondo-app]="colorFondo">
```

`[style.--color-fondo-app]` escribe la variable en el estilo del `div`. Cada vez que `colorFondo` cambia (al tocar uno de los 4 círculos de la paleta → `cambiarFondo(color)`), el fondo cambia con animación.

**El efecto wow:** las variables CSS se **heredan**. `SaludoComponent` y `ListaComponent` usan `var(--color-fondo-app)` en su pantalla, insignias y botones **sin definirla**, así que al cambiar el color en el padre, **toda la app se repinta**. El `<code>` muestra en vivo el valor actual de la variable.

---

## 5. Otros cambios pequeños

- `src/index.html`: título de pestaña "Laboratorio Angular" y la fuente **Outfit** de Google Fonts.
- `angular.json`: el límite de CSS por componente (`anyComponentStyle`) subió de 2kb/4kb a 6kb/10kb. Angular agrega atributos a cada selector del CSS de un componente y el del padre quedaba cerca del límite; así `npm run build` no lanza avisos.

## 5.1 Ajustes de diseño

- Se quitó la etiqueta "Estudio interactivo · Angular 17" del encabezado.
- La paleta quedó con 4 colores bien distintos (morado, verde, naranja, rosado) y se quitó el selector de color libre.

```bash
git add src/app/app.component.ts src/app/app.component.html src/app/app.component.css GUIA_PASO_A_PASO.md
git commit -m "style(app): simplificar encabezado y paleta de colores"
```

## 6. Cómo probar cada punto

| # | Prueba |
|---|---|
| 1 | Abre los `.ts`: ya no tienen `template` ni `styles`, solo `templateUrl` y `styleUrl`. |
| 2 | Escribe en el campo: el título grande cambia letra por letra. |
| 3 | Mira la lista de 5 retos, haz clic en cada uno y mira la barra y el contador `x/5`. |
| 4 | Suma varias veces y toca **♻️ Reset**: vuelve a 0 y aparece el aviso abajo. |
| 5 | Toca los 4 círculos de colores: cambian el fondo, botones, contador y lista. |
