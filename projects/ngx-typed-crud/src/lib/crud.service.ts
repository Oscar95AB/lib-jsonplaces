import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CrudFilters, QueryParams, toHttpParams } from './query-params';

/** Cualquier recurso con un `id`. */
export interface Entity {
  id: string | number;
}

/**
 * Servicio CRUD base. Extiéndelo indicando la interfaz y la URL del recurso:
 *
 * ```ts
 * @Injectable({ providedIn: 'root' })
 * export class PostService extends CrudService<Post> {
 *   protected readonly url = 'https://api.example.com/posts';
 * }
 * ```
 */
export abstract class CrudService<T extends Entity> {
  protected readonly http = inject(HttpClient);

  /** URL completa de la colección, sin barra final. */
  protected abstract readonly url: string;

  /** `GET /url` */
  getAll(params: QueryParams = {}): Observable<T[]> {
    return this.http.get<T[]>(this.url, { params: toHttpParams(params) });
  }

  /** `GET /url?campo=valor`. `params` añade parámetros ajenos a la interfaz. */
  filter(filters: CrudFilters<T>, params: QueryParams = {}): Observable<T[]> {
    return this.http.get<T[]>(this.url, {
      params: toHttpParams({ ...filters, ...params }),
    });
  }

  /** `GET /url/:id` */
  get(id: T['id']): Observable<T> {
    return this.http.get<T>(this.urlFor(id));
  }

  /** `POST /url`. El `id` lo asigna el servidor. */
  create(body: Omit<T, 'id'>): Observable<T> {
    return this.http.post<T>(this.url, body);
  }

  /** `PUT /url/:id`. Reemplaza el recurso completo. */
  update(entity: T): Observable<T> {
    return this.http.put<T>(this.urlFor(entity.id), entity);
  }

  /** `PATCH /url/:id`. Cambia solo los campos indicados. */
  patch(id: T['id'], changes: Partial<Omit<T, 'id'>>): Observable<T> {
    return this.http.patch<T>(this.urlFor(id), changes);
  }

  /** `DELETE /url/:id` */
  delete(id: T['id']): Observable<void> {
    return this.http.delete<void>(this.urlFor(id));
  }

  /** `GET /url/:id/path`, para recursos anidados como `/users/1/posts`. */
  protected getRelated<R>(
    id: T['id'],
    path: string,
    params: QueryParams = {}
  ): Observable<R[]> {
    return this.http.get<R[]>(`${this.urlFor(id)}/${path}`, {
      params: toHttpParams(params),
    });
  }

  private urlFor(id: T['id']): string {
    return `${this.url}/${encodeURIComponent(id)}`;
  }
}
