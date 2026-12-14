
/* =====================================
   NEXUS COMMAND CENTER
   JAVASCRIPT FUNCTIONALITY
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const navLinks = document.querySelectorAll(".nav-link");
    const createButton = document.querySelector(".primary-button");
    const searchButton = document.querySelector('[aria-label="Search"]');
    const notificationButton = document.querySelector('[aria-label="Notifications"]');
    const projectsTable = document.querySelector("tbody");
    const chart = document.querySelector(".chart-placeholder");

    // SIDEBAR NAVIGATION
    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            const section = link.querySelector("span").textContent;

            console.log("Selected section:", section);

        });

    });


    // CREATE PROJECT
    if (createButton && projectsTable) {

        createButton.addEventListener("click", () => {

            const projectName = prompt("Enter your project name:");

            if (!projectName || !projectName.trim()) {
                return;
            }

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(projectName.trim())}</td>
                <td>Frankline</td>
                <td>
                    <span class="status pending-status">
                        Pending
                    </span>
                </td>
                <td>0%</td>
            `;

            projectsTable.appendChild(row);

            updateProjectCount();

            alert("Project created successfully.");

        });

    }


    // SAFE HTML TEXT
    function escapeHTML(value) {

        return value.replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);

    }


    // UPDATE PROJECT STATISTICS
    function updateProjectCount() {

        const rows = projectsTable.querySelectorAll("tr");
        const projectCard = document.querySelectorAll(".stat-card h2")[1];

        if (projectCard) {
            projectCard.textContent = rows.length;
        }

    }


    // SEARCH FUNCTION
    if (searchButton) {

        searchButton.addEventListener("click", () => {

            const search = prompt("Search projects or customers:");

            if (search === null) return;

            const rows = document.querySelectorAll("tbody tr");

            let found = 0;

            rows.forEach(row => {

                const matches = row.textContent
                    .toLowerCase()
                    .includes(search.toLowerCase());

                row.style.display = matches ? "" : "none";

                if (matches) found++;

            });

            if (found === 0) {
                alert("No matching projects found.");
            }

        });

    }


    // NOTIFICATIONS
    if (notificationButton) {

        notificationButton.addEventListener("click", () => {

            alert(
                "Notifications\n\n" +
                "1. New project created\n" +
                "2. New customer added\n" +
                "3. Monthly report generated"
            );

        });

    }


    // ANALYTICS CHART
    if (chart) {

        const chartValues = [35, 55, 42, 75, 60, 88, 72];

        chart.innerHTML = `
            <div class="chart-bars">
                ${chartValues.map((value, index) => `
                    <div class="chart-column">
                        <div class="chart-bar"
                             style="height:${value}%"
                             title="Day ${index + 1}: ${value}">
                        </div>
                        <span>Day ${index + 1}</span>
                    </div>
                `).join("")}
            </div>
        `;

    }


    // CURRENT DATE
    const dateDisplay = document.createElement("div");

    dateDisplay.className = "current-date";

    dateDisplay.textContent = new Date().toLocaleDateString(
        "en-KE",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

    const welcomeSection = document.querySelector(".welcome-section");

    if (welcomeSection) {
        welcomeSection.appendChild(dateDisplay);
    }


    console.log("NEXUS Dashboard initialized successfully.");

});


document.addEventListener("DOMContentLoaded", () => {

    // LIVE CLOCK
    function updateClock() {
        const now = new Date();

        const time = now.toLocaleTimeString("en-KE", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        const date = now.toLocaleDateString("en-KE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const clock = document.getElementById("liveClock");
        const dateDisplay = document.getElementById("currentDate");

        if (clock) clock.textContent = time;
        if (dateDisplay) dateDisplay.textContent = date;
    }

    updateClock();
    setInterval(updateClock, 1000);


    // SIDEBAR NAVIGATION
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            const pageName = link.textContent.trim();

            console.log("Selected section:", pageName);
        });
    });


    // PROJECT COUNT
    function updateProjectCount() {
        const projectRows = document.querySelectorAll("#projectTable tbody tr");
        const countElement = document.getElementById("projectCount");

        if (countElement) {
            countElement.textContent = projectRows.length;
        }
    }


    // ADD PROJECT
    const addProjectButton = document.getElementById("addProject");

    if (addProjectButton) {
        addProjectButton.addEventListener("click", () => {
            const projectName = prompt("Enter project name:");

            if (!projectName || !projectName.trim()) return;

            const tableBody = document.querySelector("#projectTable tbody");

            if (!tableBody) return;

            const row = document.createElement("tr");
            const nameCell = document.createElement("td");

            nameCell.textContent = projectName.trim();
            row.appendChild(nameCell);

            const statusCell = document.createElement("td");
            statusCell.textContent = "In Progress";
            row.appendChild(statusCell);

            const dateCell = document.createElement("td");
            dateCell.textContent = new Date().toLocaleDateString();
            row.appendChild(dateCell);

            tableBody.appendChild(row);

            updateProjectCount();
        });
    }


    // PROJECT SEARCH
    const searchInput = document.querySelector(".search-box input");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const searchTerm = searchInput.value.toLowerCase();

            const rows = document.querySelectorAll("#projectTable tbody tr");

            rows.forEach(row => {
                const matches = row.textContent.toLowerCase().includes(searchTerm);
                row.style.display = matches ? "" : "none";
            });
        });
    }


    // ANALYTICS CHART
    const chart = document.querySelector(".chart-bars");

    if (chart) {
        const values = [35, 55, 42, 75, 60, 88, 72];

        chart.innerHTML = "";

        values.forEach((value, index) => {
            const column = document.createElement("div");
            column.className = "chart-column";

            const bar = document.createElement("div");
            bar.className = "chart-bar";
            bar.style.height = value + "%";

            const label = document.createElement("span");
            label.textContent = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index];

            column.appendChild(bar);
            column.appendChild(label);
            chart.appendChild(column);
        });
    }


    // NOTIFICATIONS
    const notificationButton = document.querySelector(".notification-btn");

    if (notificationButton) {
        notificationButton.addEventListener("click", () => {
            alert("You are all caught up. No new notifications.");
        });
    }

    updateProjectCount();

    console.log("NEXUS dashboard initialized successfully.");
});
