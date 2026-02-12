const fs = require('fs');

// sync....
fs.writeFileSync("./test.txt", "Hello World!");

//async....
fs.writeFile("./file.txt","this is async created file", (err)=>{})

const result = fs.readFileSync("./contacts.txt","utf-8")
console.log(result)

fs.readFile("./contacts.txt","utf-8", (err,result)=>{
    if(err){
        console.log("Error",err);
    }else{
        console.log(result);
    }

});

fs.appendFileSync("./test.txt",`Hey There\n`)

fs.appendFileSync("./test.txt",`${Date.now()}\n`)

fs.cpSync("./contacts.txt","./copy.txt");

fs.unlinkSync("./copy.txt");

console.log(fs.statSync("./test.txt"));

console.log(fs.statSync("./test.txt").isFile());

fs.mkdirSync("my-docs")

fs.mkdirSync("my-docs/a/b",{recursive:true});
