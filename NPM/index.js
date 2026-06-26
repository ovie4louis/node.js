import http from "http"

// create Server
const Server = http.createServer((req, res) => {
    res.writeHead(200, "OK", {"content-type": "text/html"})
    res.end("<h1>ENAKARHIRE OVIE LOUIS Hello from node server")
})

// listening Server

Server.listen(8000, () =>{
    console.log("Server Up....");
    
})