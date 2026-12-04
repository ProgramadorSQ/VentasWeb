import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-delete-post',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './delete-post.html',
  styleUrl: './delete-post.css',
})
export class DeletePost {
  private readonly fb = inject(FormBuilder);
  private readonly postService = inject(PostService);

  deleteForm = this.fb.nonNullable.group({
    id: [1, [Validators.required, Validators.min(1)]],
  });

  deletedId: number | null = null;
  loading = false;
  errorMessage = '';

  submitDelete(): void {
    if (this.deleteForm.invalid || this.loading) {
      this.deleteForm.markAllAsTouched();
      return;
    }

    const { id } = this.deleteForm.getRawValue();
    this.loading = true;
    this.errorMessage = '';
    this.deletedId = null;

    this.postService.deletePost(id).subscribe({
      next: () => {
        this.deletedId = id;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar la publicación. Intente nuevamente.';
        this.loading = false;
      },
    });
  }
}