const http = require("http")

const server = http.createServer((req, res)=>{
    if(req.url === "/")
    {
        res.write("Welcome to our home page")
        res.end()
    }
    else if(req.url === "/about")
    {
        res.write("About us")
        res.end()
    }
    else{
        res.write(`<h1>Resource Not Found</h1>
        <a href="/">Home</a>
        `)
        res.end()
    }
       
    
    // console.log(req)
    // res.write("Welcome to the home page")
    
})

server.listen(5000)