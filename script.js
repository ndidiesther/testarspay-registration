// ==============================
// TestarsPay Registration Script
// ==============================

// Get form elements
const registerForm = document.getElementById("registerForm");
const hoverCard = document.getElementById("hoverCard");
const hoverMessage = document.getElementById("hoverMessage");

// ==============================
// Hover Effect
// ==============================
if (hoverCard && hoverMessage) {
    hoverCard.addEventListener("mouseenter", () => {
        hoverMessage.textContent = "👋 Welcome to TestarsPay!";
    });

    hoverCard.addEventListener("mouseleave", () => {
        hoverMessage.textContent = "Hover over this card to learn more.";
    });
}

// ==============================
// Registration Form
// ==============================
if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const phone = document.getElementById("phone").value.trim();
        const country = document.getElementById("country").value;
        const terms = document.getElementById("terms").checked;

        // Validate required fields
        if (
            fullName === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === "" ||
            phone === "" ||
            country === ""
        ) {
            alert("Please complete all fields.");
            return;
        }

        // Validate password match
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Validate password length
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        // Validate checkbox
        if (!terms) {
            alert("Please accept the Terms & Conditions.");
            return;
        }

        // Save name for success page
        localStorage.setItem("customerName", fullName);

        // Redirect
        window.location.href = "success.html";
    });

}