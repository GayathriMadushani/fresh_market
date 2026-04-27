// SRS 3.2: Product Data with local image paths and descriptions
const products = [
    { id: 1, name: "Organic Carrots", cat: "Vegetable", price: 1.00, desc: "Fresh farm carrots.", img: "images/Carrots.jpg.webp" },
    { id: 2, name: "Red Apples", cat: "Fruit", price: 2.00, desc: "Sweet and crisp apples.", img: "images/images.webp" },
    { id: 3, name: "Chocolate Cake", cat: "Cake", price: 15.00, desc: "Rich chocolate fudge.", img: "images/cake.jpeg" },
    { id: 4, name: "Butter Biscuits", cat: "Biscuit", price: 4.50, desc: "Premium crunchy biscuits.", img: "images/62403305.avif" },
    { id: 5, name: "Coca Cola", cat: "Beverage", price: 10.00, desc: "Refreshing chilled beverage.", img: "https://via.placeholder.com/300?text=Coke" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// SRS 3.1: Attractive User Greeting (Fixes the raw JSON bracket display)
function initHeader() {
    const userRaw = localStorage.getItem("user");
    const headerEl = document.getElementById("user-info");
    if (userRaw && headerEl) {
        try {
            const user = JSON.parse(userRaw);
            headerEl.innerHTML = `<span class="user-pill">Hi, ${user.name}!</span> <button class="logout-btn" onclick="logout()">Logout</button>`;
        } catch {
            headerEl.innerHTML = `<span class="user-pill">Hi, ${userRaw}!</span> <button class="logout-btn" onclick="logout()">Logout</button>`;
        }
    }
}

// SRS 3.2: Render products for categories
function renderShop(filter = "all") {
    const list = document.getElementById("product-grid");
    if (!list) return;

    list.innerHTML = products
        .filter(p => filter === "all" || p.cat === filter)
        .map(p => `
            <div class="card">
                <img src="${p.img}" onerror="this.src='https://via.placeholder.com/300?text=Fresh+Market'">
                <div class="card-content">
                    <h3>${p.name}</h3>
                    <p class="desc">${p.desc}</p>
                    <p class="price">$${p.price.toFixed(2)}</p>
                    <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>`).join('');
}

// SRS 3.3: Dynamic Shopping Cart Management
function addToCart(id) {
    let item = cart.find(i => i.id === id);
    if (item) {
        item.qty++;
    } else {
        const prod = products.find(p => p.id === id);
        cart.push({ ...prod, qty: 1 });
    }
    updateCart();
}

function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total-price");
    
    if (!cartItems || !totalEl) return;

    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        return `
            <div class="cart-item">
                <div class="cart-info">
                    <strong>${item.name}</strong><br>
                    <small>$${item.price.toFixed(2)} x ${item.qty}</small>
                </div>
                <div class="qty-ctrl">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="del-btn" onclick="removeItem(${item.id})">×</button>
                </div>
            </div>`;
    }).join('');
    totalEl.innerText = `$${total.toFixed(2)}`;
}

function changeQty(id, delta) {
    let item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) removeItem(id);
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
}

// SRS 3.4: Checkout redirect with order data
function goToCheckout() {
    if(cart.length === 0) return alert("Cart is empty!");
    localStorage.setItem("order", JSON.stringify(cart));
    window.location.href = "checkout.html";
}

function logout() {
    localStorage.removeItem("user");
    location.reload();
}

// Initialization
window.onload = () => {
    initHeader();
    renderShop();
    updateCart();
};