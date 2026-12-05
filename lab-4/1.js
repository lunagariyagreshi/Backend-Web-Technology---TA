// to run this file use => node filename.js

const path = require('path');

console.log("Directory name : ", __dirname);
console.log("File name : ",__filename);
console.log("Base name : ",path.basename(__filename));
console.log("Extension name : ", path.extname(__filename));

