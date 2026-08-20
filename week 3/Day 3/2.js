const express = require("express");
const fs = require("fs");

const app = express();

// Routes

app.get("/", (req, res) => {
    res.send({msg:"Welcome to krmu application"});
}); 

app.get("/about", (req, res) => {
    res.send({msg:"Welcome to about page"});
});

app.get("/login", (req, res) => {
    res.send({msg:"Welcome to login page"});
});

//Read All Data [GET Method]
app.get("/read", (req, res) => {

    const data = fs.readFileSync("./krmu.json", "utf-8");
    // console.log(data, typeof data);

    const jsdata = JSON.parse(data);
    console.log(jsdata, typeof jsdata);
    res.send(jsdata);
}); 

//Read Student Data [GET Method]
app.get("/stread", (req, res) => {

    const data = fs.readFileSync("./krmu.json", "utf-8");
    // console.log(data, typeof data);

    const jsdata = JSON.parse(data);
    console.log(jsdata, typeof jsdata);
    res.send(jsdata);
}); 

app.listen(8080, () => {
    console.log("Server started");
});  