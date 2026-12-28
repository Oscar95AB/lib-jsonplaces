import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { AlbumScreenComponent } from './album-screen/album-screen.component';
import { PostScreenComponent } from './post-screen/post-screen.component';
import { ResultadoService } from './resultado.service';
import { UserScreenComponent } from './user-screen/user-screen.component';

@Component({
  selector: 'app-home-test',
  imports: [
    JsonPipe,
    UserScreenComponent,
    PostScreenComponent,
    AlbumScreenComponent,
  ],
  templateUrl: './home-test.component.html',
})
export class HomeTestComponent {
  readonly pantalla = signal<'usuarios' | 'posts' | 'albumes'>('usuarios');
  readonly resultado = inject(ResultadoService);
}
