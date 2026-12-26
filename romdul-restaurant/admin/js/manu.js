const defaultMenu = [
    {
        id: 1,
        name: "Creamy Burrata",
        category: "Starters",
        price: 14,
        status: "Available",
        image: "../../images/creamy-burrata.jpg"
    },
    {
        id: 2,
        name: "Garden Bruschetta",
        category: "Starters",
        price: 10,
        status: "Available",
        image: "../../images/garden-bruschetta.jpg"
    },
    {
        id: 3,
        name: "Crispy Calamari",
        category: "Starters",
        price: 15,
        status: "Available",
        image: "../../images/crispy-calamari.jpg"
    },
    {
        id: 4,
        name: "Roasted Tomato Soup",
        category: "Starters",
        price: 9,
        status: "Available",
        image: "../../images/tomato-soup.jpg"
    },
    {
        id: 5,
        name: "Harissa Chicken Wings",
        category: "Starters",
        price: 13,
        status: "Available",
        image: "../../images/chicken-wings.jpg"
    },
    {
        id: 6,
        name: "Whipped Hummus",
        category: "Starters",
        price: 11,
        status: "Available",
        image: "../../images/hummus.jpg"
    },
    {
        id: 7,
        name: "Herb-Crusted Salmon",
        category: "Mains",
        price: 26,
        status: "Available",
        image: "../../images/salmon.jpg"
    },
    {
        id: 8,
        name: "Wild Mushroom Pasta",
        category: "Mains",
        price: 22,
        status: "Available",
        image: "../../images/mushroom-pasta.jpg"
    },
    {
        id: 9,
        name: "The Romdul Burger",
        category: "Mains",
        price: 19,
        status: "Available",
        image: "../../images/burger.jpg"
    },
    {
        id: 10,
        name: "Grilled Beef Steak",
        category: "Mains",
        price: 25,
        status: "Available",
        image: "../../images/beef-steak.jpg"
    },
    {
        id: 11,
        name: "Roasted Chicken",
        category: "Mains",
        price: 23,
        status: "Available",
        image: "../../images/roasted-chicken.jpg"
    },
    {
        id: 12,
        name: "Seafood Risotto",
        category: "Mains",
        price: 24,
        status: "Available",
        image: "../../images/seafood-risotto.jpg"
    },
    {
        id: 13,
        name: "Chocolate Brownie",
        category: "Desserts",
        price: 9,
        status: "Available",
        image: "../../images/brownie.jpg"
    },
    {
        id: 14,
        name: "Classic Cheesecake",
        category: "Desserts",
        price: 10,
        status: "Available",
        image: "../../images/cheesecake.jpg"
    },
    {
        id: 15,
        name: "Vanilla Ice Cream",
        category: "Desserts",
        price: 7,
        status: "Available",
        image: "../../images/ice-cream.jpg"
    },
    {
        id: 16,
        name: "Tiramisu",
        category: "Desserts",
        price: 11,
        status: "Available",
        image: "../../images/tiramisu.jpg"
    },
    {
        id: 17,
        name: "Lemon Tart",
        category: "Desserts",
        price: 9,
        status: "Available",
        image: "../../images/lemon-tart.jpg"
    },
    {
        id: 18,
        name: "Panna Cotta",
        category: "Desserts",
        price: 10,
        status: "Available",
        image: "../../images/panna-cotta.jpg"
    },
    {
        id: 19,
        name: "Iced Coffee",
        category: "Drinks",
        price: 5,
        status: "Available",
        image: "../../images/iced-coffee.jpg"
    },
    {
        id: 20,
        name: "Fresh Orange Juice",
        category: "Drinks",
        price: 6,
        status: "Available",
        image: "../../images/orange-juice.jpg"
    },
    {
        id: 21,
        name: "Strawberry Smoothie",
        category: "Drinks",
        price: 7,
        status: "Available",
        image: "../../images/strawberry-smoothie.jpg"
    },
    {
        id: 22,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 5,
        status: "Available",
        image: "../../images/lemonade.jpg"
    },
    {
        id: 23,
        name: "Matcha Latte",
        category: "Drinks",
        price: 6,
        status: "Available",
        image: "../../images/matcha-latte.jpg"
    },
    {
        id: 24,
        name: "Sparkling Mineral Water",
        category: "Drinks",
        price: 4,
        status: "Available",
        image: "../../images/mineral-water.jpg"
    }
];


if (localStorage.getItem("romduleMenu") === null) {

    localStorage.setItem(
        "romduleMenu",
        JSON.stringify(defaultMenu)
    );

}

let dishes = JSON.parse(
    localStorage.getItem("romduleMenu")
) || defaultMenu;


const menuTable = document.getElementById("menuTable");
const searchInput = document.getElementById("searchInput");
const dishCount = document.getElementById("dishCount");

const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const resetBtn = document.getElementById("resetBtn");

const dishDialog = document.getElementById("dishDialog");
const dishForm = document.getElementById("dishForm");
const dialogTitle = document.getElementById("dialogTitle");

const dishName = document.getElementById("dishName");
const dishCategory = document.getElementById("dishCategory");
const dishPrice = document.getElementById("dishPrice");
const dishStatus = document.getElementById("dishStatus");
const dishImage = document.getElementById("dishImage");
const imagePreview = document.getElementById("imagePreview");

let editingId = null;
let selectedImage = "";
let readingImage = false;


function saveMenu() {

    try {

        localStorage.setItem(
            "romduleMenu",
            JSON.stringify(dishes)
        );

        return true;

    } catch (error) {

        alert("Unable to save. Please use a smaller image.");

        return false;

    }

}


function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value;

    return element.innerHTML;

}


function renderMenu() {

    const keyword = searchInput.value.toLowerCase().trim();

    const filteredDishes = dishes.filter(dish => {

        return dish.name.toLowerCase().includes(keyword) ||
               dish.category.toLowerCase().includes(keyword);

    });

    if (filteredDishes.length === 1) {

        dishCount.textContent =
            filteredDishes.length + " dish";

    } else {

        dishCount.textContent =
            filteredDishes.length + " dishes";

    }

    menuTable.innerHTML = "";

    if (filteredDishes.length === 0) {

        menuTable.innerHTML =

            '<tr>' +
                '<td colspan="5" class="empty-message">' +
                    'No dishes found.' +
                '</td>' +
            '</tr>';

        return;

    }

    filteredDishes.forEach(dish => {

        const row = document.createElement("tr");

        let statusClass = "unavailable";

        if (dish.status === "Available") {

            statusClass = "available";

        }

        row.innerHTML =

            '<td>' +

                '<div class="dish-info">' +

                    '<span class="dish-name">' +
                        escapeHTML(dish.name) +
                    '</span>' +

                '</div>' +

            '</td>' +

            '<td>' +
                escapeHTML(dish.category) +
            '</td>' +

            '<td>$' +
                Number(dish.price).toFixed(2) +
            '</td>' +

            '<td>' +

                '<span class="status ' + statusClass + '">' +
                    escapeHTML(dish.status) +
                '</span>' +

            '</td>' +

            '<td>' +

                '<div class="action-buttons">' +

                    '<button class="btn-edit">' +
                        'Edit' +
                    '</button>' +

                    '<button class="btn-delete" aria-label="Delete dish">' +

                        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
                            '<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>' +
                        '</svg>' +

                    '</button>' +

                '</div>' +

            '</td>';


        const dishInfo = row.querySelector(".dish-info");

        const image = document.createElement("img");

        image.className = "dish-image";
        image.alt = dish.name;

        function showPlaceholder() {

            const placeholder = document.createElement("span");

            placeholder.className =
                "dish-image dish-placeholder";

            placeholder.textContent = "🍽️";

            image.replaceWith(placeholder);

        }

        image.addEventListener("error", showPlaceholder);

        dishInfo.prepend(image);

        if (dish.image) {

            image.src = dish.image;

        } else {

            showPlaceholder();

        }


        const editBtn = row.querySelector(".btn-edit");
        const deleteBtn = row.querySelector(".btn-delete");

        editBtn.addEventListener("click", function() {

            editDish(dish.id);

        });

        deleteBtn.addEventListener("click", function() {

            deleteDish(dish.id);

        });

        menuTable.appendChild(row);

    });

}


searchInput.addEventListener("input", renderMenu);


addBtn.addEventListener("click", function() {

    editingId = null;

    selectedImage = "";

    dialogTitle.textContent = "Add a dish";

    dishForm.reset();

    imagePreview.hidden = true;

    imagePreview.removeAttribute("src");

    dishDialog.showModal();

});


dishImage.addEventListener("change", function() {

    const file = dishImage.files[0];

    if (!file) {

        return;

    }

    if (!file.type.startsWith("image/")) {

        alert("Please select an image.");

        dishImage.value = "";

        return;

    }

    if (file.size > 500 * 1024) {

        alert("Please select an image smaller than 500 KB.");

        dishImage.value = "";

        return;

    }

    const reader = new FileReader();

    readingImage = true;

    reader.onload = function() {

        selectedImage = reader.result;

        imagePreview.src = selectedImage;

        imagePreview.hidden = false;

        readingImage = false;

    };

    reader.onerror = function() {

        readingImage = false;

        alert("Unable to read image.");

    };

    reader.readAsDataURL(file);

});


dishForm.addEventListener("submit", function(event) {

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

    if (readingImage) {

        alert("Please wait for the image to finish loading.");

        return;

    }

    const previousDishes = dishes.slice();

    if (editingId === null) {

        dishes.push({

            id: Date.now(),
            name: name,
            category: category,
            price: price,
            status: status,
            image: selectedImage

        });

    } else {

        dishes = dishes.map(dish => {

            if (dish.id === editingId) {

                return {

                    ...dish,
                    name: name,
                    category: category,
                    price: price,
                    status: status,
                    image: selectedImage

                };

            }

            return dish;

        });

    }

    if (!saveMenu()) {

        dishes = previousDishes;

        return;

    }

    renderMenu();

    dishDialog.close();

    editingId = null;

});


function editDish(id) {

    const dish = dishes.find(item => item.id === id);

    if (!dish) {

        return;

    }

    editingId = dish.id;

    dialogTitle.textContent = "Edit dish";

    dishForm.reset();

    dishName.value = dish.name;

    if (dish.category === "Main Courses") {

        dishCategory.value = "Mains";

    } else {

        dishCategory.value = dish.category;

    }

    dishPrice.value = dish.price;

    dishStatus.value = dish.status;

    selectedImage = dish.image || "";

    if (selectedImage !== "") {

        imagePreview.src = selectedImage;

        imagePreview.hidden = false;

    } else {

        imagePreview.hidden = true;

        imagePreview.removeAttribute("src");

    }

    dishDialog.showModal();

}


function deleteDish(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this dish?"
    );

    if (!confirmed) {

        return;

    }

    const previousDishes = dishes;

    dishes = dishes.filter(item => item.id !== id);

    if (!saveMenu()) {

        dishes = previousDishes;

        return;

    }

    renderMenu();

}


cancelBtn.addEventListener("click", function() {

    if (readingImage) {

        return;

    }

    dishDialog.close();

});


dishDialog.addEventListener("click", function(event) {

    if (event.target === dishDialog && !readingImage) {

        dishDialog.close();

    }

});


dishDialog.addEventListener("cancel", function(event) {

    if (readingImage) {

        event.preventDefault();

    }

});


resetBtn.addEventListener("click", function() {

    const confirmed = confirm(
        "Are you sure you want to reset all menu data?"
    );

    if (!confirmed) {

        return;

    }

    const previousDishes = dishes;

    dishes = JSON.parse(JSON.stringify(defaultMenu));

    if (!saveMenu()) {

        dishes = previousDishes;

        return;

    }

    searchInput.value = "";

    renderMenu();

});


renderMenu();