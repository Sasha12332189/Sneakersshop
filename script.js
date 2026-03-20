let cart = [];
let selectedProduct = null;

// 1. Принудительный скролл вверх
window.onbeforeunload = () => window.scrollTo(0, 0);
window.onload = () => setTimeout(() => window.scrollTo(0, 0), 0);

const products = [
    { name: "Nike Air Max", price: 150, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { name: "Adidas Forum", price: 120, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400" },
    { name: "Puma RS-X", price: 130, img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400" },
    { name: "New Balance 550", price: 140, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400" },
    { name: "Jordan 1 Retro", price: 200, img: "https://images.unsplash.com/photo-1597045566774-379767225ad1?w=400" },
    { name: "Nike Dunk Low", price: 110, img: "https://images.unsplash.com/photo-1512374382149-4332c6c021f5?w=400" },
    { name: "Yeezy Boost", price: 300, img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400" },
    { name: "Reebok Classic", price: 90, img: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400" },
    { name: "Vans Old Skool", price: 70, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400" },
    { name: "Converse All Star", price: 65, img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400" }
];

// 2. УНИВЕРСАЛЬНАЯ ФУНКЦИЯ ЗАКРЫТИЯ (Теперь она точно сработает)
window.closeModal = function(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.remove('show');
    // Ждем 400мс (анимация в CSS) и ПОЛНОСТЬЮ выключаем display
    setTimeout(() => {
        modal.style.display = 'none';
    }, 400);
};

// Синоним для старых вызовов
window.closeCart = () => window.closeModal('cart-modal');

// 3. ОТКРЫТИЕ
window.openModal = function(event, name, price, index) {
    selectedProduct = { name, price, index };
    const modal = document.getElementById('modal-overlay');
    const text = document.getElementById('modal-text');
    if (text) text.innerText = `Добавить ${name} за ${price}$?`;
    
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
};

// 4. ПОДТВЕРЖДЕНИЕ
window.confirmOrder = function() {
    const size = document.getElementById('size-select')?.value || "US 10";
    if (selectedProduct) {
        cart.push({ ...selectedProduct, size });
        document.getElementById('cart-count').innerText = cart.length;
        
        window.closeModal('modal-overlay'); // Закрываем через нашу функцию

        const btn = document.getElementById(`btn-${selectedProduct.index}`);
        if (btn) {
            btn.innerText = "В корзине";
            btn.disabled = true;
            btn.style.opacity = "0.5";
        }
        selectedProduct = null;
    }
};

// 5. КОРЗИНА
window.showCart = function() {
    const modal = document.getElementById('cart-modal');
    const list = document.getElementById('cart-items-list');
    const total = document.getElementById('total-price');
    
    list.innerHTML = cart.length ? cart.map(item => `
        <li><span>${item.name} (Size: ${item.size})</span><span>${item.price}$</span></li>
    `).join('') : '<li>Корзина пуста</li>';
    
    total.innerText = `Итого: ${cart.reduce((s, i) => s + i.price, 0)}$`;

    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
};

// 6. ПОИСК И СКРОЛЛ
window.filterProducts = function() {
    const query = document.getElementById('product-search').value.toLowerCase();
    document.querySelectorAll('.card').forEach(card => {
        const title = card.querySelector('h2').innerText.toLowerCase();
        if (title.includes(query)) {
            card.style.display = "flex";
            setTimeout(() => { card.style.opacity = "1"; card.style.transform = "scale(1)"; }, 10);
        } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.95)";
            setTimeout(() => { if(card.style.opacity === "0") card.style.display = "none"; }, 400);
        }
    });
};

const drawCards = () => {
    const catalog = document.getElementById('catalog');
    if (!catalog) return;
    catalog.innerHTML = products.map((item, index) => `
        <div class="card">
            <img src="${item.img}">
            <h2>${item.name}</h2>
            <div class="price">${item.price}$</div>
            <button id="btn-${index}" onclick="openModal(event, '${item.name}', ${item.price}, ${index})">Купить</button>
        </div>
    `).join('');
};

const revealOnScroll = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.card').forEach(c => observer.observe(c));
};

drawCards();
setTimeout(revealOnScroll, 100);

// --- ВОТ ЭТО ИСПРАВИТ ВСЁ (Авто-привязка) ---
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('close-btn') || e.target.id === 'modal-overlay') {
        window.closeModal('modal-overlay');
        window.closeModal('cart-modal');
    }
});