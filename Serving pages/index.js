import http from "http"
import fs from "fs"
import { error } from "console"
//import { error } from "console"

//create server

const Server = http.createServer((req, res) => {
    if(req.url === "/"){
        res.writeHead(200, "OK", {"content-type" : "text/html"})
        fs.readFile("./public/home.html", (error, data) =>{
            if (error) throw error;
            res.end(data)
        } )
    }else if(req.url === "/about"){
        res.writeHead(200, "OK", {"content-type" : "text/html" })
        fs.readFile("./public/about.html", (error, data) =>{
            if(error) throw error
            res.end(data)
        })
    }else {
        res.writeHead(404, "BAD", {"connection" : "text/html"})
        res.end("Page NOt Found :(")

    }

})
// listening server

Server.listen(8000, () => {
    console.log("server up.....");
    
})