import { products } from "../../data/products.js";
const productContainer = document.getElementById("productContainer");

const categoryButtons = document.querySelectorAll("[data-category]");
const prevButton = document.querySelector(".carousel-prev-btn");
const nextButton = document.querySelector(".carousel-next-btn");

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

    const isDesktop = window.matchMedia("(min-width: 1200px)").matches;

    const visibleCount = isDesktop && filteredProducts.length >= 3 ? 3 : 1;
    cards.forEach(card => {
        card.style.display = "none";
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
    currentIndex = (currentIndex - 1 + filteredProducts.length) % filteredProducts.length;
        updateCarousel();
});

nextButton.addEventListener("click", () => {
   currentIndex = (currentIndex + 1 ) % filteredProducts.length;
        updateCarousel();
});

window.addEventListener("resize", updateCarousel);

displayProducts();