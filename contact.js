const form = document.querySelector(".contact-form");
const successMessage = document.querySelector(".success-message");
const firstName = document.querySelector("#first-name");
const lastName = document.querySelector("#last-name");
const email = document.querySelector("#email");
const generalOption = document.querySelector("#general");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

function setError(field, hasError) {
    const group = field.closest(".form-group");

    if (hasError) {
        group.classList.add("has-error");
    } else {
        group.classList.remove("has-error");
    }

    // Tell screen readers whether the field(s) in this group are wrong
    group.querySelectorAll("input, textarea").forEach((input) => {
        input.setAttribute("aria-invalid", hasError);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const queryChosen = document.querySelector('input[name="query-type"]:checked');

    setError(firstName, firstName.value.trim() === "");
    setError(lastName, lastName.value.trim() === "");
    setError(email, email.value.trim() === "" || !email.checkValidity());
    setError(generalOption, queryChosen === null);
    setError(message, message.value.trim() === "");
    setError(consent, !consent.checked);

    // If no field has an error, everything is valid!
    const hasErrors = form.querySelector(".has-error") !== null;

    if (hasErrors) {
        // Move the cursor to the first wrong field, so screen readers read its error
        const firstWrongField = form.querySelector(".has-error input, .has-error textarea");
        firstWrongField.focus();
    } else {
        successMessage.classList.add("show");   // show the message
        form.reset();                           // clear all the fields

        // hide the message again after 4 seconds
        setTimeout(() => {
            successMessage.classList.remove("show");
        }, 4000);
    }
});