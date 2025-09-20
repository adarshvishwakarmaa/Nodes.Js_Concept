// const http = require('http');
// const { url } = require('inspector');

// const server = http.createServer((req,res)=>{
//     res.writeHead(200,{'content-type':'text/html'})
//     console.log(req.url);
    
//         if(req.url=='/'){
//             res.write(
//             `<form action="/submit" method="post">
//                <input type='text' name='name' placeholder='enter name'/>
//                <input type='password' name='password' placeholder='enter pasword'/>
//                <input type='email' name='email' placeholder='enter email'/>
//                <button>Submit</button>
//             </form>`)
//         }else if(req.url=='/submit'){
//         res.write('<h1>Data Submit success Aura ++ </h1>')      
//     }
//     res.end()

// })
// server.listen(1002)


const http = require('http')
const fs = require('fs')
const { isUtf8 } = require('buffer')
const queryString = require('querystring')

const server = http.createServer((req,res)=>{
    fs.readFile('html/form.html','utf-8',(err,data)=>{
       
        if(err){
             res.writeHead(500,{'content-type':'text/plain'})
            res.end('internal server errror')
            return
        }if(req.url=='/'){
             res.writeHead(200,{'content-type':'text/html'})
            res.write(data)
        }else if(req.url=='/submit'){
            let mydDataBody =[];    
            req.on('data',(chunk)=>{
                mydDataBody.push(chunk);
            });

            req.on('end',()=>{
                let myRawData = Buffer.concat(mydDataBody).toString();
                let myreadAbleData = queryString.parse(myRawData)
                let myShowData = "My Name is" + myreadAbleData.name + "Password is" + myreadAbleData.password + "my email is " + myreadAbleData.email;
                console.log(myShowData);
                fs.writeFileSync("text/" + myreadAbleData.name+".txt",myShowData)
                console.log("File Created Successs");
                
                
            })
            res.write('<h2>data successs aura +++</h2>')
        }
         res.end()
    })
   
})
server.listen(1002)