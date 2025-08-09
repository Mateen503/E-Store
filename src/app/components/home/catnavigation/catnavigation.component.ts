import { Component, output , signal} from '@angular/core';
import { Category } from '../types/category';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';
import { CategoriesStoreItem } from '../services/category/categories.storeItem';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-catnavigation',
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './catnavigation.component.html',
  styleUrl: './catnavigation.component.css',
})
export class CatnavigationComponent {
  readonly categoryClicked = output<number>();
  displayOptions =  signal(true);
  constructor(public categoryStore: CategoriesStoreItem,private router: Router) {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.displayOptions.set(event.url === '/home/products');
    });
  }

  onCategoryClick(categoryId: number): void {
    this.categoryClicked.emit(categoryId);
  }


}
