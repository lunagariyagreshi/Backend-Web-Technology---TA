const os = require('os');

// 1 KB = 1024 bytes
// 1 MB = 1024 KB
// 1 GB = 1024 MB
//1GB = 1024 * 1024 * 1024 bytes

function convertToGB(bytes){
    return (bytes / (1024*1024*1024)).toFixed(2);
}

console.log("Total memory(GB) : ", convertToGB(os.totalmem()));
console.log("Free memory(GB) : ",convertToGB(os.freemem()));

