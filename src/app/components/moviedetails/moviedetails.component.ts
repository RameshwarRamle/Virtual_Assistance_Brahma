import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from 'src/app/services/movies.service';

@Component({
  selector: 'app-moviedetails',
  templateUrl: './moviedetails.component.html',
  styleUrls: ['./moviedetails.component.scss'],
})
export class MoviedetailsComponent implements OnInit {
  singlemovie: any;
  constructor(
    private routes: ActivatedRoute,
    private movieservice: MoviesService,
  ) {}

  ngOnInit(): void {
    this.fetchsinglemovie();
  }

  fetchsinglemovie() {
    this.routes.paramMap.subscribe((params) => {
      let id = params.get('id');

      this.movieservice.fetchsinglemovie(id).subscribe((res) => {
        this.singlemovie = res;
        console.log(this.singlemovie);
      });
    });
  }
}
