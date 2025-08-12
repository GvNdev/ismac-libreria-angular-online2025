import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../model/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private baseURL = 'http://localhost:8080/api/clientes';

  constructor(private http: HttpClient) {}

  findAll(): Observable<Cliente[]> {
    console.log("Entrando findAll");
    return this.http.get<Cliente[]>(this.baseURL);
  }

  findById(id: number): Observable<Cliente> {
    console.log("Entrando findById");
    return this.http.get<Cliente>(`${this.baseURL}/${id}`);
  }

  save(cliente: Cliente): Observable<Cliente> {
    console.log("Entrando save");
    return this.http.post<Cliente>(this.baseURL, cliente);
  }

  update(id: number, cliente: Cliente): Observable<Cliente> {
    console.log("Entrando update");
    return this.http.put<Cliente>(`${this.baseURL}/${id}`, cliente);
  }

  delete(id: number): Observable<void> {
    console.log("Entrando delete");
    return this.http.delete<void>(`${this.baseURL}/${id}`);
  }
}
