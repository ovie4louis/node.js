import path from "path"

console.log(path.basename("c:\\nodejs\\app.js"));
console.log(path.basename("c:\\nodejs\\app.js", ".js"));
console.log(path.dirname("c:\\nodejs\\app.js"));
console.log(path.join("c:", "java", "app.jk"
));

console.log(path.join("c:", "ovie", "tech", "tech"));
//  go up a level

console.log(path.normalize("c:\\ovie\\\\\print\\\feature"));

console.log(path.parse("c:\\you\\love\\me.js"));
console.log(path.parse("c:\\you\\love\\me.js").name);


