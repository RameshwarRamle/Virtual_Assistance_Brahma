import { Component, OnInit } from '@angular/core';
import { MoviesService } from 'src/app/services/movies.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {

  moviearr:any[] = [];

  constructor(private moviesservices:MoviesService) { }

  ngOnInit(): void {
    this.fetchallmovies()
  }

  fetchallmovies(){
    this.moviesservices.fetchallmovies().subscribe(res =>{
      console.log(res)
      this.moviearr = res
    })
  }

}
