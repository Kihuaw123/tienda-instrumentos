import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Instrumento } from '../model/instrumento';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class InstrumentoService {

  private http = inject(HttpClient);

  private API_INSTRUMENTOS = 
    'https://tienda-instrumentos-7f0c9-default-rtdb.europe-west1.firebasedatabase.app/instrumentos.json';

  // Guardar instrumento (POST)
  postInstrumento(instrumento: Instrumento): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(this.API_INSTRUMENTOS, instrumento);
  }

  // Obtener instrumentos (GET)
  getInstrumentos(): Observable<Instrumento[]> {
    return this.http.get<{ [key: string]: Instrumento }>(this.API_INSTRUMENTOS).pipe(
      map(datos => {
        if (!datos) {
          return [];
        }
        return Object.keys(datos).map(id => ({
          ...datos[id],
          id: id
        }));
      })
    );
  }

  // Actualizar instrumento (PUT)
  putInstrumento(id: string, instrumento: Instrumento): Observable<Instrumento> {
    return this.http.put<Instrumento>(
      `https://tienda-instrumentos-7f0c9-default-rtdb.europe-west1.firebasedatabase.app/instrumentos/${id}.json`,
      instrumento
    );
  }

  // Eliminar instrumento (DELETE)
  deleteInstrumento(id: string): Observable<void> {
    return this.http.delete<void>(
      `https://tienda-instrumentos-7f0c9-default-rtdb.europe-west1.firebasedatabase.app/instrumentos/${id}.json`
    );
  }
}