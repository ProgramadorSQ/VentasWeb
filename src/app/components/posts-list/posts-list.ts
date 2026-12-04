import { Component, OnInit, inject } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post';
@Component({
 selector: 'app-posts-list',
 standalone: true,
 imports: [],
 templateUrl: './posts-list.html',
 styleUrl: './posts-list.css'
})
export class PostsList implements OnInit {
 private readonly postService = inject(PostService);
posts: Post[] = [];
 loading = true;
 errorMessage = '';
 ngOnInit(): void {
 this.postService.getPosts().subscribe({
 next: (data) => {
 this.posts = data;
 this.loading = false;
 },
 error: () => {
 this.errorMessage =
 'No fue posible cargar las publicaciones. Intente nuevamente.';
 this.loading = false;
 }
 });
 }
}