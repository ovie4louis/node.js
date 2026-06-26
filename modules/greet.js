function greet(username){
    console.log("Hello", username);
    
}
const {person1,person2,person3} = require("./peoples")
greet(person1)
// tell other file you can used this file function

module.exports= greet;