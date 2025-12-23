document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".needs-validation");
    const fullName = document.getElementById("fullName");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    form.addEventListener("submit", function (event) {

        // Full Name validation (only letters and spaces)
        const namePattern = /^[A-Za-z ]+$/;
        if (!namePattern.test(fullName.value.trim())) {
            fullName.setCustomValidity("Full Name should contain only letters");
        } else {
            fullName.setCustomValidity("");
        }

        // Password match validation
        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity("Passwords do not match");
        } else {
            confirmPassword.setCustomValidity("");
        }

        // Prevent submission if form is invalid
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }

        form.classList.add("was-validated");
    });
});
