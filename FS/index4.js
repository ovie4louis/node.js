import * as fs from "fs/promises"
// Read file
try{
    const data = await fs.appendFile("README.md", "utf-8")
    console.log(data);
    

}catch(error)
{
    console.log(error);
    

}
    