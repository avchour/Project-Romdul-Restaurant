import { saveData, getData } from "../../shared/js/storage.js";
import { products } from "../../data/products.js";
const productContainer = document.getElementById("productContainer");

const categoryButtons = document.querySelectorAll("[data-category]");
const prevButton = document.querySelector(".carousel-prev-btn");
const nextButton = document.querySelector(".carousel-next-btn");
const activeProductName = document.getElementById("activeProductName");
const activeProductDescription = document.getElementById("activeProductDescription");
const activeProductPrice = document.getElementById("activeProductPrice");

let filteredProducts = [...products];
let currentIndex = 0;

function updateProductInfo() {
    const product = filteredProducts[currentIndex];

    if (!product) return;

    activeProductName.textContent = product.nameEn;
    activeProductDescription.textContent = product.description;
    activeProductPrice.textContent = `$${product.price.toFixed(2)}`;
}

function displayProducts() {
    if (!productContainer) return;

    productContainer.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card" data-index="${index}">
            <div class="product-image-placeholder">
                <img
                    src="${product.image || ''}"
                    alt="${product.nameEn}"
                    onerror="this.style.display='none'"
                >
            </div>
        </div>
    `).join("");

    productContainer.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("click", () => {
            currentIndex = Number(card.dataset.index);
            updateCarousel();
        });
    });

    updateCarousel();
}

function updateCarousel() {
    const cards = productContainer.querySelectorAll(".product-card");
    const total = filteredProducts.length;

    cards.forEach(card => {
        card.style.display = "none";
        card.style.order = "";
        card.classList.remove("is-prev", "is-active", "is-next");
    });

    if (total === 0) {
        activeProductName.textContent = "No products available";
        activeProductDescription.textContent = "";
        activeProductPrice.textContent = "$0.00";
        return;
    }

    const prevIndex = (currentIndex - 1 + total) % total;
    const nextIndex = (currentIndex + 1) % total;

    cards[currentIndex].style.display = "block";
    cards[currentIndex].classList.add("is-active");
    cards[currentIndex].style.order = 1;

    if (total > 1) {
        cards[prevIndex].style.display = "block";
        cards[prevIndex].classList.add("is-prev");
        cards[prevIndex].style.order = 0;
    }

    if (total > 2) {
        cards[nextIndex].style.display = "block";
        cards[nextIndex].classList.add("is-next");
        cards[nextIndex].style.order = 2;
    }
    updateProductInfo();
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        filteredProducts = category === "all" ? [...products]
            : products.filter(product => product.category === category);
        
        currentIndex = 0;

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        displayProducts();
    });
});

prevButton.addEventListener("click", () => {
    if (filteredProducts.length === 0) return;

    currentIndex =(currentIndex - 1 + filteredProducts.length) %filteredProducts.length;

    updateCarousel();
});

nextButton.addEventListener("click", () => {
    if (filteredProducts.length === 0) return;

    currentIndex =(currentIndex + 1) % filteredProducts.length;

    updateCarousel();
});

window.addEventListener("resize", updateCarousel);

displayProducts();

const basketButton = document.getElementById("basketButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const addToCartBtn = document.getElementById("addToCartBtn");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");

function updateCartCount() {
    const cart = getData("cart");
    
    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);
    
    cartCount.textContent = totalItems;
}

addToCartBtn.addEventListener("click", () => {
    const product = filteredProducts[currentIndex];

    if (!product) return;

    const cart = getData("cart");

    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.nameEn,
            price: product.price,
            quantity: 1
        });
    }

    saveData("cart", cart);
    updateCartCount();
    displayCartItems();
    alert("Item added to cart!");
});

updateCartCount();

function openCart() {
    displayCartItems();
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
}

function syncLinkedCart() {
    if (window.location.hash === "#cartDrawer") {
        openCart();
    } else {
        closeCart();
    }
}

basketButton.addEventListener("click", openCart);
window.addEventListener("hashchange", syncLinkedCart);
syncLinkedCart();

function closeCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    if (window.location.hash === "#cartDrawer") {
        const url = new URL(window.location.href);
        url.hash = "";
        window.history.replaceState(window.history.state, "", url);
    }
}
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
    }
});
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
    const cart = getData("cart");

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
});
function displayCartItems() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const cart = getData("cart");

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        cartSubtotal.textContent = "$0.00";
        checkoutBtn.disabled = true;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>

            <div class="cart-item-controls">
                <button class="quantity-btn" data-id="${item.id}" data-action="decrease">−</button>

                <span>${item.quantity}</span>

                <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>

                <button class="remove-btn" data-id="${item.id}">Remove</button>
            </div>

            <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
        </div>
    `).join("");

    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutBtn.disabled = false;
}

function updateCartItem(productId, action) {
    let cart = getData("cart");

const item = cart.find(product => String(product.id) === String(productId));
    if (!item) return;

    if (action === "increase") {
        item.quantity += 1;
    } else if (action === "decrease") {
        item.quantity -= 1;
    }

    cart = cart.filter(product => product.quantity > 0);

    saveData("cart", cart);
    updateCartCount();
    displayCartItems();
}

document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;

    if (button.classList.contains("quantity-btn")) {
        updateCartItem(productId, button.dataset.action);
    }

    if (button.classList.contains("remove-btn")) {
    const cart = getData("cart").filter(item => String(item.id) !== String(productId));
        saveData("cart", cart);
        updateCartCount();
        displayCartItems();
    }
});
