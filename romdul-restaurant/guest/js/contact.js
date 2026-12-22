import { saveData, getData, generateID } from "../../shared/js/storage.js";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
}
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const newMessage = {
        id: generateID(),
        name: name,
        email: email,
        subject: subject,
        message: message,
        date: new Date().toISOString(),
        status: "unread"
    };
    const messages = getData("contactMessages");

    messages.push(newMessage);

    saveData("contactMessages", messages);

    alert("Your message has been sent successfully!");

    contactForm.reset();
});