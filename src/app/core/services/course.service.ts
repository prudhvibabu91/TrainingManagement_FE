import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course } from '../models/course.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CourseService {
  api = 'http://localhost:5000/api/courses';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Course[]> { return this.http.get<Course[]>(this.api); }
  getById(id: number) { return this.http.get<Course>(`${this.api}/${id}`); }
  create(course: Course) { return this.http.post(this.api, course); }
  update(id:number, course: Course) { return this.http.put(`${this.api}/${id}`, course); }
  delete(id:number) { return this.http.delete(`${this.api}/${id}`); }
}
