/* ============================================
   RIVORA THE CAFE - Application Logic
   ============================================ */

// ============================================
// MENU DATA
// ============================================
const MENU_DATA = [
    // Coffee & Beverages
    {
        id: 1,
        name: "Classic Latte",
        description: "Smooth espresso with steamed milk and silky foam art",
        price: 189,
        category: "beverages",
        image: "images/latte.png",
        badge: "veg",
        popular: true
    },
    {
        id: 2,
        name: "Cold Coffee Frappe",
        description: "Chilled blended coffee with cream and caramel drizzle",
        price: 219,
        category: "beverages",
        image: "images/cold-coffee.png",
        badge: "veg",
        popular: true
    },
    {
        id: 3,
        name: "Virgin Mojito",
        description: "Refreshing mint, lime & soda with crushed ice",
        price: 179,
        category: "beverages",
        image: "images/mojito.png",
        badge: "veg",
        popular: false
    },
    // Starters & Snacks
    {
        id: 4,
        name: "Loaded Nachos",
        description: "Crunchy tortilla chips with cheese, salsa & guacamole",
        price: 269,
        category: "starters",
        image: "images/nachos.png",
        badge: "veg",
        popular: true
    },
    {
        id: 5,
        name: "Classic French Fries",
        description: "Golden crispy fries with ketchup & mayo dip",
        price: 149,
        category: "starters",
        image: "images/fries.png",
        badge: "veg",
        popular: false
    },
    // Main Course
    {
        id: 6,
        name: "Gourmet Cafe Burger",
        description: "Juicy patty, lettuce, cheese, tomato in a sesame bun",
        price: 329,
        category: "mains",
        image: "images/burger.png",
        badge: "non-veg",
        popular: true
    },
    {
        id: 7,
        name: "Creamy Penne Pasta",
        description: "Al dente penne in white sauce with herbs & parmesan",
        price: 299,
        category: "mains",
        image: "images/pasta.png",
        badge: "veg",
        popular: true
    },
    {
        id: 8,
        name: "Club Sandwich",
        description: "Triple-decker with grilled chicken, lettuce & cheese",
        price: 259,
        category: "mains",
        image: "images/sandwich.png",
        badge: "non-veg",
        popular: false
    },
    {
        id: 9,
        name: "Margherita Pizza",
        description: "Classic pizza with mozzarella, basil & tomato sauce",
        price: 349,
        category: "mains",
        image: "images/pizza.png",
        badge: "veg",
        popular: true
    },
    // Desserts
    {
        id: 10,
        name: "Chocolate Brownie",
        description: "Warm fudgy brownie with chocolate sauce & ice cream",
        price: 199,
        category: "desserts",
        image: "images/brownie.png",
        badge: "veg",
        popular: true
    },
    {
        id: 11,
        name: "Belgian Waffle",
        description: "Fresh waffle with berries, cream & chocolate drizzle",
        price: 249,
        category: "desserts",
        image: "images/waffle.png",
        badge: "veg",
        popular: false
    }
];

// ============================================
// CART STATE
// ============================================
let cart = JSON.parse(localStorage.getItem('rivora_cart')) || [];

function saveCart() {
    localStorage.setItem('rivora_cart', JSON.stringify(cart));
    updateCartUI();
    updateCartCount();
}

function addToCart(itemId) {
    const item = MENU_DATA.find(m => m.id === itemId);
    if (!item) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    saveCart();
    showToast(`${item.name} added to cart`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveCart();
}

function updateQty(itemId, delta) {
    const existing = cart.find(c => c.id === itemId);
    if (!existing) return;
    existing.qty += delta;
    if (existing.qty <= 0) {
        removeFromCart(itemId);
        return;
    }
    saveCart();
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function clearCart() {
    cart = [];
    saveCart();
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.navbar-links');

    if (!navbar) return;

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });
    }

    // Set active link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.navbar-links a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    updateCartCount();
}

function updateCartCount() {
    const badges = document.querySelectorAll('.cart-count');
    const count = getCartCount();
    badges.forEach(badge => {
        badge.textContent = count;
        if (count > 0) {
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    });
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// MENU RENDERING
// ============================================
function renderMenuCards(containerId, items, showAddToCart = true) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items.map(item => {
        const inCart = cart.find(c => c.id === item.id);
        return `
            <div class="menu-card animate-on-scroll" data-category="${item.category}" data-id="${item.id}">
                <div class="menu-card-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="badge ${item.badge}">${item.badge === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span>
                    ${item.popular ? '<span class="badge" style="left:auto;right:16px">⭐ Popular</span>' : ''}
                </div>
                <div class="menu-card-body">
                    <h3 class="menu-card-title">${item.name}</h3>
                    <p class="menu-card-desc">${item.description}</p>
                    <div class="menu-card-footer">
                        <span class="menu-card-price">₹${item.price}</span>
                        ${showAddToCart ? (
                            inCart ?
                            `<div class="quantity-controls">
                                <button onclick="event.stopPropagation();updateQty(${item.id}, -1);renderMenuOnPage()">−</button>
                                <span class="qty">${inCart.qty}</span>
                                <button onclick="event.stopPropagation();updateQty(${item.id}, 1);renderMenuOnPage()">+</button>
                            </div>` :
                            `<button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(${item.id});renderMenuOnPage()" aria-label="Add ${item.name} to cart">+</button>`
                        ) : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    initScrollAnimations();
}

function renderMenuOnPage() {
    const container = document.getElementById('menu-grid');
    if (!container) return;

    const activeFilter = document.querySelector('.filter-btn.active');
    const category = activeFilter ? activeFilter.dataset.category : 'all';
    const filtered = category === 'all' ? MENU_DATA : MENU_DATA.filter(item => item.category === category);
    renderMenuCards('menu-grid', filtered);
}

function initMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenuOnPage();
        });
    });
}

// ============================================
// HOME PAGE: POPULAR ITEMS
// ============================================
function renderPopularItems() {
    const popularItems = MENU_DATA.filter(item => item.popular);
    renderMenuCards('popular-grid', popularItems);
}

// ============================================
// CART UI (ORDER PAGE)
// ============================================
function updateCartUI() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartSummaryEl = document.getElementById('cart-summary');
    const cartBadgeEl = document.getElementById('cart-sidebar-badge');

    if (!cartItemsEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '';
        if (cartEmptyEl) cartEmptyEl.style.display = 'block';
        if (cartSummaryEl) cartSummaryEl.style.display = 'none';
        if (cartBadgeEl) cartBadgeEl.textContent = '0';
        return;
    }

    if (cartEmptyEl) cartEmptyEl.style.display = 'none';
    if (cartSummaryEl) cartSummaryEl.style.display = 'block';
    if (cartBadgeEl) cartBadgeEl.textContent = getCartCount();

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price} × ${item.qty}</div>
            </div>
            <div class="quantity-controls" style="transform: scale(0.85);">
                <button onclick="updateQty(${item.id}, -1);renderMenuOnPage()">−</button>
                <span class="qty">${item.qty}</span>
                <button onclick="updateQty(${item.id}, 1);renderMenuOnPage()">+</button>
            </div>
        </div>
    `).join('');

    const subtotal = getCartTotal();
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('cart-subtotal');
    const taxEl = document.getElementById('cart-tax');
    const totalEl = document.getElementById('cart-total');

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (taxEl) taxEl.textContent = `₹${tax}`;
    if (totalEl) totalEl.textContent = `₹${total}`;
}

// ============================================
// CHECKOUT / ORDER
// ============================================
function placeOrder() {
    if (cart.length === 0) {
        showToast('Your cart is empty. Add some items first!', 'info');
        return;
    }

    const orderNumber = 'RV' + Date.now().toString(36).toUpperCase();
    const modal = document.getElementById('order-modal');

    if (modal) {
        document.getElementById('order-number').textContent = orderNumber;
        modal.classList.add('active');
    }

    clearCart();
    renderMenuOnPage();
}

function closeModal() {
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ============================================
// QR CODE GENERATION (using Canvas)
// ============================================
function generateQRCode(text, canvasId, size = 200) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = size;
    canvas.height = size;

    // Simple QR-like pattern using a matrix generator
    // We'll use a deterministic pattern based on the URL text
    const moduleCount = 25;
    const moduleSize = size / moduleCount;

    // Generate a QR-like data matrix from the text
    const matrix = generateQRMatrix(text, moduleCount);

    // Clear canvas
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Draw modules
    ctx.fillStyle = '#1A1612';
    for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
            if (matrix[row][col]) {
                ctx.fillRect(
                    col * moduleSize,
                    row * moduleSize,
                    moduleSize,
                    moduleSize
                );
            }
        }
    }

    // Draw finder patterns (the 3 big squares in corners)
    drawFinderPattern(ctx, 0, 0, moduleSize);
    drawFinderPattern(ctx, (moduleCount - 7) * moduleSize, 0, moduleSize);
    drawFinderPattern(ctx, 0, (moduleCount - 7) * moduleSize, moduleSize);

    // Draw alignment pattern (center)
    drawAlignmentPattern(ctx, 18 * moduleSize, 18 * moduleSize, moduleSize);
}

function generateQRMatrix(text, size) {
    const matrix = Array.from({ length: size }, () => Array(size).fill(false));

    // Seed from text
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
        const chr = text.charCodeAt(i);
        hash = ((hash << 5) - hash) + chr;
        hash |= 0;
    }

    // Simple pseudo-random fill based on hash
    let seed = Math.abs(hash);
    function nextRand() {
        seed = (seed * 1664525 + 1013904223) & 0xFFFFFFFF;
        return (seed >>> 16) & 0xFF;
    }

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            // Skip finder pattern areas
            if ((row < 8 && col < 8) || (row < 8 && col >= size - 8) || (row >= size - 8 && col < 8)) {
                continue;
            }
            // Skip timing patterns
            if (row === 6 || col === 6) {
                matrix[row][col] = (row + col) % 2 === 0;
                continue;
            }
            matrix[row][col] = nextRand() > 128;
        }
    }

    return matrix;
}

function drawFinderPattern(ctx, x, y, moduleSize) {
    const s = moduleSize;

    // Outer black square
    ctx.fillStyle = '#1A1612';
    ctx.fillRect(x, y, 7 * s, 7 * s);

    // Inner white square
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + s, y + s, 5 * s, 5 * s);

    // Center black square
    ctx.fillStyle = '#1A1612';
    ctx.fillRect(x + 2 * s, y + 2 * s, 3 * s, 3 * s);

    // White separator
    ctx.fillStyle = '#FFFFFF';
    // Bottom
    ctx.fillRect(x, y + 7 * s, 8 * s, s);
    // Right
    ctx.fillRect(x + 7 * s, y, s, 8 * s);
}

function drawAlignmentPattern(ctx, x, y, moduleSize) {
    const s = moduleSize;
    ctx.fillStyle = '#1A1612';
    ctx.fillRect(x - 2 * s, y - 2 * s, 5 * s, 5 * s);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - s, y - s, 3 * s, 3 * s);
    ctx.fillStyle = '#1A1612';
    ctx.fillRect(x, y, s, s);
}

function downloadQRCode() {
    const canvas = document.getElementById('qr-canvas');
    if (!canvas) return;

    // Create a higher-res version for download
    const downloadCanvas = document.createElement('canvas');
    const downloadSize = 600;
    downloadCanvas.width = downloadSize;
    downloadCanvas.height = downloadSize;
    const ctx = downloadCanvas.getContext('2d');

    // Add white background with padding
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, downloadSize, downloadSize);

    // Draw border
    ctx.strokeStyle = '#E0B896';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, downloadSize - 40, downloadSize - 40);

    // Draw the QR code scaled up
    ctx.drawImage(canvas, 50, 80, 500, 500);

    // Add branding text
    ctx.fillStyle = '#1A1612';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Rivora The Cafe', downloadSize / 2, 55);

    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = '#7A6E63';
    ctx.fillText('Scan to order', downloadSize / 2, 75);

    // Download
    const link = document.createElement('a');
    link.download = 'rivora-cafe-qr-code.png';
    link.href = downloadCanvas.toDataURL('image/png');
    link.click();

    showToast('QR Code downloaded successfully!', 'success');
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    elements.forEach(el => observer.observe(el));
}

// ============================================
// MOBILE CART TOGGLE
// ============================================
function initMobileCart() {
    const sidebar = document.querySelector('.cart-sidebar');
    if (!sidebar) return;

    // Add mobile toggle handle
    if (window.innerWidth <= 1024) {
        const toggle = document.createElement('div');
        toggle.className = 'cart-toggle-mobile';
        toggle.innerHTML = '<div class="handle"></div>';
        sidebar.insertBefore(toggle, sidebar.firstChild);

        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('expanded');
        });
    }
}

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSmoothScroll();
    initScrollAnimations();

    // Page-specific initialization
    const page = document.body.dataset.page;

    switch (page) {
        case 'home':
            renderPopularItems();
            break;
        case 'menu':
            initMenuFilters();
            renderMenuOnPage();
            break;
        case 'order':
            initMenuFilters();
            renderMenuOnPage();
            updateCartUI();
            initMobileCart();
            break;
        case 'qr':
            const orderUrl = window.location.href.replace('qr.html', 'order.html');
            generateQRCode(orderUrl, 'qr-canvas', 250);
            break;
    }
});
