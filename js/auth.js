

import {
    loginUser,
    registerUser,
    getUserRole
} from "./api.js";

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const message = document.getElementById("loginMessage");

        try {
            await loginUser(email, password);

            const role = await getUserRole();

            if (role === "teacher") {
                window.location.href = "teacher.html";
            } else if (role === "student") {
                window.location.href = "student.html";
            } else {
                message.textContent = "Account is awaiting approval.";
            }

        } catch (error) {
            message.textContent = error.message;
        }
    });
}

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;
        const role = document.getElementById("role").value;

        const message =
            document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        try {
            await registerUser(name, email, password, role);

            message.textContent =
                role === "teacher"
                ? "Teacher registration submitted for approval."
                : "Registration successful. Please login.";

            registerForm.reset();

        } catch (error) {
            message.textContent = error.message;
        }
    });
}
