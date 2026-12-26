let orders = JSON.parse(
    localStorage.getItem("romdulOrders")
) || [];

let reservations = JSON.parse(
    localStorage.getItem("romdulReservations")
) || [];


const totalOrders = document.getElementById("totalOrders");

const todayOrders = document.getElementById("todayOrders");

const totalRevenue = document.getElementById("totalRevenue");

const pendingReservations = document.getElementById("pendingReservations");

const salesChart = document.getElementById("salesChart");

const maxValue = document.getElementById("maxValue");

const middleValue = document.getElementById("middleValue");

const upcomingReservations = document.getElementById("upcomingReservations");

const recentOrderTable = document.getElementById("recentOrderTable");

const orderDialog = document.getElementById("orderDialog");

const orderDetails = document.getElementById("orderDetails");

const closeBtn = document.getElementById("closeBtn");

const resetBtn = document.getElementById("resetBtn");


function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value;

    return element.innerHTML;

}


function getDateString(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return year + "-" + month + "-" + day;

}


function formatDate(date) {

    const newDate = new Date(date + "T00:00:00");

    return newDate.toLocaleDateString("en-US", {

        month: "short",
        day: "numeric"

    });

}


function renderSummary() {

    const today = getDateString(new Date());

    const filteredTodayOrders = orders.filter(order => {

        return order.date === today;

    });


    const completedOrders = orders.filter(order => {

        return order.status === "Completed";

    });


    const pending = reservations.filter(reservation => {

        return reservation.status === "Pending";

    });


    let revenue = 0;


    completedOrders.forEach(order => {

        revenue += Number(order.total);

    });


    totalOrders.textContent = orders.length;

    todayOrders.textContent = filteredTodayOrders.length;

    totalRevenue.textContent = "$" + revenue.toFixed(2);

    pendingReservations.textContent = pending.length;

}


function renderSalesChart() {

    salesChart.innerHTML = "";

    const days = [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ];


    const today = new Date();

    const startDate = new Date(today);

    startDate.setDate(
        today.getDate() - today.getDay()
    );


    const weeklySales = [];


    for (let i = 0; i < 7; i++) {

        const date = new Date(startDate);

        date.setDate(startDate.getDate() + i);

        const dateString = getDateString(date);


        const completedOrders = orders.filter(order => {

            return order.date === dateString &&
                   order.status === "Completed";

        });


        let revenue = 0;


        completedOrders.forEach(order => {

            revenue += Number(order.total);

        });


        weeklySales.push({

            day: days[i],
            date: dateString,
            revenue: revenue

        });

    }


    let maximum = 0;


    weeklySales.forEach(sale => {

        if (sale.revenue > maximum) {

            maximum = sale.revenue;

        }

    });


    if (maximum === 0) {

        maximum = 100;

    }


    maxValue.textContent = Math.ceil(maximum);

    middleValue.textContent = Math.ceil(maximum / 2);


    weeklySales.forEach(sale => {

        const percentage = sale.revenue / maximum * 100;

        const column = document.createElement("div");

        column.className = "chart-column";


        const barArea = document.createElement("div");

        barArea.className = "bar-area";


        const bar = document.createElement("div");

        bar.className = "chart-bar";

        bar.style.height = percentage + "%";

        bar.title = sale.date + ": $" +
                    sale.revenue.toFixed(2);


        const day = document.createElement("span");

        day.className = "chart-day";

        day.textContent = sale.day;


        barArea.appendChild(bar);

        column.appendChild(barArea);

        column.appendChild(day);

        salesChart.appendChild(column);

    });

}


function renderUpcomingReservations() {

    upcomingReservations.innerHTML = "";

    const now = new Date();


    const upcoming = reservations.filter(reservation => {

        const reservationDate = new Date(

            reservation.date + "T" + reservation.time

        );

        return reservationDate >= now &&
               reservation.status === "Confirmed";

    });


    upcoming.sort((a, b) => {

        const dateA = new Date(a.date + "T" + a.time);

        const dateB = new Date(b.date + "T" + b.time);

        return dateA - dateB;

    });


    const recentReservations = upcoming.slice(0, 5);


    if (recentReservations.length === 0) {

        upcomingReservations.innerHTML =

            '<p class="empty-message">' +

                'No upcoming reservations.' +

            '</p>';

        return;

    }


    recentReservations.forEach(reservation => {

        const row = document.createElement("div");

        row.className = "reservation-row";


        row.innerHTML =

            '<div class="reservation-info">' +

                '<strong>' +

                    escapeHTML(reservation.guest) +

                '</strong>' +

                '<p>' +

                    escapeHTML(reservation.date) +

                    ' · ' +

                    escapeHTML(reservation.time) +

                '</p>' +

            '</div>' +


            '<span class="reservation-party">' +

                escapeHTML(reservation.party) +

                ' guests' +

            '</span>' +


            '<span class="status confirmed">' +

                'Confirmed' +

            '</span>';


        upcomingReservations.appendChild(row);

    });

}


function renderRecentOrders() {

    recentOrderTable.innerHTML = "";


    const sortedOrders = [...orders].sort((a, b) => {

        return b.date.localeCompare(a.date);

    });


    const recentOrders = sortedOrders.slice(0, 5);


    if (recentOrders.length === 0) {

        recentOrderTable.innerHTML =

            '<tr>' +

                '<td colspan="6" class="empty-message">' +

                    'No orders found.' +

                '</td>' +

            '</tr>';

        return;

    }


    recentOrders.forEach(order => {

        const row = document.createElement("tr");

        const statusClass = order.status.toLowerCase();


        row.innerHTML =

            '<td>' +

                '<div class="order-info">' +

                    '<span>' +

                        escapeHTML(order.orderId || order.id) +

                    '</span>' +

                    '<span class="order-date">' +

                        formatDate(order.date) +

                    '</span>' +

                '</div>' +

            '</td>' +


            '<td>' +

                escapeHTML(order.guest) +

            '</td>' +


            '<td>' +

                escapeHTML(order.type) +

            '</td>' +


            '<td>$' +

                Number(order.total).toFixed(2) +

            '</td>' +


            '<td>' +

                '<span class="status ' + statusClass + '">' +

                    escapeHTML(order.status) +

                '</span>' +

            '</td>' +


            '<td>' +

                '<button class="btn-view">' +

                    'View order' +

                '</button>' +

            '</td>';


        const viewBtn = row.querySelector(".btn-view");


        viewBtn.addEventListener("click", function() {

            viewOrder(order.id);

        });


        recentOrderTable.appendChild(row);

    });

}


function viewOrder(id) {

    const order = orders.find(item => {

        return item.id === id;

    });


    if (!order) {

        return;

    }


    orderDetails.innerHTML =

        '<div class="detail-row">' +

            '<span>Order ID</span>' +

            '<strong>' +

                escapeHTML(order.orderId || order.id) +

            '</strong>' +

        '</div>' +


        '<div class="detail-row">' +

            '<span>Guest</span>' +

            '<strong>' +

                escapeHTML(order.guest) +

            '</strong>' +

        '</div>' +


        '<div class="detail-row">' +

            '<span>Date</span>' +

            '<strong>' +

                escapeHTML(order.date) +

            '</strong>' +

        '</div>' +


        '<div class="detail-row">' +

            '<span>Type</span>' +

            '<strong>' +

                escapeHTML(order.type) +

            '</strong>' +

        '</div>' +


        '<div class="detail-row">' +

            '<span>Total</span>' +

            '<strong>$' +

                Number(order.total).toFixed(2) +

            '</strong>' +

        '</div>' +


        '<div class="detail-row">' +

            '<span>Status</span>' +

            '<strong>' +

                escapeHTML(order.status) +

            '</strong>' +

        '</div>';


    orderDialog.showModal();

}


function renderDashboard() {

    orders = JSON.parse(

        localStorage.getItem("romdulOrders")

    ) || [];


    reservations = JSON.parse(

        localStorage.getItem("romdulReservations")

    ) || [];


    renderSummary();

    renderSalesChart();

    renderUpcomingReservations();

    renderRecentOrders();

}


closeBtn.addEventListener("click", function() {

    orderDialog.close();

});


orderDialog.addEventListener("click", function(event) {

    if (event.target === orderDialog) {

        orderDialog.close();

    }

});


resetBtn.addEventListener("click", function() {

    const confirmed = confirm(

        "Reset order and reservation demo data?"

    );


    if (!confirmed) {

        return;

    }


    localStorage.removeItem("romdulOrders");

    localStorage.removeItem("romdulReservations");


    renderDashboard();


    alert(

        "Data reset. Open Orders and Reservations to initialize demo data again."

    );

});


window.addEventListener("storage", function(event) {

    if (event.key === "romdulOrders" ||
        event.key === "romdulReservations" ||
        event.key === null) {

        renderDashboard();

    }

});


window.addEventListener("pageshow", renderDashboard);


renderDashboard();