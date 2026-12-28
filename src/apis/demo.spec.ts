import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HomeTestComponent } from './components/home-test/home-test.component';
import { API_URL } from './jsonplace/api-url';
import { Comment } from './jsonplace/interfaces/comment';
import { RestAlbumService } from './jsonplace/rest-album.service';
import { RestUsersService } from './jsonplace/rest-user.service';

describe('Demo de JSONPlaceholder', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getPhotos pide las fotos del álbum', () => {
    TestBed.inject(RestAlbumService).getPhotos(2).subscribe();
    http.expectOne(`${API_URL}/albums/2/photos`);
  });

  it('getComments junta los comentarios de los posts del usuario', () => {
    let result: Comment[] | undefined;
    TestBed.inject(RestUsersService).getComments(2).subscribe((c) => (result = c));
    http.expectOne(`${API_URL}/users/2/posts`).flush([{ id: 11 }, { id: 12 }]);
    http.expectOne(`${API_URL}/posts/11/comments`).flush([{ id: 51 }, { id: 52 }]);
    http.expectOne(`${API_URL}/posts/12/comments`).flush([{ id: 56 }]);
    expect(result?.map((c) => c.id)).toEqual([51, 52, 56]);
  });

  it('getComments devuelve [] si el usuario no tiene posts', () => {
    let result: Comment[] | undefined;
    TestBed.inject(RestUsersService).getComments(99).subscribe((c) => (result = c));
    http.expectOne(`${API_URL}/users/99/posts`).flush([]);
    expect(result).toEqual([]);
  });

  for (const [boton, path] of [
    ['Usuarios', 'users'],
    ['Posts', 'posts'],
    ['Álbumes', 'albums'],
  ]) {
    it(`la pantalla ${boton} pinta su lista y borra con DELETE`, async () => {
      const fixture = TestBed.createComponent(HomeTestComponent);
      const root: HTMLElement = fixture.nativeElement;
      const click = async (scope: string, text: string) => {
        [...root.querySelectorAll<HTMLButtonElement>(`${scope} button`)]
          .find((b) => b.textContent === text)!
          .click();
        await fixture.whenStable();
      };
      await fixture.whenStable();
      if (path !== 'users') {
        http.expectOne(`${API_URL}/users`).flush([]);
        await click('nav', boton);
      }
      http
        .expectOne(`${API_URL}/${path}`)
        .flush([{ id: 7, title: 'siete', name: 'siete' }]);
      await fixture.whenStable();
      expect(root.querySelector('li')?.textContent).toContain('siete');

      await click('li', 'Borrar');
      http
        .expectOne({ method: 'DELETE', url: `${API_URL}/${path}/7` })
        .flush(null, { status: 500, statusText: 'Error' });
      await fixture.whenStable();
      expect(root.querySelector('[role=alert]')?.textContent).toContain('500');
    });
  }
});
