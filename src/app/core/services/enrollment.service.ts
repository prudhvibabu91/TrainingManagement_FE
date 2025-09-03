import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.module';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private api = 'http://localhost:5000/api/enrollments';

  constructor(private http: HttpClient) {}

  // Employee: Request enrollment
  requestEnrollment(payload: { batchId: number; comment?: string }): Observable<Enrollment> {
    return this.http.post<Enrollment>(this.api, payload);
  }

  // Manager/Admin: Get all enrollments or filter by status
  getAll(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(this.api);
  }

  getById(id: number): Observable<Enrollment> {
    return this.http.get<Enrollment>(`${this.api}/${id}`);
  }

  // Manager: Approve enrollment
  approve(id: number): Observable<void> {
    return this.http.put<void>(`${this.api}/${id}/approve`, {});
  }

  // Manager: Reject enrollment with mandatory reason
  reject(id: number, reason: string): Observable<void> {
    return this.http.put<void>(`${this.api}/${id}/reject`, { reason });
  }
}
