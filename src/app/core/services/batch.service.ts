import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Batch } from '../models/batch.module';

@Injectable({ providedIn: 'root' })
export class BatchService {
  private api = 'http://localhost:5000/api/batches';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Batch[]> {
    return this.http.get<Batch[]>(this.api);
  }

  getById(id: number): Observable<Batch> {
    return this.http.get<Batch>(`${this.api}/${id}`);
  }

  create(batch: Batch): Observable<Batch> {
    return this.http.post<Batch>(this.api, batch);
  }

  update(id: number, batch: Batch): Observable<void> {
    return this.http.put<void>(`${this.api}/${id}`, batch);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
