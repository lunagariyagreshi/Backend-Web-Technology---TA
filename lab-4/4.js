const path = require('path');

let inputpath = "c:\\folder\subfolder";

if(path.isAbsolute(inputpath)){
    console.log("Absolute path");
}
else{
    console.log("Relative path");
}