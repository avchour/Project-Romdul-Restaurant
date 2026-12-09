import { products } from "../../data/products.js";
const productContainer = document.getElementById("productContainer");

if (productContainer) {
    productContainer.innerHTML = products.map(products => `
        <div class="product-card">
            <div class= "product-image-placeholder">
                Image coming soon
            </div>
            
            <h3>${products.nameEn}</h3>
            <p>${products.nameKm}</p>
            <p>${products.description}</p>
            <button>Add to Cart</button>
        </div>
            `).join("");
}