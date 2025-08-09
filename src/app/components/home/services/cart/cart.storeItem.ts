import { computed, signal, Injectable, effect } from "@angular/core";
import { CartItem } from "../../types/cart.type";
import { Product } from "../../types/products.type";

@Injectable({ providedIn: 'root' })
export class CartStoreItem{
 private readonly _products = signal<CartItem[]>(this.loadFoormSession());

 private _saveEffect = effect(()=> {
  const products = this._products();
  if (products.length ===0) {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.removeItem('cart');
    }
  } else {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem('cart', JSON.stringify(products));
    }
  }
 })

 readonly totalAmount = computed(() => {
    return this._products().reduce((sum, item) => sum + item.amount, 0);
 });

 readonly totalProducts = computed(() => {
    return this._products().reduce((count, item) => count+ item.quantity, 0);
 });

 readonly cart = computed(() => ({
    products: this._products(),
    totalAmount: this.totalAmount(),
    totalProducts: this.totalProducts(),
 }));

 addProduct(product: Product): void {
  const currentItems = this._products();
  const existingIndex = currentItems.findIndex((item) => item.product.id === product.id);

  if (existingIndex === -1) {
    // Product not in cart, add as new item
    this._products.set([
      ...currentItems,
      {
        product,
        quantity: 1,
        amount: Number(product.price),
      },
    ]);
  } else {
    // Product already in cart, increment quantity and amount
    const updatedItems = [...currentItems];
    const existingItem = updatedItems[existingIndex];

    updatedItems[existingIndex] = {
      ...existingItem,
      quantity: existingItem.quantity + 1,
      amount: existingItem.amount + Number(product.price),
    };

    this._products.set(updatedItems);
  }
 }
 decreaseProductQuantity(cartItem: CartItem): void {
  const updatedItems = this._products().map((item) => {
    if (item.product.id === cartItem.product.id) {
      if (item.quantity <= 1) {
        return null;
      }
      return {
        ...item,
        quantity: item.quantity - 1,
        amount: item.amount - Number(item.product.price),
      };
    }
    return item;
  }).filter(Boolean) as CartItem[];  //REmove Items
  this._products.set(updatedItems);
 }
 removeProduct(cartItem: CartItem): void {
  const updatedItems = this._products().filter((item) => 
    item.product.id !== cartItem.product.id);
  this._products.set(updatedItems);
 }

 private loadFoormSession(): CartItem[] {
 const storedProducts = typeof window !== 'undefined' && window.sessionStorage ? sessionStorage.getItem('cart') : null;
 try {
  return storedProducts ? JSON.parse(storedProducts) : [];
  
 } catch {
  return [];
 }
 }

  get initialized(): boolean {
    // The cart is considered initialized if _products is not null (always true after construction)
    return this._products() !== undefined && this._products() !== null;
  }
  clearCart(): void {
  if (typeof window !== 'undefined' && window.sessionStorage) {
    sessionStorage.removeItem('cart');
  }
  this._products.set([]); // This will update the UI reactively!
}

}