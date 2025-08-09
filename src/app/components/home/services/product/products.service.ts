import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Product } from '../../types/products.type';
import { Observable } from 'rxjs';

@Injectable()
export class ProductsService {

  private readonly baseURl = 'http://localhost:5001/products';

  constructor(private http: HttpClient) { }

  getAllProducts(filters?: {
    mainCategory?: number;
    subcategoryId?: number;
    keyword?: string;
    
  }): Observable<Product[]> {
    let params = new HttpParams();
    if(filters?.mainCategory != null) {
      params = params.set('mainCategory', filters.mainCategory.toString());
    }
    if(filters?.subcategoryId != null) {
      params = params.set('subcategoryId', filters.subcategoryId.toString());
    }
    if(filters?.keyword != null && filters.keyword.trim() !== "") {
      params = params.set('keyword', filters.keyword);
    }
    return this.http.get<Product[]>(this.baseURl, {params});
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseURl}/${id}`);
  }

  
}
