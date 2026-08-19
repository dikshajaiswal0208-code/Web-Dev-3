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