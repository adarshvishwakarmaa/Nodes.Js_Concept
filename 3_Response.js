const http = require('http')

const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/html");
    res.write( "<h2>The is way to run server</h2> ")
        res.end("this is the end of server")
})
server.listen(4000)