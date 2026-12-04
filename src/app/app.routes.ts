import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PostsList } from './components/posts-list/posts-list';
import { CreatePostComponent } from './components/create-post/create-post';
import { EditPost } from './components/edit-post/edit-post';
import { DeletePost } from './components/delete-post/delete-post';
export const routes: Routes = [
{ path: '', component: Home, title: 'Inicio' },
{ path: 'posts', component: PostsList, title: 'Listado de posts' },
{ path: 'posts/edit', component: EditPost, title: 'Editar publicación' },
{ path: 'posts/delete', component: DeletePost, title: 'Eliminar publicación' },
{
path: 'posts/new',
component: CreatePostComponent,
title: 'Crear publicación'
},
{ path: '**', redirectTo: '' }
];