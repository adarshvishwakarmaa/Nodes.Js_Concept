const http = require('http')
const server = http.createServer((req,res)=>{
    console.log(req.method);
    if(req.url=="/"){
        res.write("<h1>This is Params Request</h1>")
    }else if(req.url=="/user"){
        res.write("<h1>This is Users Request Page</h1>")
    }else{
        res.write(" this Other pages")
    }

    res.end();
})
server.listen(6001)