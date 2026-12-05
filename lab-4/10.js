const os = require('os');

const cpus = os.cpus();
console.log("Number of CPU Cores:", cpus.length);

cpus.forEach((core, index) => {
    console.log(`Core ${index + 1} Model:`, core.model);
});

const network = os.networkInterfaces();
console.log("\nNetwork Interfaces:");
console.log(network);