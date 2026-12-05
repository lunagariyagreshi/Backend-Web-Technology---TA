const os = require('os');

console.log(os);
console.log("OS name : ",os.type());
console.log("Release version : ",os.release());
console.log("Plateform :",os.platform());
console.log("Architecture : ",os.arch());