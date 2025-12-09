import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Group } from '../models/group';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GroupService {

  private api = 'http://localhost:8080/groups';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Group[]> {
    return this.http.get<Group[]>(this.api);
  }

  getById(id: number): Observable<Group> {
    return this.http.get<Group>(`${this.api}/${id}`);
  }

  create(group: Group): Observable<Group> {
    return this.http.post<Group>(this.api, group);
  }

  update(id: number, group: Group): Observable<Group> {
    return this.http.put<Group>(`${this.api}/${id}`, group);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
