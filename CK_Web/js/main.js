const cart = [];

const productData = {
    '1': {
        id: '1',
        slug: 'oolong',
        name: 'Trà Oolong Sấy Lạnh',
        price: 120000,
        image: 'img/Trà oolong.jpg',
        description: 'Trà Oolong được chọn lọc từ những búp trà tươi, sấy khô nhẹ nhàng để lưu giữ hương thơm tự nhiên và vị ngọt hậu.',
        meta: 'Hộp 100g — Bảo quản: nơi khô ráo, tránh ánh nắng trực tiếp',
        features: ['Loại trà: Oolong nguyên chất', 'Trọng lượng: 100g', 'Thành phần: Lá trà thiên nhiên'],
        brew: ['Đun nước đến 75-85°C', 'Cho lá trà 2-3g vào tách', 'Ngâm 3-5 phút rồi thưởng thức']
    },
    '2': {
        id: '2',
        slug: 'green',
        name: 'Trà Xanh Sấy',
        price: 90000,
        image: 'img/trà xanh.jpg',
        description: 'Trà xanh nguyên chất, giàu chất chống oxy hóa, giúp tỉnh táo và tốt cho sức khỏe.',
        meta: 'Gói 100g — Bảo quản: nơi khô ráo',
        features: ['Loại trà: Trà xanh', 'Trọng lượng: 100g', 'Nguồn gốc: Vườn trà địa phương'],
        brew: ['Nhiệt độ nước 70-80°C', 'Ngâm 2-3 phút', 'Thưởng thức khi ấm']
    },
    '3': {
        id: '3',
        slug: 'chamomile',
        name: 'Trà Hoa Cúc',
        price: 75000,
        image: 'img/trà hoa cúc.jpg',
        description: 'Trà hoa cúc thanh mát, giúp giảm căng thẳng và hỗ trợ giấc ngủ.',
        meta: 'Gói 50g — Bảo quản: nơi khô ráo',
        features: ['Loại trà: Hoa cúc', 'Trọng lượng: 50g', 'Không chứa phụ gia'],
        brew: ['Đun nước sôi 90°C', 'Ngâm 3-5 phút', 'Có thể thêm mật ong']
    },
    '4': {
        id: '4',
        slug: 'orange',
        name: 'Trà Hương Cam',
        price: 85000,
        image: 'img/trà hương cam.jpg',
        description: 'Kết hợp trà và hương cam tự nhiên, mang lại vị tươi mát và sảng khoái.',
        meta: 'Gói 100g',
        features: ['Hương vị: Cam tự nhiên', 'Trọng lượng: 100g'],
        brew: ['Nhiệt độ 80°C', 'Ngâm 3 phút', 'Thưởng thức nóng hoặc lạnh']
    },
    '5': {
        id: '5',
        slug: 'herbal',
        name: 'Trà Thảo Mộc',
        price: 95000,
        image: 'img/trà thảo mộc.jpg',
        description: 'Hỗn hợp thảo mộc tự nhiên, dễ chịu và tốt cho sức khỏe.',
        meta: 'Gói 80g',
        features: ['Thảo mộc tự nhiên', 'Hỗ trợ tiêu hóa'],
        brew: ['Nước sôi 90°C', 'Ngâm 4-6 phút']
    },
    '6': {
        id: '6',
        slug: 'ginger',
        name: 'Trà Gừng Sấy',
        price: 80000,
        image: 'img/trà gừng.jpg',
        description: 'Gừng sấy khô thơm ấm, tốt cho hệ tiêu hóa và giữ ấm cơ thể.',
        meta: 'Gói 70g',
        features: ['Gừng sấy tự nhiên', 'Tốt cho tiêu hóa'],
        brew: ['Nước sôi 95°C', 'Ngâm 3-5 phút']
    }
};

function initCart() {
    const savedCart = localStorage.getItem('ckteaCart');
    if (savedCart) {
        cart.splice(0, cart.length, ...JSON.parse(savedCart));
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('ckteaCart', JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
    const product = productData[productId];
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Đã thêm sản phẩm vào giỏ hàng');
}

function removeFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
    }
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartUI();
        }
    }
}

function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket" style="font-size: 48px; color: #ddd; margin-bottom: 15px;"></i>
                <p>Giỏ hàng của bạn đang trống</p>
            </div>`;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const product = productData[item.id];
            const imgSrc = product ? product.image : '';
            return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${imgSrc}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString('vi-VN')}₫</div>
                    <div class="cart-item-actions">
                        <div class="cart-item-qty">
                            <button class="qty-btn-cart" data-product="${item.id}" data-action="decrease">-</button>
                            <span class="qty-number">${item.quantity}</span>
                            <button class="qty-btn-cart" data-product="${item.id}" data-action="increase">+</button>
                        </div>
                        <button class="remove-btn" data-product="${item.id}" data-action="remove" title="Xóa">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
            `;
        }).join('');
        document.querySelectorAll('.qty-btn-cart, .remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.dataset.product;
                const action = this.dataset.action;
                const item = cart.find(i => i.id === productId);

                if (action === 'increase') {
                    updateQuantity(productId, item.quantity + 1);
                } else if (action === 'decrease') {
                    updateQuantity(productId, item.quantity - 1);
                } else if (action === 'remove') {
                    removeFromCart(productId);
                }
            });
        });
    }
    const total = calculateTotal();
    cartTotal.textContent = total.toLocaleString('vi-VN') + '₫';
}

function formatCurrency(value) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(value);
}

function showNotification(message) {
    console.log(message);
}

document.addEventListener('DOMContentLoaded', function() {
  const mainImage = document.querySelector('.main-image');
    const imageModal = document.getElementById('imageModal');
    const zoomedImage = document.getElementById('zoomedImage');
    const closeModal = document.getElementById('closeModal');

    if (mainImage && imageModal && zoomedImage && closeModal) {
        mainImage.addEventListener('click', function() {
            zoomedImage.src = this.src;
            imageModal.classList.add('active');
        });

        closeModal.addEventListener('click', function() {
            imageModal.classList.remove('active');
        });

        imageModal.addEventListener('click', function(e) {
            if (e.target === imageModal) {
                imageModal.classList.remove('active');
            }
        });
    }
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.closest('.add-to-cart')) {
                return; 
            }
            const detailLink = this.querySelector('h3 a');
            if (detailLink) {
                window.location.href = detailLink.href;
            }
        });
    });
    initCart();

    const cartToggle = document.getElementById('cartToggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartBackdrop = document.getElementById('cartBackdrop');

    if (cartToggle) {
        cartToggle.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            cartBackdrop.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            cartBackdrop.classList.remove('active');
        });
    }

    if (cartBackdrop) {
        cartBackdrop.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            cartBackdrop.classList.remove('active');
        });
    }

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.product;
            let quantity = 1;

            const quantityInput = document.getElementById('quantity');
            if (quantityInput) {
                quantity = parseInt(quantityInput.value) || 1;
            }

            addToCart(productId, quantity);
        });
    });

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    if (navMenu) {
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.classList.remove('active');
                }
            });
        });
    }

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput.value.trim()) {
                console.log('Searching for:', searchInput.value);
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                console.log('Searching for:', searchInput.value);
            }
        });
    }

    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        document.getElementById('decreaseQty')?.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });

        document.getElementById('increaseQty')?.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            quantityInput.value = value + 1;
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameValue = document.getElementById('name').value;
            const messageValue = document.getElementById('message').value;

            const hasNumber = /\d/;
            if (hasNumber.test(nameValue)) {
                alert('Lỗi: Họ và tên không được chứa ký tự số!');
                document.getElementById('name').focus();
                return;
            }

            if (messageValue.trim().length < 20) {
                alert('Lỗi: Nội dung liên hệ phải có ít nhất 20 ký tự!');
                document.getElementById('message').focus();
                return;
            }

            console.log('Form submitted');
            alert('Cảm ơn bạn đã gửi thông tin. Chúng tôi sẽ liên hệ lại sớm nhất!');
            contactForm.reset();
        });
    }

    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                alert('Chuyển đến trang thanh toán');
            } else {
                alert('Giỏ hàng của bạn trống');
            }
        });
    }
});

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (href === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

function populateProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const idOrSlug = params.get('id');
    if (!idOrSlug) return;

    let product = productData[idOrSlug];
    if (!product) {
        product = Object.values(productData).find(p => p.slug === idOrSlug || p.id === idOrSlug);
    }
    if (!product) return;

    const titleEl = document.querySelector('.product-details h1');
    if (titleEl) titleEl.textContent = product.name;

    const metaEl = document.querySelector('.product-meta');
    if (metaEl) metaEl.textContent = product.meta || '';

    const priceEl = document.querySelector('.product-price-large');
    if (priceEl) priceEl.textContent = product.price.toLocaleString('vi-VN') + '₫';

    const descEl = document.querySelector('.product-description');
    if (descEl) descEl.textContent = product.description || '';

    const imgEl = document.querySelector('.main-image');
    if (imgEl && product.image) imgEl.src = product.image;

    const addBtn = document.querySelector('.product-options .add-to-cart');
    if (addBtn) addBtn.dataset.product = product.id;

    const infoBoxes = document.querySelectorAll('.product-info-box');
    if (infoBoxes[0]) {
        infoBoxes[0].innerHTML = '<h3>Chi Tiết Sản Phẩm</h3><ul>' + (product.features || []).map(f => `<li>${f}</li>`).join('') + '</ul>';
    }
    if (infoBoxes[1]) {
        infoBoxes[1].innerHTML = '<h3>Hướng Dẫn Pha Trà</h3><ol>' + (product.brew || []).map(s => `<li>${s}</li>`).join('') + '</ol>';
    }

    document.querySelectorAll('.related-products a').forEach(a => {
        const text = a.textContent.trim();
        const related = Object.values(productData).find(p => p.name === text);
        if (related) {
            a.setAttribute('href', `product_detail.html?id=${related.id}`);
        }
    });
}

document.addEventListener('DOMContentLoaded', populateProductDetail);

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #2E8B57;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-size: 15px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
    }, 2500);
    setTimeout(() => {
        toast.remove();
    }, 2800);
}
