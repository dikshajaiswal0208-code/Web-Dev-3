// Step -1 npm init -y
// Step -2 npm i express
// Step -3 import karo
// Step -4 use
// Step -5 node fileName [run file]

// Step -1 import express module
const express = required("express");

// Step -2 create application via express 
const app = express();

// Step -4 Routes//Api
app.get("/", (req, res) => {
    res.send("Welcome to express server");
});

app.get("/home", (req, res) => {
    res.send("Home Page");
});

// Step - 3 
app.listen(8000, () => {
    console.log("Server started");
});