const path = require('path');

const wrongpath ="//folder//subfolder////file.txt";

const cleanpath = path.normalize(wrongpath);

console.log("Correct path : ",cleanpath);