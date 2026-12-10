import { products } from "../../data/products.js";
const productContainer = document.getElementById("productContainer");

const categoryButtons = document.querySelectorAll("[data-category]");
const prevButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");

let filteredProducts = [...products];
let currentIndex = 0;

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

    cards.forEach((card, index) => {
        card.style.display =
            Math.abs(index - currentIndex) <= 1 ? "block" : "none";
        
        card.classList.toggle("active", index === currentIndex);
    });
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
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

nextButton.addEventListener("click", () => {
    if (currentIndex < filteredProducts.length - 1) {
        currentIndex++;
        updateCarousel();
    }
});

displayProducts();