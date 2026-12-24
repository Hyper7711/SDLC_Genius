
/* =========================================
   SDLC GENIUS — WORKSPACE JAVASCRIPT
   Interactive Frontend Prototype
   Demo data only — no live AI integration
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeWorkspaceNavigation();
    initializeMobileSidebar();
    initializeSectionActions();
    initializeAssistant();
});


/* =========================================
   1. SIDEBAR NAVIGATION
========================================= */

function initializeWorkspaceNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".workspace-section");
    const breadcrumb = document.querySelector(".breadcrumb");

    function activateSection(sectionId) {
        const target = document.getElementById(sectionId);

        if (!target || !target.classList.contains("workspace-section")) {
            return;
        }

        sections.forEach(section => {
            section.classList.toggle("active", section.id === sectionId);
        });

        navItems.forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.section === sectionId
            );
        });

        const activeItem = [...navItems].find(
            item => item.dataset.section === sectionId
        );

        if (breadcrumb && activeItem) {
            breadcrumb.textContent =
                `Workspace / ${activeItem.textContent.trim()}`;
        }

        document.getElementById("workspaceSidebar")?.classList.remove("open");

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            activateSection(item.dataset.section);
        });
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            activateSection(button.dataset.go);
        });
    });

    // Allow other workspace functions to navigate between sections.
    window.navigateWorkspace = activateSection;
}

/* =========================================
   2. MOBILE SIDEBAR
========================================= */

function initializeMobileSidebar() {
    const menuButton = document.getElementById("mobileMenu");
    const sidebar = document.getElementById("workspaceSidebar");

    if (!menuButton || !sidebar) return;

    menuButton.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 768 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }
    });
}

/* =========================================
   3. GENERAL SECTION ACTIONS
========================================= */

function initializeSectionActions() {

    // Add Requirement
    document.getElementById("addRequirementBtn")
        ?.addEventListener("click", addRequirement);

    // Add Development Task
    document.getElementById("addDevTaskBtn")
        ?.addEventListener("click", addDevelopmentTask);

    // Add Test Case
    document.getElementById("addTestBtn")
        ?.addEventListener("click", addTestCase);

    // Create Document
    document.getElementById("newDocumentBtn")
        ?.addEventListener("click", createDocument);

    // New Task shortcut
    document.getElementById("newTaskBtn")
        ?.addEventListener("click", () => {
            window.navigateWorkspace?.("development");
            setTimeout(addDevelopmentTask, 150);
        });
}

/* =========================================
   4. REQUIREMENT MANAGEMENT
========================================= */

function addRequirement() {
    const title = prompt("Enter requirement title:");

    if (!title || !title.trim()) return;

    const description = prompt("Enter requirement description:") || "No description provided";

    const table = document.getElementById("requirementsTable");

    if (!table) return;

    const row = table.insertRow(-1);

    row.innerHTML = `
        <td>REQ-${Date.now().toString().slice(-5)}</td>
        <td>${escapeHTML(title.trim())}</td>
        <td>${escapeHTML(description.trim())}</td>
        <td><span class="status-label status-pending">Pending</span></td>
    `;

    showNotification("Requirement added to demo workspace.");
}

/* =========================================
   5. DEVELOPMENT TASK MANAGEMENT
========================================= */

function addDevelopmentTask() {
    const title = prompt("Enter development task:");

    if (!title || !title.trim()) return;

    const taskList = document.getElementById("developmentTaskList");

    if (!taskList) return;

    const task = document.createElement("div");

    task.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const details = document.createElement("div");

    const heading = document.createElement("h4");
    heading.textContent = title.trim();

    const description = document.createElement("p");
    description.textContent = "New demo task";

    details.append(heading, description);
    task.append(checkbox, details);

    taskList.appendChild(task);

    checkbox.addEventListener("change", () => {
        heading.style.textDecoration = checkbox.checked
            ? "line-through"
            : "none";

        heading.style.opacity = checkbox.checked ? "0.55" : "1";

        showNotification(
            checkbox.checked ? "Task completed." : "Task reopened."
        );
    });

    showNotification("Development task added.");
}

/* =========================================
   6. TEST CASE MANAGEMENT
========================================= */

function addTestCase() {
    const title = prompt("Enter test case name:");

    if (!title || !title.trim()) return;

    const description = prompt("Enter test case description:");

    if (!description || !description.trim()) return;

    const tableBody = document.getElementById("testCaseTableBody");

    if (!tableBody) {
        showNotification("Test case table body was not found.");
        return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>TC-${Date.now().toString().slice(-5)}</td>
        <td>${escapeHTML(title.trim())}</td>
        <td>${escapeHTML(description.trim())}</td>
        <td><span class="table-status pending">Pending</span></td>
    `;

    tableBody.appendChild(row);

    const total = document.getElementById("totalTestCases");
    const passed = document.getElementById("passedTestCases");
    const pending = document.getElementById("pendingTestCases");

    if (total) total.textContent = Number(total.textContent) + 1;
    if (pending) pending.textContent = Number(pending.textContent) + 1;

    showNotification("Test case added successfully!");
}


/* =========================================
   7. DOCUMENT CREATION
========================================= */

function createDocument() {
    const title = prompt("Enter document name:");

    if (!title || !title.trim()) return;

    const documentGrid = document.querySelector(".document-grid");

    if (!documentGrid) return;

    const card = document.createElement("div");
    card.className = "document-card";

    const icon = document.createElement("div");
    icon.className = "document-icon";
    icon.textContent = "📄";

    const heading = document.createElement("h3");
    heading.textContent = title.trim();

    const description = document.createElement("p");
    description.textContent = "New demo document";

    card.append(icon, heading, description);
    documentGrid.appendChild(card);

    showNotification("Document created in demo workspace.");
}

/* =========================================
   8. SIMULATED AI ASSISTANT
========================================= */

function initializeAssistant() {
    const form = document.getElementById("assistantForm");
    const input = document.getElementById("assistantInput");
    const messages = document.getElementById("chatMessages");

    if (!form || !input || !messages) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const message = input.value.trim();

        if (!message) return;

        addChatMessage(message, "user");

        input.value = "";

        // Predefined demo response, not a live AI call.
        setTimeout(() => {
            addChatMessage(generateDemoResponse(message), "assistant");
        }, 500);
    });

    document.querySelectorAll(".assistant-tool").forEach(button => {
        button.addEventListener("click", () => {
            const promptText = button.dataset.prompt;

            if (!promptText) return;

            input.value = promptText;
            form.requestSubmit();
        });
    });
}

function addChatMessage(message, type) {
    const messages = document.getElementById("chatMessages");

    if (!messages) return;

    const bubble = document.createElement("div");

    bubble.className = `chat-message ${type}`;
    bubble.textContent = message;

    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
}

function generateDemoResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("requirement")) {
        return "Demo suggestion: Start by identifying functional and non-functional requirements. Define each requirement with a unique ID, description, priority, and acceptance criteria. This is a predefined prototype response.";
    }

    if (text.includes("design") || text.includes("architecture")) {
        return "Demo suggestion: Begin with a high-level architecture diagram. Identify the frontend, backend, database, external services, and communication between components. This is a predefined prototype response.";
    }

    if (text.includes("test")) {
        return "Demo suggestion: Prepare unit, integration, system, and acceptance test cases. Include test IDs, test steps, expected results, and execution status. This is a predefined prototype response.";
    }

    if (text.includes("documentation") || text.includes("document")) {
        return "Demo suggestion: Organize your documentation into SRS, system design, API documentation, test reports, and user manuals. This is a predefined prototype response.";
    }

    if (text.includes("code") || text.includes("development")) {
        return "Demo suggestion: Break development into small modules. Implement one feature at a time, validate inputs, handle errors, and test each module before integration. This is a predefined prototype response.";
    }

    return "I'm the SDLC Genius AI Assistant prototype. I can demonstrate suggestions for requirements, system design, development, testing, and documentation. My responses are currently predefined examples; live AI integration is not connected yet.";
}

/* =========================================
   9. NOTIFICATION SYSTEM
========================================= */

function showNotification(message) {
    let notification = document.getElementById("workspaceNotification");

    if (!notification) {
        notification = document.createElement("div");

        notification.id = "workspaceNotification";

        Object.assign(notification.style, {
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: "9999",
            maxWidth: "calc(100vw - 32px)",
            padding: "13px 18px",
            border: "1px solid rgba(139, 92, 246, 0.4)",
            borderRadius: "10px",
            background: "#171c32",
            color: "#ffffff",
            fontSize: "13px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
            opacity: "0",
            transition: "opacity 0.2s ease"
        });

        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.style.opacity = "1";

    clearTimeout(notification.hideTimer);

    notification.hideTimer = setTimeout(() => {
        notification.style.opacity = "0";
    }, 2500);
}

/* =========================================
   10. HTML ESCAPING
========================================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}
