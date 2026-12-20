import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Post } from '../models/post.model';

const API_URL = 'http://localhost:4000/api';

@Injectable({ providedIn: 'root' })
export class PostService {
  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    });
  }

  getAllPosts(): Observable<Post[]> {
    return this.http.get<{ data: Post[] }>(`${API_URL}/posts`).pipe(map(res => res.data));
  }

  getPost(id: string): Observable<Post> {
    return this.http.get<Post>(`${API_URL}/posts/${id}`);
  }

  createPost(post: Partial<Post>): Observable<Post> {
    return this.http.post<Post>(`${API_URL}/posts`, post, { headers: this.getHeaders() });
  }

  deletePost(id: string): Observable<any> {
    return this.http.delete<any>(`${API_URL}/posts/${id}`, { headers: this.getHeaders() });
  }
}
