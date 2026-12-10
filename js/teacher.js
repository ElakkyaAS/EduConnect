// EduConnect - Teacher Dashboard

const announcementForm = document.getElementById("announcementForm");
const assignmentForm = document.getElementById("assignmentForm");

const announcementsList = document.getElementById("announcementsList");
const assignmentsList = document.getElementById("assignmentsList");

// Store announcements
let announcements = [];

// Store assignments
let assignments = [];

// Publish Announcement
announcementForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("announcementTitle").value.trim();
    const description = document.getElementById("announcementDescription").value.trim();
    const category = document.getElementById("announcementCategory").value;

    if (!title || !description) return;

    const announcement = {
        title,
        description,
        category,
        date: new Date().toLocaleString()
    };

    announcements.push(announcement);

    announcementsList.innerHTML = "";

    announcements.forEach(item => {
        const div = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");
        const info = document.createElement("small");

        heading.textContent = item.title;
        details.textContent = item.description;
        info.textContent = `Category: ${item.category} | ${item.date}`;

        div.append(heading, details, info);
        announcementsList.appendChild(div);
    });

    document.getElementById("announcementStatus").textContent =
        "Announcement published successfully!";

    announcementForm.reset();
});

// Create Assignment
assignmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("assignmentTitle").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const description = document.getElementById("assignmentDescription").value.trim();
    const deadline = document.getElementById("deadline").value;

    if (!title || !subject || !description || !deadline) return;

    const assignment = {
        title,
        subject,
        description,
        deadline
    };

    assignments.push(assignment);

    assignmentsList.innerHTML = "";

    assignments.forEach(item => {
        const div = document.createElement("div");
        const heading = document.createElement("h3");
        const subjectText = document.createElement("p");
        const details = document.createElement("p");
        const dueDate = document.createElement("p");

        heading.textContent = item.title;
        subjectText.textContent = "Subject: " + item.subject;
        details.textContent = item.description;
        dueDate.textContent = "Deadline: " + item.deadline;

        div.append(heading, subjectText, details, dueDate);
        assignmentsList.appendChild(div);
    });

    document.getElementById("assignmentStatus").textContent =
        "Assignment created successfully!";

    assignmentForm.reset();
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    alert("Logout clicked!");
});

import {
    createAnnouncement,
    createAssignment,
    getAnnouncements,
    getAssignments,
    getUserRole,
    logoutUser
} from "./api.js";

// Check teacher access
async function checkTeacher() {
    try {
        const profile = await getUserRole();

        if (profile.role !== "teacher" || !profile.approved) {
            alert("You are not authorized to access this page.");
            window.location.href = "login.html";
            return false;
        }

        return true;

    } catch (error) {
        alert("Please log in first.");
        window.location.href = "login.html";
        return false;
    }
}

// Load dashboard data
async function loadDashboard() {
    try {
        const announcements = await getAnnouncements();
        const assignments = await getAssignments();

        document.getElementById("announcementCount").textContent =
            announcements.length;

        document.getElementById("assignmentCount").textContent =
            assignments.length;

        const announcementsList =
            document.getElementById("announcementsList");

        announcementsList.innerHTML = "";

        if (announcements.length === 0) {
            announcementsList.innerHTML = "<p>No announcements yet.</p>";
        } else {
            announcements.forEach(item => {
                announcementsList.innerHTML += `
                    <div class="dashboard-item">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <small>Category: ${item.category}</small>
                    </div>
                `;
            });
        }

        const assignmentsList =
            document.getElementById("assignmentsList");

        assignmentsList.innerHTML = "";

        if (assignments.length === 0) {
            assignmentsList.innerHTML = "<p>No assignments yet.</p>";
        } else {
            assignments.forEach(item => {
                assignmentsList.innerHTML += `
                    <div class="dashboard-item">
                        <h3>${item.title}</h3>
                        <p>Subject: ${item.subject}</p>
                        <p>${item.description}</p>
                        <small>Deadline: ${item.deadline || "Not specified"}</small>
                    </div>
                `;
            });
        }

    } catch (error) {
        console.error(error);
        alert("Unable to load dashboard: " + error.message);
    }
}

// Publish announcement
document.getElementById("announcementForm")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const title =
            document.getElementById("announcementTitle").value;

        const description =
            document.getElementById("announcementDescription").value;

        const category =
            document.getElementById("announcementCategory").value;

        try {
            await createAnnouncement(title, description, category);

            alert("Announcement published successfully!");

            document.getElementById("announcementForm").reset();

            loadDashboard();

        } catch (error) {
            alert("Error publishing announcement: " + error.message);
        }
    });

// Create assignment
document.getElementById("assignmentForm")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const title =
            document.getElementById("assignmentTitle").value;

        const subject =
            document.getElementById("assignmentSubject").value;

        const description =
            document.getElementById("assignmentDescription").value;

        const deadline =
            document.getElementById("assignmentDeadline").value;

        try {
            await createAssignment(title, subject, description, deadline);

            alert("Assignment created successfully!");

            document.getElementById("assignmentForm").reset();

            loadDashboard();

        } catch (error) {
            alert("Error creating assignment: " + error.message);
        }
    });

// Logout
document.getElementById("logoutBtn")
    .addEventListener("click", async () => {

        try {
            await logoutUser();
            window.location.href = "login.html";

        } catch (error) {
            alert("Logout failed: " + error.message);
        }
    });

// Start dashboard
const authorized = await checkTeacher();

if (authorized) {
    loadDashboard();
}
