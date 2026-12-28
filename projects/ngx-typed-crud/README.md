# ngx-typed-crud

Servicios CRUD tipados para Angular. Defines la interfaz y la URL; el resto ya está hecho.

## Instalación

```bash
npm install ngx-typed-crud
```

Requiere Angular 22.

## Uso

```ts
import { Injectable } from '@angular/core';
import { CrudService } from 'ngx-typed-crud';

interface User {
  id: number;
  name: string;
  address: { city: string };
}

@Injectable({ providedIn: 'root' })
export class UserService extends CrudService<User> {
  protected readonly url = 'https://api.example.com/users';
}
```

| Método | Petición |
| --- | --- |
| `getAll(params?)` | `GET /users` |
| `get(id)` | `GET /users/:id` |
| `filter(filtros, params?)` | `GET /users?campo=valor` |
| `create(datos)` | `POST /users` |
| `update(usuario)` | `PUT /users/:id` |
| `patch(id, cambios)` | `PATCH /users/:id` |
| `delete(id)` | `DELETE /users/:id` |

Usa `HttpClient`, así que funcionan tus interceptores y los errores HTTP llegan por el canal `error` del Observable.

## Filtros

Se comprueban contra tu interfaz, también los anidados:

```ts
users.filter({ address: { city: 'Madrid' } }); // ?address.city=Madrid
users.filter({ id: [1, 2] });                  // ?id=1&id=2
users.filter({ name: 'Ana' }, { _limit: 10 }); // ?name=Ana&_limit=10
users.filter({ nombre: 'Ana' });               // error de compilación
```

`null` y `undefined` se omiten, y las fechas se envían en ISO 8601. Tu API debe entender este formato (es el de json-server).

## Recursos anidados

`getRelated` sirve para rutas como `/users/1/posts`:

```ts
getPosts(userId: number) {
  return this.getRelated<Post>(userId, 'posts');
}
```

## Límites

- El recurso debe tener un campo llamado `id`.
- Las listas deben llegar como un array, no envueltas en `{ data: [...] }`.

## Licencia

[MIT](LICENSE)
