import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  PRODUCT_URL = environment.PRODUCT_URL;
  
  constructor(private http:HttpClient) { }

  fetchallproducts():Observable<any>{
    return this.http.get(`${this.PRODUCT_URL}`)
  }


}
