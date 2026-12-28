import { HttpErrorResponse } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { Injectable } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CrudService } from './crud.service';
import { toHttpParams } from './query-params';

interface Item {
  id: number;
  name: string;
  tag?: string;
  place: { city: string; geo: { lat: string } };
}

const URL = 'https://api.test/items';
const ITEM: Item = { id: 0, name: 'a', place: { city: 'x', geo: { lat: '1' } } };

@Injectable({ providedIn: 'root' })
class ItemService extends CrudService<Item> {
  protected readonly url = URL;

  notes(id: number) {
    return this.getRelated<{ text: string }>(id, 'notes', { _limit: 2 });
  }
}

@Injectable({ providedIn: 'root' })
class SlugService extends CrudService<{ id: string }> {
  protected readonly url = URL;
}

describe('CrudService', () => {
  let service: ItemService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    service = TestBed.inject(ItemService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const expectRequest = (method: string, url: string) =>
    http.expectOne((r) => r.method === method && r.urlWithParams === url);

  it('getAll pide la colección, con parámetros opcionales', () => {
    let result: Item[] | undefined;
    service.getAll().subscribe((items) => (result = items));
    expectRequest('GET', URL).flush([ITEM]);
    expect(result).toEqual([ITEM]);

    service.getAll({ _page: 2 }).subscribe();
    expectRequest('GET', `${URL}?_page=2`);
  });

  it('get pide un recurso, también con id 0', () => {
    service.get(0).subscribe();
    expectRequest('GET', `${URL}/0`);
  });

  it('codifica los id de texto', () => {
    TestBed.inject(SlugService).get('a/b c').subscribe();
    expectRequest('GET', `${URL}/a%2Fb%20c`);
  });

  it('create envía el cuerpo sin id', () => {
    const { id, ...body } = ITEM;
    service.create(body).subscribe();
    expect(expectRequest('POST', URL).request.body).toEqual(body);
  });

  it('update reemplaza y patch cambia solo lo indicado', () => {
    service.update(ITEM).subscribe();
    expect(expectRequest('PUT', `${URL}/0`).request.body).toEqual(ITEM);

    service.patch(5, { name: 'b' }).subscribe();
    expect(expectRequest('PATCH', `${URL}/5`).request.body).toEqual({
      name: 'b',
    });
  });

  it('delete borra por id', () => {
    service.delete(5).subscribe();
    expectRequest('DELETE', `${URL}/5`);
  });

  it('filter combina filtros anidados y parámetros sueltos', () => {
    service
      .filter({ name: 'A&B +1', place: { geo: { lat: '-3' } } }, { _limit: 1 })
      .subscribe();
    expectRequest(
      'GET',
      `${URL}?name=A%26B%20%2B1&place.geo.lat=-3&_limit=1`
    );
  });

  it('filter rechaza campos y tipos que no están en la interfaz', () => {
    // Solo comprobación de tipos: no se ejecuta.
    const check = () => {
      // @ts-expect-error campo inexistente
      service.filter({ nope: 1 });
      // @ts-expect-error tipo incorrecto
      service.filter({ name: 1 });
      // @ts-expect-error campo anidado inexistente
      service.filter({ place: { nope: 'x' } });
    };
    expect(check).toBeTypeOf('function');
  });

  it('getRelated pide un recurso anidado', () => {
    service.notes(1).subscribe();
    expectRequest('GET', `${URL}/1/notes?_limit=2`);
  });

  it('los errores HTTP llegan por el canal de error', () => {
    let error: HttpErrorResponse | undefined;
    service.get(9).subscribe({ error: (e) => (error = e) });
    expectRequest('GET', `${URL}/9`).flush(null, {
      status: 404,
      statusText: 'Not Found',
    });
    expect(error?.status).toBe(404);
  });
});

describe('toHttpParams', () => {
  it('repite listas, pasa fechas a ISO y omite vacíos', () => {
    const params = toHttpParams({
      id: [1, 2],
      from: new Date(0),
      active: false,
      zero: 0,
      none: null,
      missing: undefined,
      empty: {},
    });
    expect(params.toString()).toBe(
      'id=1&id=2&from=1970-01-01T00:00:00.000Z&active=false&zero=0'
    );
  });
});
