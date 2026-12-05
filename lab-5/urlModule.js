const url = require("url");

const inputURL = "https://example.com:8090/users/profile?id=10&name=Vraj&age=25";

const parsed = url.parse(inputURL, true);
console.log(parsed)

console.log("Protocol:", parsed.protocol);
console.log("Hostname:", parsed.hostname);
console.log("Pathname:", parsed.pathname);
console.log("Query Params:", parsed.query);
console.log("Port:", parsed.port);
console.log(parsed.query.name);
console.log(parsed.query.age);


const myURL = new URL("https://example.com:8090");
myURL.pathname = "/products/item";

myURL.searchParams.append("id", "101");
myURL.searchParams.append("color", "blue");

console.log("Final URL:", myURL);
console.log("Serialized URL:", myURL.toString());

console.log(myURL.searchParams.get("id"));
console.log(myURL.searchParams.get("color"));  


