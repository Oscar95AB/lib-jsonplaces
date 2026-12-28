import { firstValueFrom } from 'rxjs';
import { PostScreenComponent } from '../components/home-test/post-screen/post-screen.component';
import { RestAlbumService } from './rest-album.service';
import { RestPostService } from './rest-post.service';
import { RestUsersService } from './rest-user.service';

const API = 'https://jsonplaceholder.typicode.com';

describe('Servicios REST', () => {
  let fetchSpy: jasmine.Spy;

  const respond = (body: unknown, status = 200) =>
    fetchSpy.and.callFake(() =>
      Promise.resolve(new Response(JSON.stringify(body), { status }))
    );
  const lastUrl = () => fetchSpy.calls.mostRecent().args[0];

  beforeEach(() => {
    fetchSpy = spyOn(window, 'fetch');
    respond([]);
  });

  it('getAlbumPhotos pide las fotos del álbum', async () => {
    await firstValueFrom(new RestAlbumService().getAlbumPhotos(2));
    expect(lastUrl()).toBe(`${API}/albums/2/photos/`);
  });

  it('getUserComments devuelve solo los comentarios de los posts del usuario', async () => {
    const data: Record<string, unknown> = {
      '/users/2/posts/': [{ id: 11 }, { id: 12 }],
      '/posts/11/comments/': [{ id: 51 }, { id: 52 }],
      '/posts/12/comments/': [{ id: 56 }],
    };
    fetchSpy.and.callFake((url: string) =>
      Promise.resolve(new Response(JSON.stringify(data[url.replace(API, '')])))
    );
    const comments = await firstValueFrom(
      new RestUsersService().getUserComments(2)
    );
    expect(comments.map((c) => c.id)).toEqual([51, 52, 56]);
  });

  it('getUserComments devuelve [] si el usuario no tiene posts', async () => {
    const comments = await firstValueFrom(
      new RestUsersService().getUserComments(99)
    );
    expect(comments).toEqual([]);
  });

  it('el botón de borrar post hace un DELETE', () => {
    new PostScreenComponent(new RestPostService()).deletePost(3);
    expect(lastUrl()).toBe(`${API}/posts/3`);
    expect(fetchSpy.calls.mostRecent().args[1].method).toBe('DELETE');
  });

  it('una respuesta HTTP de error llega como error', async () => {
    respond({}, 404);
    await expectAsync(
      firstValueFrom(new RestPostService().getPostId(9999))
    ).toBeRejectedWithError(/404/);
  });

  it('filterUser codifica los valores y omite los vacíos', async () => {
    await firstValueFrom(
      new RestUsersService().filterUser({
        name: 'A&B +1',
        email: undefined,
        address: { geo: { lat: '-37.3159', lng: '81.1496' } },
      })
    );
    expect(lastUrl()).toBe(
      `${API}/users/?name=A%26B%20%2B1&address.geo.lat=-37.3159&address.geo.lng=81.1496`
    );
  });
});
