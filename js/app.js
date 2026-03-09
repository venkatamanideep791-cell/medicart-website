// Sample product data
const products = [
    { id: 1, name: "Dolo 650mg Paracetamol Tablet", price: 25, originalPrice: 35, category: "medicine", image: "assets/images/OIP.webp", discount: "29%", stock: 50 },
    { id: 2, name: "HealthKart Vitamin D3 Tablets", price: 150, originalPrice: 200, category: "vitamins", image: "assets/images/hk-vitals.jpg", discount: "25%", stock: 50 },
    { id: 3, name: "Dettol Instant Hand Sanitizer 500ml", price: 45, originalPrice: 60, category: "personal-care", image: "assets/images/dettol.jpg", discount: "25%", stock: 50 },
    { id: 4, name: "Johnson's Baby Lotion 400ml", price: 120, originalPrice: 160, category: "baby-care", image: "assets/images/johnson.jpg", discount: "25%", stock: 50 },
    { id: 5, name: "Benadryl Cough Syrup 150ml", price: 85, originalPrice: 110, category: "medicine", image: "assets/images/benadryl.jpg", discount: "23%", stock: 50 },
    { id: 6, name: "Revital H Multivitamin Tablets 60 Caps", price: 200, originalPrice: 280, category: "vitamins", image: "assets/images/revital.jpg", discount: "29%", stock: 50 },
    { id: 7, name: "Himalaya Neem Face Wash 150ml", price: 75, originalPrice: 100, category: "personal-care", image: "assets/images/neem-face-wash.jpg", discount: "25%", stock: 50 },
    { id: 8, name: "Chicco Baby Powder 400g", price: 95, originalPrice: 125, category: "baby-care", image: "assets/images/chicco.jpg", discount: "24%", stock: 50 },

    // 24/7 Health Products with BOGO offers
    { id: 9, name: "Dr Trust DIGITAL THERMOMETER Flexible Tip 616", price: 299, originalPrice: 399, category: "24-7-health", image: "assets/images/dr-trust.jpg", offer: "BOGO", discount: "25%", stock: 50 },
    { id: 10, name: "Omron Blood Pressure Monitor HEM-7120", price: 1299, originalPrice: 1599, category: "24-7-health", image: "assets/images/omron.jpg", discount: "19%", stock: 50 },
    { id: 11, name: "BPL Pulse Oximeter", price: 899, originalPrice: 1199, category: "24-7-health", image: "assets/images/bpl.jpg", offer: "BOGO", discount: "25%", stock: 50 },
    { id: 12, name: "Apollo First Aid Kit Complete", price: 399, originalPrice: 599, category: "24-7-health", image: "assets/images/apollo-first-aid.jpg", discount: "33%", stock: 50 },
    { id: 13, name: "Accu-Chek Glucose Test Strips 50s", price: 249, originalPrice: 349, category: "24-7-health", image: "assets/images/accu-check-active.jpg", offer: "BOGO", discount: "29%", stock: 50 },
    { id: 14, name: "HealthVit Emergency Medicine Kit", price: 799, originalPrice: 999, category: "24-7-health", image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=300&h=300&fit=crop", discount: "20%", stock: 50 },

    // Skincare Products with discounts
    { id: 15, name: "Nivea Soft Moisturizing Cream 100ml", price: 299, originalPrice: 599, category: "skincare", image: "assets/images/nivea-soft-cream.jpg", discount: "50%", bestSeller: true, stock: 50 },
    { id: 16, name: "Vaseline Lip Therapy SPF 15 10g", price: 129, originalPrice: 249, category: "skincare", image: "assets/images/vaseline-lip-therapy.jpg", discount: "48%", bestSeller: true, stock: 50 },
    { id: 17, name: "Neutrogena Norwegian Hand Cream 75ml", price: 199, originalPrice: 399, category: "skincare", image: "assets/images/neutrogena.jpg", discount: "50%", bestSeller: true, stock: 50 },
    { id: 18, name: "Himalaya Foot Care Cream 50g", price: 249, originalPrice: 479, category: "skincare", image: "assets/images/himalayan-foot-cream.jpg", discount: "48%", stock: 50 },
    { id: 19, name: "Olay Regenerist Retinol Serum 30ml", price: 599, originalPrice: 1199, category: "skincare", image: "assets/images/olay.jpg", discount: "50%", bestSeller: true, stock: 50 },
    { id: 20, name: "Lotus Herbals Sunscreen SPF 50 100g", price: 349, originalPrice: 669, category: "skincare", image: "assets/images/lotus.jpg", discount: "48%", stock: 50 },

    // Additional Medicine Tablets
    { id: 21, name: "Crocin Advance 500mg Tablet", price: 30, originalPrice: 45, category: "medicine", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop", discount: "33%", stock: 50 },
    { id: 22, name: "Disprin 325mg Aspirin Tablet", price: 18, originalPrice: 28, category: "medicine", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop", discount: "36%", stock: 50 },
    { id: 23, name: "Combiflam Pain Relief Tablet", price: 35, originalPrice: 50, category: "medicine", image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=300&fit=crop", discount: "30%", stock: 50 }
];

let cart = [];
let currentCategory = 'all';
let currentUser = null;
let addresses = [];
let selectedAddressId = null;
let selectedPaymentMethod = null;
let orderTotal = 0;
let chatContext = { waitingForAge: false, symptom: '' };
let notifications = [
    { type: 'offer', icon: 'fa-tag', title: '🎉 50% OFF Today!', message: 'Get 50% discount on all skincare products', time: '2 hours ago' },
    { type: 'offer', icon: 'fa-gift', title: 'Buy 1 Get 1 Free', message: 'Special offer on 24/7 Health products', time: '5 hours ago' },
    { type: 'update', icon: 'fa-info-circle', title: 'New Arrivals', message: 'Check out our latest health products', time: '1 day ago' }
];

document.addEventListener('DOMContentLoaded', function () {
    loadProducts();
    loadCarousel();
    updateCartCount();

    const storedUser = localStorage.getItem('medicartUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        updateLoginButton();
    }
});

function loadCarousel() {
    const carousel = document.getElementById('productCarousel');
    if (!carousel) return;

    carousel.innerHTML = products.map(product => `
        <div class="carousel-item">
            <div class="carousel-image-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <button class="carousel-add-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <div class="carousel-info">
                <p class="carousel-name">${product.name}</p>
                <p class="carousel-price">₹${product.price}</p>
            </div>
        </div>
    `).join('');
}

function scrollCarousel(direction) {
    const carousel = document.getElementById('productCarousel');
    const scrollAmount = 300;
    if (direction === 'left') {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

function loadProducts(category = 'all') {
    const productGrid = document.getElementById('productGrid');
    const productStock = JSON.parse(localStorage.getItem('productStock') || '{}');
    let filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

    let content = '';

    if (category === '24-7-health') {
        content += '<div class="category-header"><h2>24/7 Health</h2><p class="offer-text">🎉 Buy One Get One Offers Available!</p></div>';
        content += '<div class="section-title">Lowest Price on Your Favourites</div>';
    } else if (category === 'skincare') {
        content += '<div class="category-header"><h2>Skincare</h2><div class="discount-badges"><span class="discount-badge">50% OFF</span><span class="discount-badge">48% OFF</span></div></div>';
        const bestSellers = filteredProducts.filter(p => p.bestSeller);
        if (bestSellers.length > 0) {
            content += '<div class="section-title">Best Sellers</div>';
        }
    }

    content += filteredProducts.map(product => {
        const currentStock = productStock[product.id] !== undefined ? productStock[product.id] : product.stock;
        const isOutOfStock = currentStock <= 0;

        let badgeHTML = '';

        if (isOutOfStock) {
            badgeHTML = '<div class="out-of-stock-badge">Out of Stock</div>';
        } else {
            if (product.offer === 'BOGO') {
                badgeHTML = '<div class="offer-badge">Buy 1 Get 1</div>';
            }
            if (product.discount) {
                badgeHTML += `<div class="discount-badge">${product.discount} OFF</div>`;
            }
            if (product.bestSeller) {
                badgeHTML += '<div class="bestseller-badge">Best Seller</div>';
            }
        }

        return `
            <div class="product-card ${isOutOfStock ? 'out-of-stock' : ''}">
                ${badgeHTML}
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price-container">
                        <div class="original-price">₹${product.originalPrice}</div>
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <p style="font-size: 0.8rem; color: ${currentStock <= 10 ? '#ff4444' : '#666'}; margin: 0.25rem 0;">
                        ${isOutOfStock ? 'Out of Stock' : `Stock: ${currentStock}`}
                    </p>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" ${isOutOfStock ? 'disabled' : ''}>
                        ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    productGrid.innerHTML = content;
}

function filterByCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function filterByOffer() {
    const productGrid = document.getElementById('productGrid');
    const offerProducts = products.filter(p => p.offer === 'BOGO');

    let content = '<div class="category-header"><h2>Buy 1 Get 1 Offers</h2><p class="offer-text">🎉 Special Buy One Get One Free Offers!</p></div>';

    content += offerProducts.map(product => {
        return `
            <div class="product-card">
                <div class="offer-badge">Buy 1 Get 1</div>
                <div class="discount-badge">${product.discount} OFF</div>
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price-container">
                        <div class="original-price">₹${product.originalPrice}</div>
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    }).join('');

    productGrid.innerHTML = content;
    scrollToProducts();
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = filteredProducts.map(product => {
        let badgeHTML = '';

        if (product.offer === 'BOGO') {
            badgeHTML = '<div class="offer-badge">Buy 1 Get 1</div>';
        }
        if (product.discount) {
            badgeHTML += `<div class="discount-badge">${product.discount} OFF</div>`;
        }
        if (product.bestSeller) {
            badgeHTML += '<div class="bestseller-badge">Best Seller</div>';
        }

        return `
            <div class="product-card">
                ${badgeHTML}
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price-container">
                        <div class="original-price">₹${product.originalPrice}</div>
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    }).join('');
}

function addToCart(productId) {
    // Check if user is logged in
    if (!currentUser) {
        showNotification('⚠️ Please login to add items to your cart');
        setTimeout(() => {
            showLogin();
        }, 1000);
        return;
    }

    const product = products.find(p => p.id === productId);
    const productStock = JSON.parse(localStorage.getItem('productStock') || '{}');
    const currentStock = productStock[productId] !== undefined ? productStock[productId] : product.stock;

    if (currentStock <= 0) {
        alert('Sorry, this product is out of stock!');
        return;
    }

    const existingItem = cart.find(item => item.id === productId);
    const currentCartQty = existingItem ? existingItem.quantity : 0;

    if (currentCartQty >= currentStock) {
        alert(`Only ${currentStock} items available in stock!`);
        return;
    }

    if (currentUser && currentUser.role !== 'admin' && currentCartQty >= 7) {
        showNotification('⚠️ Purchase Limit: Maximum 7 units per product per customer');
        return;
    }

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    updateCartDisplay();
    showNotification('Product added to cart!');
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">₹${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" style="margin-left: 10px; color: red;">×</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;

        if (currentUser && currentUser.role !== 'admin' && newQuantity > 7) {
            showNotification('⚠️ Purchase Limit: Maximum 7 units per product per customer');
            return;
        }

        const product = products.find(p => p.id === productId);
        const productStock = JSON.parse(localStorage.getItem('productStock') || '{}');
        const currentStock = productStock[productId] !== undefined ? productStock[productId] : product.stock;

        if (newQuantity > currentStock) {
            showNotification(`⚠️ Only ${currentStock} units available in stock`);
            return;
        }

        item.quantity = newQuantity;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            updateCartDisplay();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartDisplay();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    toggleCart();
    showAddressModal();
}

function showAddressModal() {
    loadAddresses();
    document.getElementById('addressModal').style.display = 'block';
}

function closeAddress() {
    document.getElementById('addressModal').style.display = 'none';
    hideAddressForm();
}

function loadAddresses() {
    const saved = localStorage.getItem('medicartAddresses');
    if (saved) {
        addresses = JSON.parse(saved);
    }
    displayAddresses();
}

function displayAddresses() {
    const addressList = document.getElementById('addressList');
    const proceedBtn = document.getElementById('proceedBtn');

    if (addresses.length === 0) {
        addressList.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">No saved addresses. Please add a delivery address.</p>';
        proceedBtn.style.display = 'none';
        return;
    }

    addressList.innerHTML = addresses.map((addr, index) => `
        <div class="address-card ${addr.isDefault ? 'default' : ''} ${selectedAddressId === index ? 'selected' : ''}" onclick="selectAddress(${index})">
            <div class="address-header">
                <h4>${addr.name} ${addr.isDefault ? '<span class="default-badge">Default</span>' : ''}</h4>
                <div class="address-actions">
                    <button onclick="event.stopPropagation(); deleteAddress(${index})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <p>${addr.house}, ${addr.street}</p>
            ${addr.landmark ? `<p>Landmark: ${addr.landmark}</p>` : ''}
            <p>${addr.city}, ${addr.state} - ${addr.pincode}</p>
            <p><i class="fas fa-phone"></i> ${addr.phone}</p>
        </div>
    `).join('');

    proceedBtn.style.display = addresses.length > 0 ? 'block' : 'none';
}

function selectAddress(index) {
    selectedAddressId = index;
    displayAddresses();
}

function showAddressForm() {
    document.getElementById('addressForm').style.display = 'block';
}

function hideAddressForm() {
    document.getElementById('addressForm').style.display = 'none';
    document.getElementById('addressForm').querySelector('form').reset();
}

function saveAddress(event) {
    event.preventDefault();

    const newAddress = {
        name: document.getElementById('addrName').value,
        phone: document.getElementById('addrPhone').value,
        pincode: document.getElementById('addrPincode').value,
        house: document.getElementById('addrHouse').value,
        street: document.getElementById('addrStreet').value,
        landmark: document.getElementById('addrLandmark').value,
        city: document.getElementById('addrCity').value,
        state: document.getElementById('addrState').value,
        isDefault: document.getElementById('addrDefault').checked
    };

    if (newAddress.isDefault) {
        addresses.forEach(addr => addr.isDefault = false);
    }

    addresses.push(newAddress);
    localStorage.setItem('medicartAddresses', JSON.stringify(addresses));

    hideAddressForm();
    displayAddresses();
    showNotification('Address saved successfully!');
}

function deleteAddress(index) {
    if (confirm('Delete this address?')) {
        addresses.splice(index, 1);
        localStorage.setItem('medicartAddresses', JSON.stringify(addresses));
        if (selectedAddressId === index) {
            selectedAddressId = null;
        }
        displayAddresses();
    }
}

function analyzeDeliveryZone(address) {
    const area = address.city.toLowerCase();
    const pincode = address.pincode;
    const currentHour = new Date().getHours();

    // Determine zone
    let zone = 'Central';
    if (area.includes('whitefield') || area.includes('marathahalli') || area.includes('kr puram') || area.includes('mahadevapura') || pincode.startsWith('560066') || pincode.startsWith('560037') || pincode.startsWith('560048')) {
        zone = 'East';
    } else if (area.includes('silk board') || area.includes('electronic city') || area.includes('btm') || area.includes('jp nagar') || area.includes('bannerghatta') || pincode.startsWith('560100') || pincode.startsWith('560068') || pincode.startsWith('560076')) {
        zone = 'South';
    } else if (area.includes('yeshwanthpur') || area.includes('rajajinagar') || area.includes('malleshwaram') || area.includes('peenya') || pincode.startsWith('560022') || pincode.startsWith('560003') || pincode.startsWith('560058')) {
        zone = 'North';
    } else if (area.includes('vijayanagar') || area.includes('magadi road') || area.includes('kengeri') || pincode.startsWith('560040') || pincode.startsWith('560091')) {
        zone = 'West';
    }

    // Determine time of day
    let timeOfDay = 'afternoon';
    if (currentHour >= 6 && currentHour < 10) timeOfDay = 'morning';
    else if (currentHour >= 10 && currentHour < 17) timeOfDay = 'afternoon';
    else if (currentHour >= 17 && currentHour < 22) timeOfDay = 'evening';
    else timeOfDay = 'night';

    // Traffic analysis based on zone + time
    let trafficLevel = 'Low';
    let riskLevel = 'Low';
    let baseETA = 30;

    if (zone === 'East') {
        if (timeOfDay === 'morning' || timeOfDay === 'evening') {
            trafficLevel = 'High';
            riskLevel = 'High';
            baseETA = 50;
        } else if (timeOfDay === 'afternoon') {
            trafficLevel = 'Medium';
            riskLevel = 'Medium';
            baseETA = 40;
        } else {
            trafficLevel = 'Low';
            riskLevel = 'Low';
            baseETA = 35;
        }
    } else if (zone === 'South') {
        if (timeOfDay === 'morning' || timeOfDay === 'evening') {
            trafficLevel = 'High';
            riskLevel = 'High';
            baseETA = 55;
        } else if (timeOfDay === 'afternoon') {
            trafficLevel = 'Medium';
            riskLevel = 'Medium';
            baseETA = 45;
        } else {
            trafficLevel = 'Low';
            riskLevel = 'Low';
            baseETA = 35;
        }
    } else if (zone === 'North') {
        if (timeOfDay === 'morning' || timeOfDay === 'evening') {
            trafficLevel = 'Medium';
            riskLevel = 'Medium';
            baseETA = 40;
        } else {
            trafficLevel = 'Low';
            riskLevel = 'Low';
            baseETA = 30;
        }
    } else if (zone === 'West') {
        if (timeOfDay === 'evening') {
            trafficLevel = 'Medium';
            riskLevel = 'Low';
            baseETA = 35;
        } else {
            trafficLevel = 'Low';
            riskLevel = 'Low';
            baseETA = 28;
        }
    } else {
        trafficLevel = 'Low';
        riskLevel = 'Low';
        baseETA = 25;
    }

    return { zone, timeOfDay, trafficLevel, riskLevel, baseETA };
}

function proceedToPayment() {
    if (selectedAddressId === null) {
        alert('Please select a delivery address');
        return;
    }

    const address = addresses[selectedAddressId];
    const analysis = analyzeDeliveryZone(address);

    let etaText = '';
    let deliveryType = '';

    if (analysis.baseETA <= 30) {
        deliveryType = 'Express Delivery';
        etaText = `${deliveryType}: ${analysis.baseETA}-${analysis.baseETA + 10} mins`;
    } else if (analysis.baseETA <= 40) {
        deliveryType = 'Fast Delivery';
        etaText = `${deliveryType}: ${analysis.baseETA}-${analysis.baseETA + 10} mins`;
    } else {
        deliveryType = 'Standard Delivery';
        etaText = `${deliveryType}: ${analysis.baseETA}-${analysis.baseETA + 15} mins`;
    }

    const riskIcon = analysis.riskLevel === 'High' ? '⚠️' : analysis.riskLevel === 'Medium' ? '🔶' : '✅';
    const trafficIcon = analysis.trafficLevel === 'High' ? '🔴' : analysis.trafficLevel === 'Medium' ? '🟡' : '🟢';

    localStorage.setItem('deliveryETA', JSON.stringify({
        area: address.city.toLowerCase(),
        etaMinutes: analysis.baseETA,
        zone: analysis.zone,
        traffic: analysis.trafficLevel,
        risk: analysis.riskLevel
    }));

    closeAddress();
    showPaymentModal();

    const etaDisplay = document.getElementById('deliveryETA');
    if (etaDisplay) {
        etaDisplay.innerHTML = `
            <div style="text-align: left;">
                <div style="font-size: 1.1rem; margin-bottom: 0.5rem;">
                    <i class="fas fa-shipping-fast"></i> ${etaText}
                </div>
                <div style="font-size: 0.85rem; opacity: 0.9;">
                    <span>${trafficIcon} Traffic: ${analysis.trafficLevel}</span> | 
                    <span>${riskIcon} Risk: ${analysis.riskLevel}</span> | 
                    <span>📍 Zone: ${analysis.zone} Bengaluru</span>
                </div>
            </div>
        `;
    }
}

function showPaymentModal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 40;
    orderTotal = subtotal + delivery;

    document.getElementById('orderItems').innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        </div>
    `).join('');

    document.getElementById('summarySubtotal').textContent = `₹${subtotal}`;
    document.getElementById('summaryDelivery').textContent = `₹${delivery}`;
    document.getElementById('summaryTotal').textContent = `₹${orderTotal}`;

    document.getElementById('paymentModal').style.display = 'block';
}

function closePayment() {
    document.getElementById('paymentModal').style.display = 'none';
    selectedPaymentMethod = null;
    document.querySelectorAll('.payment-form').forEach(form => form.style.display = 'none');
    document.querySelectorAll('input[name="payment"]').forEach(radio => radio.checked = false);
}

function selectPayment(method) {
    selectedPaymentMethod = method;
    document.getElementById(`pay${method.charAt(0).toUpperCase() + method.slice(1)}`).checked = true;

    document.querySelectorAll('.payment-form').forEach(form => form.style.display = 'none');

    if (method === 'upi') {
        document.getElementById('upiForm').style.display = 'block';
    } else if (method === 'card') {
        document.getElementById('cardForm').style.display = 'block';
    } else if (method === 'netbanking') {
        document.getElementById('netbankingForm').style.display = 'block';
    }

    document.getElementById('payNowBtn').disabled = false;
}

function payWithUPI(app) {
    const adminUPI = '7019335148-4@ibl';
    const upiLink = `upi://pay?pa=${adminUPI}&pn=Medicart&am=${orderTotal}&cu=INR&tn=Medicart Order Payment`;

    window.location.href = upiLink;

    setTimeout(() => {
        const confirmed = confirm('Payment completed? Click OK if payment was successful.');
        if (confirmed) {
            completeOrder('ORD' + Date.now(), `UPI (${app.toUpperCase()})`);
        }
    }, 3000);
}

function processPayment() {
    if (!selectedPaymentMethod) {
        alert('Please select a payment method');
        return;
    }

    let paymentDetails = '';

    if (selectedPaymentMethod === 'upi') {
        alert('Please select a UPI app from the options above');
        return;
    } else if (selectedPaymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;
        const cardName = document.getElementById('cardName').value;

        if (!cardNumber || cardNumber.length !== 16) {
            alert('Please enter valid 16-digit card number');
            return;
        }
        if (!cardExpiry || !cardExpiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
            alert('Please enter valid expiry date (MM/YY)');
            return;
        }
        if (!cardCVV || cardCVV.length !== 3) {
            alert('Please enter valid 3-digit CVV');
            return;
        }
        if (!cardName) {
            alert('Please enter cardholder name');
            return;
        }

        paymentDetails = `Card (****${cardNumber.slice(-4)})`;
    } else if (selectedPaymentMethod === 'netbanking') {
        const bank = document.getElementById('bankSelect').value;
        if (!bank) {
            alert('Please select a bank');
            return;
        }

        alert(`Redirecting to ${bank.toUpperCase()} Net Banking...`);
        paymentDetails = `Net Banking (${bank.toUpperCase()})`;
    } else if (selectedPaymentMethod === 'cod') {
        paymentDetails = 'Cash on Delivery';
    }

    const orderId = 'ORD' + Date.now();
    completeOrder(orderId, paymentDetails);
}

function completeOrder(orderId, paymentDetails) {
    const productStock = JSON.parse(localStorage.getItem('productStock') || '{}');

    cart.forEach(item => {
        const currentStock = productStock[item.id] !== undefined ? productStock[item.id] : item.stock;
        productStock[item.id] = currentStock - item.quantity;
    });

    localStorage.setItem('productStock', JSON.stringify(productStock));

    // Save order to user's order history
    const deliveryData = JSON.parse(localStorage.getItem('deliveryETA') || '{}');
    const order = {
        orderId: orderId,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            category: item.category
        })),
        total: orderTotal,
        paymentMethod: paymentDetails,
        address: addresses[selectedAddressId],
        orderDate: new Date().toISOString(),
        orderTimestamp: Date.now(),
        etaMinutes: deliveryData.etaMinutes || 30,
        zone: deliveryData.zone || 'Central',
        traffic: deliveryData.traffic || 'Low',
        risk: deliveryData.risk || 'Low',
        status: 'Processing'
    };

    let userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    userOrders.unshift(order);
    localStorage.setItem('userOrders', JSON.stringify(userOrders));

    closePayment();
    showSuccessModal(orderId, paymentDetails);

    addNotification('order', 'fa-check-circle', 'Order Placed Successfully!', `Order ID: ${orderId}`, 'Just now');
    addNotification('order', 'fa-shopping-bag', 'Order Confirmed', `₹${orderTotal} via ${paymentDetails}`, 'Just now');

    cart = [];
    updateCartCount();
    updateCartDisplay();
    loadProducts(currentCategory);
}

function showSuccessModal(orderId, paymentMethod) {
    document.getElementById('orderId').textContent = orderId;
    document.getElementById('amountPaid').textContent = `₹${orderTotal}`;
    document.getElementById('paymentMethod').textContent = paymentMethod;

    const trackUrl = `track.html?orderId=${orderId}&timestamp=${Date.now()}`;
    document.getElementById('trackOrderBtn').onclick = () => window.location.href = trackUrl;

    document.getElementById('successModal').style.display = 'block';
}

function closeSuccess() {
    document.getElementById('successModal').style.display = 'none';
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.toggle('open');
}

function addNotification(type, icon, title, message, time) {
    notifications.unshift({ type, icon, title, message, time });
    updateNotifications();
}

function updateNotifications() {
    const notificationList = document.getElementById('notificationList');
    const notificationCount = document.getElementById('notificationCount');

    notificationCount.textContent = notifications.length;

    notificationList.innerHTML = notifications.map(notif => {
        let clickAction = '';
        if (notif.title.includes('50% OFF')) {
            clickAction = 'onclick="filterByCategory(\'skincare\'); toggleNotifications();"';
        } else if (notif.title.includes('Buy 1 Get 1')) {
            clickAction = 'onclick="filterByOffer(); toggleNotifications();"';
        }
        return `
            <div class="notification-item ${notif.type}" ${clickAction} style="${clickAction ? 'cursor: pointer;' : ''}">
                <i class="fas ${notif.icon}"></i>
                <div class="notification-content">
                    <h4>${notif.title}</h4>
                    <p>${notif.message}</p>
                    <small>${notif.time}</small>
                </div>
            </div>
        `;
    }).join('');
}

const API_URL = 'http://localhost:3000/api';

// ... (existing code)

function registerUser(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;

    // Send to backend API
    fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            currentUser = data.user;
            localStorage.setItem('medicartUser', JSON.stringify(currentUser));
            updateLoginButton();
            closeRegister();
            showNotification('Welcome to Medicart!');
        }
    })
    .catch(error => {
        console.error('Registration error:', error);
        alert('Registration failed. Please try again.');
    });

    // Also save locally for backward compatibility
    const users = JSON.parse(localStorage.getItem('medicartUsers') || '[]');
    
    if (users.find(u => u.email === email)) {
        return; // Already handled by backend
    }

    const newUser = { id: Date.now(), name, email, phone, password, role: 'user', registeredAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('medicartUsers', JSON.stringify(users));

    let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    registeredUsers.push({ name, email, phone, registeredAt: new Date().toISOString() });
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
}

function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Send to backend API
    fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            currentUser = data.user;
            localStorage.setItem('medicartUser', JSON.stringify(currentUser));
            trackUserLogin(email);
            updateLoginButton();
            closeLogin();
            showNotification('Welcome back!');
        }
    })
    .catch(error => {
        console.error('Login error:', error);
        // Fallback to local storage
        const users = JSON.parse(localStorage.getItem('medicartUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            currentUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };
            localStorage.setItem('medicartUser', JSON.stringify(currentUser));
            trackUserLogin(email);
            updateLoginButton();
            closeLogin();
            showNotification('Welcome back!');
        } else {
            alert('Invalid email or password!');
        }
    });
}

function completeOrder(orderId, paymentDetails) {
    const productStock = JSON.parse(localStorage.getItem('productStock') || '{}');

    cart.forEach(item => {
        const currentStock = productStock[item.id] !== undefined ? productStock[item.id] : item.stock;
        productStock[item.id] = currentStock - item.quantity;
    });

    localStorage.setItem('productStock', JSON.stringify(productStock));

    const deliveryData = JSON.parse(localStorage.getItem('deliveryETA') || '{}');
    const order = {
        orderId: orderId,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            category: item.category
        })),
        total: orderTotal,
        paymentMethod: paymentDetails,
        address: addresses[selectedAddressId],
        orderDate: new Date().toISOString(),
        orderTimestamp: Date.now(),
        etaMinutes: deliveryData.etaMinutes || 30,
        zone: deliveryData.zone || 'Central',
        traffic: deliveryData.traffic || 'Low',
        risk: deliveryData.risk || 'Low',
        status: 'Processing'
    };

    // Save to backend database
    if (currentUser) {
        fetch('http://localhost:3000/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: currentUser.id,
                items: order.items,
                total: order.total,
                paymentMethod: order.paymentMethod,
                address: order.address,
                etaMinutes: order.etaMinutes,
                zone: order.zone,
                traffic: order.traffic,
                risk: order.risk
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Order saved to database:', data);
        })
        .catch(error => {
            console.error('Error saving order:', error);
        });
    }

    let userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    userOrders.unshift(order);
    localStorage.setItem('userOrders', JSON.stringify(userOrders));

    closePayment();
    showSuccessModal(orderId, paymentDetails);

    addNotification('order', 'fa-check-circle', 'Order Placed Successfully!', `Order ID: ${orderId}`, 'Just now');
    addNotification('order', 'fa-shopping-bag', 'Order Confirmed', `₹${orderTotal} via ${paymentDetails}`, 'Just now');

    cart = [];
    updateCartCount();
    updateCartDisplay();
    loadProducts(currentCategory);
}

function showLogin() {
    if (currentUser) {
        showProfile();
    } else {
        document.getElementById('loginModal').style.display = 'block';
        closeRegister();
    }
}

function showProfile() {
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profilePhone').textContent = currentUser.phone || 'N/A';

    const adminDashboardBtn = document.getElementById('adminDashboardBtn');
    if (currentUser.role === 'admin') {
        adminDashboardBtn.style.display = 'block';
    } else {
        adminDashboardBtn.style.display = 'none';
    }

    document.getElementById('profileModal').style.display = 'block';
}

function closeProfile() {
    document.getElementById('profileModal').style.display = 'none';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('medicartUser');
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = 'Login';
    loginBtn.onclick = showLogin;
    document.getElementById('myOrdersBtn').style.display = 'none';
    closeProfile();
    alert('Logged out successfully!');
}

function updateLoginButton() {
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = 'Profile';
    loginBtn.onclick = showProfile;
    document.getElementById('myOrdersBtn').style.display = 'block';
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function showRegister() {
    document.getElementById('registerModal').style.display = 'block';
    closeLogin();
}

function closeRegister() {
    document.getElementById('registerModal').style.display = 'none';
}

document.getElementById('loginForm').addEventListener('submit', loginUser);

function trackUserLogin(email) {
    const loginData = {
        email: email,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    };

    let logins = JSON.parse(localStorage.getItem('userLogins') || '[]');
    logins.push(loginData);
    localStorage.setItem('userLogins', JSON.stringify(logins));
}

document.getElementById('registerForm').addEventListener('submit', registerUser);

function sendComplaint() {
    const message = document.getElementById('complaintMessage').value;
    if (!message.trim()) {
        alert('Please enter your message');
        return;
    }

    const complaint = {
        user: currentUser ? currentUser.email : 'Guest',
        message: message,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        status: 'pending'
    };

    let complaints = JSON.parse(localStorage.getItem('userComplaints') || '[]');
    complaints.push(complaint);
    localStorage.setItem('userComplaints', JSON.stringify(complaints));

    alert('Your message has been sent successfully! We will respond soon.');
    document.getElementById('complaintMessage').value = '';
    closeComplaint();
}

function showComplaint() {
    document.getElementById('complaintModal').style.display = 'block';
}

function closeComplaint() {
    document.getElementById('complaintModal').style.display = 'none';
}

function showAboutUs() {
    document.getElementById('aboutModal').style.display = 'block';
}

function closeAboutUs() {
    document.getElementById('aboutModal').style.display = 'none';
}

function showMyOrders() {
    if (!currentUser) {
        alert('Please login to view your orders');
        showLogin();
        return;
    }

    const ordersList = document.getElementById('ordersList');
    document.getElementById('myOrdersModal').style.display = 'block';

    const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');

    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">No orders yet. Start shopping!</p>';
    } else {
        ordersList.innerHTML = userOrders.map(order => {
            const orderDate = new Date(order.orderDate);
            const timestamp = order.orderTimestamp;
            const formattedDate = `${orderDate.getDate().toString().padStart(2, '0')}/${(orderDate.getMonth() + 1).toString().padStart(2, '0')}/${orderDate.getFullYear()}`;

            return `
                <div style="background: white; border: 1px solid #e0e0e0; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid #f0f0f0;">
                        <div>
                            <h3 style="margin: 0; color: #2c5aa0;">${order.orderId}</h3>
                            <p style="margin: 0.25rem 0 0 0; color: #666; font-size: 0.9rem;">${formattedDate} at ${orderDate.toLocaleTimeString()}
                        </div>
                        <div style="text-align: right;">
                            <span style="background: #4CAF50; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">${order.status}</span>
                        </div>
                    </div>
                    
                    <div style="background: #f5f5f5; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                        <h4 style="margin: 0 0 0.5rem 0; color: #333;"><i class="fas fa-map-marker-alt"></i> Delivery Address</h4>
                        <p style="margin: 0; color: #666; font-size: 0.9rem;">${order.address.name}</p>
                        <p style="margin: 0; color: #666; font-size: 0.9rem;">${order.address.house}, ${order.address.street}</p>
                        <p style="margin: 0; color: #666; font-size: 0.9rem;">${order.address.city}, ${order.address.state} - ${order.address.pincode}</p>
                        <p style="margin: 0; color: #666; font-size: 0.9rem;"><i class="fas fa-phone"></i> ${order.address.phone}</p>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 2px solid #f0f0f0;">
                        <div>
                            <p style="margin: 0; color: #666; font-size: 0.9rem;">Payment: ${order.paymentMethod}</p>
                            <p style="margin: 0.25rem 0 0 0; font-size: 1.2rem; font-weight: bold; color: #2c5aa0;">Total: ₹${order.total}</p>
                        </div>
                        <button onclick="window.location.href='track.html?orderId=${order.orderId}&timestamp=${timestamp}'" style="background: #4CAF50; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 5px; cursor: pointer;">
                            <i class="fas fa-map-marker-alt"></i> Track Order
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function closeMyOrders() {
    document.getElementById('myOrdersModal').style.display = 'none';
}

function showAdminLoginModal() {
    document.getElementById('adminPinModal').style.display = 'block';
}

function closeAdminPin() {
    document.getElementById('adminPinModal').style.display = 'none';
    document.getElementById('adminPin').value = '';
}

function closeAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'none';
}

document.getElementById('adminPinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const pin = document.getElementById('adminPin').value;

    if (pin === '5148') {
        closeAdminPin();
        document.getElementById('adminLoginModal').style.display = 'block';
    } else {
        alert('Invalid PIN! Access Denied.');
        document.getElementById('adminPin').value = '';
    }
});

document.getElementById('adminLoginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;

    if (email === 'admin@medicart.com' && password === 'admin123') {
        currentUser = { name: 'Admin', email: email, role: 'admin' };
        localStorage.setItem('medicartUser', JSON.stringify(currentUser));
        alert('Admin login successful! Redirecting to dashboard...');
        window.location.href = 'admin.html';
    } else {
        alert('Invalid admin credentials!');
    }
});

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 1003;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

window.onclick = function (event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');

    if (event.target === loginModal) {
        closeLogin();
    }
    if (event.target === registerModal) {
        closeRegister();
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// Chat functionality
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    chatWindow.classList.toggle('open');
}

function sendMessage() {
    const input = document.getElementById('userMessage');
    const message = input.value.trim();

    if (message === '') return;

    const chatMessages = document.getElementById('chatMessages');

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'user-message';
    userMsg.textContent = message;
    chatMessages.appendChild(userMsg);

    input.value = '';

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Bot response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'bot-message';
        botMsg.textContent = getBotResponse(message);
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function getBotResponse(message) {
    const msg = message.toLowerCase();

    // Check if waiting for age response
    if (chatContext.waitingForAge) {
        const age = parseInt(msg);
        if (!isNaN(age) && age > 0 && age < 150) {
            chatContext.waitingForAge = false;
            const symptom = chatContext.symptom;
            chatContext.symptom = '';

            let response = '';
            if (symptom === 'fever') {
                if (age < 12) {
                    response = '👶 For children (Age: ' + age + '), I recommend:\n\n• Calpol/Crocin Syrup (Paracetamol) - Dosage based on weight\n• Keep child hydrated\n• Sponge with lukewarm water\n\n⚠️ IMPORTANT: Please consult a pediatrician for exact dosage.';
                } else if (age >= 12 && age < 18) {
                    response = '🧑 For teenagers (Age: ' + age + '), I recommend:\n\n• Dolo 650mg Paracetamol Tablet (₹25)\n• Dosage: 1 tablet every 6-8 hours\n• Maximum 3 tablets per day\n• Take with food\n\n⚠️ Consult a doctor if fever persists beyond 2 days.';
                } else {
                    response = '🧑 For adults (Age: ' + age + '), I recommend:\n\n• Dolo 650mg Paracetamol Tablet (₹25)\n• Dosage: 1-2 tablets every 6-8 hours\n• Maximum 4g (8 tablets) per day\n• Stay hydrated and rest\n\n⚠️ Consult a doctor if fever persists beyond 3 days or exceeds 103°F.';
                }
            } else if (symptom === 'cold') {
                if (age < 12) {
                    response = '👶 For children (Age: ' + age + '), I recommend:\n\n• Benadryl Pediatric Syrup - As per doctor advice\n• Steam inhalation (with adult supervision)\n• Warm fluids\n\n⚠️ IMPORTANT: Please consult a pediatrician before giving any medication.';
                } else if (age >= 12 && age < 18) {
                    response = '🧑 For teenagers (Age: ' + age + '), I recommend:\n\n• Benadryl Cough Syrup 150ml (₹85)\n• Dosage: 2 teaspoons 3 times daily\n• Steam inhalation\n• Warm water with honey\n\n⚠️ Stay hydrated and rest well.';
                } else {
                    response = '🧑 For adults (Age: ' + age + '), I recommend:\n\n• Benadryl Cough Syrup 150ml (₹85)\n• Dosage: 2 teaspoons 3 times daily\n• Steam inhalation 2-3 times daily\n• Warm fluids and rest\n\n⚠️ Consult a doctor if symptoms persist beyond 5 days.';
                }
            } else if (symptom === 'headache') {
                if (age < 12) {
                    response = '👶 For children (Age: ' + age + '), I recommend:\n\n• Calpol Syrup (Paracetamol) - As per weight\n• Ensure adequate hydration\n• Rest in a quiet, dark room\n\n⚠️ IMPORTANT: Please consult a pediatrician for proper diagnosis.';
                } else if (age >= 12 && age < 18) {
                    response = '🧑 For teenagers (Age: ' + age + '), I recommend:\n\n• Dolo 650mg Paracetamol (₹25)\n• Dosage: 1 tablet with water\n• Ensure hydration\n• Rest and avoid screens\n\n⚠️ If headache is severe or persistent, consult a doctor.';
                } else {
                    response = '🧑 For adults (Age: ' + age + '), I recommend:\n\n• Dolo 650mg Paracetamol (₹25)\n• Dosage: 1-2 tablets with water\n• Stay well-hydrated\n• Rest and avoid stress\n\n⚠️ If headache is severe or persistent, please consult a doctor.';
                }
            }
            return response;
        } else {
            return '⚠️ Please enter a valid age (e.g., 5, 25, 45). How old are you?';
        }
    }
    if (msg.includes('fever') || msg.includes('temperature')) {
        chatContext.waitingForAge = true;
        chatContext.symptom = 'fever';
        return '🩺 I can help you with fever medication. To recommend the right medicine and dosage, please tell me:\n\n👉 What is your age? (or the patient\'s age)';
    }

    if (msg.includes('cold') || msg.includes('cough') || msg.includes('throat')) {
        chatContext.waitingForAge = true;
        chatContext.symptom = 'cold';
        return '🤧 I can help you with cold and cough medication. To recommend the right medicine and dosage, please tell me:\n\n👉 What is your age? (or the patient\'s age)';
    }

    if (msg.includes('headache') || msg.includes('head pain')) {
        chatContext.waitingForAge = true;
        chatContext.symptom = 'headache';
        return '🤕 I can help you with headache relief. To recommend the right medicine and dosage, please tell me:\n\n👉 What is your age? (or the patient\'s age)';
    }

    if (msg.includes('body pain') || msg.includes('body ache') || msg.includes('muscle pain')) {
        return '💪 For body pain, I suggest Dolo 650mg Paracetamol Tablet (₹25). It relieves body aches and muscle pain. Take 1 tablet every 6-8 hours as needed. Gentle stretching and warm compress can also help!';
    }

    if (msg.includes('stomach') || msg.includes('acidity') || msg.includes('indigestion')) {
        return '🤢 For stomach issues and acidity, we have antacids available. Avoid spicy food, eat light meals, and stay hydrated. For persistent issues, please consult a doctor for proper diagnosis.';
    }

    if (msg.includes('weakness') || msg.includes('tired') || msg.includes('energy')) {
        return '💪 Feeling weak? Try our Revital H Multivitamin Tablets (₹200) or HealthKart Vitamin D3 (₹150). They boost energy and immunity. Also ensure proper sleep, balanced diet, and hydration!';
    }

    if (msg.includes('skin') || msg.includes('rash') || msg.includes('itching')) {
        return '🧔 For skin issues, check our Skincare category with 50% OFF! We have Himalaya products and more. For rashes or severe itching, please consult a dermatologist for proper treatment.';
    }

    if (msg.includes('allergy') || msg.includes('allergic')) {
        return '🤧 For allergies, antihistamines can help. However, it\'s important to identify the allergen. Please consult a doctor for proper diagnosis and treatment. Avoid known allergens in the meantime.';
    }

    if (msg.includes('diabetes') || msg.includes('sugar') || msg.includes('blood sugar')) {
        return '🩸 For diabetes management, we have Accu-Chek Glucose Test Strips (₹249) to monitor blood sugar. Maintain a healthy diet, exercise regularly, and take prescribed medications. Regular doctor checkups are essential!';
    }

    if (msg.includes('blood pressure') || msg.includes('bp')) {
        return '❤️ Monitor your BP with Omron Blood Pressure Monitor (₹1299). Maintain a low-salt diet, exercise regularly, and take prescribed medications. Regular monitoring is important for BP management!';
    }

    if (msg.includes('vitamin') && (msg.includes('need') || msg.includes('should') || msg.includes('take'))) {
        return '🍊 We have various vitamins: Vitamin D3 (₹150) for bone health, Multivitamins (₹200) for overall wellness. Vitamins boost immunity and energy. Which specific vitamin are you looking for?';
    }

    if (msg.includes('baby') || msg.includes('child') || msg.includes('kid')) {
        return '👶 For babies and children, check our Baby Care category! We have Johnson\'s Baby products, Chicco items, and more. For any medication, please consult a pediatrician first as dosage varies by age and weight.';
    }

    if (msg.includes('pregnant') || msg.includes('pregnancy')) {
        return '🤰 During pregnancy, it\'s crucial to consult your doctor before taking any medication. We have prenatal vitamins and pregnancy-safe products. Please get medical advice for your specific needs.';
    }

    if (msg.includes('emergency') || msg.includes('urgent') || msg.includes('serious')) {
        return '🚨 For medical emergencies, please call 108 (Ambulance) or visit the nearest hospital immediately. For urgent medicine needs, we offer fast delivery, but emergency cases need immediate medical attention!';
    }

    // Greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        return 'Hello! 👋 Welcome to Medicart. I\'m your AI assistant. How can I help you today? You can ask about symptoms, medicines, or any health concerns!';
    }

    // Product queries
    if (msg.includes('product') || msg.includes('medicine') || msg.includes('available')) {
        return 'We have a wide range of medicines, vitamins, personal care, baby care, and skincare products. You can browse by category or search for specific items. What are you looking for?';
    }

    if (msg.includes('paracetamol') || msg.includes('dolo')) {
        return 'Yes, we have Dolo 650mg Paracetamol tablets available at ₹25. Would you like to add it to your cart?';
    }

    if (msg.includes('vitamin')) {
        return 'We offer various vitamins including Vitamin D3, Multivitamins, and more. Check our Vitamins category for the complete range!';
    }

    // Pricing
    if (msg.includes('price') || msg.includes('cost') || msg.includes('cheap')) {
        return 'Our products have competitive prices with discounts up to 50%! You can see both original and discounted prices on each product. Plus, we have special offers on 24/7 Health and Skincare categories.';
    }

    // Delivery
    if (msg.includes('delivery') || msg.includes('shipping') || msg.includes('deliver')) {
        return 'We offer fast delivery within 2-3 business days. Free shipping on orders above ₹500! You can add your delivery address during checkout.';
    }

    if (msg.includes('track') || msg.includes('tracking')) {
        return 'Once your order is placed, you\'ll receive an order ID. You can track your order status through your profile or contact our support team.';
    }

    // Ordering
    if (msg.includes('order') || msg.includes('buy') || msg.includes('purchase')) {
        return 'To place an order: 1) Add products to cart 2) Click checkout 3) Add delivery address 4) Choose payment method 5) Confirm order. It\'s that simple!';
    }

    if (msg.includes('cart')) {
        return 'Click the cart icon at the top to view your cart. You can update quantities, remove items, or proceed to checkout from there.';
    }

    // Returns & Refunds
    if (msg.includes('return') || msg.includes('refund') || msg.includes('cancel')) {
        return 'We have a 7-day return policy. If you\'re not satisfied with your order, you can return it for a full refund. Contact our support team to initiate a return.';
    }

    // Payment
    if (msg.includes('payment') || msg.includes('pay') || msg.includes('upi') || msg.includes('card')) {
        return 'We accept multiple payment methods: UPI (Google Pay, PhonePe, Paytm), Debit/Credit Cards, Net Banking, and Cash on Delivery. All payments are 100% secure!';
    }

    if (msg.includes('cod') || msg.includes('cash on delivery')) {
        return 'Yes! We offer Cash on Delivery option. You can pay when you receive your order at your doorstep.';
    }

    // Contact & Support
    if (msg.includes('contact') || msg.includes('support') || msg.includes('help') || msg.includes('call')) {
        return 'You can reach us at +91 7019335148 or email info@medicart.com. We\'re available 24/7 to assist you!';
    }

    // Offers & Discounts
    if (msg.includes('discount') || msg.includes('offer') || msg.includes('sale') || msg.includes('deal')) {
        return '🎉 Current Offers: 50% OFF on Skincare products, Buy 1 Get 1 on 24/7 Health items! Check the notification bell for latest deals.';
    }

    // Prescription
    if (msg.includes('prescription') || msg.includes('upload')) {
        return 'For prescription medicines, click "Upload Prescription" button. Our AI will read your prescription and show available medicines. A pharmacist will verify before dispatch.';
    }

    // Account
    if (msg.includes('account') || msg.includes('profile') || msg.includes('login') || msg.includes('register')) {
        return 'Click the Login button to create an account or sign in. With an account, you can save addresses, track orders, and get personalized offers!';
    }

    // Categories
    if (msg.includes('category') || msg.includes('categories')) {
        return 'We have 6 categories: All Products, Medicines, Vitamins, Personal Care, Baby Care, 24/7 Health, and Skincare. Browse any category to see products!';
    }

    // Brands
    if (msg.includes('brand')) {
        return 'We stock trusted brands like Dolo, Himalaya, Mamaearth, Johnson\'s, Dettol, Nivea, Omron, and many more authentic brands!';
    }

    // Thank you
    if (msg.includes('thank') || msg.includes('thanks')) {
        return 'You\'re welcome! 😊 Happy to help. Feel free to ask if you have more questions!';
    }

    // Default response
    return 'I\'m here to help! You can ask me about products, prices, delivery, payments, offers, or anything else. What would you like to know?';
}
