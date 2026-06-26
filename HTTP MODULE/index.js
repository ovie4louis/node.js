import http from "http";

// create server

const Server = http.createServer((req, res) => {
   // console.log(req);
    //res.setHeader("content-type", "text/html")
  //  res.statusCode = 404;
   // res.statusMessage = "BAD"

   // shorthand for (code, message, header)

   res.writeHead(200, "OK", {"content-type" : "text/html"})
    res.write("<h1>Hello Node</h1>")
    
    
   
    
})

//listen server

Server.listen(8000, () =>
    console.log("Server Up...."))