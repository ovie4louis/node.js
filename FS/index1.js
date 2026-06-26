import * as fs from "fs/promises"

// to read content from file

try{
    const files = await fs.readdir("c:\\nodejs")

    for(const file of files)
    {
        console.log(file);
        
    }

}catch(error){
    console.log(error);
    
}