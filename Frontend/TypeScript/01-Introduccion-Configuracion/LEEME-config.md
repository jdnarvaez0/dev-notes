# Configuración de TypeScript (tsconfig.json)

El archivo `tsconfig.json` es el corazón de tu proyecto TypeScript. Define cómo se compila el código a JavaScript.

## Opciones Comunes

### `target`
Define la versión de JavaScript a la que se traducirá tu código.
- `"target": "es2016"` (o `es6`, `esnext`): Si pones una versión antigua (`es5`), TS convertirá funciones modernas (como arrow functions `=>`) a sintaxis antigua (`function`).

### `module`
Define el sistema de módulos (cómo se importan/exportan archivos).
- `"module": "commonjs"` (Estándar en Node.js, usa `require`).
- `"module": "esnext"` (Estándar moderno, usa `import/export`).

### `strict`
- `"strict": true`: Activa el modo estricto. Es **muy recomendable** tenerlo siempre en `true` para aprender las buenas prácticas desde el principio. Te obliga a tipar todo correctamente.

### `outDir`
- Carpeta donde se guardarán los archivos `.js` compilados (ej: `./dist`). Así no mezclas tus `.ts` con los `.js` generados.

### `rootDir`
- Carpeta donde está tu código fuente (ej: `./src` o las carpetas `01`, `02` que hemos creado).

## Cómo compilar manualmente
Aunque usamos `ts-node` para ejecutar directamente, para generar los archivos JS finales ejecutarías:
```bash
npx tsc
```
Esto leerá el `tsconfig.json` y transformará todo.
