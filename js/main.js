// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar Swipers
    initializeSwipers();
    
    // Inicializar carrito
    initializeCart();
    
    // Cargar productos
    loadProducts();
    
    // Configurar event listeners
    setupEventListeners();
});

// Inicializar Swipers
function initializeSwipers() {
    // Hero Swiper
    const heroSwiper = new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        allowTouchMove: false,
        simulateTouch: false,
        pagination: {
            el: '.heroSwiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.heroSwiper .swiper-button-next',
            prevEl: '.heroSwiper .swiper-button-prev',
        },
    });

    // About Swiper
    const aboutSwiper = new Swiper('.aboutSwiper', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        effect: 'coverflow',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        allowTouchMove: true,
        simulateTouch: true,
        pagination: {
            el: '.aboutSwiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.aboutSwiper .swiper-button-next',
            prevEl: '.aboutSwiper .swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 1,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 1,
                spaceBetween: 40,
            },
        },
    });

    // Inicializar Slick Carousel para testimonios
    $('.testimonials-slick').slick({
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 6000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            }
        ]
    });
}

// Carrito de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function initializeCart() {
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Actualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Actualizar items del carrito
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Tu carrito está vacío</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <button class="btn btn-sm btn-danger" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    cartTotal.textContent = total.toFixed(2);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    
    // Mostrar notificación
    Swal.fire({
        icon: 'success',
        title: '¡Producto agregado!',
        text: `${product.name} se ha agregado al carrito`,
        timer: 2000,
        showConfirmButton: false,
        position: 'top-end',
        toast: true
    });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
}

// Productos
const products = [
    {
        id: 'prod1',
        name: 'Camiseta Básica Blanca',
        price: 29.99,
        image: 'img/pexels-solliefoto-298863.jpg',
        category: 'camisetas',
        badge: 'Nuevo',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['blanco', 'negro', 'gris']
    },
    {
        id: 'prod2',
        name: 'Jeans Clásicos',
        price: 79.99,
        image: 'img/brunette-woman-black-hat-short-jeans-isolated.jpg',
        category: 'pantalones',
        badge: 'Popular',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['azul', 'negro', 'gris']
    },
    {
        id: 'prod3',
        name: 'Sudadera con Capucha',
        price: 59.99,
        originalPrice: 89.99,
        image: 'img/cheerful-girl-white-pants-purple-hoodie-takes-off-sunglasses-smiles-widely.jpg',
        category: 'camisetas',
        badge: '-33%',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['negro', 'gris', 'azul', 'rosa']
    },
    {
        id: 'prod4',
        name: 'Vestido de Verano',
        price: 49.99,
        image: 'img/laughing-tanned-woman-black-sunglasses-standing-claret-space.jpg',
        category: 'vestidos',
        badge: 'Tendencia',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['rojo', 'azul', 'blanco', 'rosa']
    },
    {
        id: 'prod5',
        name: 'Suéter de Lana',
        price: 69.99,
        image: 'img/sweater-428616_1280.jpg',
        category: 'camisetas',
        badge: 'Calidad',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['beige', 'gris', 'blanco']
    },
    {
        id: 'prod6',
        name: 'Conjunto Deportivo',
        price: 89.99,
        image: 'img/young-beautiful-hipster-bad-girl-trendy-red-summer-red-hoodie-earring-her-nose-sexy-carefree-woman-posing-studio-gray-background-wig-hot-model-licking-round-sugar-candy.jpg',
        category: 'deportivo',
        badge: 'Nuevo',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['negro', 'azul', 'rojo', 'gris']
    },
    {
        id: 'prod7',
        name: 'Chaqueta de Mezclilla',
        price: 99.99,
        originalPrice: 149.99,
        image: 'img/portrait-young-teenage-girl-with-sunglasses-jean-jacket.jpg',
        category: 'chaquetas',
        badge: '-33%',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['azul', 'negro', 'blanco']
    },
    {
        id: 'prod8',
        name: 'Blusa Elegante',
        price: 39.99,
        image: 'img/woman-picking-outfit-holding-two-shirts-choosing.jpg',
        category: 'camisetas',
        badge: 'Elegante',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['blanco', 'beige', 'rosa', 'azul']
    }
];

function loadProducts(filter = 'todos', sort = 'default', sizeFilter = '', colorFilter = '') {
    const productsGrid = document.getElementById('products-grid');
    
    // Filtrar productos
    let filteredProducts = products;
    
    // Filtrar por categoría
    if (filter !== 'todos') {
        filteredProducts = filteredProducts.filter(p => p.category === filter);
    }
    
    // Filtrar por talla
    if (sizeFilter) {
        filteredProducts = filteredProducts.filter(p => p.sizes.includes(sizeFilter));
    }
    
    // Filtrar por color
    if (colorFilter) {
        filteredProducts = filteredProducts.filter(p => p.colors.includes(colorFilter));
    }
    
    // Ordenar productos
    switch(sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    // Generar HTML
    let productsHTML = '';
    
    if (filteredProducts.length === 0) {
        productsHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No se encontraron productos</h4>
                <p class="text-muted">Intenta con otros filtros</p>
            </div>
        `;
    } else {
        filteredProducts.forEach((product, index) => {
            const originalPriceHTML = product.originalPrice 
                ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` 
                : '';
            
            // Generar opciones de tallas
            const sizeOptions = product.sizes.map(size => 
                `<option value="${size}">${size}</option>`
            ).join('');
            
            // Generar opciones de colores
            const colorOptions = product.colors.map(color => 
                `<option value="${color}">${color.charAt(0).toUpperCase() + color.slice(1)}</option>`
            ).join('');
            
            productsHTML += `
                <div class="col-md-6 col-lg-4 col-xl-3 mb-4">
                    <div class="product-card animate__animated animate__fadeInUp" style="animation-delay: ${index * 0.1}s">
                        <div class="product-image">
                            <img src="${product.image}" alt="${product.name}">
                            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                            <div class="product-overlay">
                                <div class="product-actions">
                                    <button class="btn btn-light btn-sm" onclick="quickView('${product.id}')">
                                        <i class="fas fa-eye"></i> Vista Rápida
                                    </button>
                                    <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">
                                        <i class="fas fa-shopping-cart"></i> Agregar
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="product-info">
                            <h3 class="product-title">${product.name}</h3>
                            <div class="product-price">
                                $${product.price.toFixed(2)}
                                ${originalPriceHTML}
                            </div>
                            <div class="product-options mb-3">
                                <select class="form-select form-select-sm mb-2" id="size-${product.id}">
                                    <option value="">Talla</option>
                                    ${sizeOptions}
                                </select>
                                <select class="form-select form-select-sm" id="color-${product.id}">
                                    <option value="">Color</option>
                                    ${colorOptions}
                                </select>
                            </div>
                            <div class="product-rating">
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star-half-alt text-warning"></i>
                                <span class="text-muted">(4.5)</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    }
    
    productsGrid.innerHTML = productsHTML;
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    Swal.fire({
        title: product.name,
        html: `
            <img src="${product.image}" alt="${product.name}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 20px;">
            <p class="h3 text-primary">$${product.price.toFixed(2)}</p>
            <p>${product.description || 'Producto de alta calidad con el mejor diseño y materiales.'}</p>
        `,
        confirmButtonText: 'Agregar al Carrito',
        showCancelButton: true,
        cancelButtonText: 'Cerrar'
    }).then((result) => {
        if (result.isConfirmed) {
            addToCart(productId);
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Botón del carrito
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
            cartModal.show();
        });
    }
    
    // Botón de checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Carrito Vacío',
                    text: 'Agrega productos antes de proceder al pago'
                });
                return;
            }
            
            Swal.fire({
                icon: 'success',
                title: '¡Pedido Procesado!',
                text: 'Tu pedido ha sido procesado exitosamente',
                timer: 3000,
                showConfirmButton: false
            });
            
            clearCart();
            bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
        });
    }
    
    // Filtros de productos
    const categoryFilter = document.getElementById('category-filter');
    const sizeFilter = document.getElementById('size-filter');
    const colorFilter = document.getElementById('color-filter');
    const sortSelect = document.getElementById('sort-select');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    // Función para aplicar todos los filtros
    function applyAllFilters() {
        const category = categoryFilter ? categoryFilter.value : 'todos';
        const size = sizeFilter ? sizeFilter.value : '';
        const color = colorFilter ? colorFilter.value : '';
        const sort = sortSelect ? sortSelect.value : 'default';
        
        loadProducts(category, sort, size, color);
    }
    
    // Event listener para filtro de categoría
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyAllFilters);
    }
    
    // Event listener para filtro de talla
    if (sizeFilter) {
        sizeFilter.addEventListener('change', applyAllFilters);
    }
    
    // Event listener para filtro de color
    if (colorFilter) {
        colorFilter.addEventListener('change', applyAllFilters);
    }
    
    // Event listener para ordenamiento
    if (sortSelect) {
        sortSelect.addEventListener('change', applyAllFilters);
    }
    
    // Event listener para limpiar filtros
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Resetear todos los filtros
            if (categoryFilter) categoryFilter.value = 'todos';
            if (sizeFilter) sizeFilter.value = '';
            if (colorFilter) colorFilter.value = '';
            if (sortSelect) sortSelect.value = 'default';
            
            applyAllFilters();
        });
    }
    
    // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            Swal.fire({
                icon: 'success',
                title: '¡Mensaje Enviado!',
                text: 'Nos pondremos en contacto contigo pronto',
                timer: 3000,
                showConfirmButton: false
            });
            
            this.reset();
        });
    }
    
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Efecto parallax en el hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animación del navbar al hacer scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 62, 80, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--dark-color) 100%)';
    }
});

// Funciones auxiliares
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Contador animado
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Lazy loading para imágenes
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', lazyLoadImages);
