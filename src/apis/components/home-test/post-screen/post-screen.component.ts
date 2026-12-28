import { Component, inject, signal } from '@angular/core';
import { Post } from '../../../jsonplace/interfaces/post';
import { RestPostService } from '../../../jsonplace/rest-post.service';
import { ResultadoService } from '../resultado.service';

@Component({
  selector: 'app-post-screen',
  templateUrl: './post-screen.component.html',
})
export class PostScreenComponent {
  readonly rest = inject(RestPostService);
  readonly resultado = inject(ResultadoService);
  readonly lista = signal<Post[]>([]);
  readonly error = signal('');

  constructor() {
    this.rest.getAll().subscribe({
      next: (lista) => this.lista.set(lista),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  ver(id: number) {
    this.resultado.mostrar(`Ver post ${id}`, this.rest.get(id));
  }

  crear() {
    this.resultado.mostrar(
      'Crear post',
      this.rest.create({ title: 'prueba', body: 'prueba', userId: 1 })
    );
  }

  modificar(post: Post) {
    this.resultado.mostrar(
      `Modificar post ${post.id}`,
      this.rest.update({ ...post, title: 'prueba' })
    );
  }

  borrar(id: number) {
    this.resultado.mostrar(`Borrar post ${id}`, this.rest.delete(id));
  }

  comentarios(id: number) {
    this.resultado.mostrar(`Comentarios del post ${id}`, this.rest.getComments(id));
  }
}
