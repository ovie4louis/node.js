import * as fs from "fs/promises"
// append file
try{
    const data = await fs.appendFile("README.md", "Ovie is a Tech bro")
    console.log(data);
    

}catch(error)
{
    console.log(error);
    

}
    