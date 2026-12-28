# ngx-typed-crud

[![npm](https://img.shields.io/npm/v/ngx-typed-crud)](https://www.npmjs.com/package/ngx-typed-crud)

```bash
npm install ngx-typed-crud
```

- [`projects/ngx-typed-crud`](projects/ngx-typed-crud): librería Angular de servicios CRUD tipados. Su README explica cómo se usa.
- [`src`](src): demo de la librería con [JSONPlaceholder](https://jsonplaceholder.typicode.com).

Requiere Node 22.22.3+, 24.15+ o 26+.

```bash
npm install
npm start          # demo en http://localhost:4200
npm test           # tests de la librería y de la demo
npm run build      # demo
npm run build:lib  # librería, en dist/ngx-typed-crud
```

## Historia del proyecto

1. **Primera versión (julio de 2023).** App de práctica en Angular 16 con servicios para usuarios, posts y álbumes de JSONPlaceholder, sobre una clase base con `fetch` y filtros anidados.
2. **Primera publicación en npm (septiembre de 2023).** Los servicios de JSONPlaceholder se publican como [`rest-jsonplaces`](https://www.npmjs.com/package/rest-jsonplaces), para Angular 16. Hoy está obsoleta: la sustituye `ngx-typed-crud`.
3. **Arreglos (diciembre de 2026).** El proyecto vuelve a instalarse y compilar. Se corrigen las fotos de los álbumes, los comentarios por usuario, el botón de borrar posts, los tipos, los errores HTTP y la codificación de los filtros. ([#1](../../pull/1))
4. **Angular 22.** Salto desde Angular 16: pantallas con signals y `@for`, sin `zone.js`, y tests con Vitest. ([#2](../../pull/2))
5. **Librería `ngx-typed-crud`.** El CRUD genérico pasa a ser una librería reutilizable sobre `HttpClient`, y la app se convierte en su demo. ([#3](../../pull/3))
6. **Licencia MIT.** ([#4](../../pull/4))
7. **Publicación de la nueva librería en npm.** Versión 0.1.0 de [`ngx-typed-crud`](https://www.npmjs.com/package/ngx-typed-crud).

## Licencia

[MIT](LICENSE)
