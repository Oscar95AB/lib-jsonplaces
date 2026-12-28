import { Component, inject, signal } from '@angular/core';
import { Album } from '../../../jsonplace/interfaces/album';
import { RestAlbumService } from '../../../jsonplace/rest-album.service';
import { ResultadoService } from '../resultado.service';

@Component({
  selector: 'app-album-screen',
  templateUrl: './album-screen.component.html',
})
export class AlbumScreenComponent {
  readonly rest = inject(RestAlbumService);
  readonly resultado = inject(ResultadoService);
  readonly lista = signal<Album[]>([]);
  readonly error = signal('');

  constructor() {
    this.rest.getAll().subscribe({
      next: (lista) => this.lista.set(lista),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  ver(id: number) {
    this.resultado.mostrar(`Ver album ${id}`, this.rest.get(id));
  }

  crear() {
    this.resultado.mostrar(
      'Crear album',
      this.rest.create({ title: 'prueba', userId: 1 })
    );
  }

  modificar(album: Album) {
    this.resultado.mostrar(
      `Modificar album ${album.id}`,
      this.rest.update({ ...album, title: 'prueba' })
    );
  }

  borrar(id: number) {
    this.resultado.mostrar(`Borrar album ${id}`, this.rest.delete(id));
  }

  fotos(id: number) {
    this.resultado.mostrar(`Fotos del álbum ${id}`, this.rest.getPhotos(id));
  }
}
