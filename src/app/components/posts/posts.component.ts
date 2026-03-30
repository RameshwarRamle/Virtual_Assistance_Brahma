import { Component, OnInit } from '@angular/core';
import { PostsService } from 'src/app/services/posts.service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {

  postarr:any[] = [];

  constructor(private postservice:PostsService) { }

  ngOnInit(): void {
    this.fetchallposts()
  }

  fetchallposts(){
    this.postservice.fetchallposts().subscribe(res =>{
      this.postarr = res
      console.log(this.postarr)
    })
  }

}
