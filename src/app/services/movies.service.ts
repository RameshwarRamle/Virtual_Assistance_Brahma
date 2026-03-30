import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class MoviesService {

  moviesarr = [
  { id: 2, title: "Interstellar", overview: "A team travels through a wormhole in space.", poster_path: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg", vote_average: 8.6 },
  { id: 3, title: "The Dark Knight", overview: "Batman faces the Joker in Gotham.", poster_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", vote_average: 9.0 },
  { id: 4, title: "Avengers: Endgame", overview: "Heroes unite to defeat Thanos.", poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg", vote_average: 8.4 },
  { id: 5, title: "Titanic", overview: "A love story on a sinking ship.", poster_path: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", vote_average: 7.9 },
  { id: 6, title: "Joker", overview: "Origin story of a villain.", poster_path: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", vote_average: 8.3 },
  { id: 7, title: "Spider-Man: No Way Home", overview: "Multiverse chaos begins.", poster_path: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", vote_average: 8.2 },
  { id: 8, title: "Doctor Strange", overview: "A surgeon becomes a sorcerer.", poster_path: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg", vote_average: 7.8 },
  { id: 9, title: "Iron Man", overview: "A billionaire builds a suit.", poster_path: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg", vote_average: 7.9 },
  { id: 10, title: "Black Panther", overview: "King of Wakanda protects his nation.", poster_path: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg", vote_average: 7.7 },
  { id: 11, title: "Thor: Ragnarok", overview: "Thor faces Hela to save Asgard.", poster_path: "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg", vote_average: 7.9 },
  { id: 12, title: "Captain America", overview: "A soldier becomes a super hero.", poster_path: "https://image.tmdb.org/t/p/w500/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg", vote_average: 7.8 },
  { id: 13, title: "Guardians of the Galaxy", overview: "A group of misfits save the galaxy.", poster_path: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg", vote_average: 8.0 },
  { id: 14, title: "The Matrix", overview: "A hacker discovers reality is a simulation.", poster_path: "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg", vote_average: 8.7 },
  { id: 15, title: "John Wick", overview: "An assassin seeks revenge.", poster_path: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg", vote_average: 7.9 },
  { id: 18, title: "Logan", overview: "An aging Wolverine protects a child.", poster_path: "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg", vote_average: 8.1 },
  { id: 19, title: "Avatar", overview: "A marine explores an alien world.", poster_path: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg", vote_average: 7.8 },
  { id: 20, title: "Gladiator", overview: "A general seeks revenge in Rome.", poster_path: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg", vote_average: 8.5 }
];
  constructor() { }


  fetchallmovies():Observable<any>{
    return of(this.moviesarr)
  }

  fetchsinglemovie(id:any):Observable<any>{
    let getindex = this.moviesarr.find(m =>  m.id === +id);

    return of(getindex)
  }
}
