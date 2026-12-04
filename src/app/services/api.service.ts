import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { Personaje, Post, RespuestaApi } from '../interfaces/personaje.interface';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://rickandmortyapi.com/api/character';
  private urlPosts = 'https://jsonplaceholder.typicode.com/posts';

  getAll(pagina = 1, nombre = ''): Observable<RespuestaApi> {
    const filtro = nombre ? `&name=${encodeURIComponent(nombre)}` : '';
    return this.http.get<RespuestaApi>(`${this.url}?page=${pagina}${filtro}`).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 404) {
          // La API responde 404 cuando la búsqueda no tiene resultados
          return of({ info: { count: 0, pages: 0, next: null, prev: null }, results: [] });
        }
        console.error(err);
        return throwError(() => new Error('No se pudo obtener la información'));
      })
    );
  }

  getById(id: number): Observable<Personaje> {
    return this.http.get<Personaje>(`${this.url}/${id}`);
  }

  crearPost(datos: Post): Observable<Post> {
    return this.http.post<Post>(this.urlPosts, datos);
  }
}
