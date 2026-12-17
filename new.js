const fss=require("node:fs");
console.log("hello how are you");
fss.writeFileSync("./tara.txt","tanke  you and u");
const data=fss.readFileSync("./tara.txt","utf-8")
console.log(data);
console.log("good bay");


