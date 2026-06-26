import * as fs from "fs/promises"
// creating folder
try{
    await fs.rmdir("C:\\nodejs\\courses")
console.log("folder remove....");

}catch(error)
{
    console.log(error);
    

}
    