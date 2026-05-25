import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarefa, TarefaCreate, TarefaUpdate } from '../models/tarefa.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private readonly apiUrl = `${environment.apiUrl}/tarefas`;

  constructor(private http: HttpClient) {}

  getAll(status?: string): Observable<Tarefa[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<Tarefa[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Tarefa> {
    return this.http.get<Tarefa>(`${this.apiUrl}/${id}`);
  }

  create(tarefa: TarefaCreate): Observable<Tarefa> {
    return this.http.post<Tarefa>(this.apiUrl, tarefa);
  }

  update(id: number, tarefa: TarefaUpdate): Observable<Tarefa> {
    return this.http.put<Tarefa>(`${this.apiUrl}/${id}`, tarefa);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
