import { getData, saveData } from "../../shared/js/storage.js";
const cart = getData("cart");

const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDelivery = document.getElementById("checkoutDelivery");
const checkoutTotal = document.getElementById("checkoutTotal");

//delivery fee is 1.5
const deliveryFee = 1.50;

function displayCheckoutItems() {
    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("placeOrderBtn").disabled = true;
        return;
    }

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <h3>${item.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>$${(item.price * item.quantity).toFixed(2)}</p>
        </div>
    `).join("");

    calculateCheckoutTotal();
}
const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const deliveryNote = document.getElementById("deliveryNote").value.trim();

    const paymentMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!name || !phone || !address) {
        alert("Please complete all required fields.");
        return;
    }

    const phonePattern = /^[0-9+\-\s]{8,15}$/;

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    if (email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
    }

    if (!paymentMethod) {
        alert("Please select a payment method.");
        return;
    }

    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const order = {
        orderID: `${Date.now()}`,
        customer: {
            name,
            phone,
            email,
            address,
            deliveryNote
        },
        items: cart,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        paymentMethod: paymentMethod.value,
        status: "Pending",
        orderDate: new Date().toISOString()
    };

    const orders = getData("orders");

    orders.push(order);

    saveData("orders", orders);
    saveData("currentOrder", order);
    saveData("cart", []);

    window.location.href = "order-confirmation.html";
});

function calculateCheckoutTotal() {
    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const total = subtotal + deliveryFee;

    checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutDelivery.textContent = `$${deliveryFee.toFixed(2)}`;
    checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

displayCheckoutItems();
