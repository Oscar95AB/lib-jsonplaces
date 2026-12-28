import { inject, Injectable } from '@angular/core';
import { CrudService } from 'ngx-typed-crud';
import { defaultIfEmpty, forkJoin, map, Observable, switchMap } from 'rxjs';
import { API_URL } from './api-url';
import { Album } from './interfaces/album';
import { Comment } from './interfaces/comment';
import { Post } from './interfaces/post';
import { TODO } from './interfaces/todo';
import { DetailUser } from './interfaces/user';
import { RestPostService } from './rest-post.service';

@Injectable({ providedIn: 'root' })
export class RestUsersService extends CrudService<DetailUser> {
  protected readonly url = `${API_URL}/users`;
  private readonly posts = inject(RestPostService);

  getAlbums(userId: number) {
    return this.getRelated<Album>(userId, 'albums');
  }

  getTodos(userId: number) {
    return this.getRelated<TODO>(userId, 'todos');
  }

  getPosts(userId: number) {
    return this.getRelated<Post>(userId, 'posts');
  }

  // Los comentarios no tienen userId y /users/:id/comments los devuelve todos,
  // así que se piden los de cada post del usuario.
  getComments(userId: number): Observable<Comment[]> {
    return this.getPosts(userId).pipe(
      switchMap((posts) =>
        forkJoin(posts.map((post) => this.posts.getComments(post.id)))
      ),
      map((comments) => comments.flat()),
      defaultIfEmpty([])
    );
  }
}
