const os = require('os');

const uptimesec = os.uptime();
const uptimehours = (uptimesec / 3600).toFixed(2);

console.log("Uptime in Seconds:", uptimesec);
console.log("Uptime in Hours:", uptimehours);