
// Get the login form
const loginForm = document.getElementById("loginForm");

// Get the error message element
const errorMessage = document.getElementById("errorMessage");

// Demo administrator credentials
const ADMIN_EMAIL = "admin@restaurant.com";
const ADMIN_PASSWORD = "admin123";

// Listen for form submission
loginForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the values entered by the administrator
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Check the login credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {

        // Clear previous error message
        errorMessage.textContent = "";

        // Save a demo login session
        sessionStorage.setItem("adminLoggedIn", "true");

        // Redirect to the dashboard
        window.location.href = "pages/dashboard.html";

    } else {

        // Display an error message
        errorMessage.textContent = "Invalid email or password. Please try again.";

    }

});
