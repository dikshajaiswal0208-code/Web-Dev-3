// 5. fs mmodule

const fs = require("fs");

// Read operation 
// fs.readFile("./1.txt", (err, data) => {
//     if (err) {
//         console.log("Something went wrong");
//     } else {
//         console.log(data);
//     }
// });


// const data = fs.readFileSync("./1.txt", "utf-8");
// console.log(data);


// Write operation

// fs.writeFile(".1.txt", "Welcome to krmu", (err) => {
//     if (err) {
//         console.log("Something went wrong");
//     } else {
//         console.log("file write successfully");
//     }
// });


// fs.writeFileSync("./1.txt", "all is well");
// console.log("file write successfully");


// update operation

fs.appendFile("./1.txt", "kese ho aap", (err) => {
    if (err) {
        console.log("Something went wrong");
    } else {
        console.log("file update successfully");
    }
});

  
fs.appendFileSync("./1.txt", "npadlo abhi bhi time hai");
console.log("File updated successfully");



// rename operation

fs.rename("./1.txt", "./2.txt", (err) => {
    if (err) {
        console.log("Something went wrong");
    } else {
        console.log("file rename successfully");
    }
});

// delete operation

fs.unlink("./2.txt", (err) => {
    if (err) {
        console.log("Something went wrong");
    } else {
        console.log("file deleted successfully");
    }
});
