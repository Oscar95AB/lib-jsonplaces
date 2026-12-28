import { Injectable } from '@angular/core';
import { CrudService } from 'ngx-typed-crud';
import { API_URL } from './api-url';
import { Album } from './interfaces/album';
import { Photo } from './interfaces/photo';

@Injectable({ providedIn: 'root' })
export class RestAlbumService extends CrudService<Album> {
  protected readonly url = `${API_URL}/albums`;

  getPhotos(albumId: number) {
    return this.getRelated<Photo>(albumId, 'photos');
  }
}
