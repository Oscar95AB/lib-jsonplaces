import { Injectable, signal } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

/** Ejecuta una petición y guarda su respuesta para mostrarla en pantalla. */
@Injectable({ providedIn: 'root' })
export class ResultadoService {
  readonly titulo = signal('');
  readonly valor = signal<unknown>(null);
  readonly error = signal('');
  private anterior?: Subscription;

  mostrar(titulo: string, peticion: Observable<unknown>) {
    this.titulo.set(titulo);
    this.valor.set(null);
    this.error.set('');
    // Evita que una respuesta lenta pise a la última petición.
    this.anterior?.unsubscribe();
    this.anterior = peticion.subscribe({
      next: (valor) => this.valor.set(valor),
      error: (e: Error) => this.error.set(e.message),
    });
  }
}
