const express = require("express");
const app = express();
const port = 3000;

const hobbies =  ["cycling", "boating", "guitar"];
const skills = ["JavaScript", "Node.js", "Express.js"];

app.get("/", (req, res) => {
    res.status(200).send("Welcome to Camper Bot's homepage!");
});

app.get("/hobbies", (req, res) => {
    res.status(200).send("I cycle, go boating, and play guitar.");
});

app.get("/skills", (req, res) => {
    res.status(200).send("JavaScript, Node.js, and Express.js!");
});

app.get("/api/profile", (req, res) => {
    res.status(200).json({
        name: "Camper Bot",
        hobbies: hobbies,
        skills: skills
    });
});

app.use((req, res) => {
    res.status(404).send("Resource not found!");
});

app.listen(3000, (req, res) => {
    console.log("Server is running on port 3000");
});

