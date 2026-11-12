
// Select the form
const contactForm = document.getElementById("contactForm");

// Set up the input fields
const username = document.getElementById("username");
const email = document.getElementById("email");
const age = document.getElementById("age");

// Set up the error messages
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const ageError = document.getElementById("ageError");

// Set up the success message
const successMessage = document.getElementById("successMessage");

// Name checker
function validateName() {

    const nameValue = username.value.trim();

    if (nameValue === "") {

        usernameError.textContent = "Please enter your name.";
        return false;

    } else {

        usernameError.textContent = "";
        return true;

    }
}

// Email pattern for validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email checker
function validateEmail() {

    const emailValue = email.value.trim();

    if (emailValue === "") {

        emailError.textContent = "Please enter your email.";
        return false;

    } else if (!emailPattern.test(emailValue)) {

        emailError.textContent = "Please enter a valid email address.";
        return false;

    } else {

        emailError.textContent = "";
        return true;

    }
}

// Age checker
function validateAge() {

    const ageValue = age.value.trim();
    const ageNumber = Number(ageValue);

    if (ageValue === "") {

        ageError.textContent = "Please enter your age.";
        return false;

    } else if (!Number.isFinite(ageNumber) || ageNumber < 1) {

        ageError.textContent = "Age must be a valid number of at least 1.";
        return false;

    } else {

        ageError.textContent = "";
        return true;

    }
}

// Name blur event
username.addEventListener("blur", validateName);

// Email blur event
email.addEventListener("blur", validateEmail);

// Age blur event
age.addEventListener("blur", validateAge);

// Submit feature validates all fields, clears the form, and shows the success message
contactForm.addEventListener("submit", function(event) {

    // Stops page from refreshing
    event.preventDefault();

    successMessage.textContent = "";

    const nameValid = validateName();
    const emailValid = validateEmail();
    const ageValid = validateAge();

    if (nameValid && emailValid && ageValid) {

        successMessage.textContent = "Form submitted successfully!";

        contactForm.reset();

        usernameError.textContent = "";
        emailError.textContent = "";
        ageError.textContent = "";

    }

});
