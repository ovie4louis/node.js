import * as fs from "fs/promises"
// creating folder
try{
    await fs.mkdir("C:\\nodejs\\courses\\ovie\\redux\\tools", {recursive :true})
console.log("folder created....");

}catch(error)
{
    console.log(error);
    

}
    