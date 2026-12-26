import { getData } from "../../shared/js/storage.js";

const order = getData("currentOrder");

if (!order) {
    alert("No order found.");
    window.location.href = "menu.html";
} else {
    
    document.getElementById("orderID").textContent = order.orderID;
    document.getElementById("orderStatus").textContent = order.status;

    document.getElementById("customerName").textContent = order.customer.name;
    document.getElementById("customerPhone").textContent = order.customer.phone;
    document.getElementById("customerAddress").textContent = order.customer.address;
    document.getElementById("paymentMethod").textContent = order.paymentMethod;

    const confirmedOrderItems = document.getElementById("confirmedOrderItems");

    confirmedOrderItems.innerHTML = order.items.map(item => `
        <div class="confirmed-item">
            <h3>${item.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>$${(item.price * item.quantity).toFixed(2)}</p>
        </div>
    `).join("");

    document.getElementById("confirmedSubtotal").textContent =
        `$${order.subtotal.toFixed(2)}`;

    document.getElementById("confirmedDelivery").textContent =
        `$${order.deliveryFee.toFixed(2)}`;

    document.getElementById("confirmedTotal").textContent =
        `$${order.total.toFixed(2)}`;
}