import { Component, inject, output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { Category } from '../types/category';
import { CategoriesStoreItem } from '../services/category/categories.storeItem';

@Component({
  selector: 'app-sidenavigation',
  imports: [FontAwesomeModule],
  templateUrl: './sidenavigation.component.html',
  styleUrl: './sidenavigation.component.css',
})
export class SidenavigationComponent {
  faAngleDown = faAngleDown;
  private categoryStore = inject(CategoriesStoreItem);

  readonly categories = this.categoryStore.categories;
  readonly subCategoriesClicked =  output<number>();

  

  getCategories(parentCategoryId?: number): Category[] {
    return this.categories().filter(
      (category) => parentCategoryId ? category.parent_category_id === parentCategoryId : category.parent_category_id === null
    );
  }

  onSubCategorySelected(subCategoryId: number): void {
    this.subCategoriesClicked.emit(subCategoryId);
  }

  onSubCategoryClick(subCategory: Category): void {
    this.onSubCategorySelected(subCategory.id);
  }
}
