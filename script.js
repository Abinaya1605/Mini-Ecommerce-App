
// Product data
const products = [
    { id: 1, name: "Notebook", price: 120, image: "📓" },
    { id: 2, name: "Headphones", price: 650, image: "🎧" },
    { id: 3, name: "Smart Watch", price: 1200, image: "⌚" },
    { id: 4, name: "Backpack", price: 850, image: "🎒" },
    { id: 5, name: "Coffee Mug", price: 250, image: "☕" },
    { id: 6, name: "Sunglasses", price: 450, image: "🕶️" },
    { id: 7, name: "Keyboard", price: 950, image: "⌨️" },
    { id: 8, name: "Camera", price: 2500, image: "📷" }
];

// Load saved cart
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// Format price
function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Display products
function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
}

// Change quantity
function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// Remove product
function removeItem(id) {
    delete cart[id];
    saveCart();
}

// Calculate totals
function calculateTotals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const product = products.find(p => p.id === Number(id));
        return sum + product.price * cart[id];
    }, 0);

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Display shopping cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    const totalItems = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity, 0
    );

    cartCount.textContent = totalItems;

    if (totalItems === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = Object.keys(cart).map(id => {
            const product = products.find(p => p.id === Number(id));
            const quantity = cart[id];

            return `
                <div class="cart-item">
                    <div>
                        <strong>${product.name}</strong><br>
                        ${formatPrice(product.price * quantity)}
                    </div>

                    <div>
                        <button onclick="changeQuantity(${id}, -1)">−</button>
                        ${quantity}
                        <button onclick="changeQuantity(${id}, 1)">+</button>
                        <button class="remove-btn"
                            onclick="removeItem(${id})">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const totals = calculateTotals();

    document.getElementById("subtotal").textContent =
        formatPrice(totals.subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(totals.delivery);

    document.getElementById("total").textContent =
        formatPrice(totals.total);
}

// Checkout preview
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty! Please add products.");
        return;
    }

    const totals = calculateTotals();

    document.getElementById("checkout-summary").innerHTML = `
        <p>Total Items: ${Object.values(cart).reduce((a, b) => a + b, 0)}</p>
        <p>Subtotal: ${formatPrice(totals.subtotal)}</p>
        <p>Delivery: ${formatPrice(totals.delivery)}</p>
        <h3>Total: ${formatPrice(totals.total)}</h3>
    `;

    document.getElementById("checkout-modal").showModal();
});

// Close checkout
document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("checkout-modal").close();
});

// Start application
displayProducts();
displayCart();
