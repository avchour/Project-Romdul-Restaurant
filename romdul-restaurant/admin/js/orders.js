const defaultOrders = [
    {
        id: "ORD-20260003",
        guest: "Emma Davis",
        date: "2026-12-25",
        time: "12:30 PM",
        type: "Delivery",
        total: 41.80,
        status: "Preparing",
        items: [
            {
                name: "Grilled Beef Steak",
                quantity: 1
            },
            {
                name: "Creamy Burrata",
                quantity: 1
            }
        ]
    },
    {
        id: "ORD-20260004",
        guest: "Noah Taylor",
        date: "2026-12-25",
        time: "12:30 PM",
        type: "Dine-in",
        total: 39.60,
        status: "Ready",
        items: [
            {
                name: "Herb-Crusted Salmon",
                quantity: 1
            },
            {
                name: "Garden Bruschetta",
                quantity: 1
            }
        ]
    },
    {
        id: "ORD-20260005",
        guest: "Sofia Chen",
        date: "2026-12-25",
        time: "12:30 PM",
        type: "Pickup",
        total: 52.80,
        status: "Pending",
        items: [
            {
                name: "Wild Mushroom Pasta",
                quantity: 2
            }
        ]
    },
    {
        id: "ORD-20260001",
        guest: "Olivia Martin",
        date: "2026-12-24",
        time: "12:30 PM",
        type: "Dine-in",
        total: 57.20,
        status: "Completed",
        items: [
            {
                name: "Herb-Crusted Salmon",
                quantity: 2
            }
        ]
    },
    {
        id: "ORD-20260002",
        guest: "James Wilson",
        date: "2026-12-23",
        time: "12:30 PM",
        type: "Pickup",
        total: 48.40,
        status: "Completed",
        items: [
            {
                name: "Wild Mushroom Pasta",
                quantity: 2
            }
        ]
    }
];

if (localStorage.getItem("romdulOrders") === null) {

    localStorage.setItem(
        "romdulOrders",
        JSON.stringify(defaultOrders)
    );

}

let orders = JSON.parse(
    localStorage.getItem("romdulOrders")
);

const orderStatus = document.getElementById("orderStatus");
const orderDate = document.getElementById("orderDate");
const clearBtn = document.getElementById("clearBtn");
const orderCount = document.getElementById("orderCount");
const orderTable = document.getElementById("orderTable");

const orderDialog = document.getElementById("orderDialog");
const orderForm = document.getElementById("orderForm");
const dialogTitle = document.getElementById("dialogTitle");

const orderId = document.getElementById("orderId");
const guestName = document.getElementById("guestName");
const placedDate = document.getElementById("placedDate");
const orderType = document.getElementById("orderType");
const orderTotal = document.getElementById("orderTotal");
const updateStatus = document.getElementById("updateStatus");

const cancelBtn = document.getElementById("cancelBtn");
const resetBtn = document.getElementById("resetBtn");

let editingId = null;


function saveOrders() {

    localStorage.setItem(
        "romdulOrders",
        JSON.stringify(orders)
    );

}


function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value;

    return element.innerHTML;

}


function formatDate(date) {

    const newDate = new Date(date + "T00:00:00");

    return newDate.toLocaleDateString("en-US", {

        month: "short",
        day: "numeric"

    });

}


function renderOrders() {

    const selectedStatus = orderStatus.value;
    const selectedDate = orderDate.value;

    const filteredOrders = orders.filter(order => {

        const matchStatus =
            selectedStatus === "All" ||
            order.status === selectedStatus;

        const matchDate =
            selectedDate === "" ||
            order.date === selectedDate;

        return matchStatus && matchDate;

    });

    if (filteredOrders.length === 1) {

        orderCount.textContent =
            filteredOrders.length + " order";

    } else {

        orderCount.textContent =
            filteredOrders.length + " orders";

    }

    orderTable.innerHTML = "";

    if (filteredOrders.length === 0) {

        orderTable.innerHTML =

            '<tr>' +
                '<td colspan="7" class="empty-message">' +
                    'No orders found.' +
                '</td>' +
            '</tr>';

        return;

    }

    filteredOrders.forEach(order => {

        const row = document.createElement("tr");

        const statusClass = order.status.toLowerCase();

        row.innerHTML =

            '<td>' +
                escapeHTML(order.id) +
            '</td>' +

            '<td>' +
                escapeHTML(order.guest) +
            '</td>' +

            '<td>' +

                '<div class="order-placed">' +

                    '<span>' +
                        formatDate(order.date) +
                    '</span>' +

                    '<span class="order-time">' +
                        escapeHTML(order.time) +
                    '</span>' +

                '</div>' +

            '</td>' +

            '<td>' +
                escapeHTML(order.type) +
            '</td>' +

            '<td>$' +
                order.total.toFixed(2) +
            '</td>' +

            '<td>' +

                '<span class="status ' + statusClass + '">' +
                    escapeHTML(order.status) +
                '</span>' +

            '</td>' +

            '<td>' +

                '<button class="btn-update">' +
                    'View &amp; update' +
                '</button>' +

            '</td>';

        const updateBtn = row.querySelector(".btn-update");

        updateBtn.addEventListener("click", function() {

            editOrder(order.id);

        });

        orderTable.appendChild(row);

    });

}


function editOrder(id) {

    const order = orders.find(item => item.id === id);

    if (!order) {

        return;

    }

    editingId = order.id;

    dialogTitle.textContent = "View & Update Order";

    orderId.value = order.id;

    guestName.value = order.guest;

    placedDate.value =
        formatDate(order.date) + " " + order.time;

    orderType.value = order.type;

    orderTotal.value = order.total.toFixed(2);

    updateStatus.value = order.status;

    orderDialog.showModal();

}


orderStatus.addEventListener("change", renderOrders);


orderDate.addEventListener("change", renderOrders);


clearBtn.addEventListener("click", function() {

    orderStatus.value = "All";

    orderDate.value = "";

    renderOrders();

});


orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const status = updateStatus.value;

    if (editingId === null) {

        return;

    }

    orders = orders.map(order => {

        if (order.id === editingId) {

            return {
                ...order,
                status: status
            };

        }

        return order;

    });

    saveOrders();

    renderOrders();

    orderDialog.close();

    editingId = null;

});


cancelBtn.addEventListener("click", function() {

    orderDialog.close();

});


orderDialog.addEventListener("click", function(event) {

    if (event.target === orderDialog) {

        orderDialog.close();

    }

});


orderDialog.addEventListener("close", function() {

    editingId = null;

});


resetBtn.addEventListener("click", function() {

    const confirmed = confirm(
        "Are you sure you want to reset all order data?"
    );

    if (!confirmed) {

        return;

    }

    orders = JSON.parse(JSON.stringify(defaultOrders));

    saveOrders();

    orderStatus.value = "All";

    orderDate.value = "";

    renderOrders();

});


renderOrders();