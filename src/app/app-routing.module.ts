import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './components/products/products.component';
import { PostsComponent } from './components/posts/posts.component';
import { MoviesComponent } from './components/movies/movies.component';
import { FormComponent } from './components/form/form.component';
import { MoviedetailsComponent } from './components/moviedetails/moviedetails.component';

const routes: Routes = [
  {
    path:'products',
    component:ProductsComponent
  },
  {
    path:'post',
    component:PostsComponent
  },
  {
    path:'movies',
    component:MoviesComponent,
    children:[
      {
        path:'details/:id',
        component:MoviedetailsComponent
      }
    ]
  },
  {
    path:'form',
    component:FormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
