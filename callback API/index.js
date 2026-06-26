import * as fs from "fs"

/*fs.mkdir("C:\\louis", (error) => {
    if(error) throw error;
    console.log("directory created....");
    
})*/

fs.mkdir("C:\\ovielouis", function(error){
    if(error) throw error;
    console.log("directory created....");
    
})