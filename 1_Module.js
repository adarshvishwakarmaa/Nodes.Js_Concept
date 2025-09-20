const fs = require('fs')
const os = require('os')

console.log(os.platform());
console.log(os.hostname());
console.log(os.homedir());
console.log(os.cpus());


fs.writeFileSync("FileSystem.txt","This is file system Module") 