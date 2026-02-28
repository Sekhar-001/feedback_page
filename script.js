const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ratingInput = document.getElementById("rating");
const messageInput = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const responseMsg = document.getElementById("responseMsg");

// Reusable validation functions
function validateName() {
    return nameInput.value.length >= 3;
}

function validateEmail() {
    return emailInput.value.includes("@");
}

function validateRating() {
    return ratingInput.value >= 1 && ratingInput.value <= 5;
}

// Keypress validation
nameInput.addEventListener("keyup", () => {
    nameInput.style.borderColor = validateName() ? "green" : "red";
});

emailInput.addEventListener("keyup", () => {
    emailInput.style.borderColor = validateEmail() ? "green" : "red";
});

ratingInput.addEventListener("keyup", () => {
    ratingInput.style.borderColor = validateRating() ? "green" : "red";
});

// Double-click submit
submitBtn.addEventListener("dblclick", async () => {

    if (!validateName() || !validateEmail() || !validateRating()) {
        alert("Please fix errors before submitting!");
        return;
    }

    const feedbackData = {
        name: nameInput.value,
        email: emailInput.value,
        rating: ratingInput.value,
        message: messageInput.value
    };

    const response = await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData)
    });

    const result = await response.json();
    responseMsg.innerText = result.message;
});