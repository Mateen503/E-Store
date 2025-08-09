import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { CatnavigationComponent } from './catnavigation/catnavigation.component';
import { SidenavigationComponent } from './sidenavigation/sidenavigation.component';
import { ProductsComponent } from '../products/products.component';
import { CategoryService } from './services/category/category.service';
import { CategoriesStoreItem } from './services/category/categories.storeItem';
import { ProductsStoreItem } from './services/product/products.storeItem';
import { ProductsService } from './services/product/products.service';
import { SearchKeyword } from './types/searchKeyword.type';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterOutlet } from '@angular/router';
import { CartStoreItem } from './services/cart/cart.storeItem';
import { NavigationEnd,Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { UserService } from './services/user/user.service';

@Component({
  selector: 'app-home',
  imports: [
    HeaderComponent,
    CatnavigationComponent,
    RouterOutlet
    
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [CategoryService, CategoriesStoreItem, ProductsStoreItem, ProductsService,UserService],
})
export class HomeComponent {
  constructor(private categoriesStoreItem: CategoriesStoreItem,
     private productsStoreItem: ProductsStoreItem, 
     private router: Router) {
    this.categoriesStoreItem.loadCategories();
    this.productsStoreItem.loadProducts();

    router.events
    .pipe(filter((event) => event instanceof NavigationEnd))
    .subscribe((event) => {
      if ((event as NavigationEnd).url === '/home') {
        this.router.navigate(['/home/products']);
      }

    });
      
  }
  
  onSelectCategory(categoryId: number): void {
    this.productsStoreItem.loadProducts({mainCategory: categoryId});
  }
  onSearchKeyword(searchKeyword: SearchKeyword): void {
    this.productsStoreItem.loadProducts({
      mainCategory  : searchKeyword.categoryId,
      keyword: searchKeyword.keyword,
    });
  }

}
