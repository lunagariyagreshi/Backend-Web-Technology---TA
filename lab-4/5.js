const path = require('path');

//it will convert sequence of paths into absolute path.

const absolutepath = path.resolve("folder","subfolder","app.js");

console.log("Resolved absolute path : ",absolutepath);