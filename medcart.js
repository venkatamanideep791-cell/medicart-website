class MedCart {
    constructor() {
        this.products = [
            {
                id: 1,
                name: "Dolo 650mg Paracetamol Tablet",
                category: "medicines",
                price: 25,
                description: "Pain relief and fever reducer",
                icon: "fas fa-pills"
            },
            {
                id: 2,
                name: "HealthKart Vitamin D3 Tablets",
                category: "vitamins",
                price: 150,
                description: "Bone health supplement",
                icon: "fas fa-leaf"
            },
            {
                id: 3,
                name: "Crocin Advance Tablet",
                category: "medicines",
                price: 30,
                description: "Fast pain relief",
                icon: "fas fa-pills"
            },
            {
                id: 4,
                name: "Cetaphil Gentle Cleanser",
                category: "skincare",
                price: 450,
                description: "Gentle daily cleanser",
                icon: "fas fa-spa"
            },
            {
                id: 5,
                name: "Johnson's Baby Shampoo",
                category: "baby-care",
                price: 180,
                description: "No more tears formula",
                icon: "fas fa-baby"
            },
            {
                id: 6,
                name: "Multivitamin Capsules",
                category: "vitamins",
                price: 299,
                description: "Complete nutrition support",
                icon: "fas fa-leaf"
            },
            {
                id: 7,
                name: "Hand Sanitizer 500ml",
                category: "personal-care",
                price: 120,
                description: "99.9% germ protection",
                icon: "fas fa-soap"
            },
            {
                id: 8,
                name: "Digital Thermometer",
                category: "health",
                price: 350,
                description: "Accurate temperature reading",
                icon: "fas fa-thermometer-half"
            }
        ];
        
        this.cart = JSON.parse(localStorage.getItem('medcart') || '[]');
        this.currentCategory = 'all';
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderProducts();
        this.updateCartUI();
    }

    bindEvents() {
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchProducts(e.target.value);
        });

        // Category filtering
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Cart functionality
        document.querySelector('.cart-icon').addEventListener('click', () => {
            this.toggleCart();
        });

        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('cartOverlay').addEventListener('click', () => {
            this.closeCart();
        });
    }

    renderProducts(productsToRender = this.products) {
        const grid = document.getElementById('productsGrid');
        
        if (productsToRender.length === 0) {
            grid.innerHTML = '<div class="empty-state">No products found</div>';
            return;
        }

        grid.innerHTML = productsToRender.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">₹${product.price}</div>
                    <button class="add-to-cart" onclick="medCart.addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }

    searchProducts(query) {
        if (!query.trim()) {
            this.renderProducts();
            return;
        }

        const filtered = this.products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );

        this.renderProducts(filtered);
    }

    filterByCategory(category) {
        // Update active category
        document.querySelectorAll('.category-item').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        this.currentCategory = category;

        if (category === 'all') {
            this.renderProducts();
        } else {
            const filtered = this.products.filter(product => product.category === category);
            this.renderProducts(filtered);
        }
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showAddedToCartFeedback(product);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
        this.renderCartItems();
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity <= 0) {
            this.removeFromCart(productId);
        } else {
            this.saveCart();
            this.updateCartUI();
            this.renderCartItems();
        }
    }

    toggleCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        
        sidebar.classList.add('open');
        overlay.classList.add('active');
        
        this.renderCartItems();
    }

    closeCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }

    renderCartItems() {
        const container = document.getElementById('cartItems');
        
        if (this.cart.length === 0) {
            container.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
            return;
        }

        container.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="${item.icon}"></i>
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="medCart.updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="medCart.updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="quantity-btn" onclick="medCart.removeFromCart(${item.id})" style="margin-left: 10px; color: #ef4444;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateCartUI() {
        const countElement = document.getElementById('cartCount');
        const totalElement = document.getElementById('cartTotal');
        
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        countElement.textContent = totalItems;
        if (totalElement) {
            totalElement.textContent = totalPrice;
        }
        
        // Show/hide cart count badge
        if (totalItems > 0) {
            countElement.style.display = 'flex';
        } else {
            countElement.style.display = 'none';
        }
    }

    showAddedToCartFeedback(product) {
        // Create temporary feedback element
        const feedback = document.createElement('div');
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #059669;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        feedback.innerHTML = `
            <i class="fas fa-check-circle"></i>
            ${product.name} added to cart!
        `;
        
        document.body.appendChild(feedback);
        
        // Remove after 3 seconds
        setTimeout(() => {
            feedback.remove();
        }, 3000);
    }

    saveCart() {
        localStorage.setItem('medcart', JSON.stringify(this.cart));
    }
}

// Initialize the application
const medCart = new MedCart();

// Add CSS animation for feedback
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);