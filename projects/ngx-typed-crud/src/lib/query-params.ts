import { HttpParams } from '@angular/common/http';

export type QueryValue = string | number | boolean | bigint | Date;

/** Parámetros sueltos de la query, por ejemplo `{ _page: 1, _limit: 10 }`. */
export type QueryParams = Record<
  string,
  QueryValue | readonly QueryValue[] | null | undefined
>;

/**
 * Filtros derivados de la interfaz del recurso. Todas las propiedades son
 * opcionales, a cualquier nivel, y un valor simple admite también una lista.
 */
export type CrudFilters<T> = {
  [K in keyof T]?: NonNullable<T[K]> extends QueryValue
    ? T[K] | readonly NonNullable<T[K]>[] | null
    : NonNullable<T[K]> extends readonly unknown[]
      ? T[K] | null
      : CrudFilters<NonNullable<T[K]>> | null;
};

/**
 * Convierte un objeto en `HttpParams`:
 * - los objetos anidados usan punto: `{ address: { city: 'x' } }` → `address.city=x`
 * - las listas repiten la clave: `{ id: [1, 2] }` → `id=1&id=2`
 * - las fechas van en ISO 8601
 * - `null` y `undefined` se omiten
 */
export function toHttpParams(source: object): HttpParams {
  return append(new HttpParams(), source, '');
}

function append(params: HttpParams, source: object, prefix: string): HttpParams {
  for (const [key, value] of Object.entries(source)) {
    const name = prefix + key;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item === null || item === undefined) {
        continue;
      }
      if (item instanceof Date) {
        params = params.append(name, item.toISOString());
      } else if (typeof item === 'object') {
        params = append(params, item, name + '.');
      } else {
        params = params.append(name, String(item));
      }
    }
  }
  return params;
}
