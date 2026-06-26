import EventEmitter from "events"
// creating instance
const customsEmitter = new EventEmitter();

customsEmitter.on
( "respond", (name,id)=>{
        console.log(`user: ${name}  id: ${id}`);
        
    }
);
customsEmitter.emit("respond", "ovie", 13);
customsEmitter.emit("respond", "louis", 12)