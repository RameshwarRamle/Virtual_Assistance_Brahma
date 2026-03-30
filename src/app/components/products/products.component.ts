import { Component, OnInit } from '@angular/core';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  productsarr:any[] = [];

  constructor(private productservice:ProductsService) { }

  ngOnInit(): void {
    this.fetchallproducts()
  }

  fetchallproducts(){
    this.productservice.fetchallproducts().subscribe(res =>{
     
      this.productsarr = res.products
       console.log(this.productsarr)
    })
  }


}
