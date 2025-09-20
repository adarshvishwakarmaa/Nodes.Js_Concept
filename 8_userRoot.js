const http = require('http')
const userForm= require('./8.2_userForm')
const userDataSubmit = require('./8.1_userDataSubmit')
const server = http.createServer((req,resp)=>{
    resp.writeHead(201,{'Content-type':'text/html'} )
    if(req.url=='/'){
        userForm(req,resp)
    }else if(req.url=='/submit'){
        userDataSubmit(req,resp)
    }
  
      resp.end()
})
server.listen(2005)