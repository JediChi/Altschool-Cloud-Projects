const form = document.getElementById("registrationForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const ageInput = document.getElementById("age");
const successMessage = document.getElementById("successMessage");
const promptNameBtn = document.getElementById("promptNameBtn");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function setFieldState(input, messageElementId, errorMessage) {
    const messageElement = document.getElementById(messageElementId);

    if (errorMessage) {
        input.classList.remove("valid");
        input.classList.add("invalid");
        messageElement.textContent = errorMessage;
        return false;
    }

    input.classList.remove("invalid");
    input.classList.add("valid");
    messageElement.textContent = "";
    return true;
}

function validateFullName() {
    const value = fullNameInput.value.trim();
    const words = value.split(/\s+/).filter(Boolean);

    if (value === "") {
        return setFieldState(fullNameInput, "fullNameError", "Full Name is required.");
    }

    if (words.length < 2) {
        return setFieldState(fullNameInput, "fullNameError", "Enter at least two names.");
    }

    return setFieldState(fullNameInput, "fullNameError", "");
}

function validateEmail() {
    const value = emailInput.value.trim();

    if (!emailRegex.test(value)) {
        return setFieldState(emailInput, "emailError", "Enter a valid email address.");
    }

    return setFieldState(emailInput, "emailError", "");
}

function validatePassword() {
    const value = passwordInput.value;

    if (!passwordRegex.test(value)) {
        return setFieldState(
            passwordInput,
            "passwordError",
            "Password must be 8+ chars with uppercase, number, and special character."
        );
    }

    return setFieldState(passwordInput, "passwordError", "");
}

function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === "") {
        return setFieldState(confirmPasswordInput, "confirmPasswordError", "Passwords do not match.");
    }

    return setFieldState(confirmPasswordInput, "confirmPasswordError", "");
}

function validateAge() {
    const ageValue = Number(ageInput.value);

    if (Number.isNaN(ageValue) || ageInput.value.trim() === "") {
        return setFieldState(ageInput, "ageError", "Age is required.");
    }

    if (ageValue < 18) {
        return setFieldState(ageInput, "ageError", "You must be 18 or older.");
    }

    return setFieldState(ageInput, "ageError", "");
}

function validateForm() {
    const checks = [
        validateFullName(),
        validateEmail(),
        validatePassword(),
        validateConfirmPassword(),
        validateAge()
    ];

    return checks.every(Boolean);
}

function showAlertForFirstError() {
    const firstError = document.querySelector(".message:not(:empty)");
    if (firstError) {
        alert(firstError.textContent);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.style.display = "none";

    const isValid = validateForm();

    if (!isValid) {
        showAlertForFirstError();

        if (fullNameInput.value.trim() === "") {
            const promptedName = prompt("Please enter your full name (at least two words):");
            if (promptedName !== null) {
                fullNameInput.value = promptedName.trim();
                validateFullName();
            }
        }

        return;
    }

    successMessage.style.display = "block";
    alert("Success! Registration form submitted.");
    form.reset();

    const allInputs = form.querySelectorAll("input");
    allInputs.forEach((input) => {
        input.classList.remove("valid", "invalid");
    });
});

promptNameBtn.addEventListener("click", () => {
    const promptedName = prompt("Enter your full name:");
    if (promptedName !== null) {
        fullNameInput.value = promptedName.trim();
        validateFullName();
    }
});

fullNameInput.addEventListener("input", validateFullName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
    validatePassword();
    validateConfirmPassword();
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);
ageInput.addEventListener("input", validateAge);
