import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, CartItem, Cart, } from '../../models/product.model';
import { ProductService } from './product.service';
import { CartService } from '../../services/cart.service';
import { Store } from '../home/stores.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-store-grid',
    templateUrl: './store.component.html',
    styleUrls: ['./store.component.css']
})
export class StoreComponent implements OnInit {

    products: CartItem[] = [];
    filteredProducts: CartItem[] = [];
    cart: CartItem[] = [];
    showCart = false;
    cartCount: number = 0;
    cartTotal: number = 0;
    organizationId: string | null = this.route.snapshot.paramMap.get('organizationId');
    store: Store | null = null;
    cartKey: string = `${this.organizationId}_${new Date().toISOString().split('T')[0]}`;
    categories: string[] = ["All Products"];
    selectedCategory: string = 'All Products';

    constructor(private productService: ProductService, private cartService: CartService, private sanitizer: DomSanitizer,
        private route: ActivatedRoute) {

        this.productService.getProducts().subscribe((items: Product[]) => {
            this.products = items
                .filter(p => p.can_be_sold && p.status == 'active')
                .map(p => ({ ...p, quantity: 0 }));
        });
        this.cartService.loadCart(this.cartKey);
        this.cartService.cartCount$.subscribe(count => {
            this.cartCount = count;
            console.log(this.cartCount);
        });
        this.cartService.cart$.subscribe(cart => {
            this.cart = cart;
            console.log(this.cart);
        });
        this.cartService.cartTotal$.subscribe(cartTotal => {
            this.cartTotal = cartTotal;
        });
    }

    ngOnInit() {
        if (this.organizationId) {
            const stored = localStorage.getItem('store-' + this.organizationId);
            this.store = stored ? JSON.parse(stored) as Store : null;

            if (this.store?.productCategories && Array.isArray(this.store.productCategories)) {
                this.categories = this.categories.concat(this.store.productCategories);
            }
        }
        this.organizationId = this.route.snapshot.paramMap.get('organizationId');
        this.cartService.loadCart(this.cartKey);
    }
    // ✅ Apply category filter
    applyCategoryFilter(category: string = 'All Products') {
        this.selectedCategory = category;

        if (category === 'All Products') {
            this.filteredProducts = [...this.products];
        } else {

        }
    }
    getCategories(product: Product): string[] {
        const categoryField = product.custom_fields?.find(f => f.label === "Categories");
        return categoryField ? categoryField.value.split(",").map(c => c.trim()) : [];
    }

    filterProductsByCategory(products: Product[], category: string): Product[] {
        return products.filter(p => this.getCategories(p).includes(category));
    }
    saveCart() {
        localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
        this.cartService.updateCartCount(this.getCartCount());
        this.cartService.loadCart(this.cartKey);
    }

    addToCart(product: Product) {
        this.cartService.addToCart(product, this.cartKey);
        this.showCartNotification(product.name);
    }
    removeFromCart(productId: string) {
        this.cart = this.cart.filter(p => p.item_id !== productId);
        this.saveCart();
        this.cartService.loadCart(this.cartKey);
    }

    updateQuantity(product: Product, change: number): void {
        this.cartService.updateQuantity(product.item_id, change, this.cartKey);
    }

    toggleCart(): void {
        this.showCart = !this.showCart;
    }


    getCartCount(): number {
        return this.cart.reduce((acc, p) => acc + (p.quantity || 0), 0);
    }

    getCartTotal(): number {
        return this.cart.reduce((acc, p) => acc + p.rate * (p.quantity || 0), 0);
    }

    toggleCartView() {
        this.showCart = !this.showCart;
    }

    saveOrder() {
        if (!this.store?.whatsappNumber) {
            alert('Please enter a phone number');
            return;
        }

        const date = new Date().toISOString().split('T')[0];
        const storageKey = `orders_${this.organizationId}_${this.store?.whatsappNumber}_${date}`;
        const existingOrders = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const orderNumber = existingOrders.length + 1;
        const orderId = `${this.organizationId}_${this.store?.whatsappNumber}_${date}_${orderNumber}`;

        const newOrder = {
            orderId,
            organizationId: this.organizationId,
            phoneNumber: this.store?.whatsappNumber,
            date,
            cart: this.cart,
            total: this.getCartTotal()
        };

        existingOrders.push(newOrder);
        localStorage.setItem(storageKey, JSON.stringify(existingOrders));

        alert(`Order ${orderId} saved!`);
        this.cart = [];
        this.saveCart();
        this.showCart = false;
    }
    onQuantityInputChange(product: CartItem) {
        const quantity = Number(product.quantityInput);
        if (quantity > 0) {
            product.quantity = quantity;
            this.addToCart(product);

        }
    }
    showCartNotification(productName: string) {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
        notification.textContent = "Dropped `" + productName + "` in cart successfully!";

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    incrementQuantity(product: CartItem) {
        const existing = this.cart.find(p => p.item_id === product.item_id);
        if (existing) {
            existing.quantity! += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        this.saveCart();
    }

    decrementQuantity(product: Product) {
        const index = this.cart.findIndex(p => p.item_id === product.item_id);
        if (index !== -1) {
            const item = this.cart[index];
            item.quantity!--;
            if (item.quantity! <= 0) {
                this.cart.splice(index, 1);
            }
            this.saveCart();
        }
    }

    getCartQuantity(product: Product): number {
        const existing = this.cart.find(p => p.item_id === product.item_id);
        return existing ? existing.quantity || 0 : 0;
    }

    // Checks if iframe string is non-empty
    gethasGmbIframe(): boolean {
        return !!this.store?.gmbIframe && this.store.gmbIframe.trim().length > 0;
    }

    // Returns a safe iframe URL
    getgmbIframeUrl(): SafeResourceUrl | null {
        return this.store?.gmbIframe
            ? this.sanitizer.bypassSecurityTrustResourceUrl(this.store.gmbIframe)
            : null;
    }
    goToCheckout() {
        if (this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        //// Save current cart and redirect to checkout
        //localStorage.setItem('pieba-checkout-cart', JSON.stringify(cart));

        window.location.href = `/check-out/${this.organizationId}`;
    }
    closeCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');

        if (sidebar) {
            sidebar.classList.remove('open');
            overlay?.classList.remove('active');
        }
    }
    selectedProduct: any = null;

    openPopup(product: any) {
        this.selectedProduct = product;
    }

    closePopup() {
        this.selectedProduct = null;
    }
    animateAdd(product: any, event: Event) {
        this.addToCart(product);

        // Trigger animation flag
        product.clicked = true;

        setTimeout(() => {
            product.clicked = false; // reset after 0.5s
        }, 500);
    }
}

