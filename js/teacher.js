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

