
import {
    getUserRole,
    getAnnouncements,
    getAssignments,
    submitAssignment,
    logoutUser
} from "./api.js";

// 1. Check student login
async function initializeDashboard() {
    try {
        const user = await getUserRole();

        if (user.role !== "student" || !user.approved) {
            alert("You are not authorized to access this page.");
            window.location.href = "login.html";
            return;
        }

        document.getElementById("studentName").textContent =
            user.full_name || "Student";

        await loadDashboard();

    } catch (error) {
        console.error("Dashboard error:", error);
        alert("Unable to load dashboard: " + error.message);
    }
}

// 2. Load dashboard information
async function loadDashboard() {
    await loadAnnouncements();
    await loadAssignments();
}

// 3. Display announcements
async function loadAnnouncements() {
    const container = document.getElementById("announcementsList");
    const counter = document.getElementById("noticeCount");

    try {
        const announcements = await getAnnouncements();

        container.replaceChildren();

        // Update announcement count
        counter.textContent = announcements.length;

        if (announcements.length === 0) {
            container.textContent = "No announcements available.";
            return;
        }

        announcements.forEach(item => {
            const card = document.createElement("div");
            card.className = "announcement-card";

            const title = document.createElement("h3");
            title.textContent = item.title;

            const description = document.createElement("p");
            description.textContent = item.description;

            const category = document.createElement("p");
            category.textContent =
                "Category: " + (item.category || "General");

            card.append(title, description, category);
            container.appendChild(card);
        });

    } catch (error) {
        console.error("Announcement error:", error);
        container.textContent = "Could not load announcements.";
    }
}

// 4. Display assignments
async function loadAssignments() {
    const container = document.getElementById("assignmentsList");
    const dropdown = document.getElementById("assignmentId");
    const counter = document.getElementById("assignmentCount");

    try {
        const assignments = await getAssignments();

        container.replaceChildren();
        dropdown.replaceChildren();

        counter.textContent = assignments.length;

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Choose Assignment";
        dropdown.appendChild(placeholder);

        if (assignments.length === 0) {
            container.textContent = "No assignments available.";
            return;
        }

        assignments.forEach(item => {
            const card = document.createElement("div");
            card.className = "assignment-card";

            const title = document.createElement("h3");
            title.textContent = item.title;

            const subject = document.createElement("p");
            subject.textContent =
                "Subject: " + (item.subject || "General");

            const description = document.createElement("p");
            description.textContent = item.description || "";

            const deadline = document.createElement("p");
            deadline.textContent = item.deadline
                ? "Deadline: " +
                  new Date(item.deadline).toLocaleString()
                : "No deadline";

            card.append(title, subject, description, deadline);
            container.appendChild(card);

            // Add assignment to submission dropdown
            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.title;

            dropdown.appendChild(option);
        });

    } catch (error) {
        console.error("Assignment error:", error);
        container.textContent = "Could not load assignments.";
    }
}

// 5. Submit assignment
document.getElementById("submissionForm")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const assignmentId =
            document.getElementById("assignmentId").value;

        const url =
            document.getElementById("submissionUrl").value.trim();

        const message =
            document.getElementById("submissionMessage");

        if (!assignmentId || !url) {
            message.textContent = "Please complete all fields.";
            return;
        }

        try {
            const parsedUrl = new URL(url);

            if (!["https:", "http:"].includes(parsedUrl.protocol)) {
                throw new Error("Invalid submission link.");
            }

            message.textContent = "Submitting...";

            await submitAssignment(assignmentId, url);

            message.textContent =
                "Assignment submitted successfully!";

            document.getElementById("submissionForm").reset();

        } catch (error) {
            console.error("Submission error:", error);

            message.textContent =
                "Submission failed: " + error.message;
        }
    });

// 6. Logout
document.getElementById("logoutBtn")
    .addEventListener("click", async () => {

        try {
            await logoutUser();

            window.location.href = "login.html";

        } catch (error) {
            alert("Logout failed: " + error.message);
        }
    });

// 7. Start student dashboard
initializeDashboard();
