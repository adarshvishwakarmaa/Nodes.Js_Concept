const fs = require('fs')

const operationinFile = process.argv[2]
if(operationinFile=='write'){
    const name = process.argv[3];
    const content  = process.argv[4];
    const pathFile = 'filesystem_fs/'+name+'.txt'
 fs.writeFileSync(pathFile,content);
}
else if(operationinFile=='read'){
    const name = process.argv[3];
    // const content  = process.argv[4];
    const pathFile = 'filesystem_fs/'+name+'.txt'
    const readFileData = fs.readFileSync(pathFile,"utf-8")
    console.log(readFileData);
}
else if(operationinFile=='read'){
    const name = process.argv[3];
    const content  = process.argv[4];
    const pathFile = 'filesystem_fs/'+name+'.txt'
    const readFileData = fs.appendFileSync(pathFile,content)
    console.log(readFileData);
}
else if(operationinFile=='delete'){
    const name = process.argv[3];
    // const content  = process.argv[4];
    const pathFile = 'filesystem_fs/'+name+'.txt'
     fs.unlinkSync(pathFile)
}

// console.log(process.argv[2]);


// 1. create file
//fs.writeFileSync('filesystem_fs/myfirst.txt','this is way file system crud')

// 2 .delete file
//fs.unlinkSync('filesystem_fs/myfirst.txt')

// 3.content file readonly
// const readFile = fs.readFileSync('filesystem_fs/Adarsh.txt','utf-8')
// console.log(readFile);


// 4.Update file 
// fs.appendFileSync('filesystem_fs/Adarsh.txt','Update  succesFully')

