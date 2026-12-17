const defaultMenu = [
    {
        id: 1,
        name: "Creamy Burrata",
        category: "Starters",
        price: 14.00,
        status: "Available",
        image: "🥗"
    },
    {
        id: 2,
        name: "Garden Bruschetta",
        category: "Starters",
        price: 10.00,
        status: "Available",
        image: "🥙"
    },
    {
        id: 3,
        name: "Crispy Calamari",
        category: "Starters",
        price: 15.00,
        status: "Available",
        image: "🍤"
    },
    {
        id: 4,
        name: "Roasted Tomato Soup",
        category: "Starters",
        price: 9.00,
        status: "Unavailable",
        image: "🍲"
    },
    {
        id: 5,
        name: "Harissa Chicken Wings",
        category: "Starters",
        price: 13.00,
        status: "Available",
        image: "🍗"
    },
    {
        id: 6,
        name: "Grilled Beef Steak",
        category: "Main Courses",
        price: 25.00,
        status: "Available",
        image: "🥩"
    },
    {
        id: 7,
        name: "Chicken Fried Rice",
        category: "Main Courses",
        price: 8.50,
        status: "Available",
        image: "🍚"
    },
    {
        id: 8,
        name: "Spaghetti Carbonara",
        category: "Main Courses",
        price: 16.00,
        status: "Unavailable",
        image: "🍝"
    },
    {
        id: 9,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 6.50,
        status: "Available",
        image: "🍰"
    },
    {
        id: 10,
        name: "Iced Coffee",
        category: "Drinks",
        price: 3.50,
        status: "Available",
        image: "☕"
    }
];

// Save initial data to LocalStorage
if (localStorage.getItem("romduleMenu") === null) {
    localStorage.setItem("romduleMenu", JSON.stringify(defaultMenu));
}

// Load dishes from LocalStorage
let dishes = JSON.parse(localStorage.getItem("romduleMenu")) || defaultMenu;

const menuTable = document.getElementById("menuTable");
const searchInput = document.getElementById("searchInput");
const dishCount = document.getElementById("dishCount");
const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const dishDialog = document.getElementById("dishDialog");
const dishForm = document.getElementById("dishForm");

const dialogTitle = document.getElementById("dialogTitle");
const dishName = document.getElementById("dishName");

const dishCategory = document.getElementById("dishCategory");
const dishPrice = document.getElementById("dishPrice");
const dishStatus = document.getElementById("dishStatus");
// const dishImage = document.getElementById("dishImage");

let editingId = null;

// Save menu to LocalStorage
function saveMenu() {
    localStorage.setItem("romduleMenu",
        JSON.stringify(dishes));
}

// Protection and security
function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

// Display menu
function renderMenu() {

    const keyword = searchInput.value.toLowerCase().trim();

    const filteredDishes = dishes.filter(dish => {

        return (
            dish.name.toLowerCase().includes(keyword) ||
            dish.category.toLowerCase().includes(keyword)
        );

    });

    menuTable.innerHTML = "";

    if (filteredDishes.length === 1) {
        dishCount.textContent = filteredDishes.length + " dish";
    } else {
        dishCount.textContent = filteredDishes.length + " dishes";
    }

    if (filteredDishes.length === 0) {

        menuTable.innerHTML = `
            <tr>
                <td colspan="5" class="empty-message">
                    No dishes found.
                </td>
            </tr>
        `;

        return;
    }

    filteredDishes.forEach(dish => {

        const row = document.createElement("tr");

        let statusClass;

        if (dish.status === "Available") {
            statusClass = "available";
        } else {
            statusClass = "unavailable";
        }

        row.innerHTML =
            '<td>' +
                '<div class="dish-info">' +
                    '<div class="dish-image">' +
                        escapeHTML(dish.image) +
                    '</div>' +
                    '<span>' + escapeHTML(dish.name) + '</span>' +
                '</div>' +
            '</td>' +

            '<td>' + escapeHTML(dish.category) + '</td>' +

            '<td>$' + Number(dish.price).toFixed(2) + '</td>' +

            '<td>' +
                '<span class="status ' + statusClass + '">' +
                    escapeHTML(dish.status) +
                '</span>' +
            '</td>' +

            '<td>' +
                '<div class="actions">' +
                    '<button class="btn-edit">Edit</button>' +
                    '<button class="btn-delete" aria-label="Delete dish">🗑️</button>' +
                '</div>' +
            '</td>';

        // Edit button
        const editBtn = row.querySelector(".btn-edit");

        editBtn.addEventListener("click", function () {
            editDish(dish.id);
        });

        // Delete button
        const deleteBtn = row.querySelector(".btn-delete");

        deleteBtn.addEventListener("click", function () {
            deleteDish(dish.id);
        });

        // Add row
        menuTable.appendChild(row);

    });

}

// Search dishes
searchInput.addEventListener("input", renderMenu);

// Add button
addBtn.addEventListener("click", function() {

    editingId = null;

    dialogTitle.textContent = "Add a dish";

    dishForm.reset();

    dishDialog.showModal();

});

// Cancel btn
cancelBtn.addEventListener("click", function() {

    dishDialog.close();

});

// Add and update dish
dishForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = dishName.value.trim();
    const category = dishCategory.value;
    const price = Number(dishPrice.value);
    const status = dishStatus.value;

    if (!name || dishPrice.value.trim() === "" ||
        !Number.isFinite(price) || price < 0) {

        alert("Please enter valid dish information.");
        return;

    }

    if (editingId !== null) {

        // Update existing dish
        dishes = dishes.map(dish => {

            if (dish.id === editingId) {

                return {
                    ...dish,
                    name: name,
                    category: category,
                    price: price,
                    status: status
                };

            }

            return dish;

        });

    } else {

        // Create a new dish
        const newDish = {
            id: Date.now(),
            name: name,
            category: category,
            price: price,
            status: status,
            image: "🍽️"
        };

        dishes.push(newDish);

    }

    saveMenu();

    renderMenu();

    dishDialog.close();

    dishForm.reset();

    editingId = null;

});


function editDish(id) {

    const dish = dishes.find(item => item.id === id);

    if (!dish) return;

    editingId = id;

    dialogTitle.textContent = "Edit dish";

    dishName.value = dish.name;
    dishCategory.value = dish.category;
    dishPrice.value = dish.price;
    dishStatus.value = dish.status;

    dishDialog.showModal();

}

function deleteDish(id) {

    const dish = dishes.find(item => item.id === id);

    if (!dish) return;

    const confirmed = confirm(
        `Are you sure you want to delete "${dish.name}"?`
    );

    if (confirmed) {

        dishes = dishes.filter(item => item.id !== id);

        saveMenu();

        renderMenu();

    }

}


dishDialog.addEventListener("click", event => {

    if (event.target === dishDialog) {
        dishDialog.close();
    }

});

// Initial render
renderMenu();