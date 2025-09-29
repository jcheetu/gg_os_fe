//import { Injectable } from '@angular/core';
//import { BehaviorSubject } from 'rxjs';


//@Injectable({ providedIn: 'root' })
//export class CartService {
//    private cartCountSubject = new BehaviorSubject<number>(0);
//    private cartTotalSubject = new BehaviorSubject<number>(0);
//    private cartSubject = new BehaviorSubject<any[]>([]);

//    cartCount$ = this.cartCountSubject.asObservable();
//    cart$ = this.cartSubject.asObservable();
//    cartTotal$ = this.cartTotalSubject.asObservable();

//    updateCartCount(count: number) {
//        this.cartCountSubject.next(count);
//    }
//    private cart: any[] = JSON.parse(this.getCartStorageKey(storeId) || '[]');

//    getCart() {
//        return this.cart;
//    }

//    getCartStorageKey(storeId : string): string {
//        return `cart_${storeId}`;
//    }
//    getCartTotal() {
//        var cartTotal = this.cart.reduce((sum, item) => 
//            sum + (Number(item.rate || 0) * Number(item.quantity || 0)), 0);
//         this.cartTotalSubject.next(cartTotal);
//        return this.cartTotalSubject;
//    }
//    saveCart() {
//        localStorage.setItem(this.getCartStorageKey(storeId), JSON.stringify(this.cart));
//    }
//    loadCart(cartStorageKey: string) {
//        const savedCart = localStorage.getItem(cartStorageKey);
//        this.cart = savedCart ? JSON.parse(savedCart) : [];
//        this.cartSubject.next(this.cart);
//        this.updateCartCount(this.cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0));
//        this.getCartTotal();
//    }
//    addToCart(product: any, storeId: string, storeName: string) {
//        const existingItem = this.cart.find(item => item.id === product.id);
//        if (existingItem) {
//            existingItem.quantity += 1;
//        } else {
//            this.cart.push({ ...product, storeId, storeName, quantity: 1 });
//        }
//        this.saveCart();
//    }

//    removeFromCart(productId: string) {
//        this.cart = this.cart.filter(item => item.item_id !== productId);
//        this.saveCart();
//    }

//    updateQuantity(productId: string, change: number) {
//        const item = this.cart.find(item => item.item_id === productId);
//        if (item) {
//            item.quantity += change;
//            if (item.quantity <= 0) this.removeFromCart(productId);
//            else this.saveCart();
//        }
//    }


//    clearCart() {
//        this.cart = [];
//        this.saveCart();
//    }
//}
// cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/product.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class CartService {
    private cartSubject = new BehaviorSubject<CartItem[]>([]);
    cart$ = this.cartSubject.asObservable();

    private cartCountSubject = new BehaviorSubject<number>(0);
    cartCount$ = this.cartCountSubject.asObservable();

    private cartTotalSubject = new BehaviorSubject<number>(0);
    cartTotal$ = this.cartTotalSubject.asObservable();



    constructor(private storage: StorageService) { }


    updateCartCount(count: number) {
        this.cartCountSubject.next(count);
    }
    loadCart(cartKey: string): void {
        const storedCart = this.storage.get<CartItem[]>(cartKey) || [];
        this.cartSubject.next(storedCart);
        this.updateCartMeta(storedCart);
    }

    saveCart(cartKey: string): void {
        const cart = this.cartSubject.value;
        this.storage.set(cartKey, cart);
        this.updateCartMeta(cart);
    }
    private toCartItem(product: Product): CartItem {
        return {
            ...product,
            quantity: 1,
            quantityInput: 1
        };
    }

    addToCart(product: Product, cartKey: string): void {
        const cart = [...this.cartSubject.value];
        const existing = cart.find(i => i.item_id === product.item_id);

        if (!existing) cart.push(this.toCartItem(product));;
        const newQuantity = (existing?.quantity ?? 0) + 1;
        if (existing?.quantity != undefined) existing.quantity = newQuantity;
        this.cartSubject.next(cart);
        this.saveCart(cartKey);
    }

    updateQuantity(productId: string, change: number, cartKey: string) {
        const cart = this.cartSubject.value;
        const item = cart.find(
            (cartItem) => cartItem.item_id === productId
        );
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) this.removeFromCart(productId, cartKey);
            else this.saveCart(cartKey);
        }
    }

    removeFromCart(productId: string, cartKey: string): void {
        const cart = this.cartSubject.value.filter(i => i.item_id !== productId);
        this.cartSubject.next(cart);
        this.saveCart(cartKey);
    }

    clearCart(cartKey: string): void {
        this.cartSubject.next([]);
        this.storage.remove(cartKey);
        this.updateCartMeta([]);
    }

    private updateCartMeta(cart: CartItem[]): void {
        const count = cart.reduce((acc, item) => acc + (item.quantity ?? 0), 0);
        const total = cart.reduce((acc, item) => acc + (item.quantity ?? 0) * item.rate, 0);

        this.cartCountSubject.next(count);
        this.cartTotalSubject.next(total);
    }
}
