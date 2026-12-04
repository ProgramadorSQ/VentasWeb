import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post';

@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost {
  private readonly fb = inject(FormBuilder);
  private readonly postService = inject(PostService);

  postForm = this.fb.nonNullable.group({
    id: [1, [Validators.required, Validators.min(1)]],
    title: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(5)]],
    userId: [1, [Validators.required, Validators.min(1)]],
  });

  updatedPost: Post | null = null;
  loading = false;
  errorMessage = '';

  submitUpdate(): void {
    if (this.postForm.invalid || this.loading) {
      this.postForm.markAllAsTouched();
      return;
    }

    const formData: Post = this.postForm.getRawValue();
    this.loading = true;
    this.errorMessage = '';
    this.updatedPost = null;

    this.postService.updatePost(formData.id, formData).subscribe({
      next: (response) => {
        this.updatedPost = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible actualizar la publicación. Intente nuevamente.';
        this.loading = false;
      },
    });
  }
}