const http = require('http')
http.createServer((req,res)=>{
   res.write("server on start 3000")
   res.end("Hello")
}).listen(3000)