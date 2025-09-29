// Cart functionality
let cart = JSON.parse(localStorage.getItem('pieba-cart') || '[]');

 
// Save cart to localStorage
function saveCart() {
    localStorage.setItem('pieba-cart', JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
function addToCart(product, storeId) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            storeId,
            storeName: storesData.find(s => s.id === storeId)?.name,
            quantity: 1
        });
    }
    
    saveCart();
    showCartNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
   // renderCart();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
          //  renderCart();
        }
    }
}

// Open cart sidebar
function openCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    if (sidebar) {
        sidebar.classList.add('open');
        overlay.classList.add('active');
       // renderCart();
    }
}

// Close cart sidebar
function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    if (sidebar) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }
}

// Render cart items
function renderCart() {
    const cartContent = document.getElementById('cartContent');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartContent) return;
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <div class="empty-icon">🛒</div>
                <p>Your cart is empty</p>
                <button onclick="closeCart()">Continue Shopping</button>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartContent.innerHTML = `
        <div class="cart-items">
            ${cart.map(item => `
                <div class="cart-item">
                    <div class="item-info">
                        <div class="item-emoji">${item.emoji}</div>
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p>₹${item.price}/${item.unit} • ${item.storeName}</p>
                        </div>
                    </div>
                    <div class="item-controls">
                        <button onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart('${item.id}')">×</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    if (cartFooter && cartTotal) {
        cartFooter.style.display = 'block';
        cartTotal.textContent = total;
    }
}

// Show cart notification

// Go to checkout
function goToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Save current cart and redirect to checkout
    localStorage.setItem('pieba-checkout-cart', JSON.stringify(cart));

    window.location.href = '/check-out';
}

// Add CSS for notifications
const customStyleElement = document.createElement('style');
customStyleElement.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(customStyleElement);
