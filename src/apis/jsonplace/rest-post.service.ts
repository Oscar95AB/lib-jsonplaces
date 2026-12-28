import { Injectable } from '@angular/core';
import { CrudService } from 'ngx-typed-crud';
import { API_URL } from './api-url';
import { Comment } from './interfaces/comment';
import { Post } from './interfaces/post';

@Injectable({ providedIn: 'root' })
export class RestPostService extends CrudService<Post> {
  protected readonly url = `${API_URL}/posts`;

  getComments(postId: number) {
    return this.getRelated<Comment>(postId, 'comments');
  }
}
