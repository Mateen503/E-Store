import { Product } from "../../types/products.type";
import { ProductsService } from "./products.service";
import { Injectable, signal } from "@angular/core";

@Injectable()
export class ProductsStoreItem {
    private readonly _products= signal<Product[]>([]);
    public products =  this._products.asReadonly();

    constructor(private productsService: ProductsService) {
        this.loadProducts();
    }

    loadProducts(filters?: {
        mainCategory?: number;
        subcategoryId?: number;
        keyword?: string;
    }): void {
        this.productsService.getAllProducts(filters).subscribe((products)=>{
            this._products.set(products);
        });
    }
}