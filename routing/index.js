import http, { createServer } from "http"

// create server
const Server = createServer((req, res) => {
    if(req.url==="/"){
        res.writeHead(200, "OK", {"content-type": "text/html"})
       // res.end("<h1>home page</>")
        res.end("<a href=/contact>contact page</a>")
    }else if (req.url === "/about"){
    res.writeHead(200, "OK", {"content-type": "text/html"})
        res.end("<h2>about </>")
    }else if (req.url === "/contact"){
        res.writeHead(200, "OK", {"content-type" : "text/html"})
        res.end("<h3> Contact page</>")
    }else{
        res.writeHead(404, "BAD", {"content-type" : "text/html"})
        res.end("<h1> 404 page not found :( </>")
    }
    

})

//listening Server

Server.listen(8000, () =>{
    console.log("SERVER UP....");
    
})