const http = require("http")

const fakeApiData = [
    {
        name:'Adarsh',
        gender:'Male',
        age:20,
        location:'Malad'
    },
     {
        name:'Lakhan',
        gender:'Male',
        age:30,
        location:'Borivali'
    },
     {
        name:'Sofi',
        gender:'Female',
        age:22,
        location:'UlaashNagar'
    },
     {
        name:'Chaaru',
        gender:'Female',
        age:20,
        location:'Kandivali'
    },
     {
        name:'Sita',
        gender:'Female',
        age:25,
        location:'Thane'
    },
     {
        name:'Shaurya',
        gender:'Male',
        age:29,
        location:'Dahisar'
    },
]
const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","application/json")
    res.write(JSON.stringify(fakeApiData))
    res.end()
})
server.listen(5000)