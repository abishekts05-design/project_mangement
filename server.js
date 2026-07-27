const express = require("express");
const mongoose = require("mongoose");

const User = require("./models/User");
const Project = require("./models/Project");
const Task = require("./models/Task");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://harishasasikumar23_db_user:HARI2404@ac-aedydoh-shard-00-00.k8apvzt.mongodb.net:27017,ac-aedydoh-shard-00-01.k8apvzt.mongodb.net:27017,ac-aedydoh-shard-00-02.k8apvzt.mongodb.net:27017/projectmanagement?ssl=true&replicaSet=atlas-q4sk68-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Home Page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// ================= REGISTER =================

app.post("/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists!"
            });
        }

        const newUser = new User({
            username,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration Successful!"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Registration Failed!"
        });

    }

});

// ================= LOGIN =================

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const existingUser = await User.findOne({
            email,
            password
        });

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid Email or Password!"
            });
        }

        res.json({
            message: "Login Successful!"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Login Failed!"
        });

    }

});

// ================= CREATE PROJECT =================

app.post("/project", async (req, res) => {
    console.log(req.body);

    try {

        const { projectName, description, createdBy } = req.body;

        const newProject = new Project({
            projectName,
            description,
            createdBy
        });

        await newProject.save();

        res.json({
            message: "Project Created Successfully!"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Project Creation Failed!"
        });

    }

});

// ================= GET PROJECTS =================

app.get("/projects", async (req, res) => {

    try {

        const projects = await Project.find().sort({ createdAt: -1 });

        res.json(projects);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error Fetching Projects!"
        });

    }

});

// ================= CREATE TASK =================

app.post("/task", async (req, res) => {

    try {

        const { projectName, taskName, assignedTo } = req.body;

        const newTask = new Task({
            projectName,
            taskName,
            assignedTo
        });

        await newTask.save();

        res.json({
            message: "Task Created Successfully!"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Task Creation Failed!"
        });

    }

});

// ================= GET TASKS =================

app.get("/tasks", async (req, res) => {

    try {

        const tasks = await Task.find().sort({ createdAt: -1 });

        res.json(tasks);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error Fetching Tasks!"
        });

    }

});

// ================= START SERVER =================

app.listen(PORT, () => {

    console.log(`Server Running at http://localhost:${PORT}`);

});