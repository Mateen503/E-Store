import { Component } from '@angular/core';
import { ProductsService } from '../home/services/product/products.service';
import { CommonModule } from '@angular/common';
import { ProductsStoreItem } from '../home/services/product/products.storeItem';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { CartStoreItem } from '../home/services/cart/cart.storeItem';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { Product } from '../home/types/products.type';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FontAwesomeModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  faBoxOpen = faBoxOpen;
  faShoppingCart = faShoppingCart;


  constructor(public productsStoreItem: ProductsStoreItem, private cart: CartStoreItem){

  }

  addToCart(product: Product){
    this.cart.addProduct(product);
  }



}
