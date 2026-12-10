
import {
    registerUser,
    loginUser,
    getUserRole
} from "./api.js";

// STUDENT REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            await registerUser(name, email, password);

            alert("Registration successful! You can now log in.");

            window.location.href = "login.html";

        } catch (error) {
            alert("Registration failed: " + error.message);
        }
    });
}


// USER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            await loginUser(email, password);

            const profile = await getUserRole();

            if (!profile.approved) {
                alert("Your account is not approved.");
                return;
            }

            if (profile.role === "teacher") {
                window.location.href = "teacher.html";
            } 
            else if (profile.role === "student") {
                window.location.href = "student.html";
            } 
            else {
                alert("Invalid user role.");
            }

        } catch (error) {
            alert("Login failed: " + error.message);
        }
    });
}
