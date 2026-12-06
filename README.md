# Laboratorio Angular

Solución de los 5 ejercicios del proyecto base de Angular 17 ([danielamq/base_agular](https://github.com/danielamq/base_agular)).

**Autor:** Juan Manuel Vasco Vargas — Técnico en Programación de Software (SENA)

---

## Cómo ejecutarlo

Necesitas tener instalado [Node.js](https://nodejs.org).

```bash
npm install
npm start
```

Luego abre **http://localhost:4200** en el navegador.

---

## Estructura

```
src/
├── index.html
├── main.ts
├── styles.css                  ← estilos globales y variables CSS
└── app/
    ├── app.component.ts        ← componente padre
    ├── app.component.html
    ├── app.component.css
    ├── saludo/                 ← contador (hijo)
    │   ├── saludo.component.ts
    │   ├── saludo.component.html
    │   └── saludo.component.css
    └── lista/                  ← lista de retos (hijo, nuevo)
        ├── lista.component.ts
        ├── lista.component.html
        └── lista.component.css
```

---

## Ejercicios

### 1. Separar cada componente en 3 archivos

Antes, el HTML y el CSS estaban escritos dentro del archivo `.ts`. Ahora cada componente tiene tres archivos, y cada uno hace una sola cosa:

- `.ts` → los datos y las funciones
- `.html` → lo que se ve en pantalla
- `.css` → cómo se ve

Para conectarlos, en el `@Component` cambié `template` y `styles` por la ruta de cada archivo:

```ts
templateUrl: './app.component.html',
styleUrl: './app.component.css'
```

Lo hice en `app`, `saludo` y en el nuevo `lista`.

### 2. Campo de texto que cambia el título

Agregué un `input` unido a la variable `titulo` con `[(ngModel)]`. Lo que escribes se guarda en `titulo`, y el `<h1>` se actualiza al instante.

```html
<h1>{{ titulo }}</h1>
<input type="text" [(ngModel)]="titulo" />
```

Para que `ngModel` funcione hay que importar `FormsModule` en el componente.

Además, cada vez que el título cambia aparece la hora del cambio (por ejemplo: *¡El título ha cambiado! Lo actualizaste a las 19:39:15*). Para eso usé el evento `(ngModelChange)` y `new Date().toLocaleTimeString()`.

### 3. Nuevo componente `ListaComponent`

Creé la carpeta `lista` con su componente. Recibe un arreglo desde el padre con `@Input()`:

```ts
@Input() items: Reto[] = [];
```

Y lo recorre en el HTML con `@for`:

```html
@for (item of items; track item.id) {
  <li>{{ item.nombre }}</li>
}
```

`track item.id` le dice a Angular cómo identificar cada elemento. Desde el padre se usa así:

```html
<app-lista [items]="retos"></app-lista>
```

La lista muestra los 5 ejercicios. Cada uno se puede marcar como hecho, y una barra muestra el avance.

### 4. Botón de reset del contador

El contador está guardado en el componente padre, así que el hijo (`saludo`) no lo cambia directamente: le avisa al padre con un `@Output`.

```ts
// saludo.component.ts
@Output() reiniciar = new EventEmitter<void>();
```

```ts
// app.component.ts
reiniciarContador() {
  this.contador.set(0);
}
```

Al reiniciar aparece un mensaje por unos segundos y la pantalla del contador cambia de color. También agregué un botón **−1**.

### 5. Color de fondo con una variable CSS

Definí la variable `--color-fondo-app` y la usé como fondo:

```css
.escenario {
  background-color: var(--color-fondo-app);
}
```

El componente padre le cambia el valor desde el HTML:

```html
<div class="escenario" [style.--color-fondo-app]="colorFondo">
```

Hay 4 botones de colores. Al tocar uno, se llama a `cambiarFondo(color)`, que cambia `colorFondo`, y el fondo se actualiza. Como las variables CSS se heredan, los componentes hijos también usan ese color en sus botones y barras.

---

## Tecnologías

Angular 17 · TypeScript · HTML · CSS