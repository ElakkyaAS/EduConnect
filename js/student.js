
import {
    getCurrentUser,
    getAnnouncements,
    getAssignments,
    submitAssignment,
    getMySubmissions,
    getMaterials,
    logoutUser
} from "./api.js";

// 1. Check student login
async function initializeDashboard() {
    try {
        const user = await getCurrentUser();

        if (!user || user.role !== "student") {
            window.location.href = "login.html";
            return;
        }

        document.getElementById("studentName").textContent =
            user.full_name || "Student";

        await loadDashboard();

    } catch (error) {
        console.error(error);
        alert("Unable to load dashboard. Please login again.");
    }
}

// 2. Load all dashboard information
async function loadDashboard() {
    await loadAnnouncements();
    await loadAssignments();
    await loadSubmissions();
    await loadMaterials();
}

// 3. Display announcements
async function loadAnnouncements() {
    const container = document.getElementById("announcementsList");

    try {
        const announcements = await getAnnouncements();

        container.replaceChildren();

        document.getElementById("noticeCount").textContent =
            announcements.length;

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
            category.textContent = "Category: " + (item.category || "General");

            card.append(title, description, category);
            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent = "Could not load announcements.";
    }
}

// 4. Display assignments
async function loadAssignments() {
    const container = document.getElementById("assignmentsList");
    const dropdown = document.getElementById("assignmentId");

    try {
        const assignments = await getAssignments();

        container.replaceChildren();
        dropdown.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Choose Assignment";
        dropdown.appendChild(placeholder);

        document.getElementById("assignmentCount").textContent =
            assignments.length;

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
            subject.textContent = "Subject: " + (item.subject || "General");

            const description = document.createElement("p");
            description.textContent = item.description || "";

            const deadline = document.createElement("p");
            deadline.textContent = item.deadline
                ? "Deadline: " + new Date(item.deadline).toLocaleString()
                : "No deadline";

            card.append(title, subject, description, deadline);
            container.appendChild(card);

            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.title;

            dropdown.appendChild(option);
        });

    } catch (error) {
        console.error(error);
        container.textContent = "Could not load assignments.";
    }
}

// 5. Display submission count
async function loadSubmissions() {
    try {
        const submissions = await getMySubmissions();

        document.getElementById("submissionCount").textContent =
            submissions.length;

    } catch (error) {
        console.error(error);
    }
}

// 6. Submit assignment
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

        message.textContent = "Submitting
