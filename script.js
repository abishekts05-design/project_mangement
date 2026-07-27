// ---------------------- REGISTER ----------------------

async function register() {

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            window.location.href = "login.html";
        }

    } catch (err) {

        console.log(err);
        alert("Server Error");

    }

}

// ---------------------- LOGIN ----------------------

async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            localStorage.setItem("userEmail", email);
            window.location.href = "dashboard.html";
        }

    } catch (err) {

        console.log(err);
        alert("Server Error");

    }

}

// ---------------------- CREATE PROJECT ----------------------

async function createProject() {

    const projectName = document.getElementById("projectName").value;
    const description = document.getElementById("description").value;
    const createdBy = document.getElementById("createdBy").value;

    if (projectName === "" || description === "" || createdBy === "") {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/project", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                projectName,
                description,
                createdBy
            })
        });

        const data = await response.json();

        alert(data.message);

        document.getElementById("projectName").value = "";
        document.getElementById("description").value = "";
        document.getElementById("createdBy").value = "";

        loadProjects();

    } catch (err) {

        console.log(err);
        alert("Server Error");

    }

}

// ---------------------- CREATE TASK ----------------------

async function createTask() {

    const projectName = document.getElementById("taskProject").value;
    const taskName = document.getElementById("taskName").value;
    const assignedTo = document.getElementById("assignedTo").value;

    if (projectName === "" || taskName === "" || assignedTo === "") {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/task", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                projectName,
                taskName,
                assignedTo
            })
        });

        const data = await response.json();

        alert(data.message);

        document.getElementById("taskProject").value = "";
        document.getElementById("taskName").value = "";
        document.getElementById("assignedTo").value = "";

        loadTasks();

    } catch (err) {

        console.log(err);
        alert("Server Error");

    }

}

// ---------------------- LOAD PROJECTS ----------------------

async function loadProjects() {

    const projectsDiv = document.getElementById("projects");

    if (!projectsDiv) return;

    try {

        const response = await fetch("/projects");

        const projects = await response.json();

        projectsDiv.innerHTML = "";

        projects.forEach(project => {

            projectsDiv.innerHTML += `
                <div class="project-card">
                    <h3>${project.projectName}</h3>
                    <p>${project.description}</p>
                    <p><b>Created By:</b> ${project.createdBy}</p>
                    <hr>
                </div>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}

// ---------------------- LOAD TASKS ----------------------

async function loadTasks() {

    const tasksDiv = document.getElementById("tasks");

    if (!tasksDiv) return;

    try {

        const response = await fetch("/tasks");

        const tasks = await response.json();

        tasksDiv.innerHTML = "";

        tasks.forEach(task => {

            tasksDiv.innerHTML += `
                <div class="task-card">
                    <h3>${task.taskName}</h3>
                    <p><b>Project:</b> ${task.projectName}</p>
                    <p><b>Assigned To:</b> ${task.assignedTo}</p>
                    <p><b>Status:</b> ${task.status}</p>
                    <hr>
                </div>
            `;

        });

    } catch (err) {

        console.log(err);

    }

}

// ---------------------- LOGOUT ----------------------

function logout() {

    localStorage.removeItem("userEmail");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";

}

// ---------------------- AUTO LOAD ----------------------

loadProjects();
loadTasks();