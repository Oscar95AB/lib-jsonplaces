import { Component, inject, signal } from '@angular/core';
import { DetailUser } from '../../../jsonplace/interfaces/user';
import { RestUsersService } from '../../../jsonplace/rest-user.service';
import { ResultadoService } from '../resultado.service';

@Component({
  selector: 'app-user-screen',
  templateUrl: './user-screen.component.html',
})
export class UserScreenComponent {
  readonly rest = inject(RestUsersService);
  readonly resultado = inject(ResultadoService);
  readonly lista = signal<DetailUser[]>([]);
  readonly error = signal('');

  constructor() {
    this.rest.getAll().subscribe({
      next: (lista) => this.lista.set(lista),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  ver(id: number) {
    this.resultado.mostrar(`Ver usuario ${id}`, this.rest.get(id));
  }

  crear() {
    this.resultado.mostrar(
      'Crear usuario',
      this.rest.create({
        name: 'Joselito',
        username: 'El cantaor',
        email: 'joselito@example.com',
        phone: '600000000',
        website: 'example.com',
        address: {
          street: 'Mayor',
          suite: '1',
          city: 'Madrid',
          zipcode: '28001',
          geo: { lat: '40.4', lng: '-3.7' },
        },
        company: { name: 'Prueba', catchPhrase: 'prueba', bs: 'prueba' },
      })
    );
  }

  modificar(user: DetailUser) {
    this.resultado.mostrar(
      `Modificar usuario ${user.id}`,
      this.rest.update({ ...user, name: 'prueba' })
    );
  }

  borrar(id: number) {
    this.resultado.mostrar(`Borrar usuario ${id}`, this.rest.delete(id));
  }

  filtrar() {
    this.resultado.mostrar(
      'Filtrar por address.geo.lat',
      this.rest.filter({ address: { geo: { lat: '-37.3159' } } })
    );
  }

  albumes(id: number) {
    this.resultado.mostrar(`Álbumes del usuario ${id}`, this.rest.getAlbums(id));
  }

  tareas(id: number) {
    this.resultado.mostrar(`Tareas del usuario ${id}`, this.rest.getTodos(id));
  }

  posts(id: number) {
    this.resultado.mostrar(`Posts del usuario ${id}`, this.rest.getPosts(id));
  }

  comentarios(id: number) {
    this.resultado.mostrar(`Comentarios del usuario ${id}`, this.rest.getComments(id));
  }
}
