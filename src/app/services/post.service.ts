import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../models/post';
import { CreatePost } from '../models/create-post';
@Injectable({
 providedIn: 'root'
})
export class PostService {
 private readonly http = inject(HttpClient);
 private readonly apiUrl =
 'https://jsonplaceholder.typicode.com/posts';
 getPosts(): Observable<Post[]> {
 return this.http.get<Post[]>(this.apiUrl);
 }

 createPost(data: CreatePost): Observable<Post> {
 return this.http.post<Post>(this.apiUrl, data);
 }

 updatePost(id: number, data: Post): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, data);
  }

  deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

