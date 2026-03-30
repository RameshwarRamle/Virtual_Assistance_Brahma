import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  POST_URL = environment.POST_URL;

  constructor(private http:HttpClient) { }

  fetchallposts():Observable<any>{
    return this.http.get(`${this.POST_URL}`)
  }
}
