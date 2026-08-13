// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        message.textContent = "Registration successful!";
        message.style.color = "green";

        registerForm.reset();

        setTimeout(function() {
            window.location.href = "index.html";
        }, 1500);
    });
}


// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedEmail = localStorage.getItem("email");
        const storedPassword = localStorage.getItem("password");

        const message = document.getElementById("loginMessage");

        if (email === storedEmail && password === storedPassword) {

            message.textContent = "Login successful!";
            message.style.color = "green";

        } else {

            message.textContent = "Invalid email or password!";
            message.style.color = "red";
        }
    });
}