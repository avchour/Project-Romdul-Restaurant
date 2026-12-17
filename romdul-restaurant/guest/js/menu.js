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

    productContainer.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class= "product-image-placeholder">
                Image Coming soon
            </div>
        
            <h3>${product.nameEn}</h3>
            <p>${product.nameKm}</p>
            <p>${product.description}</p>
            <p>$${product.price.toFixed(2)}</p>
        
            <button>Add to Cart </button>
        </div>
    `).join("");

    updateCarousel();
}

function updateCarousel() {
    const cards = productContainer.querySelectorAll(".product-card");

    const isDesktop = window.matchMedia("(min-width: 800px)").matches;

    const visibleCount = isDesktop && filteredProducts.length >= 3 ? 3 : 1;
    cards.forEach(card => {
        card.style.order = "";
        card.classList.remove("active");
    });

    if (visibleCount === 1) {
        cards[currentIndex].style.display = "block";
        cards[currentIndex].classList.add("active");
        return;
    }
    
    const total = filteredProducts.length;

    const positions = [
        (currentIndex - 1 + total) % total,
        currentIndex,
        (currentIndex + 1) % total
    ];

    positions.forEach((productIndex, position) => {
        const card = cards[productIndex];

        card.style.display = "block";
        card.style.order = position;

        if (position === 1) {
            card.classList.add("active");
        }
    });
    updateProductInfo();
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

    currentIndex = (currentIndex - 1 + filteredProducts.length) %filteredProducts.length;

    updateCarousel();
});

nextButton.addEventListener("click", () => {
    if (filteredProducts.length === 0) return;

    currentIndex =(currentIndex + 1) % filteredProducts.length;

    updateCarousel();
});

window.addEventListener("resize", updateCarousel);

displayProducts();