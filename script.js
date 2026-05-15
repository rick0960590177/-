// Product Data
const products = [
    {
        id: 1,
        name: '嚴選深焙黑咖啡',
        description: '帶有濃郁黑巧克力與烘烤堅果香氣，口感醇厚，餘韻悠長。',
        details: '<strong>產地：</strong>哥倫比亞、巴西<br><br><strong>處理法：</strong>水洗<br><br><strong>烘焙度：</strong>深焙<br><br><strong>風味筆記：</strong>黑巧克力、焦糖、烤榛果。<br><br>這款咖啡經過我們烘豆師精心調配與烘焙，特別適合在早晨喚醒您的感官，醇厚的口感搭配牛奶製作拿鐵也相當對味。',
        price: 320,
        image: 'images/beans.png'
    },
    {
        id: 2,
        name: '職人手沖系列',
        description: '精選單品咖啡豆，明亮酸質搭配花果香氣，層次豐富分明。',
        details: '<strong>產地：</strong>衣索比亞 耶加雪菲<br><br><strong>處理法：</strong>日曬<br><br><strong>烘焙度：</strong>淺中焙<br><br><strong>風味筆記：</strong>茉莉花香、藍莓、檸檬紅茶。<br><br>手沖咖啡愛好者的首選，明亮輕盈的果酸與優雅的花香交織，建議使用 90°C 水溫，以 1:15 的粉水比進行沖煮。',
        price: 450,
        image: 'images/pourover.png'
    },
    {
        id: 3,
        name: '經典義式濃縮',
        description: '完美的金黃色 Crema，風味濃烈，適合做成拿鐵或直接品飲。',
        details: '<strong>產地：</strong>綜合配方豆 (非洲、中南美洲)<br><br><strong>處理法：</strong>多種處理法混合<br><br><strong>烘焙度：</strong>中深焙<br><br><strong>風味筆記：</strong>堅果、黑糖、可可。<br><br>萃取時能產生極致豐厚的金黃色 Crema，優異的醇厚度與絕佳的平衡感，是製作各式義式咖啡（如卡布奇諾、拿鐵）的最佳靈魂基底。',
        price: 280,
        image: 'images/espresso.png'
    },
    {
        id: 4,
        name: '日常浸泡式咖啡包',
        description: '如茶包般輕鬆沖泡，適合早晨快速來一杯，帶來溫潤順口的醇厚風味。',
        details: '<strong>產地：</strong>瓜地馬拉<br><br><strong>處理法：</strong>水洗<br><br><strong>烘焙度：</strong>中焙<br><br><strong>風味筆記：</strong>核桃、太妃糖、柑橘。<br><br>浸泡式咖啡（Steep Bag Coffee）類似茶包原理，讓咖啡粉在水中緩慢釋放風味。針對 10克 咖啡包，依 1:30 比例建議添加 300ml 的水。<br><br><strong>♨️ 熱泡教學</strong><br>• 置入咖啡包：將 10g 咖啡包放入杯中。<br>• 注入熱水：倒入約 300ml 的熱水（建議溫度 90-95°C）。<br>• 萃取與攪拌：靜置約 1 分鐘後可輕柔攪拌或晃動，幫助均勻萃取。<br>• 完成：浸泡 2-4 分鐘（依個人口味濃度決定）後取出咖啡包即可。<br><br><strong>❄️ 冷萃教學</strong><br>• 置入容器：將咖啡包放入可密封的瓶子。<br>• 注入冷水：倒入 300ml 常溫水或冰水。<br>• 低溫浸泡：密封後放入冰箱冷藏 8-12 小時。<br>• 取出：飲用前取出咖啡包。冷萃口感通常較甘甜、低酸度。',
        price: 300,
        image: 'images/steepbag.png'
    },
    {
        id: 5,
        name: '專注型咖啡包',
        description: '特別提升咖啡因與香氣層次，為您的深度工作與學習提供滿滿能量。',
        details: '<strong>產地：</strong>非洲及中南美洲精選<br><br><strong>烘焙度：</strong>特殊中深焙<br><br><strong>風味筆記：</strong>黑莓、黑巧克力、香料。<br><br>我們運用獨家烘焙曲線，在保留最多提神物質（咖啡因）的同時，兼顧了絕佳的風味與香氣，是您熬夜加班、深度學習的最佳良伴。<br><br>浸泡式咖啡（Steep Bag Coffee）類似茶包原理，讓咖啡粉在水中緩慢釋放風味。針對 10克 咖啡包，依 1:30 比例建議添加 300ml 的水。<br><br><strong>♨️ 熱泡教學</strong><br>• 置入咖啡包：將 10g 咖啡包放入杯中。<br>• 注入熱水：倒入約 300ml 的熱水（建議溫度 90-95°C）。<br>• 萃取與攪拌：靜置約 1 分鐘後可輕柔攪拌或晃動，幫助均勻萃取。<br>• 完成：浸泡 2-4 分鐘（依個人口味濃度決定）後取出咖啡包即可。<br><br><strong>❄️ 冷萃教學</strong><br>• 置入容器：將咖啡包放入可密封的瓶子。<br>• 注入冷水：倒入 300ml 常溫水或冰水。<br>• 低溫浸泡：密封後放入冰箱冷藏 8-12 小時。<br>• 取出：飲用前取出咖啡包。冷萃口感通常較甘甜、低酸度。',
        price: 350,
        image: 'images/focusbag.png'
    }
];

// Remove loader when page is fully loaded
window.addEventListener('load', () => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 800);
    }
});

// Mobile Menu Logic
function toggleMobileMenu() {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('menu-open');
}

function closeMobileMenu() {
    const navbar = document.querySelector('.navbar');
    navbar.classList.remove('menu-open');
}

// Shopping Cart State
let cart = [];

// Set categories
products.forEach(p => {
    p.category = p.id <= 3 ? 'beans' : 'drip';
});

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    initScrollReveal();
});

// Category Filter Function
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Render
    renderProducts(category);
}

// Scroll Reveal Initialization
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => observer.observe(reveal));
}

// Render Products to DOM
function renderProducts(category = 'all') {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card reveal';
        card.style.transitionDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openProductModal(${product.id})" style="cursor:pointer;" title="查看詳細內容">
            <div class="product-info">
                <h3 onclick="openProductModal(${product.id})" style="cursor:pointer; display:inline-block;" title="查看詳細內容" class="product-title-hover">${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-bottom">
                    <span class="price">$${product.price}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">加入購物車</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
        
        // Trigger reveal for dynamically added cards
        setTimeout(() => card.classList.add('active'), 50);
    });
}

// Modal Functions
let currentModalQty = 1;

function updateModalQtyDisplay() {
    const qtyDisplay = document.getElementById('modalQtyDisplay');
    if (qtyDisplay) qtyDisplay.textContent = currentModalQty;
}

function increaseModalQty() {
    currentModalQty++;
    updateModalQtyDisplay();
}

function decreaseModalQty() {
    if (currentModalQty > 1) {
        currentModalQty--;
        updateModalQtyDisplay();
    }
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentModalQty = 1; // Reset quantity when opening
    updateModalQtyDisplay();

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = '$' + product.price;
    document.getElementById('modalDetails').innerHTML = product.details || product.description;

    const addBtn = document.getElementById('modalAddBtn');
    addBtn.onclick = function () {
        addToCart(product.id, currentModalQty);
        closeProductModal();
    };

    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeProductModal(event) {
    if (event && event.target.id !== 'productModal' && !event.target.classList.contains('modal-close')) return;
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Toggle Cart Overlay
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    overlay.classList.toggle('active');
    if (overlay.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeCart(event) {
    // Only close if clicking on the overlay background
    if (event.target.id === 'cartOverlay') {
        toggleCart();
    }
}

// Cart Functions
function addToCart(productId, qty = 1) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }

    updateCartUI();

    // Show Toast
    showToast(`已將 ${qty} 份 ${product.name} 加入購物車`, 'success');
}

function updateQuantity(productId, delta) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotal = document.getElementById('cartTotal');

    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">您的購物車是空的</div>';
        cartTotal.textContent = '$0';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let totalAmount = 0;

    cart.forEach(item => {
        totalAmount += item.price * item.quantity;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <div class="item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span style="margin-left:auto; color: var(--primary)">$${item.price * item.quantity}</span>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    cartTotal.textContent = '$' + totalAmount;

    // Update Shipping Progress
    const shippingText = document.getElementById('shippingText');
    const shippingBar = document.getElementById('shippingBar');
    if (shippingText && shippingBar) {
        const threshold = 1500;
        if (totalAmount === 0) {
            shippingText.textContent = `消費滿 $${threshold} 即可享有免運費`;
            shippingText.className = 'shipping-text';
            shippingBar.style.width = '0%';
            shippingBar.className = 'shipping-bar-fill';
        } else if (totalAmount >= threshold) {
            shippingText.textContent = '🎉 已達免運門檻！';
            shippingText.className = 'shipping-text success';
            shippingBar.style.width = '100%';
            shippingBar.className = 'shipping-bar-fill success';
        } else {
            const diff = threshold - totalAmount;
            shippingText.textContent = `再消費 $${diff} 即可享有免運費`;
            shippingText.className = 'shipping-text';
            const percentage = Math.min((totalAmount / threshold) * 100, 100);
            shippingBar.style.width = `${percentage}%`;
            shippingBar.className = 'shipping-bar-fill';
        }
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('購物車是空的！', 'error');
        return;
    }
    toggleCart(); // Close cart
    document.getElementById('checkoutModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal(event) {
    if (event && event.target.id !== 'checkoutModal' && !event.target.classList.contains('modal-close')) return;
    document.getElementById('checkoutModal').classList.remove('active');
    document.body.style.overflow = '';
}

async function submitOrder(event) {
    event.preventDefault();

    // 請將下方的 EMAIL 替換成您實際要接收訂單的電子信箱
    const RECEIVER_EMAIL = 'rick0960590177@gmail.com';

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;
    const submitBtn = document.getElementById('submitBtn');

    // 整理購物車內容
    let orderDetails = cart.map(item => `${item.name} x ${item.quantity} (單價: $${item.price})`).join('\n');
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const formData = {
        _subject: `新訂單通知來自：${name}`, // 信件主旨
        姓名: name,
        電話: phone,
        送貨地址: address,
        訂單內容: orderDetails,
        總金額: `$${totalAmount}`
    };

    try {
        submitBtn.textContent = '訂單傳送中...';
        submitBtn.disabled = true;

        const response = await fetch(`https://formsubmit.co/ajax/${RECEIVER_EMAIL}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            showToast(`感謝您的購買，${name}！您的訂單已送出。`, 'success');
            document.getElementById('checkoutForm').reset();
            cart = [];
            updateCartUI();
            closeCheckoutModal();
        } else {
            showToast('抱歉，訂單傳送失敗，請稍後再試。', 'error');
        }
    } catch (error) {
        showToast('發生錯誤，請檢查網路連線。', 'error');
    } finally {
        submitBtn.textContent = '確認結帳';
        submitBtn.disabled = false;
    }
}

// Toast System
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span style="font-size: 1.2rem;">${type === 'success' ? '✔️' : '❌'}</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Auth Modal Functions
function openAuthModal() {
    document.getElementById('authModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal(event) {
    if (event && event.target.id !== 'authModal' && !event.target.classList.contains('modal-close')) return;
    document.getElementById('authModal').classList.remove('active');
    document.body.style.overflow = '';
}

function switchAuthTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.auth-tab').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update forms
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.getElementById(tabName + 'Form').classList.add('active');
}

function updateNavAfterLogin(name) {
    const navBtn = document.querySelector('.nav-btn');
    if (navBtn) {
        navBtn.textContent = `歡迎, ${name}`;
        navBtn.onclick = null;
        navBtn.style.cursor = 'default';
        navBtn.style.borderColor = 'transparent';
        navBtn.style.color = 'var(--primary)';
    }
}

function submitLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    
    showToast(`登入成功！歡迎回來。`, 'success');
    
    document.getElementById('loginForm').reset();
    closeAuthModal();
    updateNavAfterLogin(email.split('@')[0]);
}

function submitRegister(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value;
    
    showToast(`註冊成功！歡迎加入 HK 咖啡，${name}。`, 'success');
    
    document.getElementById('registerForm').reset();
    closeAuthModal();
    updateNavAfterLogin(name);
}

// FAQ Accordion
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// AI Chatbot Logic
let isAiChatOpen = false;
let hasAiGreeted = false;

function toggleAiChat() {
    const chatWindow = document.getElementById('aiChatWindow');
    isAiChatOpen = !isAiChatOpen;
    
    if (isAiChatOpen) {
        chatWindow.classList.add('active');
        if (!hasAiGreeted) {
            setTimeout(() => {
                const hour = new Date().getHours();
                let greeting = '您好！我是您的專屬虛擬咖啡師 ☕️。';
                let quickReplies = ['👉 想要提神', '👉 推薦我不酸的', '👉 手沖水溫怎麼設', '👉 什麼是單品豆'];
                
                if (hour >= 5 && hour < 12) {
                    greeting = '早安！☕ 需要一杯「專注型咖啡」來開啟一天的活力嗎？';
                    quickReplies = ['👉 想要提神', '👉 推薦我不酸的', '👉 拿鐵配方'];
                } else if (hour >= 12 && hour < 18) {
                    greeting = '午安！☀️ 下午茶時間，想來點帶有果香的手沖咖啡解解膩嗎？';
                    quickReplies = ['👉 推薦果香手沖', '👉 什麼是水洗豆', '👉 想要提神'];
                } else {
                    greeting = '晚安！🌙 這麼晚還在找咖啡，是要熬夜加班，還是找低負擔的風味呢？';
                    quickReplies = ['👉 熬夜必備', '👉 低負擔的', '👉 咖啡因知識'];
                }
                
                appendChatMessage(greeting, false, null, quickReplies);
                hasAiGreeted = true;
            }, 500);
        }
    } else {
        chatWindow.classList.remove('active');
    }
}

function appendChatMessage(text, isUser = false, recommendedProductId = null, quickReplies = []) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = isUser ? 'user-message' : 'ai-message';
    msgDiv.innerHTML = text.replace(/\n/g, '<br>');
    
    messagesContainer.appendChild(msgDiv);
    
    if (recommendedProductId) {
        const product = products.find(p => p.id === recommendedProductId);
        if (product) {
            const cardDiv = document.createElement('div');
            cardDiv.className = 'chat-product-card ai-message';
            cardDiv.style.padding = '0';
            cardDiv.style.background = 'var(--bg-dark)';
            cardDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}" onclick="openProductModal(${product.id})" style="cursor: pointer; transition: opacity 0.2s;" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1">
                <div class="chat-product-info">
                    <div class="chat-product-title" onclick="openProductModal(${product.id})" style="cursor: pointer;">${product.name}</div>
                    <div class="chat-product-price">$${product.price}</div>
                    <div style="display: flex; gap: 8px;">
                        <button class="chat-product-add" style="flex: 1; background: rgba(255,255,255,0.1); color: var(--text-main); border-color: transparent;" onclick="openProductModal(${product.id})">查看詳情</button>
                        <button class="chat-product-add" style="flex: 1;" onclick="addToCart(${product.id}, 1)">加入購物車</button>
                    </div>
                </div>
            `;
            messagesContainer.appendChild(cardDiv);
        }
    }
    
    if (quickReplies && quickReplies.length > 0) {
        const qrContainer = document.createElement('div');
        qrContainer.className = 'quick-replies';
        quickReplies.forEach(qr => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = qr;
            btn.onclick = () => {
                qrContainer.remove(); // Remove options after click
                document.getElementById('aiChatInput').value = qr.replace('👉 ', '');
                handleAiChatSubmit(new Event('submit'));
            };
            qrContainer.appendChild(btn);
        });
        messagesContainer.appendChild(qrContainer);
    }
    
    // Auto scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleAiChatSubmit(event) {
    event.preventDefault();
    const inputField = document.getElementById('aiChatInput');
    const userText = inputField.value.trim();
    if (!userText) return;
    
    // Display user message
    appendChatMessage(userText, true);
    inputField.value = '';
    
    // Simulate AI thinking delay
    setTimeout(() => {
        analyzeAndRespond(userText);
    }, 800);
}

// Helper to get random item from array
function getRandomResponse(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function analyzeAndRespond(text) {
    const lowerText = text.toLowerCase();
    
    // 負面關鍵字判斷
    const isNegative = lowerText.match(/不要|不喜歡|怕|討厭|不想|低負擔/);
    
    // --- 購物推薦邏輯 (支援負面判斷) ---
    if (isNegative) {
        if (lowerText.match(/酸/)) {
            const res = [
                '了解！既然您比較怕酸，我非常推薦這款「嚴選深焙黑咖啡」，它幾乎沒有酸味，而是充滿醇厚的黑巧克力與焦糖香氣哦！',
                '沒問題，不喜歡酸的話，深焙豆絕對是首選！推薦您這款深焙黑咖啡，口感扎實飽滿。'
            ];
            appendChatMessage(getRandomResponse(res), false, 1);
            return;
        }
        if (lowerText.match(/苦/)) {
            const res = [
                '不喜歡苦味的話，那您一定要試試這款「淺焙手沖咖啡豆」，風味像果茶一樣明亮清爽！',
                '怕苦的話，淺焙豆是最棒的選擇！這款來自耶加雪菲的豆子帶有花果香，完全不苦澀哦。'
            ];
            appendChatMessage(getRandomResponse(res), false, 2);
            return;
        }
    } else {
        // 正面推薦
        if (lowerText.match(/酸|果香|清爽|花香|淺焙/)) {
            const res = [
                '喜歡帶有果酸與花香的話，我強烈推薦這款來自耶加雪菲的淺焙豆，口感非常明亮清爽哦！',
                '果香愛好者必買！這款淺焙豆有著奔放的柑橘與莓果調性，非常順口。'
            ];
            appendChatMessage(getRandomResponse(res), false, 2);
            return;
        } 
        if (lowerText.match(/提神|熬夜|加班|精神|專注/)) {
            appendChatMessage('辛苦了！如果需要滿滿的能量來對抗疲勞，這款特調的「專注型咖啡包」絕對是您的最佳選擇。', false, 5);
            return;
        } 
        if (lowerText.match(/方便|辦公室|懶|快|浸泡|濾掛/)) {
            appendChatMessage('在辦公室想要快速喝到好咖啡嗎？像茶包一樣熱水一沖就好的「浸泡式咖啡包」最適合您了！', false, 4);
            return;
        } 
        if (lowerText.match(/拿鐵|牛奶|濃郁|義式/)) {
            appendChatMessage('想搭配牛奶做成拿鐵的話，這款有著豐厚 Crema 與可可香氣的義式濃縮配方豆，能和牛奶完美融合！', false, 3);
            return;
        } 
        if (lowerText.match(/苦|黑咖啡|醇厚|深焙/)) {
            appendChatMessage('喜歡成熟的醇厚苦味與焦糖香氣，這款深焙黑咖啡一定能滿足您挑剔的味蕾。', false, 1);
            return;
        }
    }
    
    // --- 專業知識引擎 ---
    if (lowerText.match(/水洗|日曬|處理法/)) {
        appendChatMessage('☕ 關於處理法：\n「水洗豆」風味通常乾淨清爽、酸質明亮，像是喝果茶；而「日曬豆」則保留了更多果膠，風味醇厚，帶有發酵果香哦！', false, null, ['👉 推薦水洗豆']);
        return;
    } 
    if (lowerText.match(/淺焙.*深焙|深焙.*淺焙|焙度|差別/)) {
        appendChatMessage('🔥 關於烘焙度：\n「淺焙」保留最多咖啡豆原有的花果香與果酸，口感輕盈；「深焙」則將糖分焦糖化，帶來濃郁的黑巧克力與堅果香氣。', false);
        return;
    }
    if (lowerText.match(/水溫|溫度|參數|怎麼沖|手沖/)) {
        const res = [
            '💧 沖煮小建議：\n一般手沖建議粉水比為 1:15。淺焙豆建議使用 90-93°C 熱水以完整萃取香氣；中深焙豆則建議降溫至 85-88°C，避免焦苦味！',
            '👨‍🍳 首席烘豆師的秘訣：\n水溫是手沖的關鍵！淺焙豆不怕燙 (90-93°C)，深焙豆怕燙 (85-88°C)，這樣才能沖出最棒的風味輪廓！'
        ];
        appendChatMessage(getRandomResponse(res), false);
        return;
    }
    if (lowerText.match(/咖啡因/)) {
        appendChatMessage('💡 咖啡因冷知識：\n其實「淺焙」咖啡豆的咖啡因含量會稍微比深焙多一點點哦！因為高溫烘焙時間較短，保留了較多咖啡因。', false);
        return;
    }
    if (lowerText.match(/養豆|新鮮|放幾天/)) {
        appendChatMessage('⏳ 關於「養豆」：\n建議淺焙豆「養豆」10-14 天，中深焙豆養豆 7-10 天，此時風味發展最為圓潤完整哦！', false);
        return;
    }
    if (lowerText.match(/粗細|刻度|磨豆/)) {
        appendChatMessage('⚙️ 磨豆粗細影響：\n「磨細」萃取慢容易苦；「磨粗」水流快容易酸。手沖通常建議使用如「二號砂糖」般的粗細！', false);
        return;
    }
    if (lowerText.match(/蜜處理|半水洗/)) {
        appendChatMessage('🍯 蜜處理法：\n這是一種介於水洗與日曬之間的處理法！保留黏黏的「果膠」直接乾燥，帶有類似蜂蜜的甜感。', false);
        return;
    }
    if (lowerText.match(/產區|非洲|中南美洲|衣索比亞|肯亞|哥倫比亞/)) {
        appendChatMessage('🌍 產區風味指南：\n「非洲產區 (如衣索比亞)」通常帶有奔放的花香、柑橘或莓果酸調。\n「中南美洲 (如哥倫比亞)」則以平衡的堅果、可可與焦糖風味為主。', false);
        return;
    }
    if (lowerText.match(/精品|sca|80分/)) {
        appendChatMessage('💎 什麼是精品咖啡？\n根據 SCA 的標準，在杯測評分中獲得「80分以上」的咖啡才能稱為精品咖啡。它們在每個環節都受到極高標準的控管！', false);
        return;
    }
    if (lowerText.match(/風味輪|flavor wheel|味道怎麼/)) {
        appendChatMessage('🎡 認識「咖啡風味輪」：\n從中心的基礎大類（如：果香、堅果、花香），向外延伸到具體風味（如藍莓、黑巧克力）。能幫您找尋隱藏在舌尖上的驚喜！', false);
        return;
    }
    if (lowerText.match(/義式.*壓力|萃取.*壓力|9.*bar|大氣壓/)) {
        appendChatMessage('⚙️ 關於義式萃取：\n標準萃取壓力約為 9 bar。強大的水壓能迅速乳化油脂 (Crema)，萃取出極致濃郁的精華！', false, null, ['👉 推薦拿鐵配方豆']);
        return;
    }
    if (lowerText.match(/單品|配方豆|soes/)) {
        appendChatMessage('🌱 單品豆 (Single Origin)：\n來自單一產區，喝最純粹的風土特色。\n「配方豆 (Blend)」則是烘豆師將不同豆種混合，追求穩定且平衡的層次感！', false);
        return;
    }

    // Default Fallback
    const fallbackRes = [
        '抱歉，我還在學習中 😅。您可以點擊下方的按鈕，或是問我關於「手沖水溫」、「怕酸」的問題哦！',
        '這個問題問倒我了！如果您正在找咖啡，不妨試試下方的快速選項：'
    ];
    appendChatMessage(getRandomResponse(fallbackRes), false, null, ['👉 怕酸推薦', '👉 怕苦推薦', '👉 想要提神']);
}