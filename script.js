// Dark and Light Mode

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerHTML = "☀️ Light Mode";
    } else {
        themeButton.innerHTML = "🌙 Dark Mode";
    }

});


// Contact Form Email Validation

const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        emailError.textContent = "Email is required!";
    }
    else if (!emailInput.checkValidity()) {
        emailError.textContent = "Please enter a valid email!";
    }
    else {
        emailError.textContent = "";
        alert("Email validation successful!");
    }

});


// Back to Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});