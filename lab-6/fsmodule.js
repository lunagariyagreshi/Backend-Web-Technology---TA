const fs = require("fs");
//utf8 is a string formate that checks data in the file and converts it into string format. If we don't use utf8 then it will return data in buffer format.

// fs.readFile("data.txt", "utf8", (err, data) => {
//     if (err) {
//         console.log("Error reading file:", err);
//         return;
//     }
//     else{
//         console.log("File Content:");
//         console.log(data);
//     }});



// try {
//     const data = fs.readFileSync("info.txt", "utf8");
//     console.log("Synchronous File Content:");
//     console.log(data);
// } catch (err) {
//     console.log("Error:", err);
// }

// console.log("hello world");



// fs.writeFile("output.txt", "Hello, this is written content!", (err) => {
//     if (err) {
//         console.log("Error writing file:", err);
//         return;
//     }
//     console.log("File written successfully!");
// });



// fs.appendFile("output.txt", "\nThis is appended text.", (err) => {
//     if (err) {
//         console.log("Error appending:", err);
//         return;
//     }
//     console.log("Text appended successfully!");
// }); 



// fs.unlink("temp.txt", (err) => {
//     if (err) {
//         console.log("Error deleting file:", err);
//         return;
//     }
//     console.log("temp.txt deleted successfully!");
// });









// fs.mkdir("my-data", (err) => {
    // console.log(err.code);
//     if (err) {
//         if (err.code === "EEXIST") {
//             console.log("Folder already exists!");
//         } else {
//             console.log("Error creating folder:", err);
//         }
//         return;
//     }
//     console.log("Folder 'my-data' created successfully!");
// });



// here we need to give the relative path of folder.

// fs.readdir("my-data", (err, files) => {
//     if (err) {
//         console.log("Error reading directory:", err);
//         return;
//     }

//     console.log("Files in documents/:",files);
//     files.forEach(file => {
//         console.log(file);
//     });
// });




// fs.copyFile("info.txt", "backup.txt", (err) => {
//     if (err) {
//         console.log("Error copying file:", err);
//         return;
//     }
//     console.log("File copied successfully!");
// });



//it returns boolean value true or false. If file exists then it returns true otherwise false. so we dont need to use try catch block here. It is a synchronous method so it will block the execution of code until it checks the file existence.


// if (fs.existsSync("config.json")) {
//     console.log("config.json exists.");
// } else {
//     console.log("config.json does NOT exist.");
// }



// fs.watch("info.txt", () => {
//     console.log("File Changed");
// });

// console.log("Watching file... (edit watchme.txt to see output)");