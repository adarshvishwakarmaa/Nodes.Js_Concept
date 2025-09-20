const http = require('http')
const fs = require('fs')


const server = http.createServer((req,res)=>{

    //========//
    // load the File
    let ColletHeaderData= fs.readFileSync('html/10_Header.html','utf-8',)
    let file = '/10_Home';
    if(req.url!='/'){
        file=req.url;
    }
    //=======//




    if(req.url != '/10_nodeWeb.css'){
        fs.readFile('html'+file+'.html','utf-8',(error,data)=>{
            if(error){
                res.writeHead(500,{'content-type':'text/plain'})
                res.end("internal server errror")
                return false
            }
        //    console.log();
            
            res.write(ColletHeaderData+""+data);
            res.end();
        })
    }else if(req.url=='/10_nodeWeb.css'){
        fs.readFile('html/10_nodeWeb.css','utf-8',(error,data)=>{
            if(error){
                res.writeHead(500,{'content-type':'text/plain'})
                res.end("Css Not  found")
                return false
            }
            res.writeHead(200,{'content-type':'text/css'})
            res.end(data);
        })
    }
    
})
server.listen(9000)