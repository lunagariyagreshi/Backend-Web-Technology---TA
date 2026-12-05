const child_process = require("child_process");

console.log(child_process);
//const { exec } = require("child_process");

//exec() executes a command and stores its complete output in memory.
child_process.exec("node -v", (error, stdout) => {
    if (error) {
        console.error("Error occurred:", error.message);
        return;
    }
    console.log("Current Node.js Version:", stdout);
});


//spawn() executes a command and provides output as a stream, making it suitable for large output.

// cmd opens the Windows command interpreter.
// /c tells it to execute the given command and then terminate.
// dir displays files and folders in the current directory.

const cmd = child_process.spawn("cmd", ["/c", "dir"]);  

cmd.stdout.on("data", (data) => {
    console.log(`Output: ${data}`);
});

cmd.stderr.on("data", (data) => {
    console.error(`Error: ${data}`);
});

console.log("Current Working Directory:", process.cwd());
