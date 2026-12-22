// Get the logout button
const logoutButton = document.getElementById("logoutButton");

// Listen for the logout button click
logoutButton.addEventListener("click", function () {

    // Remove the admin login session
    sessionStorage.removeItem("adminLoggedIn");

    // Redirect to the admin login page
    window.location.href = "../index.html";

});