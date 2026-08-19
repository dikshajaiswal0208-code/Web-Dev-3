// console.log('hello developers');

// // 1. OS -- operating system

// const OS = require('os');

// console.log(OS, typeof OS);
// console.log(OS.freemem());
// console.log(OS.cpus());
// console.log(OS.platform());
// console.log(OS.version());


// // 2. Path module

// const path = require('path');
// console.log(path.resolve());
// console.log(path.resolve()+path.join('/photos/images/1.jpg'));

// // 3. DNS - Domain Name System

const dns = require('dns');
console.log(dns.getServers());

// // 4. Crypto mmodule

const crypto = require("crypto");

const key = "hello";

// const hashData = crypto.createHash("sha256");
// console.log(hashData);

// const data = hashData.update(key);
//console.log(data);

// const ans = data.digest("hex");
// console.log(ans); 

//for(let i = 0;i<10;i++) {

const ans1 = crypto.randomInt(1,7);
console.log(ans1);

const ans2 = crypto.randomUUID();
console.log(ans2);

// } 






