let orders = JSON.parse(
    localStorage.getItem("romdulOrders")
) || [];

const reportPeriod = document.getElementById("reportPeriod");

const totalRevenue = document.getElementById("totalRevenue");
const totalOrders = document.getElementById("totalOrders");
const averageOrder = document.getElementById("averageOrder");
const totalDishes = document.getElementById("totalDishes");

const bestDishes = document.getElementById("bestDishes");
const statusReport = document.getElementById("statusReport");
const salesTable = document.getElementById("salesTable");

const printBtn = document.getElementById("printBtn");
const exportBtn = document.getElementById("exportBtn");
const resetBtn = document.getElementById("resetBtn");

const statuses = [
    "Pending",
    "Preparing",
    "Ready",
    "Completed",
    "Cancelled"
];


function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value;

    return element.innerHTML;

}


function filterOrders() {

    const period = reportPeriod.value;

    if (period === "all") {

        return orders;

    }

    const today = new Date();

    today.setHours(23, 59, 59, 999);

    const startDate = new Date();

    startDate.setHours(0, 0, 0, 0);

    startDate.setDate(
        startDate.getDate() - Number(period) + 1
    );

    const filteredOrders = orders.filter(order => {

        const date = new Date(order.date + "T00:00:00");

        return date >= startDate && date <= today;

    });

    return filteredOrders;

}


function renderSummary(filteredOrders) {

    const completedOrders = filteredOrders.filter(order => {

        return order.status === "Completed";

    });

    let revenue = 0;
    let quantity = 0;
    let average = 0;
    let hasItemData = true;

    completedOrders.forEach(order => {

        revenue += Number(order.total);

        if (Array.isArray(order.items)) {

            order.items.forEach(item => {

                quantity += Number(item.quantity);

            });

        } else {

            hasItemData = false;

        }

    });

    if (completedOrders.length > 0) {

        average = revenue / completedOrders.length;

    }

    totalRevenue.textContent = "$" + revenue.toFixed(2);

    totalOrders.textContent = filteredOrders.length;

    averageOrder.textContent = "$" + average.toFixed(2);

    if (hasItemData) {

        totalDishes.textContent = quantity;

    } else {

        totalDishes.textContent = "N/A";

    }

}


function renderBestDishes(filteredOrders) {

    bestDishes.innerHTML = "";

    const completedOrders = filteredOrders.filter(order => {

        return order.status === "Completed";

    });

    const dishList = [];

    const missingItems = completedOrders.some(order => {

        return !Array.isArray(order.items);

    });

    if (missingItems) {

        bestDishes.textContent = "Dish information is missing.";

        return;

    }

    completedOrders.forEach(order => {

        order.items.forEach(item => {

            const existingDish = dishList.find(dish => {

                return dish.name === item.name;

            });

            if (existingDish) {

                existingDish.quantity += Number(item.quantity);

            } else {

                dishList.push({

                    name: item.name,
                    quantity: Number(item.quantity)

                });

            }

        });

    });

    if (dishList.length === 0) {

        bestDishes.innerHTML =
            '<p class="empty-message">No dish data available.</p>';

        return;

    }

    dishList.sort((a, b) => {

        return b.quantity - a.quantity;

    });

    const topDishes = dishList.slice(0, 5);

    const maxQuantity = topDishes[0].quantity;

    topDishes.forEach(dish => {

        let percentage = 0;

        if (maxQuantity > 0) {

            percentage = dish.quantity / maxQuantity * 100;

        }

        const row = document.createElement("div");

        row.className = "dish-row";

        row.innerHTML =

            '<span class="dish-name">' +

                escapeHTML(dish.name) +

            '</span>' +

            '<div class="bar-container">' +

                '<div class="bar" style="width:' +
                    percentage + '%">' +

                '</div>' +

            '</div>' +

            '<span class="dish-quantity">' +

                dish.quantity +

            '</span>';

        bestDishes.appendChild(row);

    });

}


function renderStatusReport(filteredOrders) {

    statusReport.innerHTML = "";

    statuses.forEach(status => {

        const matchingOrders = filteredOrders.filter(order => {

            return order.status === status;

        });

        const count = matchingOrders.length;

        let percentage = 0;

        if (filteredOrders.length > 0) {

            percentage = count / filteredOrders.length * 100;

        }

        const row = document.createElement("div");

        row.className = "status-row";

        row.innerHTML =

            '<span class="status ' +
                status.toLowerCase() + '">' +

                status +

            '</span>' +

            '<span class="status-count">' +

                count +

                ' <span class="status-percentage">(' +

                    percentage.toFixed(0) + '%' +

                ')</span>' +

            '</span>';

        statusReport.appendChild(row);

    });

}


function getDailySales(filteredOrders) {

    const dailySales = [];

    filteredOrders.forEach(order => {

        const existingDate = dailySales.find(sale => {

            return sale.date === order.date;

        });

        if (existingDate) {

            existingDate.count++;

            if (order.status === "Completed") {

                existingDate.revenue += Number(order.total);

            }

        } else {

            let revenue = 0;

            if (order.status === "Completed") {

                revenue = Number(order.total);

            }

            dailySales.push({

                date: order.date,
                count: 1,
                revenue: revenue

            });

        }

    });

    dailySales.sort((a, b) => {

        return b.date.localeCompare(a.date);

    });

    return dailySales;

}


function renderSalesTable(filteredOrders) {

    salesTable.innerHTML = "";

    const dailySales = getDailySales(filteredOrders);

    if (dailySales.length === 0) {

        salesTable.innerHTML =

            '<tr>' +

                '<td colspan="3" class="empty-message">' +

                    'No sales found.' +

                '</td>' +

            '</tr>';

        return;

    }

    dailySales.forEach(sale => {

        const row = document.createElement("tr");

        row.innerHTML =

            '<td>' +

                escapeHTML(sale.date) +

            '</td>' +

            '<td>' +

                sale.count +

            '</td>' +

            '<td>$' +

                sale.revenue.toFixed(2) +

            '</td>';

        salesTable.appendChild(row);

    });

}


function renderReport() {

    orders = JSON.parse(
        localStorage.getItem("romdulOrders")
    ) || [];

    const filteredOrders = filterOrders();

    renderSummary(filteredOrders);

    renderBestDishes(filteredOrders);

    renderStatusReport(filteredOrders);

    renderSalesTable(filteredOrders);

}


reportPeriod.addEventListener("change", renderReport);


printBtn.addEventListener("click", function() {

    window.print();

});


exportBtn.addEventListener("click", function() {

    const filteredOrders = filterOrders();

    const dailySales = getDailySales(filteredOrders);

    let csv = "Date,Orders Placed,Completed Revenue\n";

    dailySales.forEach(sale => {

        csv += sale.date + "," +
               sale.count + "," +
               sale.revenue.toFixed(2) + "\n";

    });

    const file = new Blob([csv], {

        type: "text/csv;charset=utf-8;"

    });

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "restaurant-report.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(function() {

        URL.revokeObjectURL(url);

    }, 1000);

});


resetBtn.addEventListener("click", function() {

    reportPeriod.value = "7";

    renderReport();

});


window.addEventListener("storage", function(event) {

    if (event.key === "romdulOrders" || event.key === null) {

        renderReport();

    }

});


renderReport();