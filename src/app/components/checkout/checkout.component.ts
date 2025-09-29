import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { StorageService } from '../../services/storage.service';
import { OrderService } from './order.service';
import { OrderRequest } from '../../models/order.request.model';
import { CartItem, Product } from '../../models/product.model';
import { environment } from '../../../../environment/environment';
import { ActivatedRoute } from '@angular/router';
import { Store } from '../home/stores.service';
import { DeliveryOption } from './checkout.enum';
declare const grecaptcha: any;

@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
    @Input() cart: Product[] = [];
    @Output() closeCart = new EventEmitter<void>();
    @Output() cartUpdated = new EventEmitter<void>();

    organizationId: string | null = this.route.snapshot.paramMap.get('organizationId');
    checkoutForm!: FormGroup;
    cartKey: string = `${this.organizationId}_${new Date().toISOString().split('T')[0]}`;
    deliveryOption: DeliveryOption = DeliveryOption.DELIVERY;
    deliveryOptions: DeliveryOption[] | null = null
    paymentMethod: 'cod' | 'upi' = 'cod';
    deliveryFee = 0;
    cartCount = 0;
    cartTotal = 0;
    siteKey: string = environment.reCaptchaSiteKey;
    storeWhatsAppNumber: string = "";
    store: Store | null = null;
    isPlacingOrder: boolean = false;
    orderPlaced: boolean = false;
    constructor(
        private fb: FormBuilder,
        private cartService: CartService,
        private storageService: StorageService,
        private orderService: OrderService,
        private route: ActivatedRoute
    ) {
        this.cartService.loadCart(this.cartKey);
        this.cartService.cartCount$.subscribe(count => this.cartCount = count);
        this.cartService.cart$.subscribe(cart => this.cart = cart);
        this.cartService.cartTotal$.subscribe(total => this.cartTotal = total);
    }

    ngOnInit() {
        if (this.organizationId) {
            const stored = localStorage.getItem('store-' + this.organizationId);
            this.store = stored ? JSON.parse(stored) as Store : null;
            this.storeWhatsAppNumber = this.store?.whatsappNumber?.toString() || "";
            this.deliveryOptions = this.store?.checkoutOptions.delivery ?? null;
            this.deliveryFee = this.store?.checkoutOptions.deliveryFee ?? 0;
        }
        this.checkoutForm = this.fb.group({
            firstName: ['', [Validators.required, Validators.minLength(2)]],
            phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
            address: ['', Validators.required],
            city: ['', Validators.required],
            pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
            landmark: [''],
            recaptchaToken: ['']
        });

        // Pre-fill from storage
        this.checkoutForm.patchValue({
            firstName: this.storageService.get('userFirstName') || '',
            phone: this.storageService.get('userWhatsapp') || '',
            address: this.storageService.get('userAddress') || '',
            city: this.storageService.get('userCity') || '',
            pincode: this.storageService.get('userPincode') || ''
        });

        if (!this.cart.length) {
            const storedCart = this.storageService.get<CartItem[]>(this.cartKey);
            if (storedCart) this.cart = storedCart;
        }
    }

    // ✅ Getter for form controls
    get f() {
        return this.checkoutForm.controls;
    }

    selectDelivery(option: DeliveryOption) {
        this.deliveryOption = option;

        // If delivery option is DELIVERY, use store delivery fee, else 0
        this.deliveryFee = option === DeliveryOption.DELIVERY
            ? Number(this.store?.checkoutOptions?.deliveryFee ?? 0)
            : 0;
    }


    selectPayment(method: 'cod' | 'upi') {
        this.paymentMethod = method;
    }

    prepareRecaptcha() {
        if (this.checkoutForm.invalid) {
            this.checkoutForm.markAllAsTouched();
            return;
        }

        try {
            grecaptcha.ready(() => {
                grecaptcha.execute(this.siteKey, { action: 'submit' }).then((token: string) => {
                    if (token) {
                        this.checkoutForm.get('recaptchaToken')?.setValue(token);
                        this.placeOrder();
                    }
                });
            });
        } catch (error) {
            console.error('reCAPTCHA Error: ', error);
        }
    }

    placeOrder() {
        const v = this.checkoutForm.value;

        // Save in local storage
        this.storageService.set('userFirstName', v.firstName);
        this.storageService.set('userWhatsapp', v.phone);
        this.storageService.set('userAddress', v.address);
        this.storageService.set('userCity', v.city);
        this.storageService.set('userPincode', v.pincode);

        const date = new Date().toISOString().split('T')[0];
        const orderPayload: OrderRequest = this.constructZohoOrderBody(date);
        this.isPlacingOrder = true;
        this.orderService.createOrder(orderPayload).subscribe({
            next: () => {
                this.sendWhatsAppMessage(orderPayload);
                this.clearCart();
                this.closeCart.emit();
                this.isPlacingOrder = false;
                this.orderPlaced = true;
            },
            error: (err) => {
                console.error('Order creation failed:', err);
                alert('Error placing order. Please try again.');
                this.isPlacingOrder = false;
                this.orderPlaced = false;
            }
        });
    }

    private constructZohoOrderBody(date: string): OrderRequest {
        const v = this.checkoutForm.value;
        return {
            customer_id: v.phone,
            customer_name: v.firstname,
            date,
            shipment_date: date,
            reference_number: `REF-${Date.now()}`,
            paymentMethod: this.paymentMethod,
            deliveryOption: this.deliveryOption,
            line_items: this.cart.map(item => ({
                item_id: item.item_id,
                name: item.name,
                description: item.description || '',
                rate: item.rate,
                quantity: item.quantity ?? 1,
                unit: 'qty',
                item_total: item.rate * (item.quantity ?? 1)
            })),
            notes: `Ordered by ${v.firstName}`,
            billing_address: {
                address: this.sanitizeAddress(`${v.address}`),
                city: v.city,
                zip: v.pincode,
                attention: v.firstName,
                country: 'India'
            },
            shipping_address: {
                address: this.sanitizeAddress(`${v.address}`),
                city: v.city,
                zip: v.pincode,
                attention: v.firstName,
                country: 'India'
            }
        };
    }
    sanitizeAddress(address: string): string {
        if (!address) return '';
        return address.length > 99 ? address.substring(0, 99) : address;
    }


    private sendWhatsAppMessage(order: OrderRequest) {
        const v = this.checkoutForm.value;
        const orderText = `🛍️ * New Order from PieBA Stores *

* Customer Details:*
👤 Name: ${v.firstName}
📞 Phone: ${v.phone}
📍 Address: ${v.address}, ${v.city} - ${v.pincode}
${v.landmark ? `🏢 Landmark: ${v.landmark}` : ''}

* Order Details:*
    ${order.line_items.map(i =>
            `${i.name} x${i.quantity} = ₹${i.item_total}`
        ).join('\n')
            }

* Order Summary:*
💰 Subtotal: ₹${this.getCartTotal()}
🚚 Delivery: ${this.deliveryOption === DeliveryOption.DELIVERY ? 'Express (₹20)' : 'Standard (Free)'}
💳 Payment: ${this.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI Payment'}

📦 * Total: ₹${this.updateTotal()}* `;

        const encodedText = encodeURIComponent(orderText);
        console.log(`https://wa.me/${this.storeWhatsAppNumber}?text=${encodedText}`);
        const whatsappUrl = `https://wa.me/${this.storeWhatsAppNumber.replace(/\D/g, "")}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
    }

    getCartTotal(): number {
        return this.cart.reduce((acc, p) => acc + p.rate * (p.quantity || 0), 0);
    }

    updateTotal(): number {
        return this.getCartTotal() + Number(this.deliveryFee ?? 0);
    }

    private clearCart() {
        this.storageService.remove(this.cartKey);
        this.cartUpdated.emit();
    }
}
