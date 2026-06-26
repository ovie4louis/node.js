import EventEmitter from "events"
// creating instance
const customsEmitter = new EventEmitter

customsEmitter.once("respons", (name, id)=>{
    console.log(`user: ${name}  id: ${id}`);
    
})

customsEmitter.emit("respons", "enakarhire", 90)